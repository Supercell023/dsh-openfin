# dsh-openfin

English | [中文](README.md)

[![ci](https://github.com/Supercell023/dsh-openfin/actions/workflows/ci.yml/badge.svg)](https://github.com/Supercell023/dsh-openfin/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-black)](LICENSE)

> A finance dashboard and a plain-language finance library, installed into DeepSeek Harness as **one native page** — not an iframe, not an external link.

> **Community fork (v0.6.0, maintained by Supercell023) of [5777-wq/dsh-openfin](https://github.com/5777-wq/dsh-openfin)**: DSH 0.3.x support, a new `openfin_market` tool and `/openfin` command, plus interaction and security fixes. The original stays in the upstream repository.

![Markets](docs/screenshots/market.jpg)

## What it is

OpenFin puts two things on one DSH page:

- **Complete terminal (default tab)** — the **original OpenFinLens app** (MIT, vendored in `lens/` and shipped with the plugin), 1:1 rather than a subset: full-market heatmaps for 5,574 A-shares, Hong Kong, US and crypto (market cap / turnover / equal area, wheel zoom anchored at the cursor, legend as filter), the global event map and prediction markets, stock K-lines with RSI/MACD/KDJ/BOLL, fund profiles, risk quizzes and comparison, portfolio tracking, macro curves, industry chains, dragon-tiger lists, 13F and southbound flows, the ⌘K command palette, `#tab=` deep links, and the primary→fallback→cache degradation chain. It follows the host light/dark theme and keeps its state across tab switches.
- **Markets** — 11 global instruments (Shanghai, Shenzhen, ChiNext, Hang Seng, Nasdaq, S&P 500, Dow, COMEX gold, dollar index, BTC, ETH), a market-cap treemap of 96 A-share industry sectors, gainers/losers/turnover lists, and an Eastmoney news feed. Click any sector to expand its constituents underneath the heatmap.
- **Academy** — 25 plain-language finance articles (7 crisis replays, 13 asset explainers, concepts and cycles) with glossary cross-links, plus a 293-term finance glossary with a term of the day.
- **Floating HUD ("slacking mode")** — a small draggable quote card, inside the page or **always-on-top on the desktop**: pick the eleven built-in instruments or search any A-share/HK/US symbol (e.g. Kweichow Moutai), set opacity, idle fade, card title and size. Collapsed, it is a mascot chip showing the first instrument's change. A **boss key** hides everything instantly and brings it back.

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
npm pack                                  # writes dsh-openfin-0.6.0.tgz
dsh plugin --profile offtest add ./dsh-openfin-0.6.0.tgz
```

After installing, click **OpenFin** in the sidebar. Refresh the page; if the row does not appear, restart DSH once.

## Requirements

- DeepSeek Harness **≥ 0.2.2-rc.1 and < 0.4.0** (`engines.dsh` is declared). **0.6.0 is tested on 0.3.0-rc.2** (`dsh web`, isolated profile); 0.2.2-rc.1 was the upstream 0.5.0 baseline. The AI tool and `/openfin` command only appear on 0.3+ hosts that provide the `tools` / `commands` services; older hosts simply skip them.
- Network access to public quote endpoints (Eastmoney / Binance / OKX / CoinGecko — any one reachable).
- No API key, no login, no Python, no local build.
- The **desktop always-on-top window** additionally needs an Electron runtime (auto-detected from `$DSH_HOME/electron`, `DSH_OPENFIN_ELECTRON`, or `PATH`; the in-page card works without it).

## Data and privacy

- Quotes are fetched by the plugin's **Host half** inside the DSH process; the browser only talks to its own origin, so there is no CORS problem and no third-party origin in the page.
- Upstream feeds are requested with anonymous `GET`s. The plugin uploads nothing and reads none of your files or sessions; HUD settings are sent as JSON `POST`s to the plugin's own localhost route and stored in its own config file under `$DSH_HOME`.
- A snapshot is cached for 30 s (the page polls using the `refreshMs` the server returns). If one upstream fails, the rest is served with a "partial data" badge instead of failing the page.
- Articles and glossary ship with the plugin, derived from the MIT-licensed sibling projects [openfin-academy](https://github.com/5777-wq/openfin-academy) and [openfinlens](https://github.com/5777-wq/openfinlens). Attribution in [NOTICE.md](NOTICE.md).

## Performance

- **Work happens once**: the 293 glossary terms are built once (only the term of the day rotates, by local date), articles are reparsed only when their file changes, and the browser keeps the academy index, glossary and each article for the page lifetime — switching tabs no longer re-downloads and re-parses 242 KB.
- **The sector drawer is cached for 30 s**: reopening a board issues no upstream request, and one open is bounded to 5 s.
- **The floating HUD shares the dashboard's quotes cache**: built-in symbols no longer fetch on their own, and custom symbols load in parallel with them.
- **One upstream call has a 5.5 s total budget, retries included**: the old worst case (4 s timeout plus a 4 s retry) exceeded the 6 s snapshot part and could never be delivered. The crypto fallback chain has its own cache and a 2 s wait, so it cannot hold the index cards.
- **The client artifact is minified**: 222 KB → 143 KB (gzip 47 KB → 38 KB), parsed on every DSH page load.
- **Polling stops while the page is hidden** and resumes immediately on return; the terminal tab no longer polls the market snapshot it never shows.

## Interactions

| Where | What |
|---|---|
| Sidebar **OpenFin** | Opens the page |
| **Markets** tab | Live quote cards; click a sector to expand constituents; switch movers between gainers/losers/turnover; news opens in a new tab |
| **Academy** tab | Search, filter by section, open an article; green term links open a definition |
| **Glossary** tab | Term of the day plus 293 terms; clicking a card expands metaphor/number/pitfall |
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
runtime/electron-helper/  the desktop always-on-top window (standalone Electron process, no dependencies)
client/src/               page sources (React, bundled into one file)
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
- The **Terminal** tab is the original OpenFinLens app embedded same-origin, by design, so the feature set stays 1:1. Its storage keys (`gfd_*`, `ofl:*`) do not collide with the plugin's (`dsh-openfin:*`); the host light/dark theme is passed in, but canvas charts already open inside the terminal may need re-entering that view to repaint after a theme flip.
- Article bodies are Chinese originals; the English UI translates interface copy only.
- 0.6.0 verified on DSH 0.3.0-rc.2 (`dsh web` served from an isolated profile): page load, all four tabs, HUD settings, an end-to-end `/openfin` command run, and real registration + execution of `openfin_market` through the host tool registry (`ctx.tools.execute` with an AbortSignal). The desktop helper's Electron runtime was not re-tested in that environment; earlier releases were not re-tested.

## License

MIT. Third-party attribution and full license texts: [NOTICE.md](NOTICE.md) and [LICENSES/](LICENSES/).
