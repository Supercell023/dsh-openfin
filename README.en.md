# dsh-openfin

English | [中文](README.md)

[![ci](https://github.com/Supercell023/dsh-openfin/actions/workflows/ci.yml/badge.svg)](https://github.com/Supercell023/dsh-openfin/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-black)](LICENSE)

> A finance dashboard and a plain-language finance library, installed into DeepSeek Harness as **one native page** — not an iframe, not an external link.

> **Community fork (v0.8.0, maintained by Supercell023) of [5777-wq/dsh-openfin](https://github.com/5777-wq/dsh-openfin)**: DSH 0.3.x support, a new `openfin_market` tool and `/openfin` command, plus interaction and security fixes. 0.7.0 adds a **Personal** tab (watchlist, price alerts, paper portfolio, reading progress), global search, news topics/sentiment and a persistent snapshot cache; 0.8.0 adds an **Arena** tab embedding **OpenFin Arena**, a paper-trading arena with historical replay challenges, a paper account, an investor checkup and a quiz. The original stays in the upstream repository.

![Markets](docs/screenshots/market.jpg)

## What it is

OpenFin puts two things on one DSH page:

- **Complete terminal (default tab)** — the **original OpenFinLens app** (MIT, vendored in `lens/` and shipped with the plugin), 1:1 rather than a subset: full-market heatmaps for 5,574 A-shares, Hong Kong, US and crypto (market cap / turnover / equal area, wheel zoom anchored at the cursor, legend as filter), the global event map and prediction markets, stock K-lines with RSI/MACD/KDJ/BOLL, fund profiles, risk quizzes and comparison, portfolio tracking, macro curves, industry chains, dragon-tiger lists, 13F and southbound flows, the ⌘K command palette, `#tab=` deep links, and the primary→fallback→cache degradation chain. It follows the host light/dark theme and keeps its state across tab switches.
- **Markets** — 11 global instruments (Shanghai, Shenzhen, ChiNext, Hang Seng, Nasdaq, S&P 500, Dow, COMEX gold, dollar index, BTC, ETH), a market-cap treemap of 96 A-share industry sectors, gainers/losers/turnover lists, and an Eastmoney news feed. Click any sector to expand its constituents underneath the heatmap.
- **Academy** — 25 plain-language finance articles (7 crisis replays, 13 asset explainers, concepts and cycles) with glossary cross-links, plus a 293-term finance glossary with a term of the day.
- **Floating HUD ("slacking mode")** — a small draggable quote card, inside the page or **always-on-top on the desktop**: pick the eleven built-in instruments or search any A-share/HK/US symbol (e.g. Kweichow Moutai), set opacity, idle fade, card title and size. Collapsed, it is a mascot chip showing the first instrument's change. A **boss key** hides everything instantly and brings it back.
- **Personal** — one page for the watchlist (the same six slots as the HUD), above/below price alerts, a paper portfolio with live P&L, reading progress and bookmarks for academy articles and glossary terms, and JSON/CSV export.
- **Arena (OpenFin Arena)** — an embedded paper-trading arena: six historical replay challenges step day by day through real A-share daily bars (T+1, 100-share lots, fees/stamp duty, limit-up/down and suspension handling, limit/stop-loss/take-profit orders), plus a free paper account on live quotes, an investor checkup with a capability radar, a quiz, levels and badges. State is stored server-side in the plugin's state directory under `$DSH_HOME`.

The page is one row in the DSH sidebar that opens a full page. It follows the host theme (light, dark, or a community skin), locale (zh/en), and window width; motion only touches `transform`/`opacity` and respects `prefers-reduced-motion`.

| Academy | Glossary |
|---|---|
| ![Academy](docs/screenshots/academy.jpg) | ![Glossary](docs/screenshots/glossary.jpg) |

| Sector constituents | Article reader |
|---|---|
| ![Sector](docs/screenshots/sector.jpg) | ![Article](docs/screenshots/article.jpg) |

## Floating HUD ("slacking mode")

Open **OpenFin → the floating-window button (top right)**:

- **In-page card** — a draggable card over the DSH window, bottom-right by default; collapsed it becomes a 44 px mascot chip that expands on click. Opacity 20–100%, fade to an "idle opacity" after N seconds, full opacity on hover.
- **Desktop window** — a transparent **always-on-top** window outside the app, still visible when DSH is behind other windows; native window opacity, remembered position, close button to quit. It needs an Electron runtime on the machine (other DSH desktop plugins usually leave one in `$DSH_HOME/electron`; alternatively point `DSH_OPENFIN_ELECTRON` at one, or have `electron` on `PATH`).
- **Instruments** — choose from the eleven built-in quotes, or search any stock, fund or index by name/code (typing “茅台” finds Kweichow Moutai, “五粮液” another) and add it to the HUD; up to six in total, rendered in your selection order. Optional sparklines, a custom card title, and a one-click position reset.
- **Boss key** — default `Ctrl+Shift+H` (presets: `Alt+X`, `Ctrl+Alt+H`, `Ctrl+Shift+Space`, or off). One press hides the in-page card and the desktop window instantly; another press brings them back. The desktop window registers it **system-wide**, so it works while DSH is not focused; if the combination is already taken, the page still works and the desktop window follows within ~2 s through the Host fallback.

## Complete terminal

The **Terminal** tab is the original OpenFinLens app itself — the full ~22k-line native-JS product, not a rewritten subset:

- multi-market heatmaps: A-shares / Hong Kong / US / crypto, with market-cap, turnover and equal-area modes; wheel zoom, drag pan, legend colour buckets as filters
- events: global event map, prediction markets (probability trends, tier rings), dragon-tiger capital flows, 13F holdings, southbound flows
- assets: stock K-lines with technical indicators, multi-symbol comparison, fund profiles / risk quiz / holdings
- insights: US–China yield curves, cross-asset matrix, industry chains and concept boards, World Bank annual heatmap
- ⌘K / Ctrl+K command palette, `#tab=` deep links, primary→fallback→local-cache degradation

The plugin vendors the whole runtime into `lens/` (MIT; version and commit in `lens/SOURCES.json`), serves it from the Host, and embeds it full-bleed in the DSH page while syncing the host light/dark theme. Upgrading is one `npm run sync:lens`. The Markets/Academy/Glossary tabs and the floating HUD remain native DSH surfaces.

![Complete terminal](docs/screenshots/terminal.jpg)

| In-page card | Desktop always-on-top |
|---|---|
| ![HUD](docs/screenshots/hud-inline.jpg) | ![Desktop HUD](docs/screenshots/hud-desktop.png) |

| HUD settings |
|---|
| ![HUD settings](docs/screenshots/hud-settings.jpg) |

Settings are remembered and shared between both surfaces; quotes refresh every 30 s and pause while the page is hidden.

## Personal: watchlist, alerts, paper portfolio & reading

- **Watchlist (six slots, shared with the HUD)** — pick from the eleven built-ins or search any A-share, HK/US stock, fund or index by name/code. The Personal tab refreshes its quotes every 20 s; the star button adds or removes an instrument from the HUD watchlist.
- **Price alerts** — set an "above" or "below" threshold on a watchlist instrument. While the page is open it is evaluated every 20 s; a trigger raises a browser notification and an in-page toast and is appended to the alert log. A rule re-arms only after the price leaves the threshold, so it does not fire repeatedly. Notification permission is requested from the Personal tab.
- **Paper portfolio** — enter shares and cost; value, unrealized P&L and percentage follow the live quotes. Rows with missing quotes are flagged instead of being counted as zero. It is local bookkeeping only and never places orders.
- **Reading progress & bookmarks** — articles remember how far you read and your scroll position, and the Academy shows a "continue reading" card. Articles and glossary terms can be bookmarked; the glossary can be filtered by A–Z letter, category and bookmarks only.
- **News enhancements** — filter the feed by topic (policy / market / tech / company / global), with rule-based sentiment tags and a bullish/bearish count. These are keyword tallies, not investment advice.
- **Global search** — click the search button or press `Ctrl+K` to search instruments (remote search), sectors, academy articles and glossary terms at once. Instruments can be added to the watchlist in one click; sectors open the market heatmap at that sector; terms jump to the glossary entry.
- **Export** — download watchlist, alerts, portfolio and reading state as JSON, or export the paper portfolio as CSV (UTF-8 with BOM for Excel).

## Arena: OpenFin Arena

The **Arena** tab embeds **OpenFin Arena** (source in `arena/`, also runnable standalone). It shares one build with the plugin: when embedded it is served under `/dsh-openfin/arena/`, with the Host-side adapter `lib/arena.js` stripping the prefix, redirecting the bare entry to the trailing-slash form and containing static files inside the client root. Switching tabs keeps its state.

![Arena tab: a historical replay challenge running (market reveal and fill receipts)](docs/screenshots/arena-challenge.jpg)

- **Historical replay challenges** — six scenarios replay real daily bars day by day with only the data known that day; A-share rules apply (T+1, whole lots, fees, limit-up/down and suspensions, limit/stop-loss/take-profit orders, queueing).
- **Paper account** — trade live quotes freely, track positions and P&L, place and cancel pending orders, and run an "investor checkup" to see concentration and other risks.
- **Progression** — star ratings and XP per challenge, levels, badges, streaks, a mistake notebook and a finance quiz.
- **Entry** — **OpenFin → Arena** in the DSH sidebar; the tab's toolbar reloads the frame or opens it in a new tab.
- **Where data lives** — server-side JSON under the plugin state directory (`$DSH_HOME/.../arena`), not browser storage. The arena uses the same quote-fetching logic as the standalone app and needs no extra port.

## Market data for the AI (DSH 0.3+)

Through optional DSH services the plugin registers two extra entry points (skipped when the service is absent, so the page keeps working):

- **Tool `openfin_market`** — when a conversation asks how markets are doing, the model can read the **same cached snapshot** as the dashboard: the 11 global quotes, A-share sector breadth, top movers and news headlines. Arguments: `sections` (any subset of `quotes` / `breadth` / `movers` / `news`, default all) and `limit` (1–10, default 3, applied to mover lists and news). Read-only, never places orders; results carry `asOf` / `stale` / `parts`.
- **Slash command `/openfin`** — `/openfin [all|quotes|breadth|movers|news] [1-10]` renders a Chinese Markdown summary straight to the UI without entering the model context, e.g. `/openfin movers 5`.

## Install

> This fork is **not in the plugin market and not published to npm**; install it from GitHub as shown below. The upstream release (0.5.x / DSH 0.2.x) is on the [market page](https://awesome-dsh-plugin.com/p/5777-wq/dsh-openfin/).

**Desktop:** open **Plugins → + Install** and paste

```text
github:Supercell023/dsh-openfin
```

**`dsh web` / CLI:**

```sh
dsh plugin --profile web add github:Supercell023/dsh-openfin
```

Replace `web` with the profile you actually use.

**From a local checkout (development):**

```sh
npm install && npm run build && npm test
npm run build:arena                       # needs `cd arena && npm install` once
npm pack                                  # writes dsh-openfin-0.8.0.tgz
dsh plugin --profile offtest add ./dsh-openfin-0.8.0.tgz
```

After installing, click **OpenFin** in the sidebar. Refresh the page; if the row does not appear, restart DSH once.

## Requirements

- DeepSeek Harness **≥ 0.2.2-rc.1 and < 0.4.0** (`engines.dsh` is declared). **0.7.0 was tested on 0.3.0-rc.2** (`dsh web`, isolated profile); 0.8.0's embedded Arena tab was verified end-to-end in a real browser on 0.3.0-rc.1 (isolated profile, `dsh web`, installed from the packed tarball): six tabs, the Arena tab, starting the "Lehman moment" challenge, advancing a trading day with a real-bar fill and market reveal, and the quiz page all loaded while `/dsh-openfin/arena/api/*` returned 200; the Host adapter also has unit tests (redirect, prefix stripping, static containment, path traversal) and plugin wiring tests. The AI tool and `/openfin` command only appear on 0.3+ hosts that provide the `tools` / `commands` services; older hosts simply skip them.
- Node.js **≥ 22** (`engines.node` is declared; needed for building/testing only — the committed artifact needs no build).
- Network access to public quote endpoints (Eastmoney / Binance / OKX / CoinGecko — any one reachable).
- No API key, no login, no Python, no local build.
- The **desktop always-on-top window** additionally needs an Electron runtime (auto-detected from `$DSH_HOME/electron`, `DSH_OPENFIN_ELECTRON`, or `PATH`; the in-page card works without it).

## Data and privacy

- Quotes are fetched by the plugin's **Host half** inside the DSH process; the browser only talks to its own origin, so there is no CORS problem and no third-party origin in the page.
- Upstream feeds are requested with anonymous `GET`s. The plugin uploads nothing and reads none of your files or sessions; HUD settings are sent as JSON `POST`s to the plugin's own localhost route and stored in its own config file under `$DSH_HOME`.
- A snapshot is cached for 30 s (the page polls using the `refreshMs` the server returns). If one upstream fails, the rest is served with a "partial data" badge instead of failing the page.
- The snapshot is also persisted best-effort to `$DSH_HOME/dsh-openfin/snapshot-cache.json` (kept up to 24 h), so a restart during an upstream outage can still paint the last good data. It is a local cache and is never uploaded.
- Watchlist, alert rules and log, paper portfolio, reading progress and bookmarks live **only in browser `localStorage`** (keys `dsh-openfin:personal`, `dsh-openfin:hud`) and are never sent to the Host or third parties; switching browsers or clearing site data loses them. The HUD watchlist positions are still mirrored to the HUD config under `$DSH_HOME/dsh-openfin/`.
- Articles and glossary ship with the plugin, derived from the MIT-licensed sibling projects [openfin-academy](https://github.com/5777-wq/openfin-academy) and [openfinlens](https://github.com/5777-wq/openfinlens). Attribution in [NOTICE.md](NOTICE.md).

## Performance

- **Work happens once**: the 293 glossary terms are built once (only the term of the day rotates, by local date), articles are reparsed only when their file changes, and the browser keeps the academy index, glossary and each article for the page lifetime — switching tabs no longer re-downloads and re-parses 242 KB.
- **The sector drawer is cached for 30 s**: reopening a board issues no upstream request, and one open is bounded to 5 s.
- **The floating HUD shares the dashboard's quotes cache**: built-in symbols no longer fetch on their own, and custom symbols load in parallel with them.
- **One upstream call has a 5.5 s total budget, retries included**: the old worst case (4 s timeout plus a 4 s retry) exceeded the 6 s snapshot part and could never be delivered. The crypto fallback chain has its own cache and a 2 s wait, so it cannot hold the index cards.
- **The client artifact is minified**: a single `client/client.js` (about 212 KB, roughly 55 KB gzipped), parsed on every DSH page load.
- **Polling stops while the page is hidden** and resumes immediately on return; the terminal tab no longer polls the market snapshot it never shows.

## Interactions

| Where | What |
|---|---|
| Sidebar **OpenFin** | Opens the page |
| **Markets** tab | Live quote cards; click a sector to expand constituents; switch movers between gainers/losers/turnover; news opens in a new tab |
| **Academy** tab | Search, filter by section, open an article; green term links open a definition |
| **Glossary** tab | Term of the day plus 293 terms; clicking a card expands metaphor/number/pitfall |
| **Personal** tab | Watchlist quotes, price alerts, paper portfolio, alert log, JSON/CSV export |
| Search button / `Ctrl+K` | Search instruments, sectors, articles, terms; add to watchlist or jump to the item |
| Article view | Automatic progress and scroll memory, continue reading, bookmark |
| Glossary | A–Z letter index, category filter, bookmarks only |
| Refresh button (top right) | Fetches a snapshot immediately (polling continues) |
| `Ctrl+Shift+H` | Hide / restore the floating HUD instantly (boss key) |

## Development

```sh
npm install
npm run build        # emits the single-file ModuleLoader artifact at client/client.js
npm run check        # manifest, patch, locales, icon, artifact, generated data, terminal
node --test "tests/**/*.test.mjs"
npm run sync:lens    # re-vendor the complete terminal from ../openfin/openfinlens
```

Regenerate the bundled content from the sibling repositories:

```sh
node scripts/sync-academy.mjs --academy ../openfin-academy --openfinlens ../openfinlens
```

Layout:

```text
index.js                  Host half entry (registers /dsh-openfin routes)
lib/                      quote fetching, caching, snapshot assembly, academy data, HUD manager, HTTP routes
lib/persist.js            best-effort snapshot cache persistence (24 h expiry)
runtime/electron-helper/  the desktop always-on-top window (standalone Electron process, no dependencies)
client/src/               page sources (React, bundled into one file)
client/src/personal-core.js  pure logic/validation for watchlist, alerts, portfolio and reading (unit-tested)
client/src/personal.js    localStorage personal-data store and exports
client/src/news-topics.js rule-based news topic and sentiment classification
client/client.js          committed build artifact (no build needed at install time)
lens/                     the complete OpenFinLens terminal (original MIT app, generated by sync:lens)
data/                     article index, 25 article bodies, 293 glossary terms (generated)
locale/                   zh/en dictionaries (also read by the plugin manager)
docs/SPEC.md              interface and module contracts
```

## Known limits

- Quotes are an aggregation of public endpoints and may be late or missing; the page says so, and nothing here is investment advice.
- The desktop window is unavailable without an Electron runtime (the reason is shown in settings); the in-page card is unaffected.
- The desktop window is always-on-top and does not steal focus or block other apps' clicks; lower the opacity or close it if you want it out of the way.
- Custom instruments depend on eastmoney's public search/quote endpoints; a suspended or missing symbol leaves that row blank while the others keep rendering.
- The watchlist holds at most six instruments (shared with the HUD) and is separate from the eleven built-in dashboard quotes. Local records are lost when switching devices or clearing browser data.
- Price alerts are evaluated every 20 s only while the DSH page is open and visible; they do not fire while DSH is closed, the machine sleeps, or the browser suspends the tab (there is no background Host process for alerts). Browser notifications need permission; without it the in-page toast and alert log still work.
- The paper portfolio is a local estimate from current quotes; it ignores splits/dividends, FX conversion, fees and taxes. It is for tracking only, not investment advice or real trading.
- News topics and sentiment come from local keyword rules and can misclassify; no model or external sentiment service is involved.
- The **Terminal** tab is the original OpenFinLens app embedded same-origin, by design, so the feature set stays 1:1. Its storage keys (`gfd_*`, `ofl:*`) do not collide with the plugin's (`dsh-openfin:*`); the host light/dark theme is passed in, but canvas charts already open inside the terminal may need re-entering that view to repaint after a theme flip.
- Article bodies are Chinese originals; the English UI translates interface copy only.
- 0.7.0 verified on DSH 0.3.0-rc.2 (`dsh web` served from an isolated profile): page load, all five tabs (including Personal), global search, HUD settings, an end-to-end `/openfin` command run, and real registration + execution of `openfin_market` through the host tool registry (`ctx.tools.execute` with an AbortSignal). The desktop helper's Electron runtime was not re-tested in that environment; earlier releases were not re-tested.

## License

MIT. Third-party attribution and full license texts: [NOTICE.md](NOTICE.md) and [LICENSES/](LICENSES/).
