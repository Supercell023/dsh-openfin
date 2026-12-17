/**
 * dsh-openfin — Host half.
 *
 * Registers four route prefixes on the harness Web server:
 *   { kind: 'prefix', path: '/dsh-openfin',       resource }  data + academy
 *   { kind: 'prefix', path: '/dsh-openfin/lens',  handler }   complete terminal
 *   { kind: 'prefix', path: '/dsh-openfin/arena', handler }  paper trading arena
 *   { kind: 'prefix', path: '/dsh-openfin/api/hud', handler } floating HUD
 * Prefixes must NOT carry a trailing slash: the Web server matches
 * `pathname === prefix || pathname.startsWith(prefix + '/')`, so a trailing
 * slash would never match the subpaths.
 *
 * Everything reachable from here imports `node:*` builtins only. The plugin is
 * installed as a linked local directory in some profiles, so `@deepseek-ai/*`
 * packages would not resolve from this module graph; the Web server service is
 * reached through `ctx` instead.
 *
 * Data flow: `lib/routes.js` answers the public endpoints (snapshot, sector,
 * academy index, article, glossary, plus the `/ping` probe); market data is
 * fetched by the loader modules and assembled by `lib/snapshot.js`; academy
 * data is read from the committed `data/` directory by `lib/academy.js`.
 *
 * The floating HUD adds one exact route (`/dsh-openfin/api/hud`) owned by
 * `lib/hud.js`; it starts and stops a separate Electron helper process and is
 * the only part of this plugin that spawns anything.
 */
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createCache } from './lib/cache.js'
import { createQuotes } from './lib/quotes.js'
import { createBoards } from './lib/boards.js'
import { createMovers } from './lib/movers.js'
import { createNews } from './lib/news.js'
import { createAcademy } from './lib/academy.js'
import { buildSnapshot, DEFAULT_REFRESH_MS } from './lib/snapshot.js'
import { createRouter, ROUTE_PREFIX } from './lib/routes.js'
import { createHud, dshHomeDir } from './lib/hud.js'
import { createInstruments } from './lib/instruments.js'
import { createLens, LENS_PREFIX } from './lib/lens.js'
import { createArena, ARENA_PREFIX } from './lib/arena.js'
import { createMarketCommand, createMarketTool } from './lib/agent.js'
import { loadCacheFile, saveCacheFile } from './lib/persist.js'

export const name = 'dsh-openfin'

export const inject = ['webServer']

/**
 * @param {{ effect: Function, webServer: { register: Function } }} ctx
 */
export function apply(ctx) {
  // One cache instance shared by the snapshot parts, the sector route and the
  // floating HUD: opening a sector, or the HUD asking for a built-in symbol the
  // dashboard just loaded, reuses the same entry instead of the same upstream.
  const cache = createCache()
  // The HUD's state directory is the plugin's stable per-user data directory.
  // It is created before the routes register, and persistence is best-effort.
  const hudStateDir = join(dshHomeDir(process.env), 'dsh-openfin')
  const snapshotCachePath = join(hudStateDir, 'snapshot-cache.json')
  try {
    loadCacheFile(snapshotCachePath, cache)
  } catch {
    /* a missing/unreadable cache file is normal on first boot */
  }
  let lastPersistAt = 0
  const quotes = createQuotes({ cache })
  const boards = createBoards({ cache })
  const movers = createMovers()
  const news = createNews()
  const academy = createAcademy()

  /**
   * The quotes part under the key `buildSnapshot` uses, so the HUD's built-in
   * symbols join the dashboard load instead of issuing their own.
   * @returns {Promise<Array<object>>}
   */
  const loadBuiltinQuotes = () => cache.memo('part:quotes', DEFAULT_REFRESH_MS, quotes.load)

  const snapshot = async () => {
    const built = await buildSnapshot({
      parts: {
        quotes: { load: quotes.load },
        boards: { load: boards.load },
        movers: { load: movers.load },
        news: { load: news.load },
      },
      cache,
    })
    // At most one write per 15 s even if a burst of requests rebuilds parts.
    const at = Date.now()
    if (at - lastPersistAt >= 15_000) {
      lastPersistAt = at
      saveCacheFile(snapshotCachePath, cache, { now: () => at })
    }
    return built
  }

  const route = createRouter({
    snapshot,
    loadSector: boards.loadSector,
    academy,
    // The sector drawer's board name/percent normally comes from stock/get;
    // this cached heatmap is the fallback when that call fails.
    cachedBoards: () => cache.peek('part:boards')?.value?.boards,
  })

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE_PREFIX,
        resource: (request) => route(request),
      }),
    'dsh-openfin: routes',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: LENS_PREFIX,
        handler: (request, response) => lens.handleNode(request, response),
      }),
    'dsh-openfin: lens terminal',
  )

  // The complete simulated-trading arena, vendored under `arena/` and served
  // from the same Node process: challenges replay real historical bars, the
  // paper account persists under the plugin's per-user state directory.
  const arena = createArena({
    root: resolve(dirname(fileURLToPath(import.meta.url)), 'arena'),
    dataDir: join(hudStateDir, 'arena'),
    logger: ctx.logger,
  })
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ARENA_PREFIX,
        handler: (request, response) => arena.handleNode(request, response),
      }),
    'dsh-openfin: arena',
  )

  // Floating HUD: the desktop helper is opt-in, but a profile that already has
  // it enabled restores the window on boot.
  const instruments = createInstruments({ cache, loadBuiltinQuotes })
  // The complete OpenFinLens terminal, vendored under `lens/` and served as
  // static files; the page embeds it with ?embed=1.
  const lens = createLens({ root: resolve(dirname(fileURLToPath(import.meta.url)), 'lens') })
  const hud = createHud({
    instruments,
    origin: () => {
      try {
        return ctx.webServer.getOrigin ? ctx.webServer.getOrigin() : ''
      } catch {
        return ''
      }
    },
    logger: ctx.logger,
  })
  ctx.effect(() => () => hud.dispose(), 'dsh-openfin: hud lifecycle')
  ctx.effect(
    () =>
      ctx.webServer.register({
        // Prefix, not exact: the HUD also owns `/api/hud/search` and
        // `/api/hud/quotes`. A `handler` route, not a `resource`, because
        // turning the desktop window on/off is a POST and resources only
        // receive GET/HEAD.
        kind: 'prefix',
        path: `${ROUTE_PREFIX}/api/hud`,
        handler: (request, response) => hud.handleNode(request, response),
      }),
    'dsh-openfin: hud route',
  )
  if (hud.config.desktop && hud.status().available) {
    ctx.effect(
      () => {
        hud.start()
        return () => {}
      },
      'dsh-openfin: hud restore',
    )
  }

  // Optional DSH 0.3+ surfaces over the same cached snapshot: an agent tool
  // (`openfin_market`) and a human slash command (`/openfin`). `tools` and
  // `commands` are deliberately NOT in the top-level `inject` list: a DSH
  // 0.2.x host has no such services, and a missing optional service must not
  // stop the routes above from loading. `ctx.inject` keeps each optional
  // child pending until its service exists, and the raw ToolDefinition in
  // lib/agent.js avoids importing `@deepseek-ai/*` packages that are not
  // resolvable from a locally linked plugin.
  if (typeof ctx.inject === 'function') {
    ctx.inject(['tools'], (scope) => {
      scope.tools.register(createMarketTool({ snapshot }))
    })
    ctx.inject(['commands'], (scope) => {
      scope.commands.register(createMarketCommand({ snapshot }))
    })
  }
}
