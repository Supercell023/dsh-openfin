# Changelog

## 0.8.0 — 2026-12-17

Adds an embedded paper-trading arena as a new plugin tab. Everything from
0.7.0 stays; this release only adds the entry and the vendored app.

### Added

- **模拟盘 (Arena) tab**: a sixth tab in the OpenFin page embedding the
  **OpenFin Arena** app (vendored under `arena/`, also runnable standalone).
  The iframe is mounted same-origin under `/dsh-openfin/arena/`; the tab keeps
  its state across tab switches and offers reload / open-in-new-tab actions.
- **Host adapter** (`lib/arena.js`): redirects the bare `/dsh-openfin/arena`
  to the trailing-slash form (relative assets and `./api` URLs then resolve
  inside the prefix), strips the prefix before handing requests to the arena's
  own `createApp`, contains static paths inside the client root, and stores
  state in the plugin state directory under `$DSH_HOME` (not localStorage).
- **Vendored arena**: `arena/server`, `arena/core` (pure trading/challenge/
  paper/gamification engine, covered by the arena test suite), `arena/content` (6 verified
  historical challenges, quiz bank, academy articles and glossary) and the
  built `arena/client/dist` are shipped in the package; `npm run build:arena`
  rebuilds the frontend.
- **Tests**: `tests/host/arena.test.mjs` covers validation, redirect, static
  serving, prefix-stripped JSON API and traversal containment;
  `tests/host/plugin.test.mjs` now asserts the arena route is registered and
  reachable. `scripts/check.mjs` verifies the vendored files, relative asset
  references and the relative API base.
- **Docs**: README / README.en describe the Arena tab; locale gains
  `tab.arena`, `arena.title`, `arena.hint`, `arena.reload`,
  `arena.openExternal`, `arena.frameTitle` (zh + en).

### Notes

- `arena/` screenshots in its own README are standalone; the embedded view is
  the same app.
- Client build output `client/client.js` is regenerated (size grew by ~25 KB).
- Version declarations, README install snippets and package files now say
  0.8.0; `package.json` `files` ships only `arena/server`, `arena/core`,
  `arena/content` and `arena/client/dist`.

## 0.7.0 — 2026-12-14

Second community-fork release. Keeps everything from 0.6.0 and adds a Personal
workspace, global search, news metadata, a persistent snapshot cache and
another pass over HUD lifecycle, persistence and accessibility.

### Added

- **Personal tab** (`我的`): a six-slot watchlist shared with the floating HUD
  (built-in or any searched A-share/HK/US instrument, 20 s quotes), above/below
  **price alerts** (20 s evaluation, browser notification + in-page toast +
  alert log, re-arms only after leaving the threshold), a **paper portfolio**
  with live value and P&L (missing quotes flagged, never treated as zero),
  **reading progress/bookmarks** for articles and glossary terms, and JSON /
  CSV export. Personal state lives in browser `localStorage` only.
- **Global search** (`Ctrl+K` or the header button): instruments via the
  host's `/api/hud/search`, plus sectors, academy articles and glossary terms
  filtered client-side. Results can add a symbol to the watchlist, open a
  sector in the market heatmap, jump to an article, or open/focus a glossary
  term.
- **Academy/glossary reading tools**: a "continue reading" card, per-article
  progress bars, scroll-position memory and bookmarks; glossary A–Z letter
  index, bookmarks-only filter, category state and focused-term scroll.
- **News topics and rule-based sentiment**: topic chips (policy, market,
  tech, company, global), per-item tags, a digest row with bullish/bearish
  counts. These are deterministic keyword rules (`client/src/news-topics.js`),
  not model output.
- **Persistent snapshot cache** (`lib/persist.js`): the host cache is saved to
  `$DSH_HOME/dsh-openfin/snapshot-cache.json` at most every 15 s, restored at
  boot, and entries older than 24 h are ignored. Loading/saving is best-effort
  and never blocks plugin startup.
- New unit tests: personal-data validation, alert evaluation/re-arm/log,
  portfolio valuation/CSV escaping, reading progress/bookmarks, news topic and
  sentiment rules, and cache persistence load/save/expiry/corruption.

### Fixed

- **Desktop HUD start/stop races**: starting while a stop was pending could
  leave a zombie helper; `stop()` now waits for the child to exit (with a
  forced-kill escape hatch), only the current process handle can mutate state,
  and `dispose()` returns the stop promise so the effect waits for cleanup.
- **Helper bounds could clobber Host commands**: window bounds now go to
  `hud-window-state.json` while the Host writes recenter/panic commands to
  `hud-window.json`; the old combined file is still read as a fallback.
- **HUD config writes could be lost** on rapid toggles or a closing tab:
  pending patches are reconciled against host updates, pagehide/visibility
  flushes use keep-alive requests, failed syncs retry with backoff, and a
  newer host value no longer overwrites an unsent local patch.
- **Boss key inside the embedded terminal**: the same-origin OpenFinLens
  iframe now forwards the panic shortcut (`dsh-openfin:panic-toggle`) from its
  own document, so `Ctrl+Shift+H` works there too.
- **Heatmap and tabs accessibility**: heatmap cells expose pressed state with
  a label; tabs support arrow/Home/End navigation with roving `tabIndex` and
  `aria-controls`; heat labels use a contrast-checked ink in dark mode.

### Changed

- `engines.node` is now `>=22`; the CI workflow runs a Node 22/24 matrix and
  still verifies the committed client artifact matches the sources.
- `scripts/sync-lens.mjs` validates the upstream tree first, builds the new
  vendored copy in a staging directory and swaps it in with a backup, instead
  of deleting `lens/` before it knows the copy can succeed.
- Version declarations, README install snippets and the outbound user agent
  are now 0.7.0.

## 0.6.0 — 2026-12-14

Community fork maintained by Supercell023: first release adapted to DeepSeek
Harness 0.3, with an agent-facing market tool, a slash command and a hardening
pass over the floating HUD and the local API.

### Compatibility

- `engines.dsh` is now `>=0.2.2-rc.1 <0.4.0-0` (was `<0.3.0-0`). Verified on
  **0.3.0-rc.2** from an isolated profile: page load, all tabs, HUD settings,
  an end-to-end `/openfin` command run and real registration + execution of
  `openfin_market` through the host tool registry (`ctx.tools.execute`, with
  an AbortSignal) returning the typed value and text render. The desktop
  helper's Electron runtime was not re-tested there. `0.2.2-rc.1` remains the
  baseline of the upstream 0.5.0 release; earlier versions were not re-tested.
- Package metadata (`repository`, `homepage`, `bugs`, `contributors`) and the
  README install instructions now point at `Supercell023/dsh-openfin`; the
  upstream attribution and links to the sibling content projects are kept.
- The outbound user agent is `dsh-openfin/0.6.0 (+https://github.com/Supercell023/dsh-openfin)`.

### Added

- **`openfin_market` agent tool** (DSH 0.3+): the model can read the same
  cached dashboard snapshot (11 global quotes, A-share sector breadth, top
  movers, news) with `sections` and `limit` arguments. Read-only, with a typed
  canonical output and a compact text render. Registered through the optional
  `tools` service, so hosts without it still load the rest of the plugin.
- **`/openfin` slash command** (DSH 0.3+): `/openfin [all|quotes|breadth|movers|news] [1-10]`
  renders a Chinese Markdown summary straight back to the user without
  entering the model context. Registered through the optional `commands`
  service; both surfaces share the dashboard cache.
- Tests for the tool/command helpers, the optional registration wiring, HUD
  request admission (same-origin, DNS rebinding, content type, body limits),
  cache removal generation, empty Binance payload fallback and non-numeric
  search limits.

### Fixed

- **Desktop HUD `hoverFull` did nothing**: `applyOpacity` returned `config.opacity`
  in both branches and `setHovering` never used the flag. Hovering a desktop
  HUD with "restore full opacity on hover" now really goes to 100% (helper
  restarts or reloads for the fix to take effect).
- **HUD settings sheet kept stealing focus**: the focus/keyboard effect
  depended on an `onClose` function recreated on every parent render, so it
  re-ran, focused the sheet and restored focus to a stale opener while the
  user was tabbing through controls. `onClose` is now held in a ref and the
  effect runs once per opening; Escape still closes.
- **Keyboard focus faded the inline HUD**: the card now treats focus-within as
  active (same as hover), and key presses reset the idle timer.
- **Desktop switch could lie**: if the host rejected `{ desktop: true }` (no
  Electron, spawn failure), the switch stayed on in the UI. The toggle now
  rolls back to the host truth and re-syncs the remaining patch.
- **"Open dashboard" from the HUD could land on the Terminal tab**: it now
  targets the Market tab through a dedicated event and remembers it for the
  next mount.
- **Crypto quotes vanished when Binance answered 200 with an empty/unparseable
  payload**: it was cached as "no crypto" for 30 s; an empty result now falls
  through to the OKX → CoinGecko → cache chain like any other failure.
- **Custom HUD instruments could time out on the helper's 8 s budget**: the
  quote and sparkline are now fetched in parallel instead of one after the
  other. A non-numeric `limit` in `/api/hud/search` no longer becomes `NaN`
  and bypasses the memo key.
- **`cache.remove(key)` could be undone by an in-flight loader**: removal now
  bumps the same generation guard `clear()` uses, so a pre-removal load
  cannot write the removed value back.
- **News headlines are only rendered as links for http(s) URLs**; any other
  scheme (or an unparsable URL) is shown as plain text.
- The prediction-market list (`#pmList`) carries the `.news-list` class for the
  shared list styling, so it inherited the news timeline's 1px rail
  (`.news-list::before`, `left:26px`). On the prediction list there are no
  timeline items to connect, so the rail drew a stray hairline across the
  cards, the "收起" button and the next section heading. `lens/dsh-embed.js`
  now hides it for that list only; the news timeline keeps its rail.

### Security

- **The HUD's local route is now protected against cross-site requests and
  DNS rebinding.** `POST /dsh-openfin/api/hud` changes persistent config and
  can spawn the Electron helper; it previously accepted any non-GET request
  from any page the browser would let reach localhost. The node adapter now
  checks `Host` against the allowed origin (including loopback aliases at the
  same port), matches `Origin` and `Sec-Fetch-Site`, requires
  `application/json` for POST (415 otherwise), limits the body to 64 KiB
  (413, declared or streamed) and never invents a content type. Rejections
  and the existing JSON responses carry `no-store` and `nosniff`.

### Changed

- The brand mark is ink and brass instead of teal. The teal ring read as a
  generic AI-product gradient; the icon, the in-page header mark, the floating
  HUD's ball and the accent colour (links, chips, focus, term refs) are now a
  graphite/brass/cream palette. The storefront tile is regenerated from the new
  `icon.svg`.

## 0.5.0 — 2026-11-12

Performance and logic pass over both halves, found by auditing every request
path rather than by guessing.

### Changed

- **The client bundle is minified**: `client/client.js` 222 KB → 143 KB
  (gzip 47 KB → 38 KB). It is parsed on every DSH page load, so this is paid on
  every refresh, not just the first.
- **The glossary paints immediately.** Its reveal animation is a stagger, not a
  queue, but the delay was derived from the card index: with 293 terms the last
  card only became visible 7.6 s after the first. The index is now capped, and
  off-screen cards use `content-visibility` so they skip layout and paint.
- **Committed content is cached.** Articles are parsed once (revalidated by
  mtime/size), the glossary payload is built once per local date and
  pre-serialized for the route, and the client keeps `/api/academy`,
  `/api/glossary` and each article for the page lifetime instead of re-reading
  them on every tab switch.
- **The sector drawer is cached and bounded**: one 30 s entry per board code
  plus a 5 s budget, so reopening a board costs no upstream calls and a hung
  constituent request cannot stall the drawer.
- **The floating HUD reuses the dashboard's quotes entry.** Built-in symbols
  used to load the quotes part outside the shared cache (one extra index +
  crypto request per HUD poll, and the desktop helper polls every 15 s); they
  now join `part:quotes`, and built-in and custom symbols load in parallel.
- **Sparklines no longer stall a poll**: a cached series is served as-is while
  an expired one refreshes in the background, so the 30 s refresh stops waiting
  on nine trend requests.
- **Retries have to fit the budget**: `fetchJson` gained a 5.5 s deadline, so a
  4 s timeout is no longer followed by an 8.15 s second attempt that could
  never reach a 6 s snapshot part.
- **The crypto fallback chain can no longer hold the index cards hostage.** It
  has its own cache entry and a 2 s wait, so a dead Binance/OKX/CoinGecko path
  costs at most 2 s instead of up to 24 s.
- The board list asks upstream for 150 rows instead of 500 (the heatmap keeps
  96).
- The HUD settings sheet renders the status it is given instead of fetching it
  again (3 → 1 request on open), and the opacity sliders stage locally and
  commit on release instead of writing config on every pointer move.

### Fixed

- Snapshot polling now stops on the terminal tab (nothing there reads it),
  pauses while the page is hidden via `visibilitychange` instead of re-arming
  an 8 s timer, and backs off 30 s → 5 min on repeated failures.
- The terminal's theme observer runs only while its tab is visible.
- A NUL byte in a static path answers 404 (the SPEC's contract) instead of 400.
- The desktop helper can report an unexpected exit again after an intentional
  stop; the in-process cache sweeps expired entries instead of growing forever,
  and a part served from a still-fresh entry is no longer flagged stale.
- `npm run check` no longer skips the academy checks when `data/` is missing.
  It now validates section counts, article → article/term cross-references, and
  the 260 KiB budget on the payload the route actually serves.
- Tests: 171 (+10), including an end-to-end wiring test that proves the HUD,
  the dashboard and the sector route share one cache.

## 0.4.0 — 2026-11-11

### Added

- **The complete OpenFinLens terminal** as the default tab — not a subset. The
  original MIT-licensed app is vendored under `lens/` (130 runtime files,
  ~2 MB), served by the Host from `/dsh-openfin/lens/`, and embedded full-bleed
  in the DSH page with the host light/dark theme. Every upstream feature is
  available: multi-market heatmaps with zoom/pan and legend filters, the global
  event map, prediction markets, stock K-lines with technical indicators, fund
  profiles / risk quiz / comparison, portfolio tracking, macro curves, industry
  chains, dragon-tiger / 13F / southbound flows, the ⌘K command palette and
  deep links.
- `scripts/sync-lens.mjs`: deterministic vendoring from the upstream checkout
  with commit provenance (`lens/SOURCES.json`), only the runtime file set, and
  the one-line embed adapter injection.
- `lens/dsh-embed.js`: theme handshake (initial `?theme=` + live `dsh-theme`
  messages) and a readiness message that clears the DSH loading veil.
- `lib/lens.js`: a hardened static server (GET/HEAD only, traversal/symlink
  containment, MIME, ETag/304, document no-cache) with 8 unit tests.
- `client/src/views/Terminal.js`: terminal tab with loading veil, reload and
  open-in-new-tab controls; the frame stays mounted across tab switches so the
  app keeps its tab/scroll/chart state.
- Tests: 161 total.

## 0.3.0 — 2026-11-11

### Added

- **Custom instruments** in the floating HUD: search any eastmoney instrument
  (A-share, HK, US, funds, indices) by name or code, add it to the HUD as an
  `em:<secid>` symbol with a catalog label, up to six symbols in total. Search
  and quotes run in the Host (`/api/hud/search`, `/api/hud/quotes`) because the
  upstream has no CORS; custom quotes carry a 30 s cache and a 5 min sparkline.
- **Boss key**: one keystroke hides the floating HUD and the desktop window
  instantly, the same keystroke brings them back. Default `Ctrl+Shift+H`
  (presets: `Alt+X`, `Ctrl+Alt+H`, `Ctrl+Shift+Space`, or off), configurable in
  the HUD settings. The desktop window registers it system-wide through Electron
  `globalShortcut`; the page listens while focused; a Host panic fallback
  (`action: 'panic'`) covers a taken accelerator.
- Settings: instrument search with add/remove chips, selected-symbol count, and
  a panic section (switch, shortcut preset, "hide now").
- Tests: 13 instrument tests (search/quote normalization, caching, failure
  isolation) and 6 new HUD tests (catalog validation, panic routes, shortcut
  validation) — 153 overall.

### Fixed

- The helper is now spawned with its app path as the first argument; without it
  Electron booted its default app instead of the HUD window.
- `useCountUp` now lands a value that arrives after the first render, so a HUD
  row no longer keeps showing "—" for its price.

## 0.2.0 — 2026-11-11

### Added

- **Floating HUD ("摸鱼模式")** — a draggable quote card with a pet-like mascot:
  - in-page widget rendered in the frame-wide overlay, independent of the
    selected panel, with collapse/expand, drag, viewport clamping and a
    remembered position;
  - optional **desktop always-on-top window** created by a bundled standalone
    Electron helper (`runtime/electron-helper/`), with native window opacity,
    idle fade, remembered position, parent-process watchdog and a clean exit;
  - shared settings: 1–6 instruments out of eleven, opacity 20–100, idle opacity
    and timeout, hover-to-full, size s/m/l, custom card title, sparkline toggle,
    position reset, and a live Electron availability/running status with an
    "open desktop window" switch;
  - settings sheet opened from the page header or the card's gear; Esc closes,
    focus is restored, reduced-motion is respected.
- Host route `GET|POST /dsh-openfin/api/hud` (status, config patch, desktop
  on/off, recenter) and a persisted `$DSH_HOME/dsh-openfin/hud.json`.
- Electron discovery (env override → `$DSH_HOME/electron` → `PATH`), a 6 s spawn
  deadline, single-instance supervision and stop-on-dispose.
- Tests: 18 new host tests for config validation, discovery, spawn/stop
  lifecycle and the HTTP surface (104 host tests total, 134 overall).

### Notes

- The desktop window needs an Electron runtime; the in-page card does not.
- The helper is started with `--openfin-*=<value>` flags because Electron
  mis-resolves the app when a URL-looking argument is followed by another flag
  (verified on Electron 43).

## 0.1.0 — 2026-11-11

First public release.

### Added

- Native OpenFin page in the DeepSeek Harness Web UI: sidebar row, three tabs,
  host theme tokens, zh/en UI dictionaries, reduced-motion-safe motion.
- **Markets** tab: 11 live quotes with intraday sparklines (SSE, SZSE, ChiNext,
  Hang Seng, Nasdaq, S&P 500, Dow, COMEX gold, dollar index, BTC, ETH); a
  market-cap treemap of up to 96 A-share industry sectors with an inline
  constituents panel on click; gainers / losers / turnover lists; a market news
  feed; sector breadth bar.
- **Academy** tab: 25 plain-language finance articles with search, section
  filters, key-points callout, markdown rendering (headings, lists, blockquotes,
  tables, bold, inline code, links) and glossary cross-links with an inline
  term peek.
- **Glossary** tab: term of the day plus 293 searchable terms, each expanding in
  place to metaphor / number / pitfall.
- Host half: one same-origin route prefix (`/dsh-openfin`); server-side fetching
  with a 30 s snapshot cache, per-part timeouts and retries, stale-cache
  fallback, and a `parts[]` status the page shows as "partial data". Routes:
  `/api/snapshot`, `/api/sector`, `/api/academy`, `/api/academy/article`,
  `/api/glossary`.
- Deterministic content pipeline (`scripts/sync-academy.mjs`) from the MIT
  sibling repositories, with provenance in `data/SOURCES.json`.
- Tests: 86 host unit tests (normalizers, cache, snapshot assembly, routes) and
  30 markdown/content tests; `scripts/check.mjs` validates the manifest, bundle
  patch, locales, icon, committed client artifact and generated data.
- CI: builds the client, fails on a stale committed artifact, runs the checks and
  the test suites.

### Notes

- Requires DeepSeek Harness 0.2.2-rc.1 or a later 0.2.x.
- Quotes come from public endpoints and may be delayed or missing; nothing here
  is investment advice.
- Academy article bodies are Chinese originals; the English UI translates
  interface copy only.
