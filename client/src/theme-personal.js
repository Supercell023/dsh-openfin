/**
 * Styles for the OpenFin 0.7 personal layer: global search, watchlist,
 * price alerts, paper portfolio, reading progress/bookmarks, glossary A–Z
 * index and news topic/sentiment tags.
 *
 * Injected on top of `CSS + HUD_CSS`; all selectors live inside `.of-page`
 * (the search dialog is rendered inside the page) or `.of-hud-layer`.
 * Colours only use the theme variables declared by `theme.js` / `theme-hud.js`.
 */
export const PERSONAL_CSS = String.raw`
/* ------------------------------------------------------- shared controls */
.of-chip-btn {
  appearance: none;
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  padding: 5px 10px; border-radius: 99px;
  border: 0.5px solid var(--of-border);
  background: var(--of-surface); color: var(--of-text-2);
  font: inherit; font-size: 11px; line-height: 1.25; white-space: nowrap;
  cursor: pointer;
  transition: color 0.16s var(--of-ease), background-color 0.16s var(--of-ease),
              border-color 0.16s var(--of-ease), transform 0.12s var(--of-ease);
}
.of-chip-btn:hover { color: var(--of-text); background: var(--of-surface-2); border-color: var(--of-border-strong); }
.of-chip-btn:active { transform: scale(0.97); }
.of-chip-btn[aria-pressed="true"], .of-chip-btn[data-tone="brand"] {
  color: var(--of-brand);
  border-color: color-mix(in srgb, var(--of-brand) 36%, transparent);
  background: color-mix(in srgb, var(--of-brand) 9%, transparent);
}
.of-chip-btn:disabled { opacity: 0.45; cursor: default; }
.of-chip-btn.of-chip-primary {
  background: var(--of-brand); border-color: transparent; color: #fff; font-weight: 550;
  padding: 8px 15px; font-size: 12px;
}
.of-chip-btn.of-chip-primary:hover { background: var(--of-brand-deep); color: #fff; }

.of-input {
  display: block; width: 100%;
  padding: 8px 10px; border-radius: 9px;
  border: 0.5px solid var(--of-border);
  background: var(--of-surface); color: var(--of-text);
  font: inherit; font-size: 12.5px; outline: none;
  transition: border-color 0.16s var(--of-ease), box-shadow 0.16s var(--of-ease);
}
.of-input::placeholder { color: var(--of-text-2); }
.of-input:focus {
  border-color: color-mix(in srgb, var(--of-brand) 55%, var(--of-border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--of-brand) 12%, transparent);
}
.of-mini-btn {
  appearance: none; flex: none;
  display: inline-grid; place-items: center;
  width: 24px; height: 24px; padding: 0; border-radius: 7px;
  border: 0.5px solid transparent; background: transparent;
  color: var(--of-text-2); font: inherit; font-size: 14px; line-height: 1;
  cursor: pointer;
  transition: color 0.16s var(--of-ease), background-color 0.16s var(--of-ease);
}
.of-mini-btn:hover { color: var(--of-text); background: var(--of-surface-2); border-color: var(--of-border); }
.of-mini-btn:disabled { opacity: 0.35; cursor: default; }

/* ------------------------------------------------------------ search modal */
.of-search-backdrop {
  position: fixed; inset: 0; z-index: 80;
  display: flex; align-items: flex-start; justify-content: center;
  padding: 7vh 16px 24px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #000) 26%, transparent);
  backdrop-filter: blur(3px);
  overflow-y: auto;
  animation: of-fade-in 0.18s var(--of-ease) both;
}
.of-search-dialog {
  width: min(680px, 100%);
  display: flex; flex-direction: column;
  max-height: 80vh;
  background: var(--of-surface);
  border: 1px solid var(--of-border-strong);
  border-radius: 16px;
  box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.55);
  overflow: hidden;
  animation: of-fade-up 0.22s var(--of-ease) both;
}
.of-search-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px 6px; }
.of-search-title { margin: 0; flex: 1; font-size: 14px; font-weight: 600; letter-spacing: -0.005em; }
.of-search-input-row { padding: 6px 16px 10px; }
.of-search-dialog .of-input.of-search-input {
  width: 100%; padding: 10px 12px;
  font-size: 13px; border-radius: 10px;
  color: var(--of-text);
}
.of-search-hint { padding: 6px 18px 16px; }
.of-search-results { overflow-y: auto; padding: 0 12px 14px; }
.of-search-group { margin-top: 6px; }
.of-search-group-title {
  margin: 8px 6px 4px; font-size: 10px; font-weight: 600;
  letter-spacing: 0.07em; text-transform: uppercase; color: var(--of-text-2);
}
.of-search-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1px; }
.of-search-item {
  appearance: none; width: 100%; display: flex; align-items: center; gap: 10px;
  padding: 8px 9px; border: 0; border-radius: 8px;
  background: transparent; color: inherit; font: inherit; text-align: left;
  cursor: pointer;
  transition: background-color 0.14s var(--of-ease);
}
.of-search-item:hover, .of-search-item:focus-visible { background: var(--of-surface-2); }
.of-search-item-title {
  flex: 1; min-width: 0; font-size: 12.5px; font-weight: 550;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.of-search-item-meta { font-size: 10.5px; color: var(--of-text-2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.of-search-item-tag {
  font-size: 10px; color: var(--of-brand); white-space: nowrap;
  padding: 1px 6px; border-radius: 5px;
  background: color-mix(in srgb, var(--of-brand) 8%, transparent);
}

/* ------------------------------------------------------------ personal tab */
.of-personal { display: flex; flex-direction: column; gap: 14px; }
.of-personal-top { min-height: 20px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.of-personal-stamp { margin-left: auto; font-size: 10.5px; color: var(--of-text-2); font-variant-numeric: tabular-nums; }
.of-personal-head { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
.of-personal-muted { margin: 6px 0 0; font-size: 11.5px; color: var(--of-text-2); line-height: 1.55; }
.of-personal-error { margin: 6px 0 0; font-size: 11.5px; color: var(--of-up); line-height: 1.5; }
.of-personal-label {
  display: inline-flex; flex-direction: column; gap: 4px;
  font-size: 11px; color: var(--of-text-2); min-width: 0;
}
.of-personal-actions { display: flex; flex-wrap: wrap; gap: 8px; }

.of-watch-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(172px, 1fr)); gap: 8px; }
.of-watch-item {
  display: flex; align-items: center; gap: 6px;
  padding: 9px 8px 9px 12px; border-radius: 11px;
  background: var(--of-surface-2); border: 0.5px solid var(--of-border);
}
.of-watch-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.of-watch-name { font-size: 11.5px; color: var(--of-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.of-watch-price { font-size: 14px; font-weight: 620; font-variant-numeric: tabular-nums; }
.of-watch-pct { font-size: 10.5px; font-variant-numeric: tabular-nums; }
.of-watch-builtins { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
.of-watch-search { display: flex; flex-direction: column; gap: 5px; margin-top: 10px; }
.of-watch-results { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-height: 190px; overflow-y: auto; }
.of-result-btn {
  appearance: none; width: 100%; display: flex; align-items: center; gap: 8px;
  padding: 7px 8px; border: 0; border-radius: 8px;
  background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
.of-result-btn:hover { background: var(--of-surface-2); }
.of-result-name { flex: 1; min-width: 0; font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.of-result-code { font-size: 10.5px; color: var(--of-text-2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.of-result-add { font-size: 10.5px; color: var(--of-brand); white-space: nowrap; }

.of-perm-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.of-personal-form { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; margin: 6px 0 4px; }
.of-personal-form > label { flex: 1 1 112px; min-width: 100px; }
.of-personal-form > button { flex: none; }
.of-personal-form select.of-input { appearance: auto; }
.of-personal-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; }
.of-alert-row { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-top: 0.5px solid var(--of-border); }
.of-alert-main { flex: 1; min-width: 0; font-size: 12px; line-height: 1.55; }
.of-log-row { padding: 4px 0; font-size: 11px; color: var(--of-text-2); line-height: 1.5; }
.of-personal-details { margin-top: 8px; }
.of-personal-details > summary { cursor: pointer; font-size: 11.5px; color: var(--of-text-2); padding: 3px 0; }

.of-portfolio-summary {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px;
  padding: 11px 13px; margin-bottom: 10px;
  border-radius: 11px; background: var(--of-surface-2); border: 0.5px solid var(--of-border);
}
.of-portfolio-summary > div { min-width: 0; }
.of-portfolio-summary strong { display: block; margin-top: 2px; font-size: 14.5px; font-variant-numeric: tabular-nums; }
.of-table-wrap { margin-top: 6px; overflow-x: auto; }
.of-personal-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.of-personal-table th, .of-personal-table td {
  padding: 7px 6px; text-align: left; white-space: nowrap;
  border-bottom: 0.5px solid var(--of-border); font-variant-numeric: tabular-nums;
}
.of-personal-table th { font-size: 10px; font-weight: 500; color: var(--of-text-2); }
.of-personal-table td:last-child, .of-personal-table th:last-child { width: 28px; text-align: right; }

/* ------------------------------------------------------------ glossary A–Z */
.of-gloss-filters {
  display: flex; flex-direction: column; gap: 7px;
  padding: 11px 13px; border-radius: 12px;
  background: var(--of-surface-2); border: 0.5px solid var(--of-border);
}
.of-gloss-filter-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.of-gloss-filter-label {
  min-width: 56px; font-size: 9.5px; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--of-text-2);
}
.of-letter-index { display: flex; flex-wrap: wrap; gap: 3px; }
.of-letter-btn {
  appearance: none; width: 23px; height: 23px; padding: 0;
  display: inline-grid; place-items: center;
  border: 0.5px solid transparent; border-radius: 6px;
  background: transparent; color: var(--of-text-2);
  font: inherit; font-size: 10.5px; line-height: 1; cursor: pointer;
  transition: color 0.14s var(--of-ease), background-color 0.14s var(--of-ease);
}
.of-letter-btn:hover { color: var(--of-text); background: var(--of-surface); }
.of-letter-btn[aria-pressed="true"] {
  color: var(--of-brand); background: color-mix(in srgb, var(--of-brand) 12%, transparent);
  border-color: color-mix(in srgb, var(--of-brand) 34%, transparent);
}
.of-letter-btn:disabled { opacity: 0.28; cursor: default; background: transparent; }
.of-gloss-bookmark-filter { align-self: flex-start; }
.of-gcard-bookmark {
  appearance: none; margin-left: auto; flex: none;
  width: 24px; height: 24px; padding: 0; display: inline-grid; place-items: center;
  border: 0; border-radius: 6px; background: transparent;
  color: var(--of-text-2); font: inherit; font-size: 14px; line-height: 1; cursor: pointer;
}
.of-gcard-bookmark:hover { background: var(--of-surface-2); color: var(--of-text); }
.of-gcard-bookmark[data-on="true"] { color: var(--of-gold); }

/* ------------------------------------------------------------- academy */
.of-academy-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.of-continue {
  appearance: none; display: flex; flex-direction: column; gap: 3px;
  width: 100%; text-align: left; padding: 12px 15px;
  border: 0.5px solid var(--of-border); border-radius: 12px;
  background:
    linear-gradient(100deg, color-mix(in srgb, var(--of-brand) 8%, transparent), transparent 60%),
    var(--of-surface);
  color: inherit; font: inherit; cursor: pointer;
  transition: border-color 0.18s var(--of-ease), box-shadow 0.22s var(--of-ease);
}
.of-continue:hover { border-color: var(--of-border-strong); box-shadow: 0 10px 28px -22px rgba(0, 0, 0, 0.6); }
.of-continue-kicker { font-size: 9.5px; letter-spacing: 0.07em; text-transform: uppercase; color: var(--of-brand); }
.of-continue-title { font-size: 13.5px; font-weight: 600; line-height: 1.45; }
.of-continue-meta { font-size: 10.5px; color: var(--of-text-2); }
.of-continue-bar { display: block; height: 3px; margin-top: 5px; border-radius: 99px; background: var(--of-surface-2); overflow: hidden; }
.of-continue-bar > span { display: block; height: 100%; border-radius: 99px; background: var(--of-brand); }

.of-acard-wrap { position: relative; display: flex; min-width: 0; }
.of-acard-wrap > .of-acard { flex: 1; width: 100%; padding-right: 42px; }
.of-acard-bookmark {
  appearance: none; position: absolute; top: 12px; right: 12px; z-index: 1;
  width: 26px; height: 26px; padding: 0; display: inline-grid; place-items: center;
  border: 0; border-radius: 7px; background: transparent;
  color: var(--of-text-2); font: inherit; font-size: 15px; line-height: 1; cursor: pointer;
}
.of-acard-bookmark:hover { background: var(--of-surface-2); color: var(--of-text); }
.of-acard-bookmark[data-on="true"] { color: var(--of-gold); }
.of-acard-progress { display: block; height: 3px; margin-top: 4px; border-radius: 99px; background: var(--of-surface-2); overflow: hidden; }
.of-acard-progress > span { display: block; height: 100%; border-radius: 99px; background: var(--of-brand); }
.of-acard-progress-label, .of-acard-read { font-size: 10px; color: var(--of-brand); font-variant-numeric: tabular-nums; }

.of-read-progress { height: 3px; margin: 14px 0 2px; border-radius: 99px; background: color-mix(in srgb, var(--of-text) 8%, transparent); overflow: hidden; }
.of-read-progress > span { display: block; height: 100%; border-radius: 99px; background: var(--of-brand); transition: width 0.25s var(--of-ease-out); }
.of-article-bookmark {
  appearance: none; display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 9px; border-radius: 99px;
  border: 0.5px solid var(--of-border); background: transparent;
  color: var(--of-text-2); font: inherit; font-size: 10.5px; line-height: 1.4; cursor: pointer;
  transition: color 0.16s var(--of-ease), border-color 0.16s var(--of-ease), background-color 0.16s var(--of-ease);
}
.of-article-bookmark:hover { color: var(--of-text); background: var(--of-surface-2); }
.of-article-bookmark[data-on="true"] { color: var(--of-brand); border-color: color-mix(in srgb, var(--of-brand) 36%, transparent); }

/* --------------------------------------------------------------- news */
.of-news-digest { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; padding: 3px 0 8px; }
.of-news-sentiment {
  display: inline-flex; align-items: center; gap: 3px;
  padding: 2px 7px; border-radius: 99px;
  font-size: 10px; font-weight: 550; line-height: 1.4; white-space: nowrap;
  background: var(--of-surface-2); color: var(--of-text-2);
}
.of-news-sentiment.is-positive { color: var(--of-up); background: color-mix(in srgb, var(--of-up) 10%, transparent); }
.of-news-sentiment.is-negative { color: var(--of-down); background: color-mix(in srgb, var(--of-down) 10%, transparent); }
.of-news-sentiment.is-neutral { color: var(--of-text-2); }
.of-news-digest-note { margin-left: auto; font-size: 9.5px; color: var(--of-text-2); }
.of-news-topics { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 0 7px; }
.of-news-topics .of-chip-btn { padding: 3px 8px; font-size: 10px; }
.of-news-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-top: 4px; }
.of-news-tag {
  display: inline-flex; align-items: center;
  padding: 1px 6px; border-radius: 5px;
  background: color-mix(in srgb, var(--of-brand) 9%, transparent);
  color: var(--of-brand); font-size: 9.5px; font-weight: 500; line-height: 1.5; white-space: nowrap;
}
.of-news-title:has(.of-news-tags) { display: block; -webkit-line-clamp: unset; overflow: visible; }

/* ------------------------------------------------------ HUD alert toast */
.of-hud-toast {
  appearance: none; pointer-events: auto; cursor: pointer;
  position: fixed; left: 50%; bottom: 22px; z-index: 6;
  transform: translateX(-50%);
  display: flex; flex-direction: column; gap: 3px;
  max-width: min(360px, calc(100vw - 28px)); min-width: 230px;
  padding: 10px 14px 11px; text-align: left;
  border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.13);
  background: #0e161b; color: #f2f7f6;
  box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.65);
  font: inherit;
  animation: of-toast-in 0.26s var(--of-ease) both;
}
.of-hud-toast-kicker { font-size: 9.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--of-gold); font-weight: 600; }
.of-hud-toast-body { font-size: 12px; line-height: 1.5; color: #f2f7f6; }
@keyframes of-toast-in {
  from { opacity: 0; transform: translate(-50%, 10px) scale(0.97); }
  to { opacity: 1; transform: translate(-50%, 0) scale(1); }
}

@media (max-width: 720px) {
  .of-portfolio-summary { grid-template-columns: 1fr; }
  .of-personal-head { flex-direction: column; gap: 4px; }
  .of-search-backdrop { padding-top: 3vh; }
  .of-search-dialog { max-height: 88vh; }
}
@media (prefers-reduced-motion: reduce) {
  .of-search-backdrop, .of-search-dialog, .of-hud-toast { animation: none; }
}
`
