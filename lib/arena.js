/**
 * Host adapter for the in-plugin OpenFin Arena entry.
 *
 * The arena in `arena/` is a complete standalone Node + React app. Its server
 * expects root-relative URLs (`/api/profile`, `/app.js`, ...), while inside the
 * plugin it is mounted under `/dsh-openfin/arena`. This adapter:
 *   - redirects `/dsh-openfin/arena` to `/dsh-openfin/arena/` so the browser
 *     resolves the arena's relative asset and API URLs inside the prefix;
 *   - strips the prefix from `req.url` and hands the request to the arena's
 *     own `handle`, which keeps the whole API (GET and POST/PATCH) working
 *     over the plugin's Web server route.
 *
 * The arena client is built with `BASE = './api'` and relative `./app.css` /
 * `./app.js` references, so the same bundle works standalone at `/` and
 * embedded under the prefix.
 */
import { resolve } from 'node:path'
import { createApp } from '../arena/server/server.mjs'

/** Registered route prefix (no trailing slash; see docs/SPEC.md). */
export const ARENA_PREFIX = '/dsh-openfin/arena'

function sendJson(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(JSON.stringify(body))
}

/**
 * @param {{ root: string, dataDir: string, logger?: { error?: Function } }} options
 *   `root` is the vendored `arena/` directory inside the plugin; `dataDir` is
 *   the plugin's stable per-user state directory.
 */
export function createArena({ root, dataDir, logger } = {}) {
  if (typeof root !== 'string' || root === '') throw new TypeError('createArena: root is required')
  if (typeof dataDir !== 'string' || dataDir === '') throw new TypeError('createArena: dataDir is required')
  const app = createApp({
    dataDir,
    clientDir: resolve(root, 'client', 'dist'),
  })

  async function handleNode(req, res) {
    let url
    try {
      url = new URL(String(req.url || '/'), 'http://127.0.0.1')
    } catch {
      sendJson(res, 400, { error: 'bad request url', code: 'bad_request' })
      return
    }
    const pathname = url.pathname
    if (pathname === ARENA_PREFIX) {
      res.writeHead(308, {
        location: ARENA_PREFIX + '/' + url.search,
        'cache-control': 'no-store',
      })
      res.end()
      return
    }
    if (!pathname.startsWith(ARENA_PREFIX + '/')) {
      sendJson(res, 404, { error: 'not found', code: 'not_found' })
      return
    }
    // Arena's server reads req.url; hand it the router-relative path. The
    // trailing slash for the document itself is handled above, so every
    // relative fetch from the embedded page stays under the prefix.
    req.url = pathname.slice(ARENA_PREFIX.length) + url.search
    try {
      await app.handle(req, res)
    } catch (error) {
      if (logger && typeof logger.error === 'function') {
        logger.error('dsh-openfin: arena request failed', error)
      }
      if (!res.headersSent) sendJson(res, 500, { error: '服务器内部错误', code: 'internal_error' })
      else res.end()
    }
  }

  return { handleNode, app }
}
