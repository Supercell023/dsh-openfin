/* dsh-openfin 0.7.0 — built by scripts/build-client.mjs. Do not edit. */
window.__ModuleLoader__.load({
  id: "dsh-openfin",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
var po=Object.defineProperty;var Ca=Object.getOwnPropertyDescriptor;var za=Object.getOwnPropertyNames;var La=Object.prototype.hasOwnProperty;var Ta=(e,t)=>{for(var o in t)po(e,o,{get:t[o],enumerable:!0})},Ma=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of za(t))!La.call(e,a)&&a!==o&&po(e,a,{get:()=>t[a],enumerable:!(r=Ca(t,a))||r.enumerable});return e};var Pa=e=>Ma(po({},"__esModule",{value:!0}),e);var rs={};Ta(rs,{apply:()=>os,inject:()=>Qn,name:()=>Yn});module.exports=Pa(rs);var w=require("react");var st=require("react"),Bo="/dsh-openfin/api";async function ht(e,t={}){let o=await fetch(Bo+e,{signal:t.signal,cache:t.cache??"no-store",headers:{accept:"application/json"}}),r;try{r=await o.json()}catch{r=void 0}if(!o.ok){let a=r&&typeof r.error=="string"?r.error:`HTTP ${o.status}`;throw new Error(a)}if(r===void 0)throw new Error("响应不是 JSON");return r}var jo=e=>ht("/snapshot",{signal:e}),uo=new Map;function mo(e){let t=uo.get(e);if(t!==void 0)return t;let o=ht(e,{cache:"default"}).catch(r=>{throw uo.delete(e),r});return uo.set(e,o),o}var Uo=(e,t)=>ht("/sector?code="+encodeURIComponent(e),{signal:t}),Ht=()=>mo("/academy"),Ko=e=>mo("/academy/article?id="+encodeURIComponent(e)),gt=()=>mo("/glossary");async function Oa(e,t,o={}){let r=await fetch(Bo+e,{method:"POST",signal:o.signal,keepalive:o.keepalive===!0,headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(t)}),a;try{a=await r.json()}catch{a=void 0}if(!r.ok){let n=a&&typeof a.error=="string"?a.error:`HTTP ${r.status}`;throw new Error(n)}return a}var Dt=e=>ht("/hud",{signal:e}),it=(e,t,o={})=>Oa("/hud",e,{signal:t,keepalive:o.keepalive===!0});async function bt(e,t){let o=String(e??"").trim();return o===""?{query:"",results:[]}:ht("/hud/search?q="+encodeURIComponent(o)+"&limit=8",{signal:t})}async function xt(e,t){let o=Array.isArray(e)?e.join(","):String(e??"");return ht("/hud/quotes?ids="+encodeURIComponent(o),{signal:t})}function He(e,t=[]){let[o,r]=(0,st.useState)({loading:!0,data:null,error:null}),[a,n]=(0,st.useState)(0),i=(0,st.useRef)(e);return i.current=e,(0,st.useEffect)(()=>{let s=new AbortController,l=!0;return r(f=>({loading:!0,data:f.data,error:null})),i.current(s.signal).then(f=>{l&&r({loading:!1,data:f,error:null})},f=>{!l||f&&f.name==="AbortError"||r(h=>({loading:!1,data:h.data,error:f&&f.message||String(f)}))}),()=>{l=!1,s.abort()}},[...t,a]),{...o,reload:()=>n(s=>s+1)}}var $o=String.raw`
.of-page {
  --of-brand: #96692b;
  --of-brand-deep: #6a4a15;
  --of-gold: #c79a3a;
  --of-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
  --of-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --of-up: var(--dsw-alias-state-error-primary, #d93a3a);
  --of-down: var(--dsw-alias-state-success-primary, #1f9d63);
  --of-flat: var(--dsw-alias-label-secondary, #6b7280);
  --of-border: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.09));
  --of-border-strong: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.16));
  --of-surface: var(--dsw-alias-bg-layer-1, #fff);
  --of-surface-2: var(--dsw-alias-bg-layer-2, #f5f5f4);
  --of-text: var(--dsw-alias-label-primary, #1b1b1b);
  --of-text-2: var(--dsw-alias-label-secondary, #6b7280);
  --of-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: var(--dsw-alias-bg-base, #faf9f7);
  color: var(--of-text);
  font: inherit;
  -webkit-font-smoothing: antialiased;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--of-text) 18%, transparent) transparent;
}
.of-page[data-view="terminal"] { overflow: hidden; }
.of-page[data-view="terminal"] .of-inner {
  display: flex; flex-direction: column;
  height: 100%;
  max-width: none;
  padding: calc(18px + var(--dsh-frame-top-clearance, 0px)) clamp(10px, 1.4vw, 22px) 12px;
}
.of-page[data-view="terminal"] .of-head { flex: none; margin-bottom: 12px; }
.of-page[data-view="terminal"] main { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.of-terminal-holder { display: none; flex: 1 1 auto; min-height: 0; flex-direction: column; }
.of-terminal-holder[data-active="true"] { display: flex; }
.of-terminal { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; position: relative; }
.of-terminal-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; min-height: 30px; font-size: 11.5px; color: var(--of-text-2); }
.of-terminal-title { font-size: 12.5px; font-weight: 600; color: var(--of-text); white-space: nowrap; }
.of-terminal-hint { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.of-terminal-frame {
  flex: 1 1 auto; min-height: 0; width: 100%;
  border: 0; border-radius: 12px; background: #fff; color-scheme: normal;
  box-shadow: 0 14px 40px -32px rgba(0, 0, 0, 0.6);
}
.of-terminal-veil {
  position: absolute; inset: 38px 0 0; display: grid; place-items: center;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, #faf9f7) 72%, transparent);
  backdrop-filter: blur(2px); border-radius: 12px; z-index: 2;
}
.of-terminal-veil-card {
  display: flex; flex-direction: column; gap: 6px; align-items: center;
  padding: 16px 22px; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1, #fff); border: 0.5px solid var(--of-border);
  box-shadow: 0 18px 44px -30px rgba(0, 0, 0, 0.5); text-align: center;
}
.of-terminal-veil-title { font-size: 12.5px; font-weight: 600; color: var(--of-text); }
.of-terminal-veil-hint { font-size: 11px; color: var(--of-text-2); max-width: 46ch; }

.of-page[data-direction="intl"] {
  --of-up: var(--dsw-alias-state-success-primary, #1f9d63);
  --of-down: var(--dsw-alias-state-error-primary, #d93a3a);
}
.of-page *,
.of-page *::before,
.of-page *::after { box-sizing: border-box; }
.of-page ::selection { background: color-mix(in srgb, var(--of-brand) 24%, transparent); }
.of-page ::-webkit-scrollbar { width: 10px; height: 10px; }
.of-page ::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--of-text) 16%, transparent);
  border: 3px solid transparent;
  border-radius: 99px;
  background-clip: content-box;
}
.of-page ::-webkit-scrollbar-thumb:hover { background-color: color-mix(in srgb, var(--of-text) 28%, transparent); }
.of-page :focus-visible { outline: 2px solid var(--of-brand); outline-offset: 2px; border-radius: 6px; }

.of-inner {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: calc(26px + var(--dsh-frame-top-clearance, 0px)) clamp(16px, 3.4vw, 40px) 72px;
}

/* ---------------------------------------------------------------- head */
.of-head { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
.of-mark {
  flex: none;
  width: 40px; height: 40px;
  border-radius: 12px;
  display: grid; place-items: center;
  background: linear-gradient(148deg, #35474c 0%, #24343a 58%, #1b282d 100%);
  box-shadow: 0 8px 20px -12px color-mix(in srgb, var(--of-brand-deep) 90%, transparent),
              inset 0 1px 0 rgba(255, 255, 255, 0.22);
  color: #e3c184;
}
.of-titles { flex: 1; min-width: 0; }
.of-title { margin: 0; font-size: 22px; line-height: 1.2; font-weight: 650; letter-spacing: -0.015em; }
.of-sub { margin-top: 3px; font-size: 12.5px; color: var(--of-text-2); }
.of-head-actions { display: flex; align-items: center; gap: 10px; }

/* ---------------------------------------------------------------- tabs */
.of-tabs {
  display: inline-flex; align-items: center; gap: 2px;
  padding: 3px;
  border: 0.5px solid var(--of-border);
  border-radius: 11px;
  background: var(--of-surface-2);
}
.of-tab {
  appearance: none; border: 0; background: transparent; color: var(--of-text-2);
  font: inherit; font-size: 12.5px; line-height: 1; font-weight: 500;
  padding: 7px 13px; border-radius: 8px; cursor: pointer;
  transition: color 0.18s var(--of-ease), background-color 0.18s var(--of-ease), box-shadow 0.22s var(--of-ease);
  white-space: nowrap;
}
.of-tab:hover { color: var(--of-text); }
.of-tab[aria-selected="true"] {
  color: var(--of-text);
  background: var(--of-surface);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.07), 0 0 0 0.5px var(--of-border);
}
.of-tab:active { transform: scale(0.98); }

/* ------------------------------------------------------------- buttons */
.of-btn {
  appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: 0.5px solid var(--of-border); background: var(--of-surface); color: var(--of-text);
  font: inherit; font-size: 12.5px; font-weight: 500; line-height: 1;
  padding: 8px 12px; border-radius: 9px; cursor: pointer;
  transition: background-color 0.16s var(--of-ease), border-color 0.16s var(--of-ease), transform 0.12s var(--of-ease);
}
.of-btn:hover { background: var(--of-surface-2); border-color: var(--of-border-strong); }
.of-btn:active { transform: scale(0.97); }
.of-icon-btn {
  appearance: none; display: inline-grid; place-items: center;
  width: 32px; height: 32px; padding: 0;
  border: 0.5px solid var(--of-border); border-radius: 9px;
  background: var(--of-surface); color: var(--of-text-2); cursor: pointer;
  transition: color 0.16s var(--of-ease), background-color 0.16s var(--of-ease), transform 0.12s var(--of-ease);
}
.of-icon-btn:hover { color: var(--of-text); background: var(--of-surface-2); }
.of-icon-btn:active { transform: scale(0.94); }
.of-icon-btn[data-busy="true"] svg { animation: of-spin 0.9s linear infinite; }

/* ------------------------------------------------------------- layout */
.of-section { margin-top: 22px; }
.of-section:first-child { margin-top: 0; }
.of-section-head { display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px; }
.of-section-title {
  display: inline-flex; align-items: center; gap: 8px;
  margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.01em;
}
.of-section-title::before {
  content: ""; width: 3px; height: 12px; border-radius: 2px; background: var(--of-brand);
}
.of-section-hint { font-size: 11px; color: var(--of-text-2); }
.of-grid { display: grid; gap: 12px; }
.of-grid-quotes { grid-template-columns: repeat(auto-fill, minmax(146px, 1fr)); }
.of-grid-main { grid-template-columns: minmax(0, 1fr) 318px; align-items: start; }
.of-card {
  background: var(--of-surface);
  border: 0.5px solid var(--of-border);
  border-radius: 14px;
}
.of-pad { padding: 14px; }
.of-rail { display: flex; flex-direction: column; gap: 12px; min-width: 0; }

/* -------------------------------------------------------------- quotes */
.of-quote {
  position: relative;
  padding: 12px 13px 22px;
  border-radius: 13px;
  background: var(--of-surface);
  border: 0.5px solid var(--of-border);
  overflow: hidden;
  transition: transform 0.22s var(--of-ease), border-color 0.22s var(--of-ease),
              box-shadow 0.28s var(--of-ease);
}
.of-quote:hover {
  transform: translateY(-1px);
  border-color: var(--of-border-strong);
  box-shadow: 0 10px 26px -20px rgba(0, 0, 0, 0.55);
}
.of-quote-name {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  font-size: 11.5px; color: var(--of-text-2); white-space: nowrap;
}
.of-quote-dot { width: 5px; height: 5px; border-radius: 50%; flex: none; opacity: 0.9; }
.of-quote-price {
  margin-top: 7px;
  font-size: 19px; font-weight: 620; letter-spacing: -0.012em;
  font-variant-numeric: tabular-nums; line-height: 1.15;
}
.of-quote-change {
  margin-top: 2px;
  display: inline-flex; align-items: baseline; gap: 7px;
  font-size: 11.5px; font-variant-numeric: tabular-nums;
}
.of-quote-spark { position: absolute; left: 0; right: 0; bottom: 0; height: 26px; pointer-events: none; }
.of-quote-spark path { vector-effect: non-scaling-stroke; }
.of-quote-flash { animation: of-flash 0.7s var(--of-ease); }
.of-up { color: var(--of-up); }
.of-down { color: var(--of-down); }
.of-flat { color: var(--of-flat); }
.of-pill { border-radius: 6px; padding: 1px 6px; font-size: 11px; font-variant-numeric: tabular-nums; }
.of-pill.of-up { background: color-mix(in srgb, var(--of-up) 12%, transparent); }
.of-pill.of-down { background: color-mix(in srgb, var(--of-down) 12%, transparent); }
.of-pill.of-flat { background: color-mix(in srgb, var(--of-flat) 12%, transparent); }

/* ------------------------------------------------------------ heatmap */
.of-heat-card { overflow: hidden; }
.of-heat-top { display: flex; align-items: center; gap: 12px; padding: 12px 14px 10px; }
.of-heat-top .of-section-title { margin-right: auto; }
.of-heat-breadth { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--of-text-2); }
.of-breadth-bar {
  display: flex; width: 92px; height: 6px; border-radius: 99px; overflow: hidden;
  background: var(--of-surface-2);
}
.of-breadth-up { background: var(--of-up); opacity: 0.85; }
.of-breadth-flat { background: var(--of-flat); opacity: 0.45; }
.of-breadth-down { background: var(--of-down); opacity: 0.85; }
.of-heat {
  position: relative;
  height: 426px;
  margin: 0 10px 6px;
  border-radius: 11px;
  background: var(--of-surface-2);
  overflow: hidden;
}
.of-heat-cell {
  position: absolute;
  padding: 5px 7px;
  border-radius: 3px;
  overflow: hidden;
  cursor: pointer;
  color: #fff;
  transition: background-color 0.55s var(--of-ease), transform 0.18s var(--of-ease),
              box-shadow 0.2s var(--of-ease), filter 0.2s var(--of-ease);
  will-change: background-color;
  contain: layout paint;
}
.of-heat-cell[data-pale="true"] { color: #fff; }
.of-heat-cell::after {
  content: ""; position: absolute; inset: 0; border-radius: 3px;
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.16);
  pointer-events: none;
}
.of-heat-cell:hover, .of-heat-cell[data-active="true"] {
  transform: scale(1.018);
  z-index: 3;
  box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.6);
  filter: saturate(1.08) brightness(1.03);
}
.of-heat-label {
  font-size: 10.5px; line-height: 1.25; font-weight: 500;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; text-overflow: ellipsis; word-break: break-all;
  color: #fff;
  width: fit-content;
  max-width: 100%;
  padding: 0 3px;
  border-radius: 3px;
  background: rgba(10, 14, 22, 0.62);
}
.of-heat-pct {
  margin-top: 2px; font-size: 10px; font-variant-numeric: tabular-nums;
  width: fit-content; padding: 0 3px; border-radius: 3px;
  color: #fff !important; opacity: 1;
  background: rgba(10, 14, 22, 0.56);
}
.of-heat-tip {
  position: absolute; z-index: 6; pointer-events: none;
  padding: 8px 10px; border-radius: 10px;
  background: var(--dsw-alias-bg-overlay, var(--of-surface));
  border: 0.5px solid var(--of-border-strong);
  box-shadow: 0 18px 44px -24px rgba(0, 0, 0, 0.7);
  transform: translate(-50%, -108%);
  min-width: 112px;
  transition: opacity 0.12s linear;
}
.of-heat-tip-name { font-size: 12px; font-weight: 600; }
.of-heat-tip-row {
  display: flex; justify-content: space-between; gap: 14px;
  font-size: 11px; color: var(--of-text-2); margin-top: 3px;
  font-variant-numeric: tabular-nums;
}
.of-heat-legend {
  display: flex; align-items: center; gap: 6px;
  padding: 0 14px 12px; font-size: 10.5px; color: var(--of-text-2);
  font-variant-numeric: tabular-nums;
}
.of-legend-ramp {
  flex: none; width: 120px; height: 6px; border-radius: 99px;
  background: linear-gradient(90deg,
    color-mix(in srgb, var(--of-down) 78%, var(--of-surface-2)) 0%,
    color-mix(in srgb, var(--of-surface-2) 88%, transparent) 50%,
    color-mix(in srgb, var(--of-up) 78%, var(--of-surface-2)) 100%);
}

/* sector detail expands inside the heatmap card */
.of-sector {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows 0.34s var(--of-ease);
  border-top: 0.5px solid transparent;
}
.of-sector[data-open="true"] { grid-template-rows: 1fr; border-top-color: var(--of-border); }
.of-sector-inner { overflow: hidden; min-height: 0; }
.of-sector-pad { padding: 12px 14px 14px; }
.of-sector-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.of-sector-name { font-size: 13px; font-weight: 600; }
.of-sector-stocks { display: grid; grid-template-columns: repeat(auto-fill, minmax(148px, 1fr)); gap: 4px 8px; }
.of-stock {
  display: flex; align-items: baseline; gap: 6px;
  padding: 5px 7px; border-radius: 7px; min-width: 0;
  transition: background-color 0.14s var(--of-ease);
}
.of-stock:hover { background: var(--of-surface-2); }
.of-stock-name { font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.of-stock-code { font-size: 10px; color: var(--of-text-2); font-family: var(--of-mono); }
.of-stock-pct { margin-left: auto; font-size: 11.5px; font-variant-numeric: tabular-nums; }

/* -------------------------------------------------------------- movers */
.of-movers-tabs { display: flex; gap: 4px; padding: 0 10px 6px; }
.of-movers-tab {
  appearance: none; border: 0; background: transparent; color: var(--of-text-2);
  font: inherit; font-size: 11.5px; padding: 4px 7px; border-radius: 7px; cursor: pointer;
  transition: color 0.15s var(--of-ease), background-color 0.15s var(--of-ease);
}
.of-movers-tab:hover { color: var(--of-text); background: var(--of-surface-2); }
.of-movers-tab[aria-selected="true"] { color: var(--of-text); background: var(--of-surface-2); font-weight: 600; }
.of-movers { display: flex; flex-direction: column; padding: 0 8px 8px; }
.of-mover {
  display: grid; grid-template-columns: 16px minmax(0, 1fr) auto;
  align-items: center; gap: 8px;
  padding: 6px 7px; border-radius: 8px;
  transition: background-color 0.14s var(--of-ease);
}
.of-mover:hover { background: var(--of-surface-2); }
.of-mover-rank {
  font-size: 10.5px; color: var(--of-text-2); text-align: right;
  font-variant-numeric: tabular-nums;
}
.of-mover-name {
  font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.of-mover-code {
  margin-left: 6px; font-size: 10px; color: var(--of-text-2);
  font-family: var(--of-mono);
}
.of-mover-pct { font-size: 12px; font-variant-numeric: tabular-nums; }

/* ---------------------------------------------------------------- news */
.of-news { display: flex; flex-direction: column; padding: 2px 14px 8px; }
.of-news-item {
  display: block; padding: 8px 0; text-decoration: none; color: inherit;
  border-bottom: 0.5px solid var(--of-border);
  transition: opacity 0.15s var(--of-ease);
}
.of-news-item:last-child { border-bottom: 0; }
.of-news-item:hover { opacity: 0.72; }
.of-news-time {
  font-size: 10.5px; color: var(--of-text-2); font-variant-numeric: tabular-nums;
  font-family: var(--of-mono);
}
.of-news-title {
  margin-top: 3px; font-size: 12.8px; line-height: 1.5;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}

/* --------------------------------------------------------------- chips */
.of-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 8px; border-radius: 99px;
  border: 0.5px solid var(--of-border); background: var(--of-surface-2);
  font-size: 10.5px; color: var(--of-text-2); white-space: nowrap;
}
.of-chip[data-tone="brand"] {
  color: var(--of-brand);
  border-color: color-mix(in srgb, var(--of-brand) 32%, transparent);
  background: color-mix(in srgb, var(--of-brand) 8%, transparent);
}
.of-tag {
  display: inline-flex; align-items: center;
  padding: 2px 7px; border-radius: 6px;
  background: color-mix(in srgb, var(--of-brand) 9%, transparent);
  color: var(--of-brand); font-size: 10.5px; font-weight: 500; white-space: nowrap;
}

/* ------------------------------------------------------------ skeletons */
.of-skeleton {
  position: relative; overflow: hidden; border-radius: 8px;
  background: var(--of-surface-2);
}
.of-skeleton::after {
  content: ""; position: absolute; inset: 0; transform: translateX(-100%);
  background: linear-gradient(90deg, transparent,
    color-mix(in srgb, var(--of-text) 6%, transparent), transparent);
  animation: of-shimmer 1.5s var(--of-ease) infinite;
}
.of-skeleton-line { height: 10px; border-radius: 5px; }

/* --------------------------------------------------------- empty/error */
.of-empty, .of-error {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 8px; padding: 34px 18px; text-align: center;
  color: var(--of-text-2); font-size: 12.5px;
}
.of-error-title { color: var(--of-text); font-size: 13px; font-weight: 600; }
.of-empty-icon { opacity: 0.5; }

/* ------------------------------------------------------------- academy */
.of-academy { display: flex; flex-direction: column; gap: 14px; }
.of-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.of-search {
  position: relative; display: flex; align-items: center; flex: 1; min-width: 180px;
}
.of-search-icon {
  position: absolute; left: 10px; display: grid; place-items: center;
  color: var(--of-text-2); pointer-events: none;
}
.of-search-input {
  width: 100%; padding: 8px 12px 8px 32px;
  border: 0.5px solid var(--of-border); border-radius: 9px;
  background: var(--of-surface); color: var(--of-text);
  font: inherit; font-size: 12.5px; outline: none;
  transition: border-color 0.16s var(--of-ease), box-shadow 0.16s var(--of-ease);
}
.of-search-input::placeholder { color: var(--of-text-2); }
.of-search-input:focus {
  border-color: color-mix(in srgb, var(--of-brand) 55%, var(--of-border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--of-brand) 12%, transparent);
}
.of-filters { display: flex; gap: 6px; flex-wrap: wrap; }
.of-filter {
  appearance: none; border: 0.5px solid var(--of-border); background: transparent;
  color: var(--of-text-2); font: inherit; font-size: 11.5px;
  padding: 5px 10px; border-radius: 99px; cursor: pointer;
  transition: color 0.16s var(--of-ease), background-color 0.16s var(--of-ease), border-color 0.16s var(--of-ease);
}
.of-filter:hover { color: var(--of-text); background: var(--of-surface-2); }
.of-filter-active {
  color: var(--of-brand);
  background: color-mix(in srgb, var(--of-brand) 9%, transparent);
  border-color: color-mix(in srgb, var(--of-brand) 34%, transparent);
}
.of-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(258px, 1fr)); gap: 12px; }
.of-acard {
  display: flex; flex-direction: column; gap: 7px;
  padding: 15px 16px 13px; border-radius: 14px;
  background: var(--of-surface); border: 0.5px solid var(--of-border);
  cursor: pointer; text-align: left; font: inherit; color: inherit;
  transition: transform 0.22s var(--of-ease), border-color 0.22s var(--of-ease),
              box-shadow 0.26s var(--of-ease);
}
.of-acard:hover {
  transform: translateY(-2px);
  border-color: var(--of-border-strong);
  box-shadow: 0 14px 34px -26px rgba(0, 0, 0, 0.6);
}
.of-acard:active { transform: translateY(0) scale(0.995); }
.of-acard-title { font-size: 15px; line-height: 1.42; font-weight: 620; letter-spacing: -0.008em; }
.of-acard-dek {
  font-size: 12.3px; line-height: 1.62; color: var(--of-text-2);
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.of-acard-meta { display: flex; align-items: center; gap: 8px; margin-top: 2px; flex-wrap: wrap; }
.of-meta { font-size: 10.5px; color: var(--of-text-2); font-variant-numeric: tabular-nums; }
.of-dots { display: inline-flex; gap: 2px; align-items: center; }
.of-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--of-border-strong); }
.of-dot-on { background: var(--of-brand); }

/* ------------------------------------------------------------- article */
.of-article { max-width: 768px; margin: 0 auto; animation: of-fade-up 0.4s var(--of-ease) both; }
.of-article-back {
  appearance: none; border: 0; background: transparent; color: var(--of-text-2);
  font: inherit; font-size: 12px; padding: 4px 6px 4px 0; margin-bottom: 10px;
  cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
  transition: color 0.15s var(--of-ease), transform 0.15s var(--of-ease);
}
.of-article-back:hover { color: var(--of-text); transform: translateX(-2px); }
.of-article-title { margin: 0; font-size: 27px; line-height: 1.32; font-weight: 650; letter-spacing: -0.02em; }
.of-article-dek { margin-top: 10px; font-size: 13.5px; line-height: 1.68; color: var(--of-text-2); }
.of-article-meta { display: flex; align-items: center; gap: 10px; margin: 12px 0 4px; flex-wrap: wrap; }
.of-article-body { margin-top: 18px; font-size: 14.5px; line-height: 1.86; }
.of-points {
  margin: 16px 0 0; padding: 12px 15px; border-radius: 12px;
  background: var(--of-surface-2); border: 0.5px solid var(--of-border);
  display: flex; flex-direction: column; gap: 6px;
}
.of-point { display: flex; gap: 8px; font-size: 12.5px; line-height: 1.6; color: var(--of-text); }
.of-point::before { content: ""; flex: none; width: 4px; height: 4px; border-radius: 50%; background: var(--of-brand); margin-top: 8px; }
.of-related { margin-top: 26px; padding-top: 14px; border-top: 0.5px solid var(--of-border); }
.of-related-link {
  appearance: none; border: 0; background: transparent; font: inherit; text-align: left;
  color: var(--of-brand); font-size: 12.5px; padding: 4px 0; cursor: pointer; display: block;
}
.of-related-link:hover { text-decoration: underline; text-underline-offset: 3px; }

/* markdown */
.of-md-h2 { font-size: 18px; line-height: 1.5; font-weight: 640; margin: 28px 0 10px; letter-spacing: -0.01em; }
.of-md-h3 { font-size: 15px; line-height: 1.5; font-weight: 620; margin: 22px 0 8px; }
.of-md-p { margin: 10px 0; }
.of-md-ul, .of-md-ol { margin: 10px 0; padding-left: 20px; display: flex; flex-direction: column; gap: 5px; }
.of-md-ul { list-style: disc; }
.of-md-ol { list-style: decimal; }
.of-md-list { margin: 10px 0; padding-left: 20px; display: flex; flex-direction: column; gap: 5px; }
.of-md-list[data-ordered="true"] { list-style: decimal; }
.of-md-list[data-ordered="false"] { list-style: disc; }
.of-md-li { line-height: 1.78; }
.of-md-quote {
  margin: 14px 0; padding: 10px 14px;
  border-left: 3px solid color-mix(in srgb, var(--of-brand) 55%, transparent);
  background: color-mix(in srgb, var(--of-brand) 6%, transparent);
  border-radius: 0 10px 10px 0; color: var(--of-text);
}
.of-md-quote .of-md-p { margin: 4px 0; }
.of-md-table-wrap { margin: 14px 0; overflow-x: auto; border: 0.5px solid var(--of-border); border-radius: 10px; }
.of-md-table { border-collapse: collapse; width: 100%; font-size: 12.5px; }
.of-md-th {
  text-align: left; font-weight: 600; padding: 8px 10px;
  background: var(--of-surface-2); white-space: nowrap;
}
.of-md-td { padding: 8px 10px; border-top: 0.5px solid var(--of-border); }
.of-md-code {
  font-family: var(--of-mono); font-size: 0.88em;
  padding: 1px 5px; border-radius: 5px; background: var(--of-surface-2);
}
.of-md-hr { border: 0; border-top: 0.5px solid var(--of-border); margin: 26px 0 14px; }
.of-md-em { font-style: italic; color: var(--of-text-2); }
.of-md-link { color: var(--of-brand); text-decoration: none; border-bottom: 1px dashed color-mix(in srgb, var(--of-brand) 45%, transparent); }
.of-md-link:hover { border-bottom-style: solid; }
.of-term-ref {
  appearance: none; border: 0; background: transparent; padding: 0 1px;
  font: inherit; color: var(--of-brand); cursor: help;
  border-bottom: 1px dotted color-mix(in srgb, var(--of-brand) 60%, transparent);
}
.of-term-ref:hover { border-bottom-style: solid; }

/* ------------------------------------------------------------- glossary */
.of-gloss { display: flex; flex-direction: column; gap: 14px; }
.of-daily {
  display: flex; gap: 16px; align-items: flex-start;
  padding: 16px 18px; border-radius: 14px;
  background:
    radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, var(--of-brand) 10%, transparent) 0%, transparent 58%),
    var(--of-surface);
  border: 0.5px solid var(--of-border);
}
.of-daily-term { font-size: 18px; font-weight: 650; letter-spacing: -0.01em; }
.of-daily-one { margin-top: 5px; font-size: 13px; line-height: 1.66; color: var(--of-text-2); max-width: 62ch; }
.of-gloss-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
.of-gcard {
  display: flex; flex-direction: column; gap: 5px;
  padding: 12px 14px; border-radius: 12px; text-align: left;
  background: var(--of-surface); border: 0.5px solid var(--of-border);
  font: inherit; color: inherit; cursor: pointer;
  /* 293 cards: off-screen rows skip layout and paint until they are scrolled
     into view. The intrinsic size keeps the scrollbar stable. */
  content-visibility: auto; contain-intrinsic-size: auto 92px;
  transition: border-color 0.18s var(--of-ease), background-color 0.18s var(--of-ease),
              transform 0.18s var(--of-ease), box-shadow 0.22s var(--of-ease);
}
.of-gcard:hover { border-color: var(--of-border-strong); transform: translateY(-1px); box-shadow: 0 10px 24px -22px rgba(0, 0, 0, 0.6); }
.of-gcard[data-open="true"] { border-color: color-mix(in srgb, var(--of-brand) 36%, var(--of-border)); }
.of-gcard-term { font-size: 13px; font-weight: 600; display: flex; align-items: baseline; gap: 7px; }
.of-gcard-alias { font-size: 10.5px; color: var(--of-text-2); font-weight: 400; }
.of-gcard-one { font-size: 11.8px; line-height: 1.6; color: var(--of-text-2); }
.of-gcard-detail {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s var(--of-ease);
}
.of-gcard[data-open="true"] .of-gcard-detail { grid-template-rows: 1fr; }
.of-gcard-detail-inner { overflow: hidden; min-height: 0; }
.of-gcard-label {
  font-size: 9.5px; letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--of-brand); margin-top: 8px;
}
.of-gcard-text { font-size: 11.8px; line-height: 1.62; color: var(--of-text); margin-top: 2px; }

/* ------------------------------------------------------------------ foot */
.of-foot {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  margin-top: 26px; padding-top: 12px;
  border-top: 0.5px solid var(--of-border);
  font-size: 10.5px; color: var(--of-text-2);
}
.of-foot-meta { display: inline-flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
.of-foot a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.of-badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 1px 6px; border-radius: 5px;
  background: color-mix(in srgb, var(--of-gold) 16%, transparent);
  color: color-mix(in srgb, var(--of-gold) 78%, var(--of-text));
  font-size: 9.5px; font-variant-numeric: tabular-nums;
}
.of-live-dot {
  width: 5px; height: 5px; border-radius: 50%; background: var(--of-down);
  animation: of-pulse 2.4s var(--of-ease) infinite;
}
.of-live-dot[data-stale="true"] { background: var(--of-gold); animation: none; }

/* --------------------------------------------------------------- motion */
.of-fade-in { animation: of-fade-up 0.42s var(--of-ease) backwards; }
.of-stagger {
  animation: of-fade-up 0.46s var(--of-ease) backwards;
  animation-delay: calc(var(--i, 0) * 26ms);
}
@keyframes of-fade-up {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: none; }
}
@keyframes of-shimmer { 100% { transform: translateX(100%); } }
@keyframes of-spin { to { transform: rotate(360deg); } }
@keyframes of-flash {
  0% { background-color: color-mix(in srgb, var(--of-brand) 10%, transparent); }
  100% { background-color: transparent; }
}
@keyframes of-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(1.35); }
}

/* ---------------------------------------------------------- responsive */
@media (max-width: 1080px) {
  .of-grid-main { grid-template-columns: minmax(0, 1fr); }
  .of-rail { flex-direction: row; flex-wrap: wrap; }
  .of-rail > * { flex: 1 1 290px; }
}
@media (max-width: 720px) {
  .of-head { flex-wrap: wrap; }
  .of-head-actions { width: 100%; justify-content: space-between; }
  .of-title { font-size: 19px; }
  .of-heat { height: 340px; }
  .of-article-title { font-size: 22px; }
  .of-quote-price { font-size: 17px; }
}

@media (prefers-reduced-motion: reduce) {
  .of-page *, .of-page *::before, .of-page *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
`;var Go={"meta.title":"OpenFin market and academy","meta.description":"OpenFin inside DeepSeek Harness: the complete OpenFinLens terminal (multi-market heatmaps, event map, prediction markets, K-lines, funds, portfolio, macro, industry chains and every other upstream feature), plus a native market page, a plain-language finance academy and glossary, and a floating HUD with custom instruments and a boss key.","meta.direction":"intl",nav:"OpenFin",title:"OpenFin",subtitle:"Markets and plain-language finance, one page.","tab.market":"Markets","tab.academy":"Academy","tab.glossary":"Glossary",refresh:"Refresh quotes",loading:"Loading…",retry:"Retry","error.title":"Market data is unavailable","error.body":"The upstream feed did not answer; this retries automatically.",empty:"Nothing here yet",partial:"Partial data",stale:"Cached data","market.indices":"Global markets","market.indicesHint":"A-shares · Hong Kong · US · Commodities · Crypto","market.partialBody":"The upstream feed did not answer; retrying automatically.","market.heatmap":"A-share industry heatmap","market.heatmapHint":"Area = market cap · Color = change","market.breadth":"Sectors up / down","market.movers":"Movers","market.gainers":"Gainers","market.losers":"Losers","market.active":"Turnover","market.news":"Market news","market.newsHint":"Eastmoney","market.tooltipChange":"Change","market.tooltipPrice":"Level","market.tooltipCap":"Market cap","market.sector":"Constituents","market.sectorHint":"Constituents are sorted by turnover; informational only.","market.sectorEmpty":"No constituent data for this sector yet","market.closeSector":"Close sector","market.updated":"Updated","market.disclaimer":"For information only, not investment advice","academy.title":"Plain-language finance academy","academy.search":"Search articles, topics or keywords","academy.searchEmpty":"No matching articles","academy.empty":"The academy content is being prepared","academy.readMinutes":"{n} min read","academy.difficulty":"Level {n}","academy.dataAsOf":"Data as of {date}","academy.back":"Back to academy","academy.related":"Related reading","academy.points":"Key points","academy.all":"All","glossary.title":"Finance glossary","glossary.search":"Search terms","glossary.empty":"No matching terms","glossary.one":"In one line","glossary.metaphor":"Metaphor","glossary.number":"One number","glossary.pit":"Common pitfall","glossary.daily":"Term of the day","glossary.terms":"All terms","glossary.expand":"Expand","glossary.collapse":"Collapse","a11y.loading":"Loading","a11y.refresh":"Refresh","hud.title":"Floating quotes","hud.inline":"Show the in-page HUD","hud.inlineHint":"A small draggable quote card that floats inside DeepSeek Harness.","hud.desktop":"Desktop HUD","hud.desktopHint":"An always-on-top window outside the app. Needs an Electron runtime on this machine.","hud.desktopOn":"Running","hud.desktopOff":"Stopped","hud.desktopUnavailable":"Electron runtime not found","hud.recenter":"Recenter","hud.symbols":"Instruments","hud.symbolsHint":"Choose 1–6 instruments for the card.","hud.opacity":"Opacity","hud.idleOpacity":"Idle opacity","hud.idleAfter":"Fade out after","hud.idleOff":"Never","hud.hoverFull":"Full opacity on hover","hud.size":"Size","hud.sizeS":"S","hud.sizeM":"M","hud.sizeL":"L","hud.spark":"Mini sparklines","hud.titleLabel":"Card title","hud.resetPosition":"Reset position","hud.positionHint":"Drag the card to move it; the default is the bottom-right corner.","hud.collapsedHint":"Expand the quote card","hud.expand":"Expand","hud.collapse":"Collapse","hud.settings":"Floating HUD settings","hud.close":"Close","hud.openDashboard":"Open the OpenFin page","hud.updated":"Updated","hud.disclaimer":"Informational only","hud.waiting":"Waiting for quotes","hud.error":"Quote feed unavailable","hud.saved":"Changes save automatically","hud.searchPlaceholder":"Search stocks / codes","hud.searchHint":"Server-side search; pick a stock to pin it to the card.","hud.searchEmpty":"No matching instruments","hud.searching":"Searching…","hud.custom":"Custom","hud.remove":"Remove","hud.add":"Add","hud.selectedCount":"Selected","hud.market":"Market","hud.customLimit":"Up to 6 instruments in total.","hud.panic":"Boss key","hud.panicHint":"Press it once to hide the floating card instantly; the same combo brings it back.","hud.panicNow":"Hide now","hud.panicShortcut":"Shortcut","hud.panicOff":"Off","tab.terminal":"Terminal","terminal.title":"OpenFinLens terminal","terminal.hint":"The full app: multi-market treemap, event map, prediction markets, K-lines, funds and portfolio…","terminal.reload":"Reload the terminal","terminal.openExternal":"Open in a new tab","terminal.loading":"Loading the full terminal…","terminal.slow":"Still loading — the terminal bundle is large. You can retry with “reload”.","terminal.frameTitle":"OpenFinLens terminal","tab.personal":"Personal","search.title":"Search OpenFin","search.close":"Close search","search.placeholder":"Search instruments, sectors, articles or terms…","search.hint":"Type a code, name or keyword. A-shares, HK/US stocks and major indices are supported.","search.open":"Search (Ctrl+K)","search.loading":"Searching…","search.noResults":"No matching results","search.instruments":"Instruments","search.boards":"Sectors","search.articles":"Academy articles","search.terms":"Glossary terms","search.addWatchlist":"Add to watchlist","search.inWatchlist":"In watchlist","bookmark.add":"Bookmark","bookmark.remove":"Remove bookmark","bookmark.save":"Save","bookmark.saved":"Saved","glossary.all":"All","glossary.categories":"Categories","glossary.letterIndex":"A–Z index","glossary.bookmarks":"Saved terms","glossary.bookmarksEmpty":"No saved terms yet","glossary.bookmarksEmptyBody":"Tap ☆ on a glossary card to keep it here for later.","academy.bookmarks":"Saved articles","academy.bookmarksEmpty":"No saved articles yet","academy.continueReading":"Continue reading","academy.progress":"{n}% read","academy.readDone":"Read","alerts.above":"above","alerts.below":"below","alerts.notifTitle":"OpenFin price alert","alerts.notifBody":"{name} is at {quote}, crossing your {op} {price} alert","alerts.toastTitle":"Price alert","alerts.toast":"{name} is at {quote}, crossing your {op} {price} alert","alerts.openPersonal":"Open price alerts","hud.alerts":"Price alerts","hud.alertsHint":"Set upper or lower thresholds for watchlist symbols in Personal; triggers show inside the HUD.","hud.manageAlerts":"Manage price alerts","news.ruleHint":"Keyword rules, for reference only","news.sentiment.positive":"Bullish","news.sentiment.negative":"Bearish","news.sentiment.neutral":"Neutral","news.topics.label":"Filter by topic","news.topics.all":"All","news.topics.other":"Other","news.topics.policy":"Policy","news.topics.market":"Markets","news.topics.tech":"Tech","news.topics.company":"Companies","news.topics.global":"Global","personal.watchlist":"Watchlist","personal.watchlistHint":"Shared with the floating HUD, up to 6 symbols. Search to add any A-share, HK or US stock.","personal.watchlistEmpty":"No watchlist yet — add one below.","personal.removeSymbol":"Remove {name}","personal.addBuiltin":"Add a built-in symbol","personal.searchLabel":"Search and add another instrument","personal.searchPlaceholder":"Code or name, e.g. 600519 / Tencent / AAPL","personal.searching":"Searching…","personal.inWatchlist":"Added","personal.exists":"Already in the watchlist","personal.full":"Watchlist is limited to 6 symbols","personal.added":"{name} added to the watchlist","personal.keepOne":"Keep at least one symbol","personal.synced":"Quotes updated","personal.quoteError":"Quote error: ","personal.alerts":"Price alerts","personal.alertsHint":"Notify in the browser or the HUD. Uses HUD quotes and checks every 20 seconds.","personal.notify_granted":"Browser notifications are on","personal.notify_default":"Browser notifications are off","personal.notify_denied":"Browser notifications were denied","personal.notify_unsupported":"Browser notifications are unavailable here","personal.enableNotify":"Enable browser notifications","personal.symbol":"Symbol","personal.condition":"Condition","personal.alertPrice":"Trigger price","personal.addAlert":"Add alert","personal.alertInvalid":"Enter a valid trigger price","personal.alertLimit":"Alert limit reached","personal.alertsEmpty":"No alerts yet — set a threshold for a watchlist symbol.","personal.needWatchlist":"Add a watchlist symbol before creating alerts.","personal.triggered":"Triggered","personal.waiting":"Waiting for quotes","personal.monitoring":"Monitoring","personal.now":"Now","personal.remove":"Remove","personal.history":"Trigger history","personal.portfolio":"Paper portfolio","personal.portfolioHint":"Local bookkeeping, not connected to any broker. Unrealized P&L uses the latest quote.","personal.totalValue":"Market value","personal.totalCost":"Total cost","personal.totalPnl":"Unrealized P&L","personal.shares":"Shares","personal.cost":"Cost basis","personal.addPosition":"Add position","personal.posInvalid":"Enter a valid quantity and cost","personal.posLimit":"Position limit reached","personal.portfolioEmpty":"No positions yet — add one to try it.","personal.value":"Value","personal.pnl":"P&L","personal.missingQuotes":"{count} positions have no live quote","personal.export":"Export data","personal.exportHint":"Personal data stays in this browser. Export a JSON backup or a CSV holdings table.","personal.exportJson":"Export JSON","personal.exportCsv":"Export holdings CSV","personal.exportedJson":"Personal data exported as JSON","personal.exportedCsv":"Holdings exported as CSV"},Xo={"meta.title":"OpenFin 金融看板","meta.description":"DSH 里的 OpenFin：完整 OpenFinLens 终端（多市场热力图、事件地图、预测市场、K线、基金、持仓、宏观、产业链等原版全部功能），加上原生行情页、白话金融学院与词典、可自选标的的悬浮窗与防老板快捷键。","meta.direction":"cn",nav:"OpenFin",title:"OpenFin",subtitle:"行情与白话金融，一页读完。","tab.market":"行情","tab.academy":"学院","tab.glossary":"词典",refresh:"刷新行情",loading:"正在加载…",retry:"重试","error.title":"数据暂时取不到了","error.body":"上游接口没有返回数据，稍后会自动重试。",empty:"暂无数据",partial:"部分数据延迟",stale:"缓存数据","market.indices":"全球行情","market.indicesHint":"A股 · 港股 · 美股 · 商品 · 加密","market.partialBody":"上游接口没有返回行情，稍后自动重试。","market.heatmap":"A股行业热力图","market.heatmapHint":"面积=总市值 · 颜色=涨跌幅","market.breadth":"板块涨跌家数","market.movers":"异动榜","market.gainers":"涨幅","market.losers":"跌幅","market.active":"成交额","market.news":"财经快讯","market.newsHint":"东方财富","market.tooltipChange":"涨跌","market.tooltipPrice":"点位","market.tooltipCap":"总市值","market.sector":"板块成分股","market.sectorHint":"成分股按成交额排序，仅供观察。","market.sectorEmpty":"这个板块暂时没有成分股数据","market.closeSector":"关闭板块","market.updated":"更新于","market.disclaimer":"数据仅供参考，不构成投资建议","academy.title":"白话金融学院","academy.search":"搜索文章、主题或关键词","academy.searchEmpty":"没有匹配的文章","academy.empty":"学院内容还在准备中","academy.readMinutes":"{n} 分钟","academy.difficulty":"难度 {n}","academy.dataAsOf":"数据截至 {date}","academy.back":"返回学院","academy.related":"相关阅读","academy.points":"记住这几点","academy.all":"全部","glossary.title":"金融词典","glossary.search":"搜索词条","glossary.empty":"没有匹配的词条","glossary.one":"一句话","glossary.metaphor":"打个比方","glossary.number":"一个数字","glossary.pit":"容易踩的坑","glossary.daily":"今日一词","glossary.terms":"全部词条","glossary.expand":"展开","glossary.collapse":"收起","a11y.loading":"正在加载","a11y.refresh":"刷新","hud.title":"悬浮行情","hud.inline":"页面内悬浮卡","hud.inlineHint":"在 DeepSeek Harness 窗口上层显示一张可拖动的行情小卡。","hud.desktop":"桌面悬浮窗","hud.desktopHint":"在应用之外置顶显示，需要本机有 Electron 运行时。","hud.desktopOn":"运行中","hud.desktopOff":"未运行","hud.desktopUnavailable":"未找到 Electron 运行时","hud.recenter":"回到默认位置","hud.symbols":"显示的品种","hud.symbolsHint":"选 1–6 个品种放进小卡里。","hud.opacity":"不透明度","hud.idleOpacity":"闲置不透明度","hud.idleAfter":"闲置淡出","hud.idleOff":"不淡出","hud.hoverFull":"悬停时恢复全不透明","hud.size":"尺寸","hud.sizeS":"小","hud.sizeM":"中","hud.sizeL":"大","hud.spark":"迷你走势线","hud.titleLabel":"卡片标题","hud.resetPosition":"重置位置","hud.positionHint":"拖动卡片即可摆放，默认在右下角。","hud.collapsedHint":"展开行情小卡","hud.expand":"展开","hud.collapse":"收起","hud.settings":"悬浮行情设置","hud.close":"关闭","hud.openDashboard":"打开 OpenFin 页面","hud.updated":"更新于","hud.disclaimer":"仅供参考","hud.waiting":"等待行情数据","hud.error":"行情暂时取不到","hud.saved":"设置会自动保存","hud.searchPlaceholder":"搜索股票 / 代码","hud.searchHint":"服务端搜索，选中后把该标的固定到小卡上。","hud.searchEmpty":"没有匹配的标的","hud.searching":"搜索中…","hud.custom":"自定义","hud.remove":"移除","hud.add":"添加","hud.selectedCount":"已选","hud.market":"市场","hud.customLimit":"最多同时显示 6 个标的。","hud.panic":"老板键","hud.panicHint":"按一次立即隐藏悬浮卡，再按一次恢复显示。","hud.panicNow":"立即隐藏","hud.panicShortcut":"快捷键","hud.panicOff":"关闭","tab.terminal":"终端","terminal.title":"OpenFinLens 完整终端","terminal.hint":"原版全部功能：多市场热力图、事件地图、预测市场、个股 K 线、基金与持仓…","terminal.reload":"重新加载终端","terminal.openExternal":"在新标签打开","terminal.loading":"正在加载完整终端…","terminal.slow":"加载较慢：终端资源较大，仍不出现可点「重新加载」。","terminal.frameTitle":"OpenFinLens 完整终端","tab.personal":"我的","search.title":"全局搜索","search.close":"关闭搜索","search.placeholder":"搜索股票、板块、文章或术语…","search.hint":"输入代码、名称或关键词开始搜索；支持 A 股、港股、美股与常用指数。","search.open":"搜索（Ctrl+K）","search.loading":"正在搜索…","search.noResults":"没有找到匹配的结果","search.instruments":"标的","search.boards":"板块","search.articles":"学院文章","search.terms":"词典术语","search.addWatchlist":"加入自选","search.inWatchlist":"已在自选中","bookmark.add":"收藏","bookmark.remove":"取消收藏","bookmark.save":"收藏","bookmark.saved":"已收藏","glossary.all":"全部","glossary.categories":"分类","glossary.letterIndex":"A–Z 索引","glossary.bookmarks":"收藏术语","glossary.bookmarksEmpty":"还没有收藏术语","glossary.bookmarksEmptyBody":"在词典卡片点 ☆ 即可收藏，方便稍后回看。","academy.bookmarks":"收藏文章","academy.bookmarksEmpty":"还没有收藏文章","academy.continueReading":"继续阅读","academy.progress":"已读 {n}%","academy.readDone":"已读","alerts.above":"高于","alerts.below":"低于","alerts.notifTitle":"OpenFin 价格提醒","alerts.notifBody":"{name} 现价 {quote}，已触发{op} {price} 的提醒","alerts.toastTitle":"价格提醒","alerts.toast":"{name} 现价 {quote}，已触发{op} {price} 的提醒","alerts.openPersonal":"打开价格提醒","hud.alerts":"价格提醒","hud.alertsHint":"在「我的」里为自选品种设置价格上限或下限，触发时会在 HUD 内提示。","hud.manageAlerts":"管理价格提醒","news.ruleHint":"关键词规则，仅供参考","news.sentiment.positive":"偏多","news.sentiment.negative":"偏空","news.sentiment.neutral":"中性","news.topics.label":"主题筛选","news.topics.all":"全部","news.topics.other":"其他","news.topics.policy":"政策","news.topics.market":"市场","news.topics.tech":"科技","news.topics.company":"公司","news.topics.global":"全球","personal.watchlist":"自选行情","personal.watchlistHint":"与悬浮 HUD 共用同一份自选，最多 6 个；搜索代码可加入任意 A 股、港股或美股。","personal.watchlistEmpty":"还没有自选，先在下方添加一个。","personal.removeSymbol":"移除 {name}","personal.addBuiltin":"添加内置品种","personal.searchLabel":"搜索并添加其他标的","personal.searchPlaceholder":"代码或名称，如 600519 / 腾讯 / AAPL","personal.searching":"搜索中…","personal.inWatchlist":"已加入","personal.exists":"已在自选中","personal.full":"自选最多 6 个","personal.added":"{name} 已加入自选","personal.keepOne":"至少保留一个自选","personal.synced":"行情更新","personal.quoteError":"行情异常：","personal.alerts":"价格提醒","personal.alertsHint":"在浏览器或 HUD 内提醒；使用 HUD 行情，每 20 秒检查一次。","personal.notify_granted":"浏览器通知已开启","personal.notify_default":"浏览器通知未开启","personal.notify_denied":"浏览器通知被拒绝","personal.notify_unsupported":"此环境不支持浏览器通知","personal.enableNotify":"开启浏览器通知","personal.symbol":"标的","personal.condition":"条件","personal.alertPrice":"触发价","personal.addAlert":"添加提醒","personal.alertInvalid":"请输入有效的触发价","personal.alertLimit":"提醒数量已达上限","personal.alertsEmpty":"还没有提醒，为自选品种设一个阈值吧。","personal.needWatchlist":"先添加自选品种才能设置提醒。","personal.triggered":"已触发","personal.waiting":"等待行情","personal.monitoring":"监控中","personal.now":"现价","personal.remove":"删除","personal.history":"触发记录","personal.portfolio":"模拟持仓","personal.portfolioHint":"本地记账，不连接券商；按现价估算浮动盈亏。","personal.totalValue":"总市值","personal.totalCost":"总成本","personal.totalPnl":"浮动盈亏","personal.shares":"数量","personal.cost":"成本价","personal.addPosition":"记一笔","personal.posInvalid":"请填写有效的数量与成本价","personal.posLimit":"持仓记录已达上限","personal.portfolioEmpty":"还没有记录，添加一笔试试。","personal.value":"市值","personal.pnl":"盈亏","personal.missingQuotes":"{count} 个持仓缺少实时行情","personal.export":"导出数据","personal.exportHint":"个人数据只保存在本机浏览器；可导出 JSON 备份或 CSV 持仓表。","personal.exportJson":"导出 JSON","personal.exportCsv":"导出持仓 CSV","personal.exportedJson":"已导出个人数据 JSON","personal.exportedCsv":"已导出持仓 CSV"};var W=require("react"),Ra={refresh:e=>(0,W.createElement)("g",null,(0,W.createElement)("path",{d:"M20.4 12a8.4 8.4 0 1 1-2.6-6.05",strokeWidth:e}),(0,W.createElement)("path",{d:"M20.4 3.6v4.8h-4.8",strokeWidth:e})),search:e=>(0,W.createElement)("g",null,(0,W.createElement)("circle",{cx:10.8,cy:10.8,r:6.4,strokeWidth:e}),(0,W.createElement)("path",{d:"m15.6 15.6 4.2 4.2",strokeWidth:e})),close:e=>(0,W.createElement)("path",{d:"M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6",strokeWidth:e}),back:e=>(0,W.createElement)("path",{d:"M14.6 5.4 8 12l6.6 6.6",strokeWidth:e}),external:e=>(0,W.createElement)("g",null,(0,W.createElement)("path",{d:"M13.5 5.5h5v5",strokeWidth:e}),(0,W.createElement)("path",{d:"M18.5 5.5 10.8 13.2",strokeWidth:e}),(0,W.createElement)("path",{d:"M18.5 13v4.4a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 17.4V7.1a1.6 1.6 0 0 1 1.6-1.6h4.2",strokeWidth:e})),float:e=>(0,W.createElement)("g",null,(0,W.createElement)("rect",{x:3.5,y:4.5,width:17,height:14,rx:2.6,strokeWidth:e}),(0,W.createElement)("rect",{x:11,y:10.5,width:7,height:5.4,rx:1.2,fill:"currentColor",stroke:"none",opacity:.9})),chevron:e=>(0,W.createElement)("path",{d:"m8.5 5.5 6.5 6.5-6.5 6.5",strokeWidth:e}),bookmark:e=>(0,W.createElement)("path",{d:"M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.6L6 20V5.5a1 1 0 0 1 1-1Z",strokeWidth:e}),star:e=>(0,W.createElement)("path",{d:"m12 4.2 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8Z",strokeWidth:e}),info:e=>(0,W.createElement)("g",null,(0,W.createElement)("circle",{cx:12,cy:12,r:8.4,strokeWidth:e}),(0,W.createElement)("path",{d:"M12 11v5.2",strokeWidth:e}),(0,W.createElement)("path",{d:"M12 7.8h.01",strokeWidth:e+.6}))};function ae({name:e,size:t=16,strokeWidth:o=1.7,className:r,style:a}){let n=Ra[e];return n?(0,W.createElement)("svg",{viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1,className:r,style:{display:"block",flex:"none",...a}},n(o)):null}function Qe({size:e=22,radius:t=6}){return(0,W.createElement)("svg",{viewBox:"0 0 64 64",width:e,height:e,"aria-hidden":!0,focusable:!1,style:{display:"block"}},(0,W.createElement)("rect",{width:64,height:64,rx:15,fill:"transparent"}),(0,W.createElement)("circle",{cx:32,cy:33,r:18.5,fill:"none",stroke:"currentColor",strokeWidth:3.2,opacity:.9}),(0,W.createElement)("path",{d:"M14.5 39.5 24 29.5l7 6.8 9.5-11.2 8 8.4",fill:"none",stroke:"currentColor",strokeWidth:3.2,strokeLinecap:"round",strokeLinejoin:"round"}),(0,W.createElement)("circle",{cx:48.5,cy:33,r:3.1,fill:"var(--of-gold, #c79a3a)"}))}var Vo=String.raw`
/* ------------------------------------------------------------- layer */
.of-hud-layer {
  --of-brand: #96692b;
  --of-brand-deep: #6a4a15;
  --of-gold: #c79a3a;
  --of-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
  --of-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --of-up: var(--dsw-alias-state-error-primary, #d93a3a);
  --of-down: var(--dsw-alias-state-success-primary, #1f9d63);
  --of-flat: var(--dsw-alias-label-secondary, #6b7280);
  --of-border: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.09));
  --of-border-strong: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.16));
  --of-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --of-surface-2: var(--dsw-alias-bg-layer-2, #f5f5f4);
  --of-text: var(--dsw-alias-label-primary, #1b1b1b);
  --of-text-2: var(--dsw-alias-label-secondary, #6b7280);
  --of-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
  font-family: inherit;
  font-size: 13px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}
.of-hud-layer *,
.of-hud-layer *::before,
.of-hud-layer *::after { box-sizing: border-box; }
.of-hud-layer ::selection { background: color-mix(in srgb, var(--of-brand) 26%, transparent); }
.of-hud-layer :focus-visible {
  outline: 2px solid var(--of-brand);
  outline-offset: 2px;
  border-radius: 6px;
}

/* -------------------------------------------------------------- widget */
.of-hud {
  --of-hud-w: 330px;
  --of-hud-up: #ff8f86;
  --of-hud-down: #5cd6a3;
  --of-hud-flat: #9fb0b3;
  --of-hud-ink: #f2f7f6;
  --of-hud-ink-2: rgba(230, 241, 239, 0.52);
  --of-hud-card: #0e161b;
  --of-hud-line: rgba(255, 255, 255, 0.075);
  --of-hud-soft: rgba(255, 255, 255, 0.06);
  position: fixed;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  color: var(--of-hud-ink);
  opacity: 1;
  transition: opacity 180ms var(--of-ease);
  will-change: opacity;
}
.of-hud[data-direction="intl"] {
  --of-hud-up: #5cd6a3;
  --of-hud-down: #ff8f86;
}
.of-hud[data-dragging="true"] { cursor: grabbing; }

/* collapsed: [pct pill][mascot chip] */
.of-hud-chip-row {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  cursor: grab;
  animation: of-hud-fade 180ms var(--of-ease) both;
}
.of-hud[data-dragging="true"] .of-hud-chip-row { cursor: grabbing; }
.of-hud-pill {
  width: 62px;
  height: 26px;
  padding: 0 6px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10.5px;
  font-weight: 620;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
  color: var(--of-hud-ink-2);
  background: color-mix(in srgb, var(--of-hud-card) 82%, transparent);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 10px 22px -16px rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(12px) saturate(1.1);
  -webkit-backdrop-filter: blur(12px) saturate(1.1);
  overflow: hidden;
  white-space: nowrap;
}
.of-hud-pill[data-tone="up"] { color: var(--of-hud-up); }
.of-hud-pill[data-tone="down"] { color: var(--of-hud-down); }
.of-hud-pill[data-tone="flat"] { color: var(--of-hud-ink-2); }

/* the mascot: a 44 px round chip carrying the OpenFin lens */
.of-hud-mascot {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #f7f1e3;
  background:
    radial-gradient(120% 120% at 32% 22%, rgba(214, 168, 90, 0.42) 0%, transparent 62%),
    linear-gradient(152deg, #3b4d52 0%, #26363c 56%, #1a272c 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow:
    0 14px 30px -18px rgba(16, 12, 4, 0.9),
    inset 0 1px 0 rgba(255, 255, 255, 0.24),
    inset 0 -8px 16px -12px rgba(0, 0, 0, 0.6);
}
.of-hud-mascot::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--of-gold) 52%, transparent);
  opacity: 0;
  animation: of-hud-breathe 3.4s var(--of-ease) infinite;
  pointer-events: none;
}
.of-hud-mascot::before {
  content: "";
  position: absolute;
  top: 7px;
  right: 9px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--of-gold);
  opacity: 0.85;
  box-shadow: 0 0 6px color-mix(in srgb, var(--of-gold) 60%, transparent);
}
.of-hud[data-idle="true"] .of-hud-mascot::after,
.of-hud[data-reduced="true"] .of-hud-mascot::after { animation: none; opacity: 0; }
@keyframes of-hud-breathe {
  0% { opacity: 0; transform: scale(0.88); }
  32% { opacity: 0.6; }
  100% { opacity: 0; transform: scale(1.18); }
}

/* expanded card */
.of-hud-card {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  color: var(--of-hud-ink);
  background:
    radial-gradient(120% 90% at 100% 0%, rgba(20, 152, 159, 0.16) 0%, transparent 58%),
    linear-gradient(168deg, rgba(22, 35, 41, 0.94) 0%, var(--of-hud-card) 52%, rgba(11, 18, 22, 0.96) 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 30px 64px -34px rgba(0, 0, 0, 0.82),
    0 4px 14px -8px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
  overflow: hidden;
  transform-origin: 100% 100%;
  animation: of-hud-pop 220ms var(--of-ease-out) both;
}
.of-hud[data-reduced="true"] .of-hud-card { animation: of-hud-fade 160ms linear both; }
@keyframes of-hud-pop {
  from { opacity: 0; transform: translateY(6px) scale(0.94); }
  to { opacity: 1; transform: none; }
}
@keyframes of-hud-fade { from { opacity: 0; } to { opacity: 1; } }

.of-hud-head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 46px;
  padding: 0 8px 0 10px;
  border-bottom: 1px solid var(--of-hud-line);
  cursor: grab;
}
.of-hud[data-dragging="true"] .of-hud-head { cursor: grabbing; }
.of-hud-face {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex: none;
  color: #f7f1e3;
  background: linear-gradient(152deg, #b98c3e 0%, #7d5a22 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
.of-hud-title {
  flex: 1;
  min-width: 0;
  padding: 3px 5px;
  margin-left: -5px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 620;
  letter-spacing: 0.008em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: text;
  transition: background-color 140ms var(--of-ease);
}
.of-hud-title:hover { background: var(--of-hud-soft); }
.of-hud-title-input {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border-radius: 7px;
  border: 1px solid color-mix(in srgb, var(--of-brand) 55%, transparent);
  background: rgba(6, 12, 15, 0.6);
  color: var(--of-hud-ink);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--of-brand) 16%, transparent);
}
.of-hud-actions { display: flex; align-items: center; gap: 1px; flex: none; }
.of-hud-ibtn {
  appearance: none;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: rgba(233, 245, 243, 0.58);
  cursor: pointer;
  transition: color 140ms var(--of-ease), background-color 140ms var(--of-ease), transform 120ms var(--of-ease);
}
.of-hud-ibtn:hover { color: var(--of-hud-ink); background: var(--of-hud-soft); }
.of-hud-ibtn:active { transform: scale(0.92); }
.of-hud-panic-btn:hover { color: var(--of-gold); background: color-mix(in srgb, var(--of-gold) 14%, transparent); }
.of-hud-ibtn[data-danger="true"]:hover {
  color: #ffb6ae;
  background: rgba(255, 107, 107, 0.14);
}

/* instrument rows */
.of-hud-rows {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 3px 6px;
}
.of-hud-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 60px 46px;
  align-items: center;
  gap: 8px;
  height: 31px;
  padding: 0 6px;
  border-radius: 8px;
  cursor: grab;
  transition: background-color 150ms var(--of-ease);
}
.of-hud[data-spark="false"] .of-hud-row { grid-template-columns: minmax(0, 1fr) auto 60px; }
.of-hud-row:hover { background: var(--of-hud-soft); }
.of-hud-row-name {
  font-size: 11.5px;
  font-weight: 520;
  color: rgba(238, 246, 244, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.of-hud-row-price {
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: rgba(238, 246, 244, 0.66);
  text-align: right;
}
.of-hud-row-pct {
  justify-self: end;
  min-width: 56px;
  padding: 2px 6px;
  border-radius: 6px;
  text-align: center;
  font-size: 10.5px;
  font-weight: 620;
  font-variant-numeric: tabular-nums;
  color: var(--of-hud-flat);
}
.of-hud-row-pct[data-tone="up"] {
  color: var(--of-hud-up);
  background: color-mix(in srgb, var(--of-hud-up) 13%, transparent);
}
.of-hud-row-pct[data-tone="down"] {
  color: var(--of-hud-down);
  background: color-mix(in srgb, var(--of-hud-down) 13%, transparent);
}
.of-hud-row-pct[data-tone="flat"] { background: rgba(255, 255, 255, 0.05); }
.of-hud-spark {
  position: relative;
  width: 46px;
  height: 18px;
  opacity: 0.9;
}
.of-hud-spark .of-quote-spark {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: auto;
  height: 18px;
}
.of-hud-spark[data-tone="up"] .of-quote-spark path:first-child { fill: var(--of-hud-up); }
.of-hud-spark[data-tone="up"] .of-quote-spark path:last-child { stroke: var(--of-hud-up); }
.of-hud-spark[data-tone="down"] .of-quote-spark path:first-child { fill: var(--of-hud-down); }
.of-hud-spark[data-tone="down"] .of-quote-spark path:last-child { stroke: var(--of-hud-down); }
.of-hud-spark[data-tone="flat"] .of-quote-spark path:first-child { fill: var(--of-hud-flat); }
.of-hud-spark[data-tone="flat"] .of-quote-spark path:last-child { stroke: var(--of-hud-flat); }

/* footer */
.of-hud-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 8px 0 11px;
  border-top: 1px solid var(--of-hud-line);
  font-size: 9.5px;
  color: rgba(226, 238, 236, 0.42);
  letter-spacing: 0.01em;
}
.of-hud-foot-time {
  flex: none;
  font-family: var(--of-mono);
  font-variant-numeric: tabular-nums;
  color: rgba(226, 238, 236, 0.52);
}
.of-hud-foot-sep { opacity: 0.5; }
.of-hud-foot-note {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  font-size: 9.5px;
  color: inherit;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
button.of-hud-foot-note { cursor: pointer; }
button.of-hud-foot-note:hover { color: rgba(255, 210, 205, 0.9); }
.of-hud-foot-note[data-error="true"] { color: #ffb6ae; }
.of-hud-foot-btn { width: 22px; height: 22px; color: rgba(226, 238, 236, 0.5); }
.of-hud-foot-btn:hover { color: var(--of-hud-ink); }

/* ---------------------------------------------------- settings sheet */
.of-hset-backdrop {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  pointer-events: auto;
  background: color-mix(in srgb, #0e161b 40%, transparent);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  animation: of-hset-scrim 160ms linear both;
}
@keyframes of-hset-scrim { from { opacity: 0; } to { opacity: 1; } }
.of-hset {
  display: flex;
  flex-direction: column;
  width: min(560px, 100%);
  max-height: min(86vh, 780px);
  overflow: hidden;
  border-radius: 16px;
  border: 0.5px solid var(--of-border-strong);
  background: var(--of-surface);
  color: var(--of-text);
  box-shadow:
    0 40px 100px -48px rgba(0, 0, 0, 0.65),
    0 2px 10px rgba(0, 0, 0, 0.1);
  animation: of-hset-rise 200ms var(--of-ease-out) both;
}
@keyframes of-hset-rise {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
.of-hset[data-reduced="true"] { animation: of-hset-scrim 160ms linear both; }
.of-hset-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  padding: 13px 12px 12px 16px;
  border-bottom: 0.5px solid var(--of-border);
  background:
    radial-gradient(120% 160% at 0% 0%, color-mix(in srgb, var(--of-brand) 8%, transparent) 0%, transparent 60%),
    var(--of-surface);
}
.of-hset-mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 9px;
  color: var(--of-brand);
  background: color-mix(in srgb, var(--of-brand) 10%, transparent);
}
.of-hset-titles { flex: 1; min-width: 0; }
.of-hset-title {
  margin: 0;
  font-size: 14px;
  line-height: 1.3;
  font-weight: 650;
  letter-spacing: -0.006em;
}
.of-hset-sub { margin-top: 2px; font-size: 10.5px; color: var(--of-text-2); }
.of-hset-close { flex: none; }
.of-hset-body {
  min-height: 0;
  overflow-y: auto;
  padding: 2px 16px 16px;
  scrollbar-width: thin;
}
.of-hset-section {
  padding: 14px 0;
  border-bottom: 0.5px solid var(--of-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.of-hset-section:last-child { border-bottom: 0; padding-bottom: 4px; }
.of-hset-section-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.of-hset-section-label {
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--of-text-2);
}
.of-hset-section-meta {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--of-text-2);
  font-variant-numeric: tabular-nums;
}
.of-hset-field { display: flex; flex-direction: column; gap: 6px; }
.of-hset-line {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 28px;
}
.of-hset-label {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  font-weight: 500;
}
.of-hset-value {
  flex: none;
  min-width: 42px;
  text-align: right;
  font-size: 11.5px;
  color: var(--of-text-2);
  font-variant-numeric: tabular-nums;
}
.of-hset-hint {
  font-size: 10.5px;
  line-height: 1.55;
  color: var(--of-text-2);
}
.of-hset-error { font-size: 10.5px; line-height: 1.55; color: var(--of-up); }

/* switch */
.of-hset-switch {
  appearance: none;
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--of-text-2) 26%, transparent);
  cursor: pointer;
  transition: background-color 180ms var(--of-ease);
}
.of-hset-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--of-surface);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24);
  transition: transform 180ms var(--of-ease);
}
.of-hset-switch[aria-checked="true"] { background: var(--of-brand); }
.of-hset-switch[aria-checked="true"]::after { transform: translateX(14px); }
.of-hset-switch:disabled { opacity: 0.42; cursor: default; }

/* desktop status line */
.of-hset-status {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 16px;
  font-size: 10.8px;
  color: var(--of-text-2);
  line-height: 1.45;
}
.of-hset-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--of-text-2);
}
.of-hset-status[data-tone="ok"] .of-hset-dot { background: var(--dsw-alias-state-success-primary, #1f9d63); }
.of-hset-status[data-tone="warn"] .of-hset-dot { background: var(--of-gold); }
.of-hset-status-text { flex: none; font-weight: 500; }
.of-hset-status-reason {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--of-text-2);
  opacity: 0.85;
}

/* symbols grid */
.of-hset-symbols {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 6px;
}
.of-hset-symbol {
  appearance: none;
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  padding: 7px 9px;
  border: 0.5px solid var(--of-border);
  border-radius: 9px;
  background: transparent;
  color: var(--of-text);
  font: inherit;
  font-size: 11.5px;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 150ms var(--of-ease),
    border-color 150ms var(--of-ease),
    color 150ms var(--of-ease);
}
.of-hset-symbol:hover { background: var(--of-surface-2); }
.of-hset-symbol[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--of-brand) 42%, transparent);
  background: color-mix(in srgb, var(--of-brand) 8%, transparent);
}
.of-hset-check {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  flex: none;
  border: 1px solid var(--of-border-strong);
  border-radius: 4px;
  font-size: 9px;
  line-height: 1;
  color: var(--of-surface);
}
.of-hset-symbol[aria-pressed="true"] .of-hset-check {
  background: var(--of-brand);
  border-color: var(--of-brand);
  color: #fff;
}
.of-hset-symbol-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* instrument search (v0.3) */
.of-hset-search { display: flex; flex-direction: column; gap: 6px; }
.of-hset-search-input { flex: none; width: 100%; }
.of-hset-results {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 208px;
  overflow-y: auto;
  padding: 4px;
  border: 0.5px solid var(--of-border);
  border-radius: 10px;
  background: var(--of-surface-2);
  scrollbar-width: thin;
}
.of-hset-result {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px 5px 8px;
  border-radius: 8px;
}
.of-hset-result:hover { background: var(--of-surface); }
.of-hset-result[data-selected="true"] { opacity: 0.72; }
.of-hset-result-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.of-hset-result-name {
  font-size: 12px;
  font-weight: 550;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.of-hset-result-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: var(--of-text-2);
  font-variant-numeric: tabular-nums;
}
.of-hset-result-code { font-family: var(--of-mono); }
.of-hset-result-market {
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--of-text-2) 12%, transparent);
}
.of-hset-result-add { flex: none; padding: 4px 9px; font-size: 10.5px; }
.of-hset-result-add:disabled { opacity: 0.55; cursor: default; }
.of-hset-result-empty {
  padding: 10px 8px;
  text-align: center;
  font-size: 11px;
  color: var(--of-text-2);
}

/* selected custom instrument chips */
.of-hset-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.of-hset-chips-head { flex: none; font-size: 10.5px; color: var(--of-text-2); }
.of-hset-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  max-width: 100%;
  padding: 3px 4px 3px 9px;
  border: 0.5px solid color-mix(in srgb, var(--of-brand) 34%, transparent);
  border-radius: 99px;
  background: color-mix(in srgb, var(--of-brand) 8%, transparent);
  color: var(--of-text);
  font-size: 11px;
}
.of-hset-chip-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.of-hset-chip-remove {
  appearance: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex: none;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--of-text-2);
  cursor: pointer;
  transition: background-color 140ms var(--of-ease), color 140ms var(--of-ease);
}
.of-hset-chip-remove:hover {
  background: color-mix(in srgb, var(--of-text-2) 18%, transparent);
  color: var(--of-text);
}
.of-hset-chip-remove:disabled { opacity: 0.4; cursor: default; }
.of-hset-warn { color: color-mix(in srgb, var(--of-gold) 72%, var(--of-text)); }

/* boss key */
.of-hset-combo {
  align-self: flex-start;
  padding: 3px 8px;
  border: 0.5px solid var(--of-border);
  border-radius: 6px;
  background: var(--of-surface-2);
  color: var(--of-text-2);
  font-family: var(--of-mono);
  font-size: 10.5px;
  letter-spacing: 0.01em;
}
.of-hset-combo[data-off="true"] { opacity: 0.6; }
.of-hset-panic .of-hset-actions { margin-top: 2px; }

/* slider / select / input / segmented */
.of-hset-range {
  flex: 1;
  min-width: 100px;
  height: 20px;
  accent-color: var(--of-brand);
  cursor: pointer;
}
.of-hset-range:disabled { opacity: 0.45; cursor: default; }
.of-hset-select {
  flex: none;
  max-width: 160px;
  padding: 6px 8px;
  border: 0.5px solid var(--of-border);
  border-radius: 8px;
  background: var(--of-surface);
  color: var(--of-text);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.of-hset-select:focus-visible { outline: 2px solid var(--of-brand); outline-offset: 1px; }
.of-hset-input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  border: 0.5px solid var(--of-border);
  border-radius: 8px;
  background: var(--of-surface);
  color: var(--of-text);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  transition: border-color 150ms var(--of-ease), box-shadow 150ms var(--of-ease);
}
.of-hset-input::placeholder { color: var(--of-text-2); }
.of-hset-input:focus {
  border-color: color-mix(in srgb, var(--of-brand) 55%, var(--of-border));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--of-brand) 12%, transparent);
}
.of-hset-count {
  flex: none;
  min-width: 44px;
  text-align: right;
  font-size: 10.5px;
  color: var(--of-text-2);
  font-variant-numeric: tabular-nums;
}
.of-hset-seg {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 0.5px solid var(--of-border);
  border-radius: 9px;
  background: var(--of-surface-2);
}
.of-hset-seg-btn {
  appearance: none;
  min-width: 34px;
  padding: 5px 9px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--of-text-2);
  font: inherit;
  font-size: 11.5px;
  line-height: 1;
  cursor: pointer;
  transition: color 150ms var(--of-ease), background-color 150ms var(--of-ease);
}
.of-hset-seg-btn:hover { color: var(--of-text); }
.of-hset-seg-btn[aria-pressed="true"] {
  background: var(--of-surface);
  color: var(--of-text);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 0.5px var(--of-border);
}

.of-hset-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.of-hset-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  padding-top: 10px;
  font-size: 10.5px;
  color: var(--of-text-2);
}

/* -------------------------------------------------------- responsive */
@media (max-width: 560px) {
  .of-hset-backdrop { padding: 10px; align-items: flex-end; }
  .of-hset { max-height: 92vh; width: 100%; }
  .of-hset-body { padding: 2px 12px 12px; }
  .of-hud-title { font-size: 12px; }
}

/* ---------------------------------------------------- reduced motion */
@media (prefers-reduced-motion: reduce) {
  .of-hud,
  .of-hud *,
  .of-hset,
  .of-hset * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .of-hud-mascot::after { animation: none !important; opacity: 0 !important; }
}
`;var Wo=String.raw`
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
`;var xo="dsh-openfin:hud",go="dsh-openfin:hud-settings",Ia=400,Ha=6,Da=12,Fa=24,Jo=20,Yo=100,_a=5e3,qa=6e5,Ba=18,ja=new Set(["s","m","l"]),Ua=/^\d{1,3}\.[A-Za-z0-9_]+$/,Qo="em:",tr="CommandOrControl+Shift+H",jt=Object.freeze([{id:"CommandOrControl+Shift+H",accelerator:"CommandOrControl+Shift+H",label:"Ctrl/⌘ + Shift + H"},{id:"Alt+X",accelerator:"Alt+X",label:"Alt + X"},{id:"CommandOrControl+Alt+H",accelerator:"CommandOrControl+Alt+H",label:"Ctrl/⌘ + Alt + H"},{id:"CommandOrControl+Shift+Space",accelerator:"CommandOrControl+Shift+Space",label:"Ctrl/⌘ + Shift + Space"}].map(e=>Object.freeze(e))),Ka=new Set(jt.map(e=>e.accelerator)),wt=Object.freeze([{id:"sh000001",name:"上证指数",kind:"index"},{id:"sz399001",name:"深证成指",kind:"index"},{id:"sz399006",name:"创业板指",kind:"index"},{id:"hkHSI",name:"恒生指数",kind:"index"},{id:"usIXIC",name:"纳斯达克",kind:"index"},{id:"usSPX",name:"标普500",kind:"index"},{id:"usDJIA",name:"道琼斯",kind:"index"},{id:"hfGC",name:"COMEX黄金",kind:"commodity"},{id:"fxUDI",name:"美元指数",kind:"fx"},{id:"btc",name:"BTC",kind:"crypto"},{id:"eth",name:"ETH",kind:"crypto"}].map(e=>Object.freeze(e))),$a=new Set(wt.map(e=>e.id)),Ga=new Map(wt.map(e=>[e.id,e])),Ut=Object.freeze({version:1,inline:!1,desktop:!1,collapsed:!1,symbols:Object.freeze(["sh000001","sz399001","hkHSI","usIXIC","btc"]),catalog:Object.freeze({}),opacity:85,idleOpacity:35,idleAfterMs:3e4,hoverFull:!0,size:"m",title:"OpenFin",showSpark:!0,position:Object.freeze({x:0,y:0}),panicEnabled:!0,panicShortcut:tr}),ve=null,bo=new Set,_t=0,Zo=!1,er=!1,Be=0,Ze=null,Ft=0,vt=0;function or(){if(typeof window>"u")return null;try{let e=window.localStorage.getItem(xo);if(!e)return null;let t=JSON.parse(e);return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function rr(e){if(!(typeof window>"u"))try{window.localStorage.setItem(xo,JSON.stringify(e))}catch{}}function yt(e,t){return typeof e=="boolean"?e:t}function ho(e,t,o,r){let a=typeof e=="number"?e:Number(e);return Number.isFinite(a)?Math.min(o,Math.max(t,Math.round(a))):r}function Xa(e,t){if(typeof e!="string")return t;let o=e.replace(/\s+/g," ").trim().slice(0,Ba);return o.length>0?o:t}function yo(e){if(typeof e!="string"||!e.startsWith(Qo))return null;let t=e.slice(Qo.length);return Ua.test(t)?t:null}function vo(e){return yo(e)!==null}function Pe(e,t){let o=typeof e=="string"?e:"",r=t&&typeof t=="object"?t.catalog:null,a=r&&typeof r=="object"?r[o]:null;if(a&&typeof a.name=="string"&&a.name!=="")return a.name;let n=Ga.get(o);return n?n.name:o}function ar(e){let t=jt.find(o=>o.accelerator===e||o.id===e);return t?t.label:""}function Va(e,t){if(!Array.isArray(e))return t.slice();let o=new Set,r=[];for(let a of e)if(!(typeof a!="string"||o.has(a))&&!(!$a.has(a)&&yo(a)===null)&&(o.add(a),r.push(a),r.length>=Ha))break;return r.length>0?r:t.slice()}function Wa(e,t){let o=e!==null&&typeof e=="object"&&!Array.isArray(e)?e:{},r={},a=0;for(let n of t){if(a>=Da)break;let i=yo(n);if(i===null)continue;let s=o[n];if(!s||typeof s!="object"||Array.isArray(s))continue;let l=typeof s.name=="string"?s.name.trim().slice(0,Fa):"";l!==""&&(r[n]={name:l,secid:i,code:typeof s.code=="string"?s.code.slice(0,12):"",market:typeof s.market=="string"?s.market.slice(0,12):"",kind:s.kind==="index"?"index":"stock"},a+=1)}return r}function Ja(e,t){if(!yt(e.panicEnabled,t.panicEnabled!==!1))return{panicEnabled:!1,panicShortcut:""};let r=typeof e.panicShortcut=="string"?e.panicShortcut:typeof t.panicShortcut=="string"?t.panicShortcut:"";return{panicEnabled:!0,panicShortcut:Ka.has(r)?r:tr}}function Ya(e,t){if(e===null||typeof e!="object")return{x:t.x,y:t.y};let o=Number(e.x),r=Number(e.y);return!Number.isFinite(o)||!Number.isFinite(r)?{x:t.x,y:t.y}:{x:Math.round(o),y:Math.round(r)}}function zt(e,t){let o=t!==null&&typeof t=="object"?t:{},r=o.symbols===void 0?e.symbols.slice():Va(o.symbols,e.symbols),a=Wa(o.catalog===void 0?e.catalog:o.catalog,r),n=Ja(o,e);return{version:1,inline:yt(o.inline,e.inline),desktop:yt(o.desktop,e.desktop),collapsed:yt(o.collapsed,e.collapsed),symbols:r,catalog:a,opacity:o.opacity===void 0?e.opacity:ho(o.opacity,Jo,Yo,e.opacity),idleOpacity:o.idleOpacity===void 0?e.idleOpacity:ho(o.idleOpacity,Jo,Yo,e.idleOpacity),idleAfterMs:o.idleAfterMs===void 0?e.idleAfterMs:o.idleAfterMs===0?0:ho(o.idleAfterMs,_a,qa,e.idleAfterMs),hoverFull:yt(o.hoverFull,e.hoverFull),size:typeof o.size=="string"&&ja.has(o.size)?o.size:e.size,title:o.title===void 0?e.title:Xa(o.title,e.title),showSpark:yt(o.showSpark,e.showSpark),position:o.position===void 0?{x:e.position.x,y:e.position.y}:Ya(o.position,e.position),panicEnabled:n.panicEnabled,panicShortcut:n.panicShortcut}}function Qa(e){let t={};if(e!==null&&typeof e=="object")for(let[o,r]of Object.entries(e))t[o]={...r};return t}function qt(e){return{...e,symbols:Array.isArray(e.symbols)?e.symbols.slice():[],catalog:Qa(e.catalog),position:{x:e.position.x,y:e.position.y}}}function nr(e,t){return JSON.stringify(qt(e))===JSON.stringify(qt(t))}function ge(){return ve===null&&(ve=zt(Ut,or()||{})),qt(ve)}function wo(){let e=ge();for(let t of Array.from(bo))try{t(e)}catch{}}function lt(e){return ve===null&&(ve=zt(Ut,or()||{})),ve=zt(ve,e&&typeof e=="object"?e:{}),_t+=1,rr(ve),wo(),qt(ve)}function Kt(e){return typeof e!="function"?()=>{}:(bo.add(e),er||(er=!0,Za()),Zo||(Zo=!0,en()),()=>{bo.delete(e)})}function et(e){let t=e&&typeof e=="object"?e:ge(),{desktop:o,...r}=t;Ze=r,vt=0,Be&&clearTimeout(Be),Be=setTimeout(Bt,Ia)}function Bt(){Be&&(clearTimeout(Be),Be=0),Ft&&(clearTimeout(Ft),Ft=0);let e=Ze;Ze=null,e&&it({config:e},void 0,{keepalive:!0}).then(()=>{vt=0},()=>{Ze===null&&(vt>=3||(vt+=1,Ze=e,Ft=setTimeout(Bt,1200*vt)))})}function sr(e){let t=e===!0;Be&&(clearTimeout(Be),Be=0);let o=Ze;return Ze=null,vt=0,it(o?{config:o,desktop:t}:{desktop:t}).then(a=>a,()=>null)}function ir(){if(!(typeof window>"u"))try{window.dispatchEvent(new CustomEvent(go))}catch{}}function $t(e,t){if(typeof t!="string"||t==="")return!1;let o=t.split("+").map(l=>l.trim()).filter(Boolean);if(o.length===0)return!1;let r=o[o.length-1].toLowerCase(),a=new Set(o.slice(0,-1).map(l=>l.toLowerCase())),n=a.has("commandorcontrol")||a.has("control")||a.has("ctrl")||a.has("command")||a.has("cmd"),i=a.has("shift"),s=a.has("alt")||a.has("option");return e.ctrlKey!==n&&!(a.has("commandorcontrol")&&e.metaKey)||e.shiftKey!==i||e.altKey!==s?!1:r==="space"?e.code==="Space"||e.key===" ":e.key.toLowerCase()===r}function lr(e){if(typeof window>"u"||typeof e!="function")return()=>{};let t=()=>e();return window.addEventListener(go,t),()=>{window.removeEventListener(go,t)}}function Za(){typeof window>"u"||(window.addEventListener("storage",e=>{if(!e||e.key!==xo||typeof e.newValue!="string")return;let t;try{t=JSON.parse(e.newValue)}catch{return}let o=zt(Ut,t!==null&&typeof t=="object"?t:{});ve!==null&&nr(ve,o)||(ve=o,_t+=1,wo())}),window.addEventListener("pagehide",Bt),typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Bt()}))}function en(){if(typeof window>"u")return;let e=()=>{let t=_t;Dt().then(o=>{let r=o&&o.config;if(!r||typeof r!="object"||_t!==t)return;if(Ze!==null){et(ge());return}let a=zt(Ut,r),n=ge();nr(n,a)||(ve=a,rr(ve),wo())},()=>{})};typeof queueMicrotask=="function"?queueMicrotask(e):setTimeout(e,0)}var k=require("react");var cr=new Map;function tn(e){let t=cr.get(e);return t===void 0&&(t=new Intl.NumberFormat("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),cr.set(e,t)),t}function ne(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":tn(t).format(e)}function fe(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":(e>0?"+":"")+e.toFixed(t)+"%"}function dr(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":(e>0?"+":"")+e.toFixed(t)}function Xt(e){if(typeof e!="number"||!Number.isFinite(e))return"—";let t=Math.abs(e);return t>=1e12?Gt(e/1e12)+"万亿":t>=1e8?Gt(e/1e8)+"亿":t>=1e4?Gt(e/1e4)+"万":Gt(e)}function Gt(e){let t=Math.abs(e),o=t>=100?0:t>=10?1:2;return e.toFixed(o)}function kt(e){if(typeof e!="number"||!Number.isFinite(e))return"—";let t=new Date(e),o=r=>String(r).padStart(2,"0");return`${o(t.getHours())}:${o(t.getMinutes())}:${o(t.getSeconds())}`}function be(e){return typeof e!="number"||!Number.isFinite(e)||Math.abs(e)<1e-9?"flat":e>0?"up":"down"}var je=require("react");function Vt(e,t=420){let[o,r]=(0,je.useState)(e),a=(0,je.useRef)(e),n=(0,je.useRef)(e);return(0,je.useEffect)(()=>{if(typeof e!="number"||!Number.isFinite(e)){a.current=e,n.current=e,r(e);return}let i=typeof a.current=="number"&&Number.isFinite(a.current)?a.current:e;if(i===e){n.current!==e&&(n.current=e,r(e));return}if(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){a.current=e,r(e);return}let l=performance.now(),f=0,h=m=>{let E=Math.min(1,(m-l)/t),g=1-Math.pow(1-E,3),x=i+(e-i)*g;a.current=x,n.current=x,r(x),E<1?f=requestAnimationFrame(h):(a.current=e,n.current=e,r(e))};return f=requestAnimationFrame(h),()=>cancelAnimationFrame(f)},[e,t]),o}function fr(e){let[t,o]=(0,je.useState)(()=>typeof window<"u"&&window.matchMedia?window.matchMedia(e).matches:!1);return(0,je.useEffect)(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=window.matchMedia(e),a=()=>o(r.matches);return o(r.matches),r.addEventListener("change",a),()=>r.removeEventListener("change",a)},[e]),t}var Wt=require("react");function Jt({values:e,up:t}){if(!Array.isArray(e)||e.length<3)return null;let o=1/0,r=-1/0;for(let f of e)f<o&&(o=f),f>r&&(r=f);let a=r-o||1,i=e.map((f,h)=>{let m=h/(e.length-1)*100,E=100-(f-o)/a*96-2;return[m,E]}).map(([f,h],m)=>(m===0?"M":"L")+f.toFixed(2)+" "+h.toFixed(2)).join(" "),s=i+" L100 100 L0 100 Z",l=t?"var(--of-up)":"var(--of-down)";return(0,Wt.createElement)("svg",{className:"of-quote-spark",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,focusable:!1},(0,Wt.createElement)("path",{d:s,fill:l,opacity:.1}),(0,Wt.createElement)("path",{d:i,fill:"none",stroke:l,strokeWidth:1.4,strokeLinejoin:"round",strokeLinecap:"round",opacity:.9}))}var on=3e4,xr=44,rn=62,an=6,Nt=rn+an+xr,ct=xr,tt=8,pr=24,nn=16,ur=18,mr=Object.freeze({s:300,m:330,l:368}),hr=Object.freeze({hkHSI:"100.HSI",usIXIC:"100.NDX",usSPX:"100.SPX",usDJIA:"100.DJIA",hfGC:"101.GC00Y",fxUDI:"100.UDI",btc:"BTC",eth:"ETH"});function sn(e){return 84+Math.max(1,e)*31}function gr(){return typeof window>"u"?{w:1280,h:800}:{w:window.innerWidth||1280,h:window.innerHeight||800}}function ln(){let[e,t]=(0,k.useState)(gr);return(0,k.useEffect)(()=>{let o=()=>t(gr());return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)},[]),e}function St(e,t,o){return t>o?t:Math.min(o,Math.max(t,e))}function cn(e){return!e||typeof e!="object"?!0:Math.round(Number(e.x)||0)===0&&Math.round(Number(e.y)||0)===0}function br(e,t,o,r,a){let n=cn(e)?{x:t.w-Nt-pr,y:t.h-ct-pr}:{x:Number(e.x)||0,y:Number(e.y)||0},i=St(n.x,tt,t.w-Nt-tt),s=St(n.y,tt,t.h-ct-tt);if(!o){let l=St(i+Nt-r,tt,t.w-r-tt),f=St(s+ct-a,tt,t.h-a-tt);i=l+r-Nt,s=f+a-ct}return{x:Math.round(i),y:Math.round(s)}}var dn={gear:e=>(0,k.createElement)("g",null,(0,k.createElement)("circle",{cx:12,cy:12,r:3.3,strokeWidth:e}),(0,k.createElement)("path",{d:"M12 3.4v2.3M12 18.3v2.3M3.4 12h2.3M18.3 12h2.3M5.9 5.9l1.6 1.6M16.5 16.5l1.6 1.6M5.9 18.1l1.6-1.6M16.5 7.5l1.6-1.6",strokeWidth:e})),collapse:e=>(0,k.createElement)("path",{d:"M6.5 12h11",strokeWidth:e}),eye:e=>(0,k.createElement)("g",null,(0,k.createElement)("path",{d:"M2.8 12S6.4 5.6 12 5.6 21.2 12 21.2 12 17.6 18.4 12 18.4 2.8 12 2.8 12Z",strokeWidth:e}),(0,k.createElement)("circle",{cx:12,cy:12,r:2.7,strokeWidth:e}))};function ko({name:e,size:t=13,strokeWidth:o=1.6}){let r=dn[e];return r?(0,k.createElement)("svg",{viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1,style:{display:"block",flex:"none"}},r(o)):null}function fn({fallbackName:e,quote:t,showSpark:o,onOpen:r}){let a=Vt(t&&typeof t.price=="number"?t.price:null,420),n=t&&typeof t.pct=="number"?t.pct:null,i=t?be(n):"flat",s=t&&t.name||e||"",l=t&&typeof t.digits=="number"?t.digits:2,f=t?ne(a,l):"—",h=t?fe(n):"—";return(0,k.createElement)("div",{className:"of-hud-row",role:"button",tabIndex:0,"data-hud-action":"open","aria-label":s+" "+f+" "+h,title:s,onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),r?.())}},(0,k.createElement)("span",{className:"of-hud-row-name"},s),(0,k.createElement)("span",{className:"of-hud-row-price"},f),(0,k.createElement)("span",{className:"of-hud-row-pct","data-tone":i},h),o?(0,k.createElement)("span",{className:"of-hud-spark","data-tone":i,"aria-hidden":!0},t&&Array.isArray(t.spark)?(0,k.createElement)(Jt,{values:t.spark,up:n>=0}):null):null)}function yr({t:e,config:t,onChange:o,onConfigure:r,onOpenDashboard:a,hidden:n,onPanic:i}){let s=ln(),l=fr("(prefers-reduced-motion: reduce)"),[f,h]=(0,k.useState)(null),[m,E]=(0,k.useState)(!0),[g,x]=(0,k.useState)(null),[N,T]=(0,k.useState)(!1),[b,v]=(0,k.useState)(!1),[y,P]=(0,k.useState)(!1),[M,B]=(0,k.useState)(!1),[K,re]=(0,k.useState)(null),[q,R]=(0,k.useState)(!1),[S,D]=(0,k.useState)(t.title||"OpenFin"),[A,H]=(0,k.useState)(0),U=(0,k.useRef)(null),pe=(0,k.useRef)(null),xe=(0,k.useRef)(null),ue=(0,k.useRef)(null),Ee=(0,k.useRef)(null),ie=(0,k.useRef)(0),le=(0,k.useRef)(0),Re=(0,k.useRef)(!1),Xe=(0,k.useRef)(null),pt=e("meta.direction")==="intl"?"intl":"cn",J=t.collapsed===!0,Ve=mr[t.size]?t.size:"m",Le=mr[Ve],Ce=(0,k.useMemo)(()=>(Array.isArray(t.symbols)?t.symbols:[]).map($=>({id:$,fallbackName:Pe($,t)})),[t.symbols,t.catalog]),Te=Array.isArray(t.symbols)?t.symbols.join("|"):"",We=(0,k.useMemo)(()=>{let C=new Map,$=f&&Array.isArray(f.quotes)?f.quotes:[];for(let Z of $)Z&&typeof Z.id=="string"&&C.set(Z.id,Z);for(let Z of Object.keys(hr)){let se=C.get(hr[Z]);se&&!C.has(Z)&&C.set(Z,se)}return C},[f]),ce=J?ct:A||sn(Ce.length),ut=br(t.position,s,J,Le,ce),Me=K||ut,Je=J?Me.x:Me.x+Nt-Le,Ie=J?Me.y:Me.y+ct-ce;(0,k.useEffect)(()=>{if(n)return;let C=!0,$=new AbortController,Z=Array.isArray(t.symbols)?t.symbols.slice():[],se=0,qe=async()=>{if(!(typeof document<"u"&&document.hidden))try{let nt=await xt(Z,$.signal);if(!C)return;h(nt),x(null)}catch(nt){if(!C||nt&&nt.name==="AbortError")return;x(nt&&nt.message||String(nt))}finally{C&&E(!1)}};Xe.current=qe,E(!0);let at=()=>{clearTimeout(se),se=setTimeout(async()=>{typeof document<"u"&&document.hidden||(await qe(),C&&at())},on)},qo=()=>{if(typeof document<"u"&&document.hidden){clearTimeout(se),se=0;return}qe(),at()};return qe(),at(),document.addEventListener("visibilitychange",qo),()=>{C=!1,$.abort(),clearTimeout(se),Xe.current=null,document.removeEventListener("visibilitychange",qo)}},[Te,n]),(0,k.useEffect)(()=>{q||D(t.title||"")},[t.title,q]),(0,k.useEffect)(()=>{if(!q)return;let C=xe.current;if(C)try{C.focus(),C.select()}catch{}},[q]),(0,k.useLayoutEffect)(()=>{if(J){H(0);return}let C=pe.current;if(!C)return;let $=()=>{let se=C.offsetHeight;se>0&&H(se)};$();let Z=null;return typeof ResizeObserver=="function"&&(Z=new ResizeObserver($),Z.observe(C)),()=>{Z&&Z.disconnect()}},[J,Ve,Te,t.showSpark]),(0,k.useEffect)(()=>{let C=Number(t.idleAfterMs)||0;if(le.current&&clearTimeout(le.current),le.current=0,Re.current=!1,P(!1),!(C<=0))return le.current=setTimeout(()=>{Re.current=!0,P(!0)},C),()=>{le.current&&(clearTimeout(le.current),le.current=0)}},[t.idleAfterMs]);let u=(0,k.useCallback)(()=>{let C=Number(t.idleAfterMs)||0;le.current&&(clearTimeout(le.current),le.current=0),Re.current&&(Re.current=!1,P(!1)),C>0&&(le.current=setTimeout(()=>{Re.current=!0,P(!0)},C))},[t.idleAfterMs]),F=St(Number(t.opacity)||100,20,100)/100,X=St(Number(t.idleOpacity)||20,20,100)/100,Se=(N||M||b)&&t.hoverFull!==!1?1:y?X:F,ye=()=>{D(t.title||""),R(!0)},p=()=>{R(!1);let C=S.replace(/\s+/g," ").trim().slice(0,ur);C&&C!==t.title&&o?.({title:C})},j=()=>{R(!1),D(t.title||"")},ee=C=>{if(C.button!==0||C.isPrimary===!1)return;let $=C.target;if(!($&&typeof $.closest=="function"&&$.closest('[data-hud-no-drag="true"]'))&&!ue.current){ue.current={pointerId:C.pointerId,x:C.clientX,y:C.clientY,origin:Me,moved:!1,target:C.target};try{U.current&&U.current.setPointerCapture(C.pointerId)}catch{}u()}},de=C=>{u();let $=ue.current;if(!$||$.pointerId!==C.pointerId)return;let Z=C.clientX-$.x,se=C.clientY-$.y;if(!$.moved){if(Z*Z+se*se<nn)return;$.moved=!0,B(!0)}let qe=br({x:$.origin.x+Z,y:$.origin.y+se},s,J,Le,ce);Ee.current=qe,!ie.current&&(ie.current=requestAnimationFrame(()=>{ie.current=0,Ee.current&&re(Ee.current)}))},rt=()=>{ue.current=null,Ee.current=null,re(null),B(!1),ie.current&&(cancelAnimationFrame(ie.current),ie.current=0)},Ae=C=>{let $=ue.current;if(!$||C&&$.pointerId!==C.pointerId)return;ue.current=null,B(!1),ie.current&&(cancelAnimationFrame(ie.current),ie.current=0);let Z=$.moved?Ee.current||$.origin:null;Ee.current=null,re(null);try{U.current&&U.current.hasPointerCapture&&U.current.hasPointerCapture($.pointerId)&&U.current.releasePointerCapture($.pointerId)}catch{}if($.moved){Z&&o?.({position:{x:Z.x,y:Z.y}});return}let se=$.target,qe=se&&typeof se.closest=="function"?se.closest("[data-hud-action]"):null,at=qe?qe.getAttribute("data-hud-action"):"";at==="expand"?o?.({collapsed:!1}):at==="title"?ye():at==="open"&&a?.()};if(n)return null;let _e=Ce.length>0?Ce[0]:null,Ye=_e&&We.get(_e.id)||null,Ct=Ye&&typeof Ye.pct=="number"?Ye.pct:null,mt=Ye?be(Ct):"flat",fo=Ye?fe(Ct):m&&!g?"…":"—",ya=f&&typeof f.updatedAt=="number"?kt(f.updatedAt):m?e("hud.waiting"):"—",va=J?(0,k.createElement)("div",{key:"chip",className:"of-hud-chip-row",role:"button",tabIndex:0,"data-hud-action":"expand","aria-label":e("hud.collapsedHint"),title:e("hud.expand"),onKeyDown:C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),o?.({collapsed:!1}))}},(0,k.createElement)("span",{className:"of-hud-pill","data-tone":mt,title:_e?_e.fallbackName+" "+fo:e("hud.waiting")},fo),(0,k.createElement)("span",{className:"of-hud-mascot"},(0,k.createElement)(Qe,{size:22}))):null,wa=q?(0,k.createElement)("input",{key:"title-input",className:"of-hud-title-input",ref:xe,value:S,maxLength:ur,"data-hud-no-drag":"true","aria-label":e("hud.titleLabel"),onChange:C=>D(C.target.value),onBlur:p,onKeyDown:C=>{C.key==="Enter"?(C.preventDefault(),p()):C.key==="Escape"&&(C.preventDefault(),C.stopPropagation(),j())}}):(0,k.createElement)("div",{key:"title",className:"of-hud-title","data-hud-action":"title",role:"button",tabIndex:0,title:e("hud.titleLabel"),onKeyDown:C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),ye())}},t.title||e("hud.title")),ka=(0,k.createElement)("div",{className:"of-hud-head"},(0,k.createElement)("span",{className:"of-hud-face"},(0,k.createElement)(Qe,{size:15})),wa,(0,k.createElement)("div",{className:"of-hud-actions"},typeof i=="function"?(0,k.createElement)("button",{type:"button",className:"of-hud-ibtn of-hud-panic-btn","data-hud-no-drag":"true",title:e("hud.panicNow"),"aria-label":e("hud.panicNow"),onClick:()=>i()},(0,k.createElement)(ko,{name:"eye"})):null,(0,k.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true",title:e("hud.collapse"),"aria-label":e("hud.collapse"),onClick:()=>o?.({collapsed:!0})},(0,k.createElement)(ko,{name:"collapse"})),(0,k.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true",title:e("hud.settings"),"aria-label":e("hud.settings"),onClick:()=>r?.()},(0,k.createElement)(ko,{name:"gear"})),(0,k.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true","data-danger":"true",title:e("hud.close"),"aria-label":e("hud.close"),onClick:()=>o?.({inline:!1})},(0,k.createElement)(ae,{name:"close",size:13})))),Na=(0,k.createElement)("div",{className:"of-hud-rows"},Ce.length===0?(0,k.createElement)("div",{className:"of-hud-row",style:{cursor:"default"}},(0,k.createElement)("span",{className:"of-hud-row-name"},e("empty"))):Ce.map(C=>(0,k.createElement)(fn,{key:C.id,fallbackName:C.fallbackName,quote:We.get(C.id)||null,showSpark:t.showSpark!==!1,onOpen:a}))),Sa=g?(0,k.createElement)("button",{type:"button",className:"of-hud-foot-note","data-error":"true","data-hud-no-drag":"true",title:g,onClick:()=>{Xe.current&&Xe.current()}},e("hud.error")):(0,k.createElement)("span",{className:"of-hud-foot-note",title:e("hud.disclaimer")},e("hud.disclaimer")),Aa=(0,k.createElement)("div",{className:"of-hud-foot"},(0,k.createElement)("span",{className:"of-hud-foot-time",title:e("hud.updated")},ya),(0,k.createElement)("span",{className:"of-hud-foot-sep","aria-hidden":!0},"·"),Sa,(0,k.createElement)("button",{type:"button",className:"of-hud-ibtn of-hud-foot-btn","data-hud-no-drag":"true",title:e("hud.openDashboard"),"aria-label":e("hud.openDashboard"),onClick:()=>a?.()},(0,k.createElement)(ae,{name:"external",size:12}))),Ea=J?null:(0,k.createElement)("div",{key:"card",className:"of-hud-card",ref:pe,role:"region","aria-label":t.title||e("hud.title")},ka,Na,Aa);return(0,k.createElement)("div",{ref:U,className:"of-hud",role:"group","aria-label":J?e("hud.collapsedHint"):t.title||e("hud.title"),"data-collapsed":J?"true":"false","data-direction":pt,"data-reduced":l?"true":"false","data-idle":y?"true":"false","data-dragging":M?"true":"false","data-size":Ve,"data-spark":t.showSpark!==!1?"true":"false",style:{left:Je+"px",top:Ie+"px",width:(J?Nt:Le)+"px",height:(J?ct:ce)+"px",opacity:Se,"--of-hud-w":Le+"px"},onPointerDown:ee,onPointerMove:de,onPointerUp:Ae,onPointerCancel:rt,onLostPointerCapture:rt,onPointerEnter:()=>{T(!0),u()},onPointerLeave:()=>T(!1),onFocusCapture:()=>{v(!0),u()},onBlurCapture:C=>{let $=C&&C.relatedTarget;(!$||!U.current||!U.current.contains($))&&v(!1)},onKeyDown:u},va,Ea)}var d=require("react");var No=18,So=[0,1e4,3e4,6e4],pn=[["s","hud.sizeS"],["m","hud.sizeM"],["l","hud.sizeL"]];function Lt({checked:e,label:t,disabled:o,onChange:r,autoFocus:a}){return(0,d.createElement)("button",{type:"button",className:"of-hset-switch",role:"switch","aria-checked":e?"true":"false","aria-label":t,title:t,disabled:!!o,"data-autofocus":a?"true":void 0,onClick:()=>r(!e)})}function vr({t:e,config:t,onChange:o,status:r,onRefreshStatus:a,onClose:n,onPanicNow:i,onOpenAlerts:s}){let[l,f]=(0,d.useState)(!1),[h,m]=(0,d.useState)(!1),[E,g]=(0,d.useState)(t.title||""),[x,N]=(0,d.useState)(""),[T,b]=(0,d.useState)([]),[v,y]=(0,d.useState)(!1),P=(0,d.useRef)(null),M=(0,d.useRef)(n);M.current=n;let B=(0,d.useRef)(!1),K=(0,d.useRef)(!1),re=e("meta.direction")==="intl"?"intl":"cn",q=(0,d.useCallback)(()=>{typeof a=="function"&&a()},[a]);(0,d.useEffect)(()=>{if(!h)return;let p=setTimeout(q,700),j=setTimeout(q,2200),ee=setTimeout(()=>m(!1),2600);return()=>{clearTimeout(p),clearTimeout(j),clearTimeout(ee)}},[h,q]),(0,d.useEffect)(()=>{B.current||g(typeof t.title=="string"?t.title:"")},[t.title]),(0,d.useEffect)(()=>{let p=x.trim();if(p===""){b([]),y(!1);return}let j=new AbortController;y(!0);let ee=setTimeout(()=>{bt(p,j.signal).then(de=>{j.signal.aborted||(b(Array.isArray(de&&de.results)?de.results.slice(0,8):[]),y(!1))},de=>{j.signal.aborted||de&&de.name==="AbortError"||(b([]),y(!1))})},250);return()=>{clearTimeout(ee),j.abort()}},[x]),(0,d.useEffect)(()=>{let p=P.current,j=typeof document<"u"?document.activeElement:null,ee=()=>p?Array.from(p.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]')).filter(Ae=>Ae.offsetParent!==null):[],de=p?p.querySelector('[data-autofocus="true"]')||ee()[0]:null;if(de&&typeof de.focus=="function")try{de.focus()}catch{}let rt=Ae=>{if(Ae.key==="Escape"){let mt=Ae.target;if(mt&&mt.tagName==="INPUT"&&(mt.type==="text"||mt.type==="search"))return;Ae.preventDefault(),Ae.stopPropagation(),M.current?.();return}if(Ae.key!=="Tab"||!p)return;let _e=ee();if(_e.length===0)return;let Ye=_e[0],Ct=_e[_e.length-1];Ae.shiftKey&&document.activeElement===Ye?(Ae.preventDefault(),Ct.focus()):!Ae.shiftKey&&document.activeElement===Ct&&(Ae.preventDefault(),Ye.focus())};return document.addEventListener("keydown",rt,!0),()=>{if(document.removeEventListener("keydown",rt,!0),j&&typeof j.focus=="function")try{j.focus()}catch{}}},[]);let R=()=>{if(B.current=!1,K.current){K.current=!1,g(t.title||"");return}let p=E.replace(/\s+/g," ").trim().slice(0,No);p&&p!==t.title?o?.({title:p}):g(t.title||"")},S=p=>{p.key==="Enter"?(p.preventDefault(),p.currentTarget.blur()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),K.current=!0,p.currentTarget.blur())},D=p=>{o?.({desktop:p}),m(!0)},A=()=>{l||(f(!0),it({action:"recenter"}).then(()=>{f(!1),q()},()=>f(!1)))},H=Array.isArray(t.symbols)?t.symbols:[],U=t.catalog!==null&&typeof t.catalog=="object"?t.catalog:{},pe=H.filter(p=>vo(p)),xe=H.length>=6,ue=t.panicEnabled!==!1,Ee=typeof t.panicShortcut=="string"?t.panicShortcut:"",ie=ar(Ee),le=p=>{if(H.includes(p)){if(H.length<=1)return;let j=H.filter(de=>de!==p);if(!vo(p)){o?.({symbols:j});return}let ee={...U};delete ee[p],o?.({symbols:j,catalog:ee});return}H.length>=6||o?.({symbols:[...H,p]})},Re=p=>{if(p&&typeof p.id=="string"&&p.id.startsWith("em:"))return p.id;let j=p&&typeof p.secid=="string"?p.secid:"";return j?"em:"+j:""},Xe=p=>{let j=Re(p);if(!j||H.includes(j)||H.length>=6)return;let ee=j.slice(3),de=((p&&typeof p.name=="string"?p.name:"")||ee).trim().slice(0,24),rt={...U,[j]:{name:de,secid:ee,code:p&&typeof p.code=="string"&&p.code!==""?p.code:ee.slice(ee.indexOf(".")+1),market:p&&typeof p.market=="string"?p.market:"",kind:p&&typeof p.kind=="string"&&p.kind!==""?p.kind:"stock"}};o?.({symbols:[...H,j],catalog:rt})},pt=p=>{H.length<=1||le(p)},J=r??null,Ve=J?J.available!==!1:null,Le=J?J.running===!0:!1,Ce=J&&J.reason?String(J.reason):"",Te=e("hud.waiting"),We="muted";J&&(J.available===!1?(Te=e("hud.desktopUnavailable"),We="warn"):J.running===!0?(Te=e("hud.desktopOn"),We="ok"):Te=e("hud.desktopOff"));let ce=typeof t.idleAfterMs=="number"?t.idleAfterMs:0,ut=So.includes(ce)?So.slice():[...So,ce];ut.sort((p,j)=>p-j);let Me=typeof t.opacity=="number"?t.opacity:85,Je=typeof t.idleOpacity=="number"?t.idleOpacity:35,[Ie,u]=(0,d.useState)(()=>({opacity:Me,idleOpacity:Je}));(0,d.useEffect)(()=>{u({opacity:Me,idleOpacity:Je})},[Me,Je]);let F=p=>j=>u(ee=>({...ee,[p]:Number(j.target.value)})),X=p=>j=>o?.({[p]:Number(j.target.value)}),Y=p=>({onChange:F(p),onPointerUp:X(p),onKeyUp:X(p),onBlur:X(p)}),Se=t.size==="s"||t.size==="l"?t.size:"m",ye=t.showSpark!==!1;return(0,d.createElement)("div",{className:"of-hset-backdrop","data-direction":re,onPointerDown:p=>{p.target===p.currentTarget&&n?.()}},(0,d.createElement)("section",{className:"of-hset",ref:P,role:"dialog","aria-modal":"true","aria-labelledby":"of-hset-title",tabIndex:-1},(0,d.createElement)("header",{className:"of-hset-head"},(0,d.createElement)("span",{className:"of-hset-mark"},(0,d.createElement)(Qe,{size:18})),(0,d.createElement)("div",{className:"of-hset-titles"},(0,d.createElement)("h2",{className:"of-hset-title",id:"of-hset-title"},e("hud.title")),(0,d.createElement)("div",{className:"of-hset-sub"},e("hud.saved"))),(0,d.createElement)("button",{type:"button",className:"of-icon-btn of-hset-close",title:e("hud.close"),"aria-label":e("hud.close"),onClick:()=>n?.()},(0,d.createElement)(ae,{name:"close",size:14}))),(0,d.createElement)("div",{className:"of-hset-body"},(0,d.createElement)("section",{className:"of-hset-section"},(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.inline")),(0,d.createElement)(Lt,{checked:t.inline===!0,label:e("hud.inline"),autoFocus:!0,onChange:p=>o?.({inline:p})})),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.inlineHint"))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.desktop")),(0,d.createElement)(Lt,{checked:t.desktop===!0,label:e("hud.desktop"),disabled:Ve===!1,onChange:D})),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.desktopHint")),(0,d.createElement)("div",{className:"of-hset-status","data-tone":We},(0,d.createElement)("span",{className:"of-hset-dot","aria-hidden":!0}),(0,d.createElement)("span",{className:"of-hset-status-text"},Te),Ce&&!Le?(0,d.createElement)("span",{className:"of-hset-status-reason",title:Ce},Ce):null,(0,d.createElement)("button",{type:"button",className:"of-btn",style:{flex:"none",marginLeft:"auto",padding:"4px 9px",fontSize:10.5},title:e("hud.recenter"),disabled:!Le||l,onClick:A},e("hud.recenter"))))),(0,d.createElement)("section",{className:"of-hset-section"},(0,d.createElement)("div",{className:"of-hset-section-head"},(0,d.createElement)("span",{className:"of-hset-section-label"},e("hud.symbols")),(0,d.createElement)("span",{className:"of-hset-section-meta",title:e("hud.selectedCount")},H.length+"/6")),(0,d.createElement)("div",{className:"of-hset-symbols",role:"group","aria-label":e("hud.symbols")},wt.map(p=>{let j=H.includes(p.id);return(0,d.createElement)("button",{key:p.id,type:"button",className:"of-hset-symbol","aria-pressed":j?"true":"false",title:p.name,onClick:()=>le(p.id)},(0,d.createElement)("span",{className:"of-hset-check","aria-hidden":!0},j?"✓":""),(0,d.createElement)("span",{className:"of-hset-symbol-name"},p.name))})),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.symbolsHint")),(0,d.createElement)("div",{className:"of-hset-search"},(0,d.createElement)("input",{type:"search",className:"of-hset-input of-hset-search-input",value:x,placeholder:e("hud.searchPlaceholder"),"aria-label":e("hud.searchPlaceholder"),onChange:p=>N(p.target.value),onKeyDown:p=>{p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),N(""))}}),x.trim()===""?null:(0,d.createElement)("div",{className:"of-hset-results",role:"list"},v?(0,d.createElement)("div",{className:"of-hset-result-empty"},e("hud.searching")):T.length===0?(0,d.createElement)("div",{className:"of-hset-result-empty"},e("hud.searchEmpty")):T.map(p=>{let j=Re(p),ee=H.includes(j),de=ee||xe;return(0,d.createElement)("div",{key:j||p.code||p.name,className:"of-hset-result","data-selected":ee?"true":"false",role:"listitem"},(0,d.createElement)("div",{className:"of-hset-result-main"},(0,d.createElement)("span",{className:"of-hset-result-name"},p.name||j),(0,d.createElement)("div",{className:"of-hset-result-meta"},p.code?(0,d.createElement)("span",{className:"of-hset-result-code"},String(p.code)):null,p.market?(0,d.createElement)("span",{className:"of-hset-result-market",title:e("hud.market")},String(p.market)):null)),(0,d.createElement)("button",{type:"button",className:"of-btn of-hset-result-add",disabled:de,onClick:()=>Xe(p)},e(ee?"hud.selectedCount":"hud.add")))})),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.searchHint"))),xe?(0,d.createElement)("div",{className:"of-hset-hint of-hset-warn"},e("hud.customLimit")):null,pe.length>0?(0,d.createElement)("div",{className:"of-hset-chips"},(0,d.createElement)("span",{className:"of-hset-chips-head"},e("hud.custom")),pe.map(p=>(0,d.createElement)("span",{key:p,className:"of-hset-chip",title:U[p]&&U[p].code?String(U[p].code):p},(0,d.createElement)("span",{className:"of-hset-chip-name"},Pe(p,t)),(0,d.createElement)("button",{type:"button",className:"of-hset-chip-remove",title:e("hud.remove"),"aria-label":e("hud.remove"),disabled:H.length<=1,onClick:()=>pt(p)},(0,d.createElement)(ae,{name:"close",size:10}))))):null),(0,d.createElement)("section",{className:"of-hset-section"},(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.titleLabel")),(0,d.createElement)("span",{className:"of-hset-count"},E.length+"/"+No)),(0,d.createElement)("input",{type:"text",className:"of-hset-input",value:E,maxLength:No,placeholder:e("hud.titleLabel"),"aria-label":e("hud.titleLabel"),onFocus:()=>{B.current=!0},onBlur:R,onChange:p=>g(p.target.value),onKeyDown:S})),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.opacity")),(0,d.createElement)("input",{type:"range",className:"of-hset-range",min:20,max:100,step:1,value:Ie.opacity,"aria-label":e("hud.opacity"),...Y("opacity")}),(0,d.createElement)("span",{className:"of-hset-value"},Ie.opacity+"%"))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.idleOpacity")),(0,d.createElement)("input",{type:"range",className:"of-hset-range",min:20,max:100,step:1,value:Ie.idleOpacity,disabled:ce===0,"aria-label":e("hud.idleOpacity"),...Y("idleOpacity")}),(0,d.createElement)("span",{className:"of-hset-value"},Ie.idleOpacity+"%"))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.idleAfter")),(0,d.createElement)("select",{className:"of-hset-select",value:String(ce),"aria-label":e("hud.idleAfter"),onChange:p=>o?.({idleAfterMs:Number(p.target.value)})},ut.map(p=>(0,d.createElement)("option",{key:p,value:String(p)},p===0?e("hud.idleOff"):Math.round(p/1e3)+"s"))))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.hoverFull")),(0,d.createElement)(Lt,{checked:t.hoverFull!==!1,label:e("hud.hoverFull"),onChange:p=>o?.({hoverFull:p})}))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.size")),(0,d.createElement)("div",{className:"of-hset-seg",role:"group","aria-label":e("hud.size")},pn.map(([p,j])=>(0,d.createElement)("button",{key:p,type:"button",className:"of-hset-seg-btn","aria-pressed":Se===p?"true":"false",onClick:()=>o?.({size:p})},e(j)))))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.spark")),(0,d.createElement)(Lt,{checked:ye,label:e("hud.spark"),onChange:p=>o?.({showSpark:p})})))),(0,d.createElement)("section",{className:"of-hset-section"},(0,d.createElement)("div",{className:"of-hset-section-head"},(0,d.createElement)("span",{className:"of-hset-section-label"},e("hud.alerts"))),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.alertsHint")),(0,d.createElement)("div",{className:"of-hset-actions"},(0,d.createElement)("button",{type:"button",className:"of-btn",disabled:typeof s!="function",onClick:()=>{typeof s=="function"&&s()}},e("hud.manageAlerts")))),(0,d.createElement)("section",{className:"of-hset-section of-hset-panic"},(0,d.createElement)("div",{className:"of-hset-section-head"},(0,d.createElement)("span",{className:"of-hset-section-label"},e("hud.panic"))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.panic")),(0,d.createElement)(Lt,{checked:ue,label:e("hud.panic"),onChange:p=>o?.({panicEnabled:p})})),(0,d.createElement)("div",{className:"of-hset-hint"},e("hud.panicHint"))),(0,d.createElement)("div",{className:"of-hset-field"},(0,d.createElement)("div",{className:"of-hset-line"},(0,d.createElement)("span",{className:"of-hset-label"},e("hud.panicShortcut")),(0,d.createElement)("select",{className:"of-hset-select",value:ue?Ee:"",disabled:!ue,"aria-label":e("hud.panicShortcut"),onChange:p=>{let j=p.target.value;o?.(j===""?{panicEnabled:!1}:{panicEnabled:!0,panicShortcut:j})}},(0,d.createElement)("option",{value:""},e("hud.panicOff")),jt.map(p=>(0,d.createElement)("option",{key:p.id,value:p.accelerator},p.label)))),(0,d.createElement)("div",{className:"of-hset-combo","data-off":ue?"false":"true"},ue?ie||Ee:e("hud.panicOff")),(0,d.createElement)("div",{className:"of-hset-actions"},(0,d.createElement)("button",{type:"button",className:"of-btn",disabled:typeof i!="function",onClick:()=>{typeof i=="function"&&i()}},e("hud.panicNow"))))),(0,d.createElement)("section",{className:"of-hset-section"},(0,d.createElement)("div",{className:"of-hset-actions"},(0,d.createElement)("button",{type:"button",className:"of-btn",onClick:()=>o?.({position:{x:0,y:0}})},e("hud.resetPosition")),(0,d.createElement)("span",{className:"of-hset-hint"},e("hud.positionHint")))))))}var dt=require("react");function wr({items:e,value:t,onChange:o,ariaLabel:r}){let a=(0,dt.useRef)([]),n=(i,s)=>{let{key:l}=i;if(l!=="ArrowLeft"&&l!=="ArrowRight"&&l!=="Home"&&l!=="End")return;i.preventDefault();let f=s;l==="ArrowLeft"?f=(s-1+e.length)%e.length:l==="ArrowRight"?f=(s+1)%e.length:l==="Home"?f=0:l==="End"&&(f=e.length-1);let h=e[f];if(!h)return;o(h.id);let m=a.current[f];m&&typeof m.focus=="function"&&m.focus()};return(0,dt.createElement)("div",{className:"of-tabs",role:"tablist","aria-label":r},e.map((i,s)=>(0,dt.createElement)("button",{key:i.id,ref:l=>{a.current[s]=l},type:"button",role:"tab",className:"of-tab",id:"of-tab-"+i.id,tabIndex:i.id===t?0:-1,"aria-selected":i.id===t,"aria-controls":"of-panel-"+i.id,onClick:()=>o(i.id),onKeyDown:l=>n(l,s)},i.label)))}function kr({label:e,busy:t,onClick:o}){return(0,dt.createElement)("button",{type:"button",className:"of-icon-btn","data-busy":t?"true":"false",title:e,"aria-label":e,onClick:o},(0,dt.createElement)(ae,{name:"refresh",size:15}))}var z=require("react");var ze=require("react");function me({height:e=12,width:t="100%",radius:o,style:r,className:a}){return(0,ze.createElement)("div",{className:a?"of-skeleton "+a:"of-skeleton",style:{height:e,width:t,borderRadius:o,...r},"aria-hidden":!0})}function Yt({lines:e=3,gap:t=8}){return(0,ze.createElement)("div",{style:{display:"flex",flexDirection:"column",gap:t},"aria-hidden":!0},Array.from({length:e},(o,r)=>(0,ze.createElement)(me,{key:r,height:10,width:r===e-1?"62%":"100%",radius:5})))}function De({title:e,body:t,icon:o}){return(0,ze.createElement)("div",{className:"of-empty"},o?(0,ze.createElement)("div",{className:"of-empty-icon"},o):null,e?(0,ze.createElement)("div",{className:"of-error-title"},e):null,t?(0,ze.createElement)("div",null,t):null)}function Ue({title:e,body:t,retryLabel:o,onRetry:r}){return(0,ze.createElement)("div",{className:"of-error",role:"alert"},(0,ze.createElement)("div",{className:"of-error-title"},e),t?(0,ze.createElement)("div",null,t):null,r&&o?(0,ze.createElement)("button",{type:"button",className:"of-btn",onClick:r,style:{marginTop:4}},o):null)}var Fe=require("react");function Nr({quote:e,index:t=0}){let o=be(e.pct),r=Vt(e.price,460),a=Number.isFinite(e.digits)?e.digits:2;return(0,Fe.createElement)("div",{className:"of-quote of-stagger",style:{"--i":t}},(0,Fe.createElement)("div",{className:"of-quote-name"},(0,Fe.createElement)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"}},e.name),(0,Fe.createElement)("span",{className:"of-quote-dot "+(o==="up"?"of-up":o==="down"?"of-down":"of-flat"),style:{background:"currentColor"}})),(0,Fe.createElement)("div",{className:"of-quote-price"},ne(r,a)),(0,Fe.createElement)("div",{className:"of-quote-change of-"+o},(0,Fe.createElement)("span",null,fe(e.pct)),Number.isFinite(e.change)?(0,Fe.createElement)("span",{style:{opacity:.62}},dr(e.change,a)):null),(0,Fe.createElement)(Jt,{values:e.spark,up:o==="up"}))}var Q=require("react");function Sr(e,t){let o=[];if(!Array.isArray(e)||e.length===0)return o;let r=Math.max(0,t.width),a=Math.max(0,t.height);if(!r||!a)return o;let n=e.filter(g=>g&&Number.isFinite(g.weight)&&g.weight>0).slice().sort((g,x)=>x.weight-g.weight).map(g=>({item:g,area:g.weight})),i=n.reduce((g,x)=>g+x.area,0);if(!i)return o;let s=r*a/i;for(let g of n)g.area*=s;let l=t.x,f=t.y,h=r,m=a,E=0;for(;E<n.length;){let g=Math.min(h,m);if(g<=0)break;let x=[],N=1/0;for(;E<n.length;){let v=x.concat(n[E]),y=un(v,g);if(y>N&&x.length>0)break;N=y,x.push(n[E]),E+=1}if(x.length===0)break;let T=x.reduce((v,y)=>v+y.area,0),b=g>0?T/g:0;if(h>=m){let v=f;for(let y of x){let P=T>0?y.area/T*m:0;o.push({item:y.item,x:l,y:v,w:b,h:P}),v+=P}l+=b,h-=b}else{let v=l;for(let y of x){let P=T>0?y.area/T*h:0;o.push({item:y.item,x:v,y:f,w:P,h:b}),v+=P}f+=b,m-=b}}return o}function un(e,t){if(t<=0)return 1/0;let o=0,r=0,a=1/0;for(let s of e)o+=s.area,s.area>r&&(r=s.area),s.area<a&&(a=s.area);if(o<=0||a===1/0||a<=0)return 1/0;let n=t*t,i=o*o;return Math.max(n*r/i,i/(n*a))}var Ar=6;function mn(e,t){let o=Math.max(56,Math.min(t.width-56,e.x)),r=e.y<62;return{left:o,top:r?e.y+(e.height||0)+6:Math.max(58,e.y-2),transform:r?"translate(-50%, 0)":"translate(-50%, -108%)"}}function hn(e){let t=e>=0?"var(--of-up)":"var(--of-down)",o=Math.min(Math.abs(e),Ar)/Ar,r=Math.round(9+o*61);return`color-mix(in srgb, ${t} ${r}%, var(--of-surface-2))`}function Er({boards:e,activeCode:t,onSelect:o,t:r}){let a=(0,Q.useRef)(null),[n,i]=(0,Q.useState)({width:0,height:0}),[s,l]=(0,Q.useState)(null);(0,Q.useEffect)(()=>{let h=a.current;if(!h||typeof ResizeObserver>"u")return;let m=new ResizeObserver(E=>{let g=E[0]&&E[0].contentRect;g&&i({width:g.width,height:g.height})});return m.observe(h),i({width:h.clientWidth,height:h.clientHeight}),()=>m.disconnect()},[]);let f=(0,Q.useMemo)(()=>{if(!Array.isArray(e)||n.width<20||n.height<20)return[];let h=e.map(m=>({board:m,weight:Number.isFinite(m.marketCap)&&m.marketCap>0?m.marketCap:1}));return Sr(h,{x:0,y:0,width:n.width,height:n.height})},[e,n.width,n.height]);return(0,Q.createElement)("div",{className:"of-heat",ref:a,role:"group","aria-label":r("market.heatmap"),onMouseLeave:()=>l(null)},f.map(({item:h,x:m,y:E,w:g,h:x})=>{let N=h.board,T=be(N.pct),b=Math.abs(N.pct)<1.2,v=x>=32&&g>=42,y=g>=30&&x>=16;return(0,Q.createElement)("button",{key:N.code,type:"button",className:"of-heat-cell","data-pale":b?"true":"false","data-active":N.code===t?"true":"false","aria-label":`${N.name} ${fe(N.pct)} ${ne(N.price,2)}`,"aria-pressed":N.code===t,style:{left:m+.75,top:E+.75,width:Math.max(0,g-1.5),height:Math.max(0,x-1.5),background:hn(N.pct)},title:N.name+" "+fe(N.pct),onMouseEnter:()=>l({board:N,x:m+g/2,y:E,height:x}),onFocus:()=>l({board:N,x:m+g/2,y:E,height:x}),onBlur:()=>l(null),onClick:()=>o&&o(N)},y?(0,Q.createElement)("div",{className:"of-heat-label"},N.name):null,v?(0,Q.createElement)("div",{className:"of-heat-pct of-"+T},fe(N.pct)):null)}),s?(0,Q.createElement)("div",{className:"of-heat-tip",style:mn(s,n)},(0,Q.createElement)("div",{className:"of-heat-tip-name"},s.board.name),(0,Q.createElement)("div",{className:"of-heat-tip-row"},(0,Q.createElement)("span",null,r("market.tooltipChange")),(0,Q.createElement)("b",{className:"of-"+be(s.board.pct)},fe(s.board.pct))),(0,Q.createElement)("div",{className:"of-heat-tip-row"},(0,Q.createElement)("span",null,r("market.tooltipPrice")),(0,Q.createElement)("span",null,ne(s.board.price,2))),(0,Q.createElement)("div",{className:"of-heat-tip-row"},(0,Q.createElement)("span",null,r("market.tooltipCap")),(0,Q.createElement)("span",null,Xt(s.board.marketCap)))):null)}var O=require("react");var Cr=[{id:"policy",keywords:["央行","证监会","国务院","发改委","财政部","政策","监管","降准","降息","会议","条例","意见","规划"]},{id:"market",keywords:["A股","沪指","深成指","创业板","科创","港股","恒生","美股","指数","涨停","跌停","北向","成交额","基金","债市","期货","黄金","汇率"]},{id:"tech",keywords:["AI","人工智能","大模型","算力","芯片","半导体","机器人","新能源","光伏","锂电","储能","自动驾驶","低空经济","卫星","量子"]},{id:"company",keywords:["公司","集团","股份","业绩","营收","净利","回购","增持","减持","中标","签约","并购","重组","上市","IPO","分红","高管","董事长","公告"]},{id:"global",keywords:["美国","美联储","欧洲","欧元区","日本","英国","俄罗斯","乌克兰","关税","原油","OPEC","中东","以色列","伊朗","全球","海外"]}],gn=["上涨","大涨","涨停","反弹","回暖","增长","增持","回购","利好","突破","创新高","新高","盈利","扭亏","超预期","上调","获批","中标","签约","降准","降息","扩张","提速","丰收","走强","拉升"],bn=["下跌","大跌","跌停","重挫","下滑","亏损","减持","利空","调查","处罚","违规","警示","诉讼","违约","退市","下修","下调","裁员","终止","延期","风险","走弱","跳水","解禁","新低"],zr=["all",...Cr.map(e=>e.id)];function xn(e){let t=String(e||"");for(let o of Cr)if(o.keywords.some(r=>t.includes(r)))return o.id;return"other"}function yn(e){let t=String(e||""),o=0;for(let r of gn)t.includes(r)&&(o+=1);for(let r of bn)t.includes(r)&&(o-=1);return o>0?"positive":o<0?"negative":"neutral"}function Lr(e){let o=(Array.isArray(e)?e:[]).map((n,i)=>({item:n,index:i,topic:xn(n&&n.title),sentiment:yn(n&&n.title)})),r={},a={positive:0,negative:0,neutral:0};for(let n of o)r[n.topic]=(r[n.topic]||0)+1,a[n.sentiment]+=1;return{withMeta:o,topics:r,sentiments:a}}function Ao(e){return e==="all"?"news.topics.all":e==="other"?"news.topics.other":"news.topics."+e}function Tr({movers:e,t}){let[o,r]=(0,O.useState)("up"),a=Array.isArray(e&&e[o])?e[o]:[],n=[{id:"up",label:t("market.gainers")},{id:"down",label:t("market.losers")},{id:"active",label:t("market.active")}];return(0,O.createElement)("div",null,(0,O.createElement)("div",{className:"of-section-head",style:{padding:"12px 14px 0"}},(0,O.createElement)("h3",{className:"of-section-title"},t("market.movers"))),(0,O.createElement)("div",{className:"of-movers-tabs",role:"tablist"},n.map(i=>(0,O.createElement)("button",{key:i.id,type:"button",role:"tab",className:"of-movers-tab","aria-selected":i.id===o,onClick:()=>r(i.id)},i.label))),a.length===0?(0,O.createElement)("div",{className:"of-empty",style:{padding:"14px 18px"}},t("empty")):(0,O.createElement)("div",{className:"of-movers",role:"tabpanel"},a.map((i,s)=>(0,O.createElement)("div",{key:i.code||s,className:"of-mover"},(0,O.createElement)("span",{className:"of-mover-rank"},s+1),(0,O.createElement)("span",{className:"of-mover-name"},i.name,(0,O.createElement)("span",{className:"of-mover-code"},i.code)),(0,O.createElement)("span",{className:"of-mover-pct of-"+be(i.pct)},o==="active"&&Number.isFinite(i.amount)?Xt(i.amount):fe(i.pct))))))}function vn(e){if(typeof e!="string"||e.trim()==="")return null;try{let t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function Mr({news:e,t,limit:o=8}){let[r,a]=(0,O.useState)("all"),n=(0,O.useMemo)(()=>Lr(e),[e]),i=n.withMeta.filter(l=>r==="all"||l.topic===r).slice(0,o),s=zr.filter(l=>l==="all"||n.topics[l]>0);return(0,O.createElement)("div",null,(0,O.createElement)("div",{className:"of-section-head",style:{padding:"12px 14px 0"}},(0,O.createElement)("h3",{className:"of-section-title"},t("market.news")),(0,O.createElement)("span",{className:"of-section-hint"},t("market.newsHint"))),n.withMeta.length>0?(0,O.createElement)("div",{className:"of-news-digest"},(0,O.createElement)("span",{className:"of-news-sentiment is-positive"},"▲ "+t("news.sentiment.positive")+" "+n.sentiments.positive),(0,O.createElement)("span",{className:"of-news-sentiment is-negative"},"▼ "+t("news.sentiment.negative")+" "+n.sentiments.negative),(0,O.createElement)("span",{className:"of-news-sentiment is-neutral"},"● "+t("news.sentiment.neutral")+" "+n.sentiments.neutral),(0,O.createElement)("span",{className:"of-news-digest-note"},t("news.ruleHint"))):null,n.withMeta.length>0?(0,O.createElement)("div",{className:"of-news-topics",role:"group","aria-label":t("news.topics.label")},s.map(l=>(0,O.createElement)("button",{key:l,type:"button",className:"of-chip of-chip-btn","data-tone":r===l?"brand":void 0,"aria-pressed":r===l?"true":"false",onClick:()=>a(l)},t(Ao(l))+(l==="all"?"":" "+(n.topics[l]||0))))):null,i.length===0?(0,O.createElement)("div",{className:"of-empty",style:{padding:"14px 18px"}},t("empty")):(0,O.createElement)("div",{className:"of-news"},i.map(l=>{let f=l.item,h=vn(f.url),m={key:f.id,className:"of-news-item"};return h!==null&&(m.href=h,m.target="_blank",m.rel="noreferrer noopener"),(0,O.createElement)(h!==null?"a":"div",m,(0,O.createElement)("div",{className:"of-news-time"},f.time||""),(0,O.createElement)("div",{className:"of-news-title"},f.title,(0,O.createElement)("span",{className:"of-news-tags"},(0,O.createElement)("span",{className:"of-news-tag"},t(Ao(l.topic))),(0,O.createElement)("span",{className:"of-news-sentiment is-"+l.sentiment},t("news.sentiment."+l.sentiment)))))})))}function wn({stock:e}){return(0,O.createElement)("div",{className:"of-stock"},(0,O.createElement)("span",{className:"of-stock-name"},e.name),(0,O.createElement)("span",{className:"of-stock-code"},e.code),(0,O.createElement)("span",{className:"of-stock-pct of-"+be(e.pct)},fe(e.pct)))}function Pr({sector:e,loading:t,onClose:o,t:r}){let a=!!e,n=e&&Array.isArray(e.stocks)?e.stocks:[];return(0,O.createElement)("div",{className:"of-sector","data-open":a?"true":"false"},(0,O.createElement)("div",{className:"of-sector-inner"},(0,O.createElement)("div",{className:"of-sector-pad"},(0,O.createElement)("div",{className:"of-sector-head"},(0,O.createElement)("span",{className:"of-sector-name"},e?e.name:""),e?(0,O.createElement)("span",{className:"of-chip","data-tone":"brand"},fe(e.pct)):null,(0,O.createElement)("span",{style:{flex:1}}),(0,O.createElement)("button",{type:"button",className:"of-icon-btn",style:{width:26,height:26},onClick:o,"aria-label":r("market.closeSector")},(0,O.createElement)("span",{style:{fontSize:14,lineHeight:1}},"×"))),t?(0,O.createElement)("div",{className:"of-skeleton",style:{height:54}}):n.length===0?(0,O.createElement)("div",{className:"of-empty",style:{padding:"10px 0"}},r("market.sectorEmpty")):(0,O.createElement)("div",{className:"of-sector-stocks"},n.map(i=>(0,O.createElement)(wn,{key:i.code,stock:i}))),e?(0,O.createElement)("div",{className:"of-meta",style:{marginTop:8}},r("market.sectorHint")):null)))}function Or({t:e,snapshot:t,loading:o,error:r,onRetry:a,focusSector:n}){let[i,s]=(0,z.useState)(null),[l,f]=(0,z.useState)(!1),h=(0,z.useRef)(null),m=(0,z.useRef)(null),E=(0,z.useCallback)(()=>{h.current&&h.current.abort(),h.current=null,s(null),f(!1)},[]),g=(0,z.useCallback)(v=>{if(!v)return;h.current&&h.current.abort();let y=new AbortController;h.current=y,s({code:v.code,name:v.name,pct:v.pct,stocks:[]}),f(!0),Uo(v.code,y.signal).then(P=>{y.signal.aborted||(s({code:v.code,name:P.name||v.name,pct:typeof P.pct=="number"?P.pct:v.pct,stocks:Array.isArray(P.stocks)?P.stocks:[]}),f(!1))},P=>{y.signal.aborted||(s({code:v.code,name:v.name,pct:v.pct,stocks:[]}),f(!1))})},[]);if((0,z.useEffect)(()=>()=>{h.current&&h.current.abort()},[]),(0,z.useEffect)(()=>{!n||!n.board||(g(n.board),m.current&&typeof m.current.scrollIntoView=="function"&&m.current.scrollIntoView({behavior:"smooth",block:"start"}))},[n,g]),!t&&o)return(0,z.createElement)(kn,{t:e});if(!t&&r)return(0,z.createElement)(Ue,{title:e("error.title"),body:r,retryLabel:e("retry"),onRetry:a});if(!t)return(0,z.createElement)(De,{title:e("empty")});let x=Array.isArray(t.quotes)?t.quotes:[],N=Array.isArray(t.boards)?t.boards:[],T=t.boardBreadth||null,b=Array.isArray(t.parts)?t.parts.filter(v=>!v.ok):[];return(0,z.createElement)("div",{className:"of-dashboard"},b.length>0||t.stale?(0,z.createElement)("div",{className:"of-foot",style:{margin:"0 0 12px",paddingTop:0,borderTop:0}},(0,z.createElement)("span",{className:"of-badge"},e("partial")),(0,z.createElement)("span",null,b.map(v=>v.id).join(" · ")+(t.stale?" · cached":""))):null,(0,z.createElement)("section",{className:"of-section"},(0,z.createElement)("div",{className:"of-section-head"},(0,z.createElement)("h3",{className:"of-section-title"},e("market.indices")),(0,z.createElement)("span",{className:"of-section-hint"},e("market.indicesHint"))),x.length===0?(0,z.createElement)(De,{title:e("empty"),body:e("market.partialBody")}):(0,z.createElement)("div",{className:"of-grid of-grid-quotes"},x.map((v,y)=>(0,z.createElement)(Nr,{key:v.id,quote:v,index:y})))),(0,z.createElement)("section",{className:"of-section"},(0,z.createElement)("div",{className:"of-grid of-grid-main"},(0,z.createElement)("div",{className:"of-card of-heat-card of-fade-in",ref:m},(0,z.createElement)("div",{className:"of-heat-top"},(0,z.createElement)("h3",{className:"of-section-title"},e("market.heatmap")),T?(0,z.createElement)("div",{className:"of-heat-breadth",title:e("market.breadth")},(0,z.createElement)("span",{className:"of-up"},String(T.up||0)),(0,z.createElement)("span",{className:"of-breadth-bar","aria-hidden":!0},(0,z.createElement)("span",{className:"of-breadth-up",style:{width:Eo(T.up,T.total)+"%"}}),(0,z.createElement)("span",{className:"of-breadth-flat",style:{width:Eo(T.flat,T.total)+"%"}}),(0,z.createElement)("span",{className:"of-breadth-down",style:{width:Eo(T.down,T.total)+"%"}})),(0,z.createElement)("span",{className:"of-down"},String(T.down||0))):null),(0,z.createElement)(Er,{boards:N,activeCode:i?i.code:null,onSelect:g,t:e}),(0,z.createElement)("div",{className:"of-heat-legend"},(0,z.createElement)("span",null,"-5%"),(0,z.createElement)("span",{className:"of-legend-ramp"}),(0,z.createElement)("span",null,"+5%"),(0,z.createElement)("span",{style:{flex:1}}),(0,z.createElement)("span",null,e("market.heatmapHint"))),(0,z.createElement)(Pr,{sector:i,loading:l,onClose:E,t:e})),(0,z.createElement)("div",{className:"of-rail"},(0,z.createElement)("div",{className:"of-card of-fade-in"},(0,z.createElement)(Tr,{movers:t.movers,t:e})),(0,z.createElement)("div",{className:"of-card of-fade-in"},(0,z.createElement)(Mr,{news:t.news,t:e}))))))}function Eo(e,t){let o=Number(e)||0,r=Number(t)||0;return r?Math.round(o/r*100):0}function kn({t:e}){return(0,z.createElement)("div",{"aria-label":e("loading"),"aria-busy":!0},(0,z.createElement)("div",{className:"of-grid of-grid-quotes"},Array.from({length:11},(t,o)=>(0,z.createElement)("div",{key:o,className:"of-quote"},(0,z.createElement)(me,{height:10,width:"56%"}),(0,z.createElement)(me,{height:20,width:"76%",style:{marginTop:10}}),(0,z.createElement)(me,{height:10,width:"44%",style:{marginTop:8}})))),(0,z.createElement)("div",{className:"of-grid of-grid-main",style:{marginTop:14}},(0,z.createElement)("div",{className:"of-card of-pad"},(0,z.createElement)(me,{height:400,radius:12})),(0,z.createElement)("div",{className:"of-card of-pad"},(0,z.createElement)(Yt,{lines:8}))))}var G=require("react");var Nn="/dsh-openfin/lens/index.html",Sn=12e3;function An(e){let t=String(e).trim();if(t.startsWith("#")){let a=t.slice(1),n=a.length===3?a.split("").map(s=>s+s).join(""):a.slice(0,6),i=Number.parseInt(n,16);return!Number.isFinite(i)||n.length!==6?null:[i>>16&255,i>>8&255,i&255]}let o=/^rgba?\(([^)]+)\)$/i.exec(t);if(!o)return null;let r=o[1].split(/[, /]+/).filter(Boolean).slice(0,3).map(Number);return r.length!==3||r.some(a=>!Number.isFinite(a))?null:r}function Co(){try{let e=getComputedStyle(document.documentElement),t=An(e.getPropertyValue("--dsw-alias-bg-base"));if(t!==null){let[r,a,n]=t.map(s=>s/255);return .2126*r+.7152*a+.0722*n<.42?"nexus":"daylight"}let o=String(document.documentElement.getAttribute("data-theme")??"");if(/dark/i.test(o))return"nexus"}catch{}try{if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"nexus"}catch{}return"daylight"}function Rr(e){return`${Nn}?embed=1&theme=${e}`}function Ir({t:e,active:t=!0}){let[o,r]=(0,G.useState)(()=>Rr(Co())),[a,n]=(0,G.useState)(!1),[i,s]=(0,G.useState)(!1),l=(0,G.useRef)(null),f=(0,G.useRef)(0),h=(0,G.useRef)(null),m=(0,G.useCallback)(()=>{clearTimeout(f.current),s(!1),f.current=setTimeout(()=>s(!0),Sn)},[]),E=(0,G.useCallback)(()=>{n(!1),r(Rr(Co())),m()},[m]);(0,G.useEffect)(()=>(m(),()=>clearTimeout(f.current)),[m]);let g=(0,G.useCallback)(()=>{h.current&&(h.current(),h.current=null);let N=null;try{N=l.current?l.current.contentWindow:null}catch{N=null}if(!N)return;let T=b=>{let v=ge();!v.panicEnabled||!$t(b,v.panicShortcut)||(b.preventDefault(),b.stopPropagation(),window.dispatchEvent(new CustomEvent("dsh-openfin:panic-toggle")))};try{N.addEventListener("keydown",T,!0),h.current=()=>{try{N.removeEventListener("keydown",T,!0)}catch{}}}catch{h.current=null}},[]);(0,G.useEffect)(()=>()=>{h.current&&h.current(),h.current=null},[]),(0,G.useEffect)(()=>{let N=T=>{let b=l.current;if(!b||T.source!==b.contentWindow)return;let v=T.data;!v||v.type!=="dsh-lens-ready"||(n(!0),s(!1),clearTimeout(f.current))};return window.addEventListener("message",N),()=>window.removeEventListener("message",N)},[]),(0,G.useEffect)(()=>{if(!t)return;let N=document.documentElement,T=document.body,b=()=>{let P=l.current;if(!(!P||!P.contentWindow))try{P.contentWindow.postMessage({type:"dsh-theme",theme:Co()},"*")}catch{}},v=new MutationObserver(b);v.observe(N,{attributes:!0,attributeFilter:["style","class","data-theme"]}),T&&v.observe(T,{attributes:!0,attributeFilter:["style","class","data-theme"]});let y=null;try{y=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,y?.addEventListener?.("change",b)}catch{y=null}return b(),()=>{v.disconnect(),y?.removeEventListener?.("change",b)}},[t]);let x=(0,G.useCallback)(N=>{N.preventDefault();let T=l.current&&l.current.getAttribute("src")||o;window.open(T,"_blank","noopener,noreferrer")},[o]);return(0,G.createElement)("div",{className:"of-terminal"},(0,G.createElement)("div",{className:"of-terminal-bar"},(0,G.createElement)("span",{className:"of-terminal-title"},e("terminal.title")),(0,G.createElement)("span",{className:"of-terminal-hint"},e("terminal.hint")),(0,G.createElement)("span",{style:{flex:"1 1 auto"}}),(0,G.createElement)("button",{type:"button",className:"of-icon-btn",title:e("terminal.reload"),"aria-label":e("terminal.reload"),onClick:E},(0,G.createElement)("span",{style:{fontSize:13,lineHeight:1}},"⟳")),(0,G.createElement)("button",{type:"button",className:"of-icon-btn",title:e("terminal.openExternal"),"aria-label":e("terminal.openExternal"),onClick:x},(0,G.createElement)("span",{style:{fontSize:12,lineHeight:1}},"↗"))),(0,G.createElement)("iframe",{ref:l,className:"of-terminal-frame",src:o,title:e("terminal.frameTitle"),allow:"clipboard-write; fullscreen",onLoad:g}),a?null:(0,G.createElement)("div",{className:"of-terminal-veil","aria-live":"polite"},(0,G.createElement)("div",{className:"of-terminal-veil-card"},(0,G.createElement)("div",{className:"of-terminal-veil-title"},e("terminal.loading")),i?(0,G.createElement)("div",{className:"of-terminal-veil-hint"},e("terminal.slow")):(0,G.createElement)("div",{className:"of-terminal-veil-hint"},e("terminal.hint")))))}var V=require("react");var we=require("react");var Tt=require("react");function zo({children:e,tone:t}){return(0,Tt.createElement)("span",{className:"of-chip","data-tone":t},e)}function Qt({children:e}){return(0,Tt.createElement)("span",{className:"of-tag"},e)}function Zt({value:e,label:t}){let o=Math.max(1,Math.min(4,Number(e)||1));return(0,Tt.createElement)("span",{className:"of-dots",title:t,"aria-label":t},[0,1,2,3].map(r=>(0,Tt.createElement)("span",{key:r,className:"of-dot"+(r<o?" of-dot-on":"")})))}function Hr(e){let t=e.t,o=e.article||{},r=typeof e.index=="number"?e.index:0,a=Number(o.readMinutes),n=Number(o.difficulty),i=Math.max(0,Math.min(1,Number(e.progress)||0)),s=Math.round(i*100);return(0,we.createElement)("div",{className:"of-acard-wrap"},(0,we.createElement)("button",{type:"button",className:"of-acard of-stagger",style:{"--i":String(Math.min(r,6))},onClick:()=>e.onOpen(o.id)},(0,we.createElement)("span",{className:"of-acard-title"},o.title||o.id),o.dek?(0,we.createElement)("span",{className:"of-acard-dek"},o.dek):null,(0,we.createElement)("span",{className:"of-acard-meta"},o.tag?(0,we.createElement)(Qt,null,o.tag):null,a>0?(0,we.createElement)("span",{className:"of-meta"},t("academy.readMinutes",{n:a})):null,n>0?(0,we.createElement)(Zt,{value:n,label:t("academy.difficulty",{n})}):null,s>=90?(0,we.createElement)("span",{className:"of-acard-read"},t("academy.readDone")):s>0?(0,we.createElement)("span",{className:"of-acard-progress-label"},t("academy.progress",{n:s})):null),s>0?(0,we.createElement)("span",{className:"of-acard-progress","aria-hidden":!0},(0,we.createElement)("span",{style:{width:s+"%"}})):null),e.onBookmark?(0,we.createElement)("button",{type:"button",className:"of-acard-bookmark","data-on":e.bookmarked?"true":"false","aria-pressed":e.bookmarked?"true":"false",title:t(e.bookmarked?"bookmark.remove":"bookmark.add"),"aria-label":t(e.bookmarked?"bookmark.remove":"bookmark.add"),onClick:()=>e.onBookmark()},e.bookmarked?"★":"☆"):null)}var Lo=require("react");function Dr(e){let t=Array.isArray(e.sections)?e.sections:[],o=e.active,r=e.onSelect;return t.length===0?null:(0,Lo.createElement)("div",{className:"of-filters",role:"group","aria-label":e.label||void 0},t.map(a=>(0,Lo.createElement)("button",{key:a.id,type:"button",className:a.id===o?"of-filter of-filter-active":"of-filter","aria-pressed":a.id===o,onClick:()=>r(a.id)},a.label)))}var Mt=require("react");function eo(e){let t=typeof e.value=="string"?e.value:"",o=e.placeholder||"",r=e.onChange;return(0,Mt.createElement)("div",{className:"of-search"},(0,Mt.createElement)("span",{className:"of-search-icon","aria-hidden":"true"},(0,Mt.createElement)(ae,{name:"search",size:14})),(0,Mt.createElement)("input",{className:"of-search-input",type:"search",value:t,placeholder:o,"aria-label":o,autoComplete:"off",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,onChange:a=>r(a.target.value),onKeyDown:a=>{a.key==="Escape"&&t&&(a.preventDefault(),r(""))}}))}var to="dsh-openfin:personal";function he(e,t=null){let o=typeof e=="number"?e:Number(e);return Number.isFinite(o)?o:t}function To(e){let t=he(e,0);return Math.min(1,Math.max(0,t))}function ke(e,t=80){return typeof e=="string"?e.trim().slice(0,t):""}function Fr(e){if(!Array.isArray(e))return[];let t=[],o=new Set;for(let r of e)if(!(typeof r!="string"||r===""||o.has(r))){if(t.length>=500)break;o.add(r),t.push(r)}return t}function En(e){if(e===null||typeof e!="object")return null;let t=ke(e.id,80),o=ke(e.symbol,120),r=ke(e.name,60),a=he(e.price);if(!t||!o||!r||a===null||a<=0)return null;let n=e.op==="below"?"below":"above";return{id:t,symbol:o,name:r,op:n,price:a,createdAt:he(e.createdAt,0)||0,armed:e.armed!==!1,lastTriggeredAt:he(e.lastTriggeredAt,null)}}function Cn(e){if(e===null||typeof e!="object")return null;let t=ke(e.id,80),o=ke(e.symbol,120),r=ke(e.name,60),a=he(e.price),n=he(e.quotePrice),i=he(e.at);return!t||!o||!r||a===null||i===null?null:{id:t,symbol:o,name:r,op:e.op==="below"?"below":"above",price:a,quotePrice:n,at:i}}function zn(e){if(e===null||typeof e!="object")return null;let t=ke(e.id,80),o=ke(e.symbol,120),r=ke(e.name,60),a=he(e.shares),n=he(e.cost);return!t||!o||!r||a===null||a<=0||n===null||n<0?null:{id:t,symbol:o,name:r,shares:a,cost:n,createdAt:he(e.createdAt,0)||0}}function oo(e){let t=e!==null&&typeof e=="object"&&!Array.isArray(e)?e:{},o=[];for(let h of Array.isArray(t.alerts)?t.alerts:[]){let m=En(h);if(m&&!o.some(E=>E.id===m.id)&&o.push(m),o.length>=30)break}let r=[];for(let h of Array.isArray(t.alertLog)?t.alertLog:[]){let m=Cn(h);if(m&&r.push(m),r.length>=30)break}let a=[];for(let h of Array.isArray(t.portfolio)?t.portfolio:[]){let m=zn(h);if(m&&!a.some(E=>E.id===m.id)&&a.push(m),a.length>=40)break}let n=t.bookmarks!==null&&typeof t.bookmarks=="object"?t.bookmarks:{},i={articles:Fr(n.articles),terms:Fr(n.terms)},s={},l=t.progress!==null&&typeof t.progress=="object"?t.progress:{};for(let[h,m]of Object.entries(l))typeof h!="string"||h===""||m===null||typeof m!="object"||(s[h]={ratio:To(m.ratio),at:he(m.at,0)||0});let f=null;if(t.lastRead!==null&&typeof t.lastRead=="object"){let h=ke(t.lastRead.id,100);h&&(f={id:h,at:he(t.lastRead.at,0)||0})}return{version:1,alerts:o,alertLog:r,portfolio:a,bookmarks:i,progress:s,lastRead:f}}function _r(e="id",t=Date.now(),o=Math.random){return`${e}-${t.toString(36)}-${Math.floor(o()*16777215).toString(36)}`}function qr(e,t,o=Date.now()){let r=Array.isArray(e)?e:[],a=ke(t&&t.symbol,120),n=ke(t&&t.name,60),i=he(t&&t.price);if(!a||!n||i===null||i<=0||r.length>=30)return r;let s=t&&t.op==="below"?"below":"above";return[...r,{id:t&&typeof t.id=="string"&&t.id?t.id:_r("alert",o),symbol:a,name:n,op:s,price:i,createdAt:o,armed:!0,lastTriggeredAt:null}]}function Br(e,t){return(Array.isArray(e)?e:[]).filter(o=>o.id!==t)}function jr(e,t){if(!e)return null;let o=typeof e.get=="function"?e.get(t):Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0,r=o?he(o.price):null;return r!==null?{price:r,quote:o}:null}function Ur(e,t,o=Date.now()){let r=Array.isArray(e)?e:[],a=[],n=!1;return{rules:r.map(s=>{let l=jr(t,s.symbol);if(l===null)return s;let f=s.op==="below"?l.price<=s.price:l.price>=s.price;return f&&s.armed!==!1?(n=!0,a.push({...s,quotePrice:l.price,at:o}),{...s,armed:!1,lastTriggeredAt:o}):!f&&s.armed===!1?(n=!0,{...s,armed:!0}):s}),triggered:a,changed:n}}function Kr(e,t,o=30){let r=Array.isArray(e)?e:[],a=Array.isArray(t)?t:[];return a.length===0?r:[...a.slice().reverse(),...r].slice(0,o)}function $r(e,t,o=Date.now()){let r=Array.isArray(e)?e:[],a=ke(t&&t.symbol,120),n=ke(t&&t.name,60),i=he(t&&t.shares),s=he(t&&t.cost);return!a||!n||i===null||i<=0||s===null||s<0||r.length>=40?r:[...r,{id:t&&typeof t.id=="string"&&t.id?t.id:_r("pos",o),symbol:a,name:n,shares:i,cost:s,createdAt:o}]}function Gr(e,t){return(Array.isArray(e)?e:[]).filter(o=>o.id!==t)}function Mo(e,t){let o=Array.isArray(e)?e:[],r=0,a=0,n=0,i=0,s=o.map(f=>{let h=jr(t,f.symbol),m=f.shares*f.cost;if(h===null)return i+=1,{...f,price:null,value:null,costValue:m,pnl:null,pnlPct:null};n+=1;let E=f.shares*h.price,g=E-m;return r+=E,a+=m,{...f,price:h.price,value:E,costValue:m,pnl:g,pnlPct:m>0?g/m*100:null}}),l=r-a;return{rows:s,totalValue:r,totalCost:a,totalPnl:l,totalPnlPct:a>0?l/a*100:null,priced:n,missing:i}}function Ln(e){let t=e==null?"":String(e);return/[",\r\n]/.test(t)?'"'+t.replaceAll('"','""')+'"':t}function Xr(e,t){let o=Mo(e,t),a=[["symbol","name","shares","cost","price","value","pnl","pnlPct"].join(",")];for(let n of o.rows)a.push([n.symbol,n.name,n.shares,n.cost,n.price===null?"":n.price,n.value===null?"":n.value.toFixed(2),n.pnl===null?"":n.pnl.toFixed(2),n.pnlPct===null?"":n.pnlPct.toFixed(2)].map(Ln).join(","));return"\uFEFF"+a.join(`\r
`)+`\r
`}function Vr(e,t,o,r=Date.now()){if(!e||typeof t!="string"||t==="")return e;let a=To(o),n=e.progress&&e.progress[t],i=n?To(n.ratio):0,s=a>=i?a:i;return{...e,progress:{...e.progress,[t]:{ratio:s,at:r}},lastRead:{id:t,at:r}}}function At(e,t,o){if(!e||typeof o!="string"||o==="")return e;let r=t==="terms"?"terms":"articles",a=Array.isArray(e.bookmarks[r])?e.bookmarks[r]:[],i=a.includes(o)?a.filter(s=>s!==o):[o,...a];return{...e,bookmarks:{...e.bookmarks,[r]:i}}}var ro=require("react");var Pt=null,Po=new Set,Wr=!1;function Tn(){if(typeof window>"u")return null;try{let e=window.localStorage.getItem(to);return e?oo(JSON.parse(e)):null}catch{return null}}function Mn(e){if(!(typeof window>"u"))try{window.localStorage.setItem(to,JSON.stringify(e))}catch{}}function Jr(){let e=Oe();for(let t of Array.from(Po))try{t(e)}catch{}}function Oe(){return Pt===null&&(Pt=oo(Tn())),Pt}function Oo(e){return typeof e!="function"?()=>{}:(Po.add(e),!Wr&&typeof window<"u"&&(Wr=!0,window.addEventListener("storage",t=>{t.key!==to&&t.key!==null||(Pt=null,Jr())})),()=>{Po.delete(e)})}function Ne(e){let t=Oe(),o=typeof e=="function"?e(t):e;if(o===t||o===void 0||o===null)return t;let r=oo(o);return JSON.stringify(r)===JSON.stringify(t)?t:(Pt=r,Mn(r),Jr(),r)}function ot(){let[e,t]=(0,ro.useState)(Oe);return(0,ro.useEffect)(()=>(t(Oe()),Oo(t)),[]),e}function Ro(e,t,o="application/json"){if(typeof document>"u"||typeof Blob>"u")return;let r=new Blob([t],{type:o+";charset=utf-8"}),a=URL.createObjectURL(r),n=document.createElement("a");n.href=a,n.download=e,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}function Yr(e){return JSON.stringify({app:"dsh-openfin",exportedAt:new Date().toISOString(),personal:e},null,2)}async function Qr(){if(typeof Notification>"u")return"unsupported";if(Notification.permission==="granted")return"granted";if(Notification.permission==="denied")return"denied";try{return await Notification.requestPermission()}catch{return"denied"}}function Zr(){return typeof Notification>"u"?"unsupported":Notification.permission}var ao="all",Pn=[0,1,2,3,4,5];function On(e){let t=[e.title,e.dek,e.tag,e.sectionLabel,e.id];return Array.isArray(e.tags)&&t.push(e.tags.join(" ")),t.filter(Boolean).join(" ").toLowerCase()}function ea(e){let t=e.t,o=e.onOpenArticle,{loading:r,data:a,error:n,reload:i}=He(q=>Ht(q),[]),[s,l]=(0,V.useState)(""),[f,h]=(0,V.useState)(ao),[m,E]=(0,V.useState)(!1),g=(0,V.useRef)(null),x=ot(),N=a&&Array.isArray(a.articles)?a.articles:[],T=a&&Array.isArray(a.sections)?a.sections:[],b=T.some(q=>q.id===f)?f:ao,v=x&&x.bookmarks&&Array.isArray(x.bookmarks.articles)?x.bookmarks.articles:[],y=x&&x.progress?x.progress:{},P=x&&x.lastRead&&x.lastRead.id?x.lastRead:null,M=P?N.find(q=>q.id===P.id):null,B=P&&y[P.id]&&Number(y[P.id].ratio)||0;(0,V.useEffect)(()=>{let q=g.current,R=q&&typeof q.closest=="function"?q.closest(".of-page"):null;R&&(R.scrollTop=0)},[]);let K=(0,V.useMemo)(()=>{let q=s.trim().toLowerCase();return N.filter(R=>b!==ao&&R.section!==b||m&&!v.includes(R.id)?!1:q?On(R).includes(q):!0)},[N,b,s,m,v]),re=s.trim()!==""||b!==ao||m;return(0,V.createElement)("div",{className:"of-academy of-fade-in",ref:g},(0,V.createElement)("div",{className:"of-toolbar"},(0,V.createElement)(eo,{value:s,onChange:l,placeholder:t("academy.search")})),M?(0,V.createElement)("button",{type:"button",className:"of-continue",onClick:()=>o(M.id)},(0,V.createElement)("span",{className:"of-continue-kicker"},t("academy.continueReading")),(0,V.createElement)("span",{className:"of-continue-title"},M.title||M.id),(0,V.createElement)("span",{className:"of-continue-meta"},Math.round(B*100)+"%"),(0,V.createElement)("span",{className:"of-continue-bar","aria-hidden":!0},(0,V.createElement)("span",{style:{width:Math.round(B*100)+"%"}}))):null,T.length>0?(0,V.createElement)(Dr,{sections:T,active:b,onSelect:h,label:t("academy.title")}):null,(0,V.createElement)("div",{className:"of-academy-tools"},(0,V.createElement)("button",{type:"button",className:"of-chip of-chip-btn","data-tone":m?"brand":void 0,"aria-pressed":m?"true":"false",onClick:()=>E(q=>!q)},"★ "+t("academy.bookmarks")+" ("+String(v.length)+")")),r?(0,V.createElement)("div",{className:"of-cards","aria-busy":"true","aria-label":t("a11y.loading")},Pn.map(q=>(0,V.createElement)(me,{key:q,height:118,radius:14}))):n?(0,V.createElement)(Ue,{title:t("error.title"),body:n,retryLabel:t("retry"),onRetry:i}):K.length===0?(0,V.createElement)(De,{title:t(m?"academy.bookmarksEmpty":re?"academy.searchEmpty":"academy.empty"),icon:(0,V.createElement)(ae,{name:"search",size:20})}):(0,V.createElement)("div",{className:"of-cards"},K.map((q,R)=>(0,V.createElement)(Hr,{key:q.id,t,article:q,index:R,progress:y[q.id]?y[q.id].ratio:0,bookmarked:v.includes(q.id),onBookmark:()=>Ne(S=>At(S,"articles",q.id)),onOpen:o}))))}var L=require("react");var Rt=require("react");var te=require("react"),ta=/^(#{2,3})[ \t]+(.+?)[ \t]*#*[ \t]*$/,Ot=/^([ \t]*)[-*+][ \t]+(.*)$/,no=/^([ \t]*)(\d{1,3})[.)][ \t]+(.*)$/,Ho=/^[ \t]*>[ \t]?(.*)$/,oa=/^[ \t]*\|/,ra=/^[ \t]*-(?:[ \t]*-){2,}[ \t]*$/,Rn=/^:?-{2,}:?$/,In=/^[|\s:-]+$/,Hn=/^(https?:|mailto:)/i;function ft(e,t){let o=String(t);if(!o)return;let r=e[e.length-1];r&&r.type==="text"?r.value+=o:e.push({type:"text",value:o})}function $e(e,t=0){let o=String(e??"");if(!o)return[];if(t>4)return[{type:"text",value:o}];let r=/!\[(?<imageAlt>[^\]]*)\]\((?<imageSrc>[^)\s]*)\)|\*\*(?<strong>[\s\S]+?)\*\*|\*(?<em>[^\s*\n](?:[^*\n]*[^\s*])?)\*|`(?<code>[^`\n]+)`|\[\[(?<termId>[^\]|\n]+)\|(?<termText>[^\]\n]+)\]\]|\[(?<linkText>[^\]\n]+)\]\((?<href>[^)\s]+)\)/g,a=[],n=0,i;for(;i=r.exec(o);){let s=i.groups||{};if(i.index>n&&ft(a,o.slice(n,i.index)),n=r.lastIndex,s.imageAlt!==void 0)ft(a,s.imageAlt);else if(s.strong!==void 0){let l=$e(s.strong,t+1);l.length?a.push({type:"strong",children:l}):ft(a,i[0])}else if(s.em!==void 0){let l=i.index>0?o[i.index-1]:"";if(/[0-9A-Za-z]/.test(l)){ft(a,i[0]);continue}let f=$e(s.em,t+1);f.length?a.push({type:"em",children:f}):ft(a,i[0])}else if(s.code!==void 0)a.push({type:"code",value:s.code});else if(s.termId!==void 0)a.push({type:"term",id:s.termId.trim(),text:s.termText});else if(s.linkText!==void 0){let l=s.href;if(Hn.test(l)){let f=$e(s.linkText,t+1);f.length&&a.push({type:"link",href:l,children:f})}else ft(a,s.linkText)}}return n<o.length&&ft(a,o.slice(n)),a}function Io(e){let t=String(e).trim();t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1));let o=[],r="",a=!1,n=!1;for(let i=0;i<t.length;i++){let s=t[i];if(s==="\\"&&t[i+1]==="|"){r+="|",i++;continue}if(!n&&s==="`"){n=!n,r+=s;continue}if(!n&&s==="["&&t[i+1]==="["){a=!0,r+="[[",i++;continue}if(a&&s==="]"&&t[i+1]==="]"){a=!1,r+="]]",i++;continue}if(s==="|"&&!a&&!n){o.push(r.trim()),r="";continue}r+=s}return o.push(r.trim()),o}function aa(e){let t=String(e).trim();if(!t.includes("|")||!t.includes("-")||!In.test(t))return!1;let o=Io(t);return o.length>0&&o.every(r=>Rn.test(r))}function na(e,t){return oa.test(e[t])&&t+1<e.length&&aa(e[t+1])}function Do(e,t){let o=e[t];if(!o||!o.trim())return!1;let r=o.trim();return!!(ta.test(r)||Ho.test(o)||Ot.test(o)||no.test(o)||ra.test(o)||na(e,t))}function Dn(e,t){let o=Io(e[t]),r=[],a=t+2;for(;a<e.length&&oa.test(e[a])&&e[a].trim()&&!aa(e[a]);)r.push(Io(e[a])),a++;let n=o.length,i=s=>{let l=s.slice(0,n);for(;l.length<n;)l.push("");return l};return{block:{type:"table",header:o.map(s=>$e(s)),rows:r.map(s=>i(s).map(l=>$e(l)))},next:a}}function Fn(e,t){let o=Ot.exec(e[t])||no.exec(e[t]),r=!Ot.test(e[t]),a=o[1].length,n=[],i=t;for(;i<e.length;){let s=e[i];if(!s.trim())break;let l=Ot.exec(s),f=no.exec(s);if(l&&!r&&l[1].length<=a){n.push(l[2].trim()),i++;continue}if(f&&r&&f[1].length<=a){n.push(f[3].trim()),i++;continue}if(l||f)break;if(n.length&&!Do(e,i)){n[n.length-1]=`${n[n.length-1]} ${s.trim()}`,i++;continue}break}return{block:{type:"list",ordered:r,items:n.map(s=>$e(s))},next:i}}function _n(e,t){let o=[],r=[],a=t;for(;a<e.length;){let n=Ho.exec(e[a]);if(n){let i=n[1].trim();i?r.push(i):r.length&&(o.push(r.join(" ")),r=[]),a++;continue}if(e[a].trim()&&r.length&&!Do(e,a)){r.push(e[a].trim()),a++;continue}break}return r.length&&o.push(r.join(" ")),{block:{type:"blockquote",paragraphs:o.map(n=>$e(n))},next:a}}function qn(e){let o=String(e??"").replace(/\r\n?/g,`
`).split(`
`),r=[],a=0;for(;a<o.length;){let n=o[a];if(!n.trim()){a++;continue}let i=ta.exec(n.trim());if(i){r.push({type:"heading",level:i[1].length,children:$e(i[2].trim())}),a++;continue}if(na(o,a)){let{block:l,next:f}=Dn(o,a);r.push(l),a=f;continue}if(Ho.test(n)){let{block:l,next:f}=_n(o,a);r.push(l),a=f;continue}if(ra.test(n)){r.push({type:"hr"}),a++;continue}if(Ot.test(n)||no.test(n)){let{block:l,next:f}=Fn(o,a);r.push(l),a=f;continue}let s=[];for(;a<o.length&&o[a].trim()&&!Do(o,a);)s.push(o[a].trim()),a++;s.length||(s.push(n.trim()),a++),r.push({type:"paragraph",children:$e(s.join(" "))})}return r}function Ke(e,t,o){return e.map((r,a)=>{let n=`${o}-${a}`;switch(r.type){case"strong":return(0,te.createElement)("strong",{key:n},...Ke(r.children,t,n));case"em":return(0,te.createElement)("em",{key:n,className:"of-md-em"},...Ke(r.children,t,n));case"code":return(0,te.createElement)("code",{key:n,className:"of-md-code"},r.value);case"term":return(0,te.createElement)("button",{key:n,className:"of-term-ref",type:"button","data-term":r.id,onClick:()=>t&&t(r.id)},r.text);case"link":return(0,te.createElement)("a",{key:n,className:"of-md-link",href:r.href,target:"_blank",rel:"noreferrer"},...Ke(r.children,t,n));default:return r.value!=null?String(r.value):""}})}function Bn(e,{onTerm:t}={}){return e.map((o,r)=>{let a=`md-${r}`;switch(o.type){case"heading":{let n=o.level===3?3:2;return(0,te.createElement)(n===3?"h3":"h2",{key:a,className:n===3?"of-md-h3":"of-md-h2"},...Ke(o.children,t,a))}case"paragraph":return(0,te.createElement)("p",{key:a,className:"of-md-p"},...Ke(o.children,t,a));case"hr":return(0,te.createElement)("hr",{key:a,className:"of-md-hr"});case"list":{let n=!!o.ordered;return(0,te.createElement)(n?"ol":"ul",{key:a,className:n?"of-md-ol":"of-md-ul"},...o.items.map((i,s)=>{let l=`${a}-${s}`;return(0,te.createElement)("li",{key:l,className:"of-md-li"},...Ke(i,t,l))}))}case"blockquote":return(0,te.createElement)("blockquote",{key:a,className:"of-md-quote"},...o.paragraphs.map((n,i)=>{let s=`${a}-${i}`;return(0,te.createElement)("p",{key:s,className:"of-md-p"},...Ke(n,t,s))}));case"table":return(0,te.createElement)("div",{key:a,className:"of-md-table-wrap"},(0,te.createElement)("table",{className:"of-md-table"},(0,te.createElement)("thead",null,(0,te.createElement)("tr",null,...o.header.map((n,i)=>{let s=`${a}-h${i}`;return(0,te.createElement)("th",{key:s,className:"of-md-th",scope:"col"},...Ke(n,t,s))}))),(0,te.createElement)("tbody",null,...o.rows.map((n,i)=>(0,te.createElement)("tr",{key:`${a}-r${i}`},...n.map((s,l)=>{let f=`${a}-r${i}c${l}`;return(0,te.createElement)("td",{key:f,className:"of-md-td"},...Ke(s,t,f))}))))));default:return(0,te.createElement)("p",{key:a,className:"of-md-p"},String(o&&o.text!=null?o.text:""))}})}function sa(e,{onTerm:t}={}){return Bn(qn(e),{onTerm:t})}function ia(e){let t=e.body,o=e.onTerm,r=(0,Rt.useMemo)(()=>{if(typeof t!="string"||t.trim()==="")return null;try{let a=sa(t,{onTerm:o});return Array.isArray(a)&&a.length>0?a:null}catch{return[(0,Rt.createElement)("p",{key:"of-md-fallback",className:"of-md-p"},t)]}},[t,o]);return r?(0,Rt.createElement)("div",{className:"of-article-body"},r):null}var oe=require("react");function Et(e){return e.text?(0,oe.createElement)("div",null,(0,oe.createElement)("div",{className:"of-gcard-label"},e.label),(0,oe.createElement)("div",{className:"of-gcard-text"},e.text)):null}function so(e){let t=e.t,o=e.term||{};return(0,oe.createElement)("div",null,(0,oe.createElement)("div",{className:"of-daily-term"},o.term||o.id),o.alias?(0,oe.createElement)("div",{className:"of-gcard-alias"},o.alias):null,o.one?(0,oe.createElement)("p",{className:"of-daily-one"},o.one):null,(0,oe.createElement)(Et,{label:t("glossary.metaphor"),text:o.metaphor}),(0,oe.createElement)(Et,{label:t("glossary.number"),text:o.number}),(0,oe.createElement)(Et,{label:t("glossary.pit"),text:o.pit}))}function la(e){let t=e.t,o=e.term||{},r=!!e.open,a=typeof e.index=="number"?e.index:0,n="of-gloss-"+String(o.id||a),i=()=>e.onToggle();return(0,oe.createElement)("div",{id:"of-gloss-card-"+String(o.id||a),className:"of-gcard of-stagger",style:{"--i":String(Math.min(a,10))},"data-open":r?"true":"false",role:"button",tabIndex:0,"aria-expanded":r,"aria-controls":n,onClick:i,onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i())}},(0,oe.createElement)("div",{className:"of-gcard-term"},(0,oe.createElement)("span",null,o.term||o.id),o.alias?(0,oe.createElement)("span",{className:"of-gcard-alias"},o.alias):null,e.onBookmark?(0,oe.createElement)("button",{type:"button",className:"of-gcard-bookmark","data-on":e.bookmarked?"true":"false","aria-pressed":e.bookmarked?"true":"false",title:t(e.bookmarked?"bookmark.remove":"bookmark.add"),"aria-label":t(e.bookmarked?"bookmark.remove":"bookmark.add"),onClick:s=>{s.stopPropagation(),e.onBookmark()},onKeyDown:s=>s.stopPropagation()},e.bookmarked?"★":"☆"):null),o.one?(0,oe.createElement)("div",{className:"of-gcard-one"},o.one):null,(0,oe.createElement)("div",{className:"of-gcard-detail"},(0,oe.createElement)("div",{className:"of-gcard-detail-inner",id:n,"aria-hidden":r?"false":"true"},(0,oe.createElement)(Et,{label:t("glossary.metaphor"),text:o.metaphor}),(0,oe.createElement)(Et,{label:t("glossary.number"),text:o.number}),(0,oe.createElement)(Et,{label:t("glossary.pit"),text:o.pit}))))}function jn(e){let t=e.scrollHeight-e.clientHeight;return t>4?Math.max(0,Math.min(1,e.scrollTop/t)):1}function Un(e){return(0,L.createElement)("div",{"aria-busy":"true","aria-label":e.t("a11y.loading")},(0,L.createElement)(me,{height:26,width:"72%",radius:8}),(0,L.createElement)(me,{height:13,width:"92%",style:{marginTop:16}}),(0,L.createElement)(me,{height:13,width:"64%",style:{marginTop:8}}),(0,L.createElement)("div",{className:"of-section"},(0,L.createElement)(Yt,{lines:7,gap:11})))}function Kn(e){let t=e.t,o=e.termId,{loading:r,data:a,error:n,reload:i}=He(h=>gt(h),[]),s=(0,L.useRef)(null);(0,L.useEffect)(()=>{let h=s.current;if(!h||typeof h.scrollIntoView!="function")return;let m=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;h.scrollIntoView({block:"nearest",behavior:m?"auto":"smooth"})},[o]);let f=(a&&Array.isArray(a.terms)?a.terms:[]).find(h=>h.id===o)||null;return(0,L.createElement)("div",{className:"of-section",ref:s,"aria-live":"polite"},(0,L.createElement)("div",{className:"of-section-head"},(0,L.createElement)("h2",{className:"of-section-title"},t("glossary.title"))),r?(0,L.createElement)("div",{className:"of-gloss-cards"},(0,L.createElement)(me,{height:92,radius:12})):n?(0,L.createElement)(Ue,{title:t("error.title"),body:n,retryLabel:t("retry"),onRetry:i}):f?(0,L.createElement)("div",{className:"of-daily"},(0,L.createElement)(so,{t,term:f})):(0,L.createElement)(De,{title:t("glossary.empty")}))}function ca(e){let t=e.t,o=e.id,r=e.onBack,a=e.onOpenArticle,{data:n,error:i,reload:s}=He(R=>Ko(o,R),[o]),[l,f]=(0,L.useState)(null),[h,m]=(0,L.useState)(0),E=(0,L.useRef)(null),g=(0,L.useRef)(0),x=(0,L.useRef)(-1),N=(0,L.useRef)(null),T=ot(),b=n&&n.id===o?n:null,v=(0,L.useCallback)(R=>{f(S=>S===R?null:R)},[]);(0,L.useEffect)(()=>{let R=E.current,S=R&&typeof R.closest=="function"?R.closest(".of-page"):null;S&&(S.scrollTop=0),m(0),g.current=0,x.current=-1},[o]),(0,L.useEffect)(()=>{f(null)},[o]),(0,L.useEffect)(()=>{if(!b)return;let R=E.current,S=R&&typeof R.closest=="function"?R.closest(".of-page"):null;if(!S)return;let D=Oe().progress[o],A=D&&typeof D.ratio=="number"?Math.max(0,Math.min(1,D.ratio)):0;if(A<=.02)return;let U=typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>{let pe=S.scrollHeight-S.clientHeight;pe>4&&(S.scrollTop=A*pe)}):0;return()=>{U&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(U)}},[b,o]),(0,L.useEffect)(()=>{if(!b)return;let R=E.current,S=R&&typeof R.closest=="function"?R.closest(".of-page"):null;if(!S)return;let D=!1,A=pe=>{if(D)return;let xe=g.current;!pe&&Math.abs(xe-x.current)<.01||pe&&Math.abs(xe-x.current)<.002||(x.current=xe,Ne(ue=>Vr(ue,o,xe,Date.now())))},H=()=>{N.current&&(clearTimeout(N.current),N.current=null),A(!0)},U=()=>{let pe=jn(S);g.current=pe,m(pe),!N.current&&(N.current=setTimeout(()=>{N.current=null,A(!1)},600))};return S.addEventListener("scroll",U,{passive:!0}),window.addEventListener("pagehide",H),()=>{S.removeEventListener("scroll",U),window.removeEventListener("pagehide",H),N.current&&(clearTimeout(N.current),N.current=null),A(!0),D=!0}},[b,o]);let y=!!(T&&T.bookmarks&&T.bookmarks.articles.includes(o)),P=b?"ready":i?"error":"loading",M=b?Number(b.readMinutes):0,B=b?Number(b.difficulty):0,K=b?b.dataAsOfActual||b.dataAsOf:null,re=b&&Array.isArray(b.points)?b.points:[],q=b&&Array.isArray(b.related)?b.related:[];return(0,L.createElement)("div",{className:"of-article",ref:E},(0,L.createElement)("button",{type:"button",className:"of-article-back",onClick:r},(0,L.createElement)(ae,{name:"back",size:13}),(0,L.createElement)("span",null,t("academy.back"))),(0,L.createElement)("div",{key:o+":"+P,className:"of-fade-in"},b?(0,L.createElement)("div",null,(0,L.createElement)("div",{className:"of-read-progress","aria-hidden":!0},(0,L.createElement)("span",{style:{width:Math.round(h*100)+"%"}})),(0,L.createElement)("h1",{className:"of-article-title"},b.title||o),b.dek?(0,L.createElement)("p",{className:"of-article-dek"},b.dek):null,(0,L.createElement)("div",{className:"of-article-meta"},b.tag?(0,L.createElement)(Qt,null,b.tag):null,M>0?(0,L.createElement)("span",{className:"of-meta"},t("academy.readMinutes",{n:M})):null,B>0?(0,L.createElement)(Zt,{value:B,label:t("academy.difficulty",{n:B})}):null,K?(0,L.createElement)("span",{className:"of-meta"},t("academy.dataAsOf",{date:K})):null,(0,L.createElement)("button",{type:"button",className:"of-article-bookmark","data-on":y?"true":"false","aria-pressed":y?"true":"false",title:t(y?"bookmark.remove":"bookmark.add"),onClick:()=>Ne(R=>At(R,"articles",o))},(y?"★ ":"☆ ")+t(y?"bookmark.saved":"bookmark.save"))),re.length>0?(0,L.createElement)("div",{className:"of-section"},(0,L.createElement)("div",{className:"of-section-head"},(0,L.createElement)("h2",{className:"of-section-title"},t("academy.points"))),(0,L.createElement)("div",{className:"of-points"},re.map((R,S)=>(0,L.createElement)("div",{key:S,className:"of-point"},R)))):null,(0,L.createElement)(ia,{body:b.body,onTerm:v}),l?(0,L.createElement)(Kn,{key:"term-peek",t,termId:l}):null,q.length>0?(0,L.createElement)("div",{className:"of-related"},(0,L.createElement)("div",{className:"of-section-head"},(0,L.createElement)("h2",{className:"of-section-title"},t("academy.related"))),q.map((R,S)=>{let D=typeof R=="string"?{id:R,title:R}:R||{},A=D.kind==="term";return(0,L.createElement)("button",{key:D.id||S,type:"button",className:"of-related-link",onClick:()=>{A?f(H=>H===D.id?null:D.id):a(D.id)}},D.title||D.id)})):null):i?(0,L.createElement)(Ue,{title:t("error.title"),body:i,retryLabel:t("retry"),onRetry:s}):(0,L.createElement)(Un,{t})))}var _=require("react");var $n=[0,1,2,3,4,5,6,7],Gn="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");function fa(e,t){let o=e.find(r=>r.id===t);return o?o.label:""}function da(e){let o=String(e&&e.term||"").replace(/^[^\p{L}\p{N}]+/u,"").charAt(0).toUpperCase();if(o>="A"&&o<="Z")return o;let r=String(e&&e.alias||"").trim().toUpperCase();return r&&r[0]>="A"&&r[0]<="Z"?r[0]:"#"}function Xn(e){let t=e.t,o=e.daily,r=fa(e.categories,o.cat);return(0,_.createElement)("section",{className:"of-daily of-fade-in","aria-label":t("glossary.daily")},(0,_.createElement)("div",{style:{flex:"1 1 auto",minWidth:0}},(0,_.createElement)(so,{t,term:o})),(0,_.createElement)("div",{className:"of-filters"},(0,_.createElement)(zo,{tone:"brand"},t("glossary.daily")),r?(0,_.createElement)(zo,null,r):null))}function pa(e){let t=e.t,{loading:o,data:r,error:a,reload:n}=He(A=>gt(A),[]),[i,s]=(0,_.useState)(""),[l,f]=(0,_.useState)("all"),[h,m]=(0,_.useState)("all"),[E,g]=(0,_.useState)(!1),[x,N]=(0,_.useState)(null),T=(0,_.useRef)(null),b=ot(),v=r&&Array.isArray(r.terms)?r.terms:[],y=r&&Array.isArray(r.categories)?r.categories:[],P=r&&r.daily?r.daily:null,M=b&&b.bookmarks&&Array.isArray(b.bookmarks.terms)?b.bookmarks.terms:[],B=i.trim().toLowerCase();(0,_.useEffect)(()=>{let A=T.current,H=A&&typeof A.closest=="function"?A.closest(".of-page"):null;H&&(H.scrollTop=0)},[]),(0,_.useEffect)(()=>{let A=e.focus;if(!A||!A.id||v.length===0||!v.some(U=>U.id===A.id))return;s(""),f("all"),m("all"),g(!1),N(A.id);let H=typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>{let U=document.getElementById("of-gloss-card-"+String(A.id));U&&typeof U.scrollIntoView=="function"&&U.scrollIntoView({behavior:"smooth",block:"center"})}):0;return()=>{H&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(H)}},[e.focus,v]);let K=(0,_.useMemo)(()=>{let A={};for(let H of v){let U=da(H);A[U]=(A[U]||0)+1}return A},[v]),re=(0,_.useMemo)(()=>v.filter(A=>l!=="all"&&A.cat!==l||h!=="all"&&da(A)!==h||E&&!M.includes(A.id)?!1:B?[A.term,A.alias,A.one,A.cat,fa(y,A.cat)].filter(Boolean).join(" ").toLowerCase().includes(B):!0),[v,y,B,l,h,E,M]),q=!B&&l==="all"&&h==="all"&&!E,R=(0,_.useMemo)(()=>q&&P?re.filter(A=>A.id!==P.id):re,[re,P,q]),S=[];o?(S.push((0,_.createElement)(me,{key:"daily-skeleton",height:122,radius:14})),S.push((0,_.createElement)("div",{key:"term-skeleton",className:"of-gloss-cards","aria-busy":"true","aria-label":t("a11y.loading")},$n.map(A=>(0,_.createElement)(me,{key:A,height:76,radius:12}))))):a?S.push((0,_.createElement)(Ue,{key:"error",title:t("error.title"),body:a,retryLabel:t("retry"),onRetry:n})):(q&&P&&S.push((0,_.createElement)(Xn,{key:"daily",t,daily:P,categories:y})),R.length>0?S.push((0,_.createElement)("div",{key:"terms"},(0,_.createElement)("div",{className:"of-section-head"},(0,_.createElement)("h2",{className:"of-section-title"},t("glossary.terms")),(0,_.createElement)("span",{className:"of-section-hint"},String(R.length)+" / "+String(v.length))),(0,_.createElement)("div",{className:"of-gloss-cards"},R.map((A,H)=>(0,_.createElement)(la,{key:A.id,t,term:A,index:H,open:x===A.id,bookmarked:M.includes(A.id),onBookmark:()=>Ne(U=>At(U,"terms",A.id)),onToggle:()=>N(U=>U===A.id?null:A.id)}))))):E&&!B?S.push((0,_.createElement)(De,{key:"empty",title:t("glossary.bookmarksEmpty"),body:t("glossary.bookmarksEmptyBody"),icon:(0,_.createElement)(ae,{name:"bookmark",size:20})})):S.push((0,_.createElement)(De,{key:"empty",title:t(B?"glossary.empty":"empty"),icon:(0,_.createElement)(ae,{name:"search",size:20})})));let D=v.length>0?(0,_.createElement)("div",{className:"of-gloss-filters"},(0,_.createElement)("div",{className:"of-gloss-filter-row",role:"group","aria-label":t("glossary.categories")},(0,_.createElement)("button",{type:"button",className:"of-chip of-chip-btn","data-tone":l==="all"?"brand":void 0,"aria-pressed":l==="all"?"true":"false",onClick:()=>f("all")},t("glossary.all")),y.map(A=>(0,_.createElement)("button",{key:A.id,type:"button",className:"of-chip of-chip-btn","data-tone":l===A.id?"brand":void 0,"aria-pressed":l===A.id?"true":"false",onClick:()=>f(H=>H===A.id?"all":A.id)},A.label))),(0,_.createElement)("div",{className:"of-gloss-filter-row",role:"group","aria-label":t("glossary.letterIndex")},(0,_.createElement)("span",{className:"of-gloss-filter-label"},t("glossary.letterIndex")),(0,_.createElement)("div",{className:"of-letter-index"},Gn.map(A=>{let H=K[A]||0;return(0,_.createElement)("button",{key:A,type:"button",className:"of-letter-btn",disabled:H===0,"aria-pressed":h===A?"true":"false","aria-label":A+" ("+H+")",onClick:()=>m(U=>U===A?"all":A)},A)}),(0,_.createElement)("button",{type:"button",className:"of-letter-btn",disabled:!(K["#"]>0),"aria-pressed":h==="#"?"true":"false","aria-label":"# ("+(K["#"]||0)+")",onClick:()=>m(A=>A==="#"?"all":"#")},"#")),(0,_.createElement)("button",{type:"button",className:"of-chip of-chip-btn of-gloss-bookmark-filter","data-tone":E?"brand":void 0,"aria-pressed":E?"true":"false",onClick:()=>g(A=>!A)},"★ "+t("glossary.bookmarks")+" ("+String(M.length)+")"))):null;return(0,_.createElement)("div",{className:"of-gloss of-fade-in",ref:T},(0,_.createElement)("div",{className:"of-toolbar"},(0,_.createElement)(eo,{value:i,onChange:s,placeholder:t("glossary.search")})),D,...S)}var c=require("react");function ua(){return new Date().toISOString().slice(0,10)}function Vn(){try{window.dispatchEvent(new Event("dsh-openfin:alerts-changed"))}catch{}}function ma({t:e}){let[t,o]=(0,c.useState)(ge),r=ot(),[a,n]=(0,c.useState)([]),[i,s]=(0,c.useState)(0),[l,f]=(0,c.useState)(null),[h,m]=(0,c.useState)(""),E=Array.isArray(t.symbols)?t.symbols.join("|"):"",g=(0,c.useMemo)(()=>Array.isArray(t.symbols)?t.symbols:[],[t.symbols]);(0,c.useEffect)(()=>Kt(o),[]),(0,c.useEffect)(()=>{if(!E){n([]);return}let u=!0,F=new AbortController,X=async()=>{if(!(typeof document<"u"&&document.hidden))try{let ye=await xt(E.split("|"),F.signal);if(!u)return;n(Array.isArray(ye.quotes)?ye.quotes:[]),s(Number(ye.updatedAt)||Date.now()),f(null)}catch(ye){if(!u||ye&&ye.name==="AbortError")return;f(ye&&ye.message||String(ye))}};X();let Y=setInterval(X,2e4),Se=()=>{typeof document<"u"&&!document.hidden&&X()};return document.addEventListener("visibilitychange",Se),()=>{u=!1,F.abort(),clearInterval(Y),document.removeEventListener("visibilitychange",Se)}},[E]);let x=(0,c.useMemo)(()=>{let u=new Map;for(let F of a)F&&typeof F.id=="string"&&u.set(F.id,F);return u},[a]);(0,c.useEffect)(()=>{if(!h)return;let u=setTimeout(()=>m(""),4e3);return()=>clearTimeout(u)},[h]);let N=(0,c.useCallback)(u=>{if(!u||typeof u.id!="string"||u.id==="")return;let F=ge();if(F.symbols.includes(u.id)){m(e("personal.exists"));return}if(F.symbols.length>=6){m(e("personal.full"));return}let X={...F.catalog};u.id.startsWith("em:")&&(X[u.id]={name:u.name,secid:u.secid,code:u.code,market:u.market,kind:u.kind});let Y=lt({symbols:[...F.symbols,u.id],catalog:X});et(Y),o(Y),m(e("personal.added",{name:u.name||u.id}))},[e]),T=(0,c.useCallback)(u=>{let F=ge();if(F.symbols.length<=1){m(e("personal.keepOne"));return}let X=lt({symbols:F.symbols.filter(Y=>Y!==u),catalog:F.catalog});et(X),o(X)},[e]),b=(0,c.useMemo)(()=>wt.filter(u=>!g.includes(u.id)),[g]),[v,y]=(0,c.useState)(""),[P,M]=(0,c.useState)([]),[B,K]=(0,c.useState)(!1),[re,q]=(0,c.useState)(null);(0,c.useEffect)(()=>{let u=v.trim();if(!u){M([]),q(null),K(!1);return}let F=new AbortController,X=setTimeout(async()=>{K(!0);try{let Y=await bt(u,F.signal);if(F.signal.aborted)return;M(Array.isArray(Y.results)?Y.results:[]),q(null)}catch(Y){if(F.signal.aborted||Y&&Y.name==="AbortError")return;q(Y&&Y.message||String(Y))}finally{F.signal.aborted||K(!1)}},300);return()=>{clearTimeout(X),F.abort()}},[v]);let[R,S]=(0,c.useState)(""),[D,A]=(0,c.useState)("above"),[H,U]=(0,c.useState)(""),[pe,xe]=(0,c.useState)(""),[ue,Ee]=(0,c.useState)(Zr);(0,c.useEffect)(()=>{g.length!==0&&(g.includes(R)||S(g[0]))},[g,R]);let[ie,le]=(0,c.useState)("");(0,c.useEffect)(()=>{if(g.length===0){le("");return}g.includes(ie)||le(g[0])},[g,ie]);let Re=u=>{u.preventDefault();let F=Number(H);if(!R||!Number.isFinite(F)||F<=0){xe(e("personal.alertInvalid"));return}let X=Oe().alerts,Y=qr(X,{symbol:R,name:Pe(R,t),op:D,price:F});if(Y===X){xe(e("personal.alertLimit"));return}Ne(Se=>({...Se,alerts:Y})),Vn(),U(""),xe("")},Xe=async()=>{let u=await Qr();Ee(u)},[pt,J]=(0,c.useState)(""),[Ve,Le]=(0,c.useState)(""),[Ce,Te]=(0,c.useState)(""),We=u=>{u.preventDefault();let F=Number(pt),X=Number(Ve);if(!ie||!Number.isFinite(F)||F<=0||!Number.isFinite(X)||X<0){Te(e("personal.posInvalid"));return}let Y=$r(r.portfolio,{symbol:ie,name:Pe(ie,t),shares:F,cost:X});if(Y===r.portfolio){Te(e("personal.posLimit"));return}Ne(Se=>({...Se,portfolio:Y})),J(""),Le(""),Te("")},ce=Mo(r.portfolio,x),ut=()=>{Ro(`openfin-personal-${ua()}.json`,Yr(r),"application/json"),m(e("personal.exportedJson"))},Me=()=>{Ro(`openfin-portfolio-${ua()}.csv`,Xr(r.portfolio,x),"text/csv"),m(e("personal.exportedCsv"))},Je=r.alerts,Ie=r.alertLog;return(0,c.createElement)("div",{className:"of-personal"},(0,c.createElement)("div",{className:"of-personal-top",role:"status","aria-live":"polite"},h?(0,c.createElement)("span",{className:"of-badge of-badge-accent"},h):null,l?(0,c.createElement)("span",{className:"of-badge"},e("personal.quoteError")+" "+l):null,i?(0,c.createElement)("span",{className:"of-personal-stamp"},e("personal.synced")+" "+kt(i)):null),(0,c.createElement)("section",{className:"of-card of-pad of-personal-card","aria-labelledby":"of-watch-title"},(0,c.createElement)("div",{className:"of-personal-head"},(0,c.createElement)("h3",{id:"of-watch-title",className:"of-section-title"},e("personal.watchlist")),(0,c.createElement)("span",{className:"of-section-hint"},e("personal.watchlistHint"))),g.length===0?(0,c.createElement)("p",{className:"of-personal-muted"},e("personal.watchlistEmpty")):(0,c.createElement)("div",{className:"of-watch-grid"},g.map(u=>{let F=x.get(u),X=F&&typeof F.pct=="number"?F.pct:null;return(0,c.createElement)("div",{className:"of-watch-item",key:u},(0,c.createElement)("div",{className:"of-watch-main"},(0,c.createElement)("span",{className:"of-watch-name"},Pe(u,t)),(0,c.createElement)("span",{className:"of-watch-price"},F?ne(F.price,F.digits):"—"),(0,c.createElement)("span",{className:"of-watch-pct of-"+be(X)},X===null?"—":fe(X))),(0,c.createElement)("button",{type:"button",className:"of-mini-btn","aria-label":e("personal.removeSymbol",{name:Pe(u,t)}),onClick:()=>T(u),disabled:g.length<=1},"×"))})),b.length>0?(0,c.createElement)("div",{className:"of-watch-builtins"},(0,c.createElement)("span",{className:"of-personal-label"},e("personal.addBuiltin")),b.map(u=>(0,c.createElement)("button",{type:"button",key:u.id,className:"of-chip-btn",onClick:()=>N({id:u.id,name:u.name})},"+ "+u.name))):null,(0,c.createElement)("div",{className:"of-watch-search"},(0,c.createElement)("label",{className:"of-personal-label",htmlFor:"of-watch-query"},e("personal.searchLabel")),(0,c.createElement)("input",{id:"of-watch-query",type:"search",className:"of-input",value:v,placeholder:e("personal.searchPlaceholder"),onChange:u=>y(u.target.value),autoComplete:"off"}),B?(0,c.createElement)("span",{className:"of-personal-muted"},e("personal.searching")):null,re?(0,c.createElement)("span",{className:"of-personal-error"},re):null),P.length>0?(0,c.createElement)("ul",{className:"of-watch-results"},P.map(u=>(0,c.createElement)("li",{key:u.id||u.secid+u.code},(0,c.createElement)("button",{type:"button",className:"of-result-btn",onClick:()=>N(u)},(0,c.createElement)("span",{className:"of-result-name"},u.name),(0,c.createElement)("span",{className:"of-result-code"},[u.market,u.code].filter(Boolean).join(" ")),(0,c.createElement)("span",{className:"of-result-add"},g.includes(u.id)?e("personal.inWatchlist"):"+"))))):null),(0,c.createElement)("section",{className:"of-card of-pad of-personal-card","aria-labelledby":"of-alert-title"},(0,c.createElement)("div",{className:"of-personal-head"},(0,c.createElement)("h3",{id:"of-alert-title",className:"of-section-title"},e("personal.alerts")),(0,c.createElement)("span",{className:"of-section-hint"},e("personal.alertsHint"))),(0,c.createElement)("div",{className:"of-perm-row"},(0,c.createElement)("span",{className:"of-personal-muted"},e("personal.notify_"+ue)),ue==="default"?(0,c.createElement)("button",{type:"button",className:"of-chip-btn",onClick:Xe},e("personal.enableNotify")):null),g.length>0?(0,c.createElement)("form",{className:"of-personal-form",onSubmit:Re},(0,c.createElement)("label",{className:"of-personal-label"},e("personal.symbol"),(0,c.createElement)("select",{className:"of-input",value:R,onChange:u=>S(u.target.value)},g.map(u=>(0,c.createElement)("option",{key:u,value:u},Pe(u,t))))),(0,c.createElement)("label",{className:"of-personal-label"},e("personal.condition"),(0,c.createElement)("select",{className:"of-input",value:D,onChange:u=>A(u.target.value)},(0,c.createElement)("option",{value:"above"},e("alerts.above")),(0,c.createElement)("option",{value:"below"},e("alerts.below")))),(0,c.createElement)("label",{className:"of-personal-label"},e("personal.alertPrice"),(0,c.createElement)("input",{className:"of-input",type:"number",min:"0",step:"any",inputMode:"decimal",value:H,placeholder:"0.00",onChange:u=>U(u.target.value)})),(0,c.createElement)("button",{type:"submit",className:"of-chip-btn of-chip-primary"},e("personal.addAlert"))):(0,c.createElement)("p",{className:"of-personal-muted"},e("personal.needWatchlist")),pe?(0,c.createElement)("p",{className:"of-personal-error",role:"alert"},pe):null,Je.length===0?(0,c.createElement)("p",{className:"of-personal-muted"},e("personal.alertsEmpty")):(0,c.createElement)("ul",{className:"of-personal-list"},Je.map(u=>{let F=x.get(u.symbol),X=F&&typeof F.price=="number"?F.price:null,Y=u.armed?e(X===null?"personal.waiting":"personal.monitoring"):e("personal.triggered");return(0,c.createElement)("li",{key:u.id,className:"of-alert-row"},(0,c.createElement)("span",{className:"of-alert-main"},(0,c.createElement)("strong",null,u.name)," ",e(u.op==="below"?"alerts.below":"alerts.above")+" "+ne(u.price),X!==null?(0,c.createElement)("span",{className:"of-personal-muted"}," · "+e("personal.now")+" "+ne(X)):null,u.lastTriggeredAt?(0,c.createElement)("span",{className:"of-personal-muted"}," · "+kt(u.lastTriggeredAt)):null),(0,c.createElement)("span",{className:"of-badge"},Y),(0,c.createElement)("button",{type:"button",className:"of-mini-btn","aria-label":e("personal.remove"),onClick:()=>Ne(Se=>({...Se,alerts:Br(Se.alerts,u.id)}))},"×"))})),Ie.length>0?(0,c.createElement)("details",{className:"of-personal-details"},(0,c.createElement)("summary",null,e("personal.history")+" ("+Ie.length+")"),(0,c.createElement)("ul",{className:"of-personal-list"},Ie.slice(0,5).map((u,F)=>(0,c.createElement)("li",{key:u.id+"-"+u.at+"-"+F,className:"of-log-row"},kt(u.at)+" · "+u.name+" "+ne(u.price)+" ("+e(u.op==="below"?"alerts.below":"alerts.above")+") → "+ne(u.quotePrice))))):null),(0,c.createElement)("section",{className:"of-card of-pad of-personal-card","aria-labelledby":"of-portfolio-title"},(0,c.createElement)("div",{className:"of-personal-head"},(0,c.createElement)("h3",{id:"of-portfolio-title",className:"of-section-title"},e("personal.portfolio")),(0,c.createElement)("span",{className:"of-section-hint"},e("personal.portfolioHint"))),(0,c.createElement)("div",{className:"of-portfolio-summary"},(0,c.createElement)("div",null,(0,c.createElement)("span",{className:"of-personal-label"},e("personal.totalValue")),(0,c.createElement)("strong",null,ne(ce.totalValue))),(0,c.createElement)("div",null,(0,c.createElement)("span",{className:"of-personal-label"},e("personal.totalCost")),(0,c.createElement)("strong",null,ne(ce.totalCost))),(0,c.createElement)("div",null,(0,c.createElement)("span",{className:"of-personal-label"},e("personal.totalPnl")),(0,c.createElement)("strong",{className:"of-"+be(ce.totalPnl)},ne(ce.totalPnl)+" ("+fe(ce.totalPnlPct)+")"))),g.length>0?(0,c.createElement)("form",{className:"of-personal-form",onSubmit:We},(0,c.createElement)("label",{className:"of-personal-label"},e("personal.symbol"),(0,c.createElement)("select",{className:"of-input",value:ie,onChange:u=>le(u.target.value)},g.map(u=>(0,c.createElement)("option",{key:u,value:u},Pe(u,t))))),(0,c.createElement)("label",{className:"of-personal-label"},e("personal.shares"),(0,c.createElement)("input",{className:"of-input",type:"number",min:"0",step:"any",inputMode:"decimal",value:pt,placeholder:"100",onChange:u=>J(u.target.value)})),(0,c.createElement)("label",{className:"of-personal-label"},e("personal.cost"),(0,c.createElement)("input",{className:"of-input",type:"number",min:"0",step:"any",inputMode:"decimal",value:Ve,placeholder:"0.00",onChange:u=>Le(u.target.value)})),(0,c.createElement)("button",{type:"submit",className:"of-chip-btn of-chip-primary"},e("personal.addPosition"))):null,Ce?(0,c.createElement)("p",{className:"of-personal-error",role:"alert"},Ce):null,r.portfolio.length===0?(0,c.createElement)("p",{className:"of-personal-muted"},e("personal.portfolioEmpty")):(0,c.createElement)("div",{className:"of-table-wrap"},(0,c.createElement)("table",{className:"of-personal-table"},(0,c.createElement)("thead",null,(0,c.createElement)("tr",null,(0,c.createElement)("th",{scope:"col"},e("personal.symbol")),(0,c.createElement)("th",{scope:"col"},e("personal.shares")),(0,c.createElement)("th",{scope:"col"},e("personal.cost")),(0,c.createElement)("th",{scope:"col"},e("personal.now")),(0,c.createElement)("th",{scope:"col"},e("personal.value")),(0,c.createElement)("th",{scope:"col"},e("personal.pnl")),(0,c.createElement)("th",{scope:"col"},""))),(0,c.createElement)("tbody",null,ce.rows.map(u=>(0,c.createElement)("tr",{key:u.id},(0,c.createElement)("td",null,u.name),(0,c.createElement)("td",null,String(u.shares)),(0,c.createElement)("td",null,ne(u.cost)),(0,c.createElement)("td",null,u.price===null?"—":ne(u.price)),(0,c.createElement)("td",null,u.value===null?"—":ne(u.value)),(0,c.createElement)("td",{className:"of-"+be(u.pnl)},u.pnl===null?"—":ne(u.pnl)+" / "+fe(u.pnlPct)),(0,c.createElement)("td",null,(0,c.createElement)("button",{type:"button",className:"of-mini-btn","aria-label":e("personal.remove"),onClick:()=>Ne(F=>({...F,portfolio:Gr(F.portfolio,u.id)}))},"×")))))),ce.missing>0?(0,c.createElement)("p",{className:"of-personal-muted"},e("personal.missingQuotes",{count:ce.missing})):null)),(0,c.createElement)("section",{className:"of-card of-pad of-personal-card"},(0,c.createElement)("div",{className:"of-personal-head"},(0,c.createElement)("h3",{className:"of-section-title"},e("personal.export")),(0,c.createElement)("span",{className:"of-section-hint"},e("personal.exportHint"))),(0,c.createElement)("div",{className:"of-personal-actions"},(0,c.createElement)("button",{type:"button",className:"of-chip-btn",onClick:ut},e("personal.exportJson")),(0,c.createElement)("button",{type:"button",className:"of-chip-btn",onClick:Me,disabled:r.portfolio.length===0},e("personal.exportCsv")))))}var I=require("react");var io=5;function Ge(e,t){return String(e||"").toLowerCase().includes(t)}function lo({t:e,title:t,children:o}){return!o||o.length===0?null:(0,I.createElement)("section",{className:"of-search-group","aria-label":t},(0,I.createElement)("h4",{className:"of-search-group-title"},t),(0,I.createElement)("ul",{className:"of-search-list"},o))}function ha({t:e,snapshot:t,watchlistIds:o,onClose:r,onOpenArticle:a,onOpenTerm:n,onOpenSector:i,onAddSymbol:s}){let[l,f]=(0,I.useState)(""),[h,m]=(0,I.useState)([]),[E,g]=(0,I.useState)(!1),[x,N]=(0,I.useState)(null),T=(0,I.useRef)(null),b=l.trim().toLowerCase(),v=He(S=>Ht(S),[]),y=He(S=>gt(S),[]);(0,I.useEffect)(()=>{T.current&&T.current.focus()},[]),(0,I.useEffect)(()=>{let S=D=>{D.key==="Escape"&&(D.preventDefault(),r())};return window.addEventListener("keydown",S,!0),()=>window.removeEventListener("keydown",S,!0)},[r]),(0,I.useEffect)(()=>{let S=l.trim();if(!S){m([]),N(null),g(!1);return}let D=new AbortController,A=setTimeout(async()=>{g(!0);try{let H=await bt(S,D.signal);if(D.signal.aborted)return;m(Array.isArray(H.results)?H.results:[]),N(null)}catch(H){if(D.signal.aborted||H&&H.name==="AbortError")return;N(H&&H.message||String(H))}finally{D.signal.aborted||g(!1)}},280);return()=>{clearTimeout(A),D.abort()}},[l]);let P=(0,I.useMemo)(()=>b?(t&&Array.isArray(t.boards)?t.boards:[]).filter(D=>D&&(Ge(D.name,b)||Ge(D.code,b))).slice(0,io):[],[t,b]),M=(0,I.useMemo)(()=>b?(v.data&&Array.isArray(v.data.articles)?v.data.articles:[]).filter(D=>D&&(Ge(D.title,b)||Ge(D.dek,b)||Ge(D.sectionLabel,b)||Array.isArray(D.tags)&&D.tags.some(A=>Ge(A,b)))).slice(0,io):[],[v.data,b]),B=(0,I.useMemo)(()=>b?(y.data&&Array.isArray(y.data.terms)?y.data.terms:[]).filter(D=>D&&(Ge(D.term,b)||Ge(D.alias,b)||Ge(D.one,b))).slice(0,io):[],[y.data,b]),K=(h||[]).slice(0,io),re=K.length+P.length+M.length+B.length>0,q=E||v.loading||y.loading,R=S=>{s(S),r()};return(0,I.createElement)("div",{className:"of-search-backdrop",onMouseDown:S=>{S.target===S.currentTarget&&r()}},(0,I.createElement)("div",{className:"of-search-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"of-search-title"},(0,I.createElement)("div",{className:"of-search-head"},(0,I.createElement)("h3",{id:"of-search-title",className:"of-search-title"},e("search.title")),(0,I.createElement)("button",{type:"button",className:"of-icon-btn","aria-label":e("search.close"),onClick:r},(0,I.createElement)("span",{"aria-hidden":!0},"×"))),(0,I.createElement)("div",{className:"of-search-input-row"},(0,I.createElement)("input",{ref:T,type:"search",className:"of-input of-search-input",value:l,placeholder:e("search.placeholder"),"aria-label":e("search.placeholder"),onChange:S=>f(S.target.value),autoComplete:"off",spellCheck:!1})),x?(0,I.createElement)("p",{className:"of-personal-error"},x):null,b?!re&&!q?(0,I.createElement)("p",{className:"of-personal-muted of-search-hint"},e("search.noResults")):(0,I.createElement)("div",{className:"of-search-results"},q?(0,I.createElement)("p",{className:"of-personal-muted"},e("search.loading")):null,(0,I.createElement)(lo,{t:e,title:e("search.instruments")},K.map(S=>(0,I.createElement)("li",{key:"inst-"+(S.id||S.secid)},(0,I.createElement)("button",{type:"button",className:"of-search-item",onClick:()=>R(S)},(0,I.createElement)("span",{className:"of-search-item-title"},S.name),(0,I.createElement)("span",{className:"of-search-item-meta"},[S.market,S.code].filter(Boolean).join(" ")),(0,I.createElement)("span",{className:"of-search-item-tag"},(o||[]).includes(S.id)?e("search.inWatchlist"):e("search.addWatchlist")))))),(0,I.createElement)(lo,{t:e,title:e("search.boards")},P.map(S=>(0,I.createElement)("li",{key:"board-"+S.code},(0,I.createElement)("button",{type:"button",className:"of-search-item",onClick:()=>{i(S),r()}},(0,I.createElement)("span",{className:"of-search-item-title"},S.name),(0,I.createElement)("span",{className:"of-search-item-meta"},S.code))))),(0,I.createElement)(lo,{t:e,title:e("search.articles")},M.map(S=>(0,I.createElement)("li",{key:"article-"+S.id},(0,I.createElement)("button",{type:"button",className:"of-search-item",onClick:()=>{a(S.id),r()}},(0,I.createElement)("span",{className:"of-search-item-title"},S.title),(0,I.createElement)("span",{className:"of-search-item-meta"},S.sectionLabel||S.tag||""))))),(0,I.createElement)(lo,{t:e,title:e("search.terms")},B.map(S=>(0,I.createElement)("li",{key:"term-"+S.id},(0,I.createElement)("button",{type:"button",className:"of-search-item",onClick:()=>{n(S),r()}},(0,I.createElement)("span",{className:"of-search-item-title"},S.term),(0,I.createElement)("span",{className:"of-search-item-meta"},S.one||"")))))):(0,I.createElement)("p",{className:"of-personal-muted of-search-hint"},e("search.hint"))))}var co=require("react");var Wn=2e4;function Jn(e,t){try{window.dispatchEvent(new CustomEvent("dsh-openfin:alert-fired",{detail:{id:e.id,symbol:e.symbol,name:e.name,op:e.op,price:e.price,quotePrice:e.quotePrice}}))}catch{}if(!(typeof Notification>"u"||Notification.permission!=="granted"))try{let o=t("alerts.notifBody",{name:e.name,op:t(e.op==="below"?"alerts.below":"alerts.above"),price:e.price,quote:e.quotePrice}),r=new Notification(t("alerts.notifTitle"),{body:o,tag:e.id});r.onclick=()=>{try{window.focus(),window.dispatchEvent(new CustomEvent("dsh-openfin:open-tab",{detail:"personal"})),window.dispatchEvent(new CustomEvent("dsh-openfin:alert-click",{detail:e.id}))}catch{}r.close()}}catch{}}function ga(e){let t=(0,co.useRef)(e);t.current=e,(0,co.useEffect)(()=>{if(typeof window>"u")return;let o=!0,r=0,a=!1,n=0,i=null,s=(E=Wn)=>{clearTimeout(r),r=setTimeout(()=>{l()},Math.max(500,E))},l=async()=>{if(!o||a||typeof document<"u"&&document.hidden)return;let E=Oe(),g=Array.isArray(E.alerts)?E.alerts:[];if(g.length===0){s();return}a=!0,i=new AbortController;try{let x=Array.from(new Set(g.map(y=>y.symbol))),N=await xt(x,i.signal);if(!o)return;let T=new Map;for(let y of Array.isArray(N.quotes)?N.quotes:[])y&&typeof y.id=="string"&&T.set(y.id,y);let b=Oe(),v=Ur(b.alerts,T,Date.now());v.changed&&(n=Date.now()+1500,Ne(y=>({...y,alerts:v.rules,alertLog:Kr(y.alertLog,v.triggered)})));for(let y of v.triggered)Jn(y,t.current)}catch(x){o&&x&&x.name}finally{a=!1,i=null,o&&s()}},f=Oo(()=>{!o||Date.now()<n||s(300)}),h=()=>{typeof document<"u"&&!document.hidden&&s(300)},m=()=>s(300);return document.addEventListener("visibilitychange",h),window.addEventListener("dsh-openfin:alerts-changed",m),s(300),()=>{o=!1,clearTimeout(r),f(),i&&i.abort(),document.removeEventListener("visibilitychange",h),window.removeEventListener("dsh-openfin:alerts-changed",m)}},[])}var Yn="dsh-openfin",Qn=["slots","locale"],It="dsh-openfin",Fo="dsh-openfin",_o="dsh-openfin:tab";function ba(){try{let e=window.localStorage.getItem(_o);if(e==="terminal"||e==="market"||e==="academy"||e==="glossary"||e==="personal")return e}catch{}return"terminal"}function xa(e){try{window.localStorage.setItem(_o,e)}catch{}}function Zn(e){let[t,o]=(0,w.useState)({snapshot:null,loading:!0,error:null}),[r,a]=(0,w.useState)(0),n=(0,w.useCallback)(()=>a(i=>i+1),[]);return(0,w.useEffect)(()=>{if(!e)return;let i=typeof document>"u"?null:document,s=new AbortController,l=!0,f=0,h=0,m=x=>{clearTimeout(f),f=setTimeout(E,Math.max(1e4,Number(x)||3e4))},E=async()=>{if(clearTimeout(f),f=0,!(i!==null&&i.hidden))try{let x=await jo(s.signal);if(!l)return;h=0,o({snapshot:x,loading:!1,error:null}),m(x&&x.refreshMs)}catch(x){if(!l||x&&x.name==="AbortError")return;h+=1,o(N=>({snapshot:N.snapshot,loading:!1,error:x&&x.message||String(x)})),m(Math.min(3e4*2**(h-1),5*6e4))}},g=()=>{if(i!==null){if(i.hidden){clearTimeout(f),f=0;return}f===0&&E()}};return i?.addEventListener("visibilitychange",g),o(x=>({snapshot:x.snapshot,loading:!0,error:null})),(i===null||!i.hidden)&&E(),()=>{l=!1,s.abort(),clearTimeout(f),i?.removeEventListener("visibilitychange",g)}},[e,r]),{...t,refresh:n}}function es({t:e,onOpenDashboard:t}){let[o,r]=(0,w.useState)(ge),[a,n]=(0,w.useState)(!1),[i,s]=(0,w.useState)(null),[l,f]=(0,w.useState)(!1),h=(0,w.useRef)(!1),[m,E]=(0,w.useState)(null),g=(0,w.useRef)(null);ga(e);let x=(0,w.useCallback)(y=>{h.current=y,f(y),it({action:"panic",hidden:y}).catch(()=>{})},[]);(0,w.useEffect)(()=>Kt(r),[]),(0,w.useEffect)(()=>lr(()=>n(!0)),[]),(0,w.useEffect)(()=>{if(!o.panicEnabled)return;let y=P=>{$t(P,o.panicShortcut)&&(P.preventDefault(),P.stopPropagation(),x(!h.current))};return window.addEventListener("keydown",y,!0),()=>window.removeEventListener("keydown",y,!0)},[o.panicEnabled,o.panicShortcut,x]),(0,w.useEffect)(()=>{let y=()=>{ge().panicEnabled&&x(!h.current)};return window.addEventListener("dsh-openfin:panic-toggle",y),()=>window.removeEventListener("dsh-openfin:panic-toggle",y)},[x]),(0,w.useEffect)(()=>{!o.inline&&l&&x(!1)},[o.inline,l,x]),(0,w.useEffect)(()=>{let y=P=>{let M=P&&P.detail;M&&(E({...M,key:Date.now()}),g.current&&clearTimeout(g.current),g.current=setTimeout(()=>E(null),9e3))};return window.addEventListener("dsh-openfin:alert-fired",y),()=>{window.removeEventListener("dsh-openfin:alert-fired",y),g.current&&clearTimeout(g.current)}},[]);let N=(0,w.useCallback)(()=>{typeof t=="function"&&t("personal");try{window.dispatchEvent(new CustomEvent("dsh-openfin:open-tab",{detail:"personal"}))}catch{}},[t]),T=(0,w.useCallback)(y=>{let P=lt(y);if(r(P),y&&y.desktop!==void 0){let M=y.desktop===!0;sr(M).then(B=>{if(B&&B.config&&B.config.desktop===M)return;let K=lt({desktop:!M});r(K),et(K)})}else et(P)},[]),b=(0,w.useCallback)(()=>n(!1),[]),v=(0,w.useCallback)(()=>{Dt().then(s,()=>s(null))},[]);return(0,w.useEffect)(()=>{if(!o.desktop&&!a)return;v();let y=setInterval(()=>{typeof document<"u"&&document.hidden||o.desktop&&v()},15e3);return()=>clearInterval(y)},[o.desktop,a,v]),!o.inline&&!a&&!m?null:(0,w.createElement)("div",{className:"of-hud-layer"},o.inline?(0,w.createElement)(yr,{t:e,config:o,onChange:T,onConfigure:()=>n(!0),onOpenDashboard:t,hidden:l,onPanic:()=>x(!0)}):null,a?(0,w.createElement)(vr,{t:e,config:o,status:i,onChange:T,onRefreshStatus:v,onClose:b,onPanicNow:()=>{x(!0),n(!1)},onOpenAlerts:()=>{n(!1),N()}}):null,m?(0,w.createElement)("button",{type:"button",key:m.key,className:"of-hud-toast",role:"status",title:e("alerts.openPersonal"),onClick:()=>{E(null),N()}},(0,w.createElement)("span",{className:"of-hud-toast-kicker"},e("alerts.toastTitle")),(0,w.createElement)("span",{className:"of-hud-toast-body"},e("alerts.toast",{name:m.name||m.symbol,op:e(m.op==="below"?"alerts.below":"alerts.above"),price:m.price,quote:m.quotePrice}))):null)}function ts({t:e}){let[t,o]=(0,w.useState)(ba),[r,a]=(0,w.useState)(null),[n,i]=(0,w.useState)(!1),[s,l]=(0,w.useState)(null),[f,h]=(0,w.useState)(null),[m,E]=(0,w.useState)(()=>ba()==="terminal"),g=Zn(t!=="terminal"),x=e("meta.direction")==="intl"?"intl":"cn",N=(0,w.useCallback)(M=>{a(null),o(M),xa(M),M==="terminal"&&E(!0)},[]);(0,w.useEffect)(()=>{let M=B=>{let K=B&&B.detail;(K==="terminal"||K==="market"||K==="academy"||K==="glossary"||K==="personal")&&N(K)};return window.addEventListener("dsh-openfin:open-tab",M),()=>window.removeEventListener("dsh-openfin:open-tab",M)},[N]);let T=(0,w.useCallback)(M=>{a(M),o("academy"),xa("academy")},[]),b=(0,w.useCallback)(M=>{h({id:M.id,term:M.term,nonce:Date.now()}),N("glossary")},[N]),v=(0,w.useCallback)(M=>{l({board:M,nonce:Date.now()}),N("market")},[N]),y=(0,w.useCallback)(M=>{if(!M||typeof M.id!="string")return;let B=ge();if(!B.symbols.includes(M.id)&&B.symbols.length<6){let K={...B.catalog};M.id.startsWith("em:")&&(K[M.id]={name:M.name,secid:M.secid,code:M.code,market:M.market,kind:M.kind});let re=lt({symbols:[...B.symbols,M.id],catalog:K});et(re)}N("personal")},[N]);(0,w.useEffect)(()=>{let M=B=>{(B.ctrlKey||B.metaKey)&&B.key&&B.key.toLowerCase()==="k"&&(B.preventDefault(),i(!0))};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[]);let P=g.snapshot&&g.snapshot.updatedAt;return(0,w.createElement)("div",{className:"of-page","data-direction":x,"data-view":t},(0,w.createElement)("div",{className:"of-inner"},(0,w.createElement)("header",{className:"of-head"},(0,w.createElement)("div",{className:"of-mark"},(0,w.createElement)(Qe,{size:23})),(0,w.createElement)("div",{className:"of-titles"},(0,w.createElement)("h1",{className:"of-title"},e("title")),(0,w.createElement)("div",{className:"of-sub"},e("subtitle"))),(0,w.createElement)("div",{className:"of-head-actions"},(0,w.createElement)(wr,{items:[{id:"terminal",label:e("tab.terminal")},{id:"market",label:e("tab.market")},{id:"academy",label:e("tab.academy")},{id:"glossary",label:e("tab.glossary")},{id:"personal",label:e("tab.personal")}],value:t,onChange:N,ariaLabel:e("title")}),(0,w.createElement)("button",{type:"button",className:"of-icon-btn",title:e("search.open"),"aria-label":e("search.open"),onClick:()=>i(!0)},(0,w.createElement)(ae,{name:"search",size:15})),(0,w.createElement)("button",{type:"button",className:"of-icon-btn",title:e("hud.settings"),"aria-label":e("hud.settings"),onClick:()=>ir()},(0,w.createElement)(ae,{name:"float",size:15})),t==="market"?(0,w.createElement)(kr,{label:e("refresh"),busy:g.loading,onClick:g.refresh}):null)),(0,w.createElement)("main",{id:"of-panel-"+t,role:"tabpanel"},m?(0,w.createElement)("div",{className:"of-terminal-holder","data-active":t==="terminal"?"true":"false"},(0,w.createElement)(Ir,{t:e,active:t==="terminal"})):null,t==="terminal"?null:t==="market"?(0,w.createElement)(Or,{t:e,snapshot:g.snapshot,loading:g.loading,error:g.error,onRetry:g.refresh,focusSector:s}):t==="academy"?r?(0,w.createElement)(ca,{t:e,id:r,onBack:()=>a(null),onOpenArticle:T}):(0,w.createElement)(ea,{t:e,onOpenArticle:T}):t==="personal"?(0,w.createElement)(ma,{t:e}):(0,w.createElement)(pa,{t:e,focus:f})),t==="terminal"?null:(0,w.createElement)("footer",{className:"of-foot"},(0,w.createElement)("span",{className:"of-live-dot","data-stale":g.snapshot&&g.snapshot.stale?"true":"false"}),(0,w.createElement)("span",{className:"of-foot-meta"},e("market.updated")+" "+(P?new Date(P).toLocaleTimeString():"—")),g.snapshot&&g.snapshot.stale?(0,w.createElement)("span",{className:"of-badge"},e("stale")):null,(0,w.createElement)("span",{style:{flex:1}}),(0,w.createElement)("a",{href:"https://github.com/5777-wq/openfinlens",target:"_blank",rel:"noreferrer noopener"},"OpenFinLens"),(0,w.createElement)("span",null,"·"),(0,w.createElement)("a",{href:"https://github.com/5777-wq/openfin-academy",target:"_blank",rel:"noreferrer noopener"},"OpenFin Academy"),(0,w.createElement)("span",null,"·"),(0,w.createElement)("span",null,e("market.disclaimer")))),n?(0,w.createElement)(ha,{t:e,snapshot:g.snapshot,watchlistIds:ge().symbols,onClose:()=>i(!1),onOpenArticle:T,onOpenTerm:b,onOpenSector:v,onAddSymbol:y}):null)}function os(e){e.effect(()=>e.locale.register(It,{zh:Xo,en:Go}),"dsh-openfin: dictionaries");let t=e.locale.bind(It),o=(a,n)=>{let i=t(a);return typeof i!="string"?a:n===void 0?i:i.replace(/\{(\w+)\}/g,(s,l)=>n[l]===void 0||n[l]===null?s:String(n[l]))};e.effect(()=>{let a=document.createElement("style");return a.setAttribute("data-dsh-openfin",""),a.textContent=$o+Vo+Wo,document.head.appendChild(a),()=>{a.remove()}},"dsh-openfin: stylesheet"),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Fo,order:2,label:()=>o("nav"),locale:It,inject:()=>({t:o})},a=>(0,w.createElement)(Qe,{size:a&&a.size||16}))),e.slots.inject("main",()=>e.slots.register({name:"main",key:Fo,locale:It,inject:()=>({t:o})},a=>(0,w.createElement)(ts,{t:a&&a.t||o})));let r=e.get?e.get("layout"):void 0;e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"dsh-openfin-hud",order:60,label:()=>o("hud.title"),locale:It,inject:()=>({t:o})},a=>(0,w.createElement)(es,{t:a&&a.t||o,onOpenDashboard:n=>{r&&typeof r.selectPanel=="function"&&r.selectPanel(Fo);try{window.localStorage.setItem(_o,n==="personal"?"personal":"market")}catch{}try{window.dispatchEvent(new CustomEvent("dsh-openfin:open-tab",{detail:n==="personal"?"personal":"market"}))}catch{}}})))}
    return module.exports;
  },
});
