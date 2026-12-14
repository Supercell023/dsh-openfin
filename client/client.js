/* dsh-openfin 0.6.0 — built by scripts/build-client.mjs. Do not edit. */
window.__ModuleLoader__.load({
  id: "dsh-openfin",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
var Rt=Object.defineProperty;var Tr=Object.getOwnPropertyDescriptor;var Lr=Object.getOwnPropertyNames;var Or=Object.prototype.hasOwnProperty;var Hr=(e,t)=>{for(var o in t)Rt(e,o,{get:t[o],enumerable:!0})},Ir=(e,t,o,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Lr(t))!Or.call(e,r)&&r!==o&&Rt(e,r,{get:()=>t[r],enumerable:!(a=Tr(t,r))||a.enumerable});return e};var Rr=e=>Ir(Rt({},"__esModule",{value:!0}),e);var Ga={};Hr(Ga,{apply:()=>Ka,inject:()=>_a,name:()=>Fa});module.exports=Rr(Ga);var x=require("react");var Oe=require("react"),co="/dsh-openfin/api";async function $e(e,t={}){let o=await fetch(co+e,{signal:t.signal,cache:t.cache??"no-store",headers:{accept:"application/json"}}),a;try{a=await o.json()}catch{a=void 0}if(!o.ok){let r=a&&typeof a.error=="string"?a.error:`HTTP ${o.status}`;throw new Error(r)}if(a===void 0)throw new Error("响应不是 JSON");return a}var fo=e=>$e("/snapshot",{signal:e}),Dt=new Map;function Pt(e){let t=Dt.get(e);if(t!==void 0)return t;let o=$e(e,{cache:"default"}).catch(a=>{throw Dt.delete(e),a});return Dt.set(e,o),o}var po=(e,t)=>$e("/sector?code="+encodeURIComponent(e),{signal:t}),uo=()=>Pt("/academy"),mo=e=>Pt("/academy/article?id="+encodeURIComponent(e)),mt=()=>Pt("/glossary");async function Dr(e,t,o={}){let a=await fetch(co+e,{method:"POST",signal:o.signal,headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(t)}),r;try{r=await a.json()}catch{r=void 0}if(!a.ok){let n=r&&typeof r.error=="string"?r.error:`HTTP ${a.status}`;throw new Error(n)}return r}var ht=e=>$e("/hud",{signal:e}),He=(e,t)=>Dr("/hud",e,{signal:t});async function ho(e,t){let o=String(e??"").trim();return o===""?{query:"",results:[]}:$e("/hud/search?q="+encodeURIComponent(o)+"&limit=8",{signal:t})}async function go(e,t){let o=Array.isArray(e)?e.join(","):String(e??"");return $e("/hud/quotes?ids="+encodeURIComponent(o),{signal:t})}function Ie(e,t=[]){let[o,a]=(0,Oe.useState)({loading:!0,data:null,error:null}),[r,n]=(0,Oe.useState)(0),s=(0,Oe.useRef)(e);return s.current=e,(0,Oe.useEffect)(()=>{let i=new AbortController,f=!0;return a(d=>({loading:!0,data:d.data,error:null})),s.current(i.signal).then(d=>{f&&a({loading:!1,data:d,error:null})},d=>{!f||d&&d.name==="AbortError"||a(y=>({loading:!1,data:y.data,error:d&&d.message||String(d)}))}),()=>{f=!1,i.abort()}},[...t,r]),{...o,reload:()=>n(i=>i+1)}}var bo=String.raw`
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
.of-heat-cell[data-pale="true"] { color: var(--of-text); }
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
}
.of-heat-pct { margin-top: 2px; font-size: 10px; opacity: 0.92; font-variant-numeric: tabular-nums; }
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
`;var xo={"meta.title":"OpenFin market and academy","meta.description":"OpenFin inside DeepSeek Harness: the complete OpenFinLens terminal (multi-market heatmaps, event map, prediction markets, K-lines, funds, portfolio, macro, industry chains and every other upstream feature), plus a native market page, a plain-language finance academy and glossary, and a floating HUD with custom instruments and a boss key.","meta.direction":"intl",nav:"OpenFin",title:"OpenFin",subtitle:"Markets and plain-language finance, one page.","tab.market":"Markets","tab.academy":"Academy","tab.glossary":"Glossary",refresh:"Refresh quotes",loading:"Loading…",retry:"Retry","error.title":"Market data is unavailable","error.body":"The upstream feed did not answer; this retries automatically.",empty:"Nothing here yet",partial:"Partial data",stale:"Cached data","market.indices":"Global markets","market.indicesHint":"A-shares · Hong Kong · US · Commodities · Crypto","market.partialBody":"The upstream feed did not answer; retrying automatically.","market.heatmap":"A-share industry heatmap","market.heatmapHint":"Area = market cap · Color = change","market.breadth":"Sectors up / down","market.movers":"Movers","market.gainers":"Gainers","market.losers":"Losers","market.active":"Turnover","market.news":"Market news","market.newsHint":"Eastmoney","market.tooltipChange":"Change","market.tooltipPrice":"Level","market.tooltipCap":"Market cap","market.sector":"Constituents","market.sectorHint":"Constituents are sorted by turnover; informational only.","market.sectorEmpty":"No constituent data for this sector yet","market.closeSector":"Close sector","market.updated":"Updated","market.disclaimer":"For information only, not investment advice","academy.title":"Plain-language finance academy","academy.search":"Search articles, topics or keywords","academy.searchEmpty":"No matching articles","academy.empty":"The academy content is being prepared","academy.readMinutes":"{n} min read","academy.difficulty":"Level {n}","academy.dataAsOf":"Data as of {date}","academy.back":"Back to academy","academy.related":"Related reading","academy.points":"Key points","academy.all":"All","glossary.title":"Finance glossary","glossary.search":"Search terms","glossary.empty":"No matching terms","glossary.one":"In one line","glossary.metaphor":"Metaphor","glossary.number":"One number","glossary.pit":"Common pitfall","glossary.daily":"Term of the day","glossary.terms":"All terms","glossary.expand":"Expand","glossary.collapse":"Collapse","a11y.loading":"Loading","a11y.refresh":"Refresh","hud.title":"Floating quotes","hud.inline":"Show the in-page HUD","hud.inlineHint":"A small draggable quote card that floats inside DeepSeek Harness.","hud.desktop":"Desktop HUD","hud.desktopHint":"An always-on-top window outside the app. Needs an Electron runtime on this machine.","hud.desktopOn":"Running","hud.desktopOff":"Stopped","hud.desktopUnavailable":"Electron runtime not found","hud.recenter":"Recenter","hud.symbols":"Instruments","hud.symbolsHint":"Choose 1–6 instruments for the card.","hud.opacity":"Opacity","hud.idleOpacity":"Idle opacity","hud.idleAfter":"Fade out after","hud.idleOff":"Never","hud.hoverFull":"Full opacity on hover","hud.size":"Size","hud.sizeS":"S","hud.sizeM":"M","hud.sizeL":"L","hud.spark":"Mini sparklines","hud.titleLabel":"Card title","hud.resetPosition":"Reset position","hud.positionHint":"Drag the card to move it; the default is the bottom-right corner.","hud.collapsedHint":"Expand the quote card","hud.expand":"Expand","hud.collapse":"Collapse","hud.settings":"Floating HUD settings","hud.close":"Close","hud.openDashboard":"Open the OpenFin page","hud.updated":"Updated","hud.disclaimer":"Informational only","hud.waiting":"Waiting for quotes","hud.error":"Quote feed unavailable","hud.saved":"Changes save automatically","hud.searchPlaceholder":"Search stocks / codes","hud.searchHint":"Server-side search; pick a stock to pin it to the card.","hud.searchEmpty":"No matching instruments","hud.searching":"Searching…","hud.custom":"Custom","hud.remove":"Remove","hud.add":"Add","hud.selectedCount":"Selected","hud.market":"Market","hud.customLimit":"Up to 6 instruments in total.","hud.panic":"Boss key","hud.panicHint":"Press it once to hide the floating card instantly; the same combo brings it back.","hud.panicNow":"Hide now","hud.panicShortcut":"Shortcut","hud.panicOff":"Off","tab.terminal":"Terminal","terminal.title":"OpenFinLens terminal","terminal.hint":"The full app: multi-market treemap, event map, prediction markets, K-lines, funds and portfolio…","terminal.reload":"Reload the terminal","terminal.openExternal":"Open in a new tab","terminal.loading":"Loading the full terminal…","terminal.slow":"Still loading — the terminal bundle is large. You can retry with “reload”.","terminal.frameTitle":"OpenFinLens terminal"},yo={"meta.title":"OpenFin 金融看板","meta.description":"DSH 里的 OpenFin：完整 OpenFinLens 终端（多市场热力图、事件地图、预测市场、K线、基金、持仓、宏观、产业链等原版全部功能），加上原生行情页、白话金融学院与词典、可自选标的的悬浮窗与防老板快捷键。","meta.direction":"cn",nav:"OpenFin",title:"OpenFin",subtitle:"行情与白话金融，一页读完。","tab.market":"行情","tab.academy":"学院","tab.glossary":"词典",refresh:"刷新行情",loading:"正在加载…",retry:"重试","error.title":"数据暂时取不到了","error.body":"上游接口没有返回数据，稍后会自动重试。",empty:"暂无数据",partial:"部分数据延迟",stale:"缓存数据","market.indices":"全球行情","market.indicesHint":"A股 · 港股 · 美股 · 商品 · 加密","market.partialBody":"上游接口没有返回行情，稍后自动重试。","market.heatmap":"A股行业热力图","market.heatmapHint":"面积=总市值 · 颜色=涨跌幅","market.breadth":"板块涨跌家数","market.movers":"异动榜","market.gainers":"涨幅","market.losers":"跌幅","market.active":"成交额","market.news":"财经快讯","market.newsHint":"东方财富","market.tooltipChange":"涨跌","market.tooltipPrice":"点位","market.tooltipCap":"总市值","market.sector":"板块成分股","market.sectorHint":"成分股按成交额排序，仅供观察。","market.sectorEmpty":"这个板块暂时没有成分股数据","market.closeSector":"关闭板块","market.updated":"更新于","market.disclaimer":"数据仅供参考，不构成投资建议","academy.title":"白话金融学院","academy.search":"搜索文章、主题或关键词","academy.searchEmpty":"没有匹配的文章","academy.empty":"学院内容还在准备中","academy.readMinutes":"{n} 分钟","academy.difficulty":"难度 {n}","academy.dataAsOf":"数据截至 {date}","academy.back":"返回学院","academy.related":"相关阅读","academy.points":"记住这几点","academy.all":"全部","glossary.title":"金融词典","glossary.search":"搜索词条","glossary.empty":"没有匹配的词条","glossary.one":"一句话","glossary.metaphor":"打个比方","glossary.number":"一个数字","glossary.pit":"容易踩的坑","glossary.daily":"今日一词","glossary.terms":"全部词条","glossary.expand":"展开","glossary.collapse":"收起","a11y.loading":"正在加载","a11y.refresh":"刷新","hud.title":"悬浮行情","hud.inline":"页面内悬浮卡","hud.inlineHint":"在 DeepSeek Harness 窗口上层显示一张可拖动的行情小卡。","hud.desktop":"桌面悬浮窗","hud.desktopHint":"在应用之外置顶显示，需要本机有 Electron 运行时。","hud.desktopOn":"运行中","hud.desktopOff":"未运行","hud.desktopUnavailable":"未找到 Electron 运行时","hud.recenter":"回到默认位置","hud.symbols":"显示的品种","hud.symbolsHint":"选 1–6 个品种放进小卡里。","hud.opacity":"不透明度","hud.idleOpacity":"闲置不透明度","hud.idleAfter":"闲置淡出","hud.idleOff":"不淡出","hud.hoverFull":"悬停时恢复全不透明","hud.size":"尺寸","hud.sizeS":"小","hud.sizeM":"中","hud.sizeL":"大","hud.spark":"迷你走势线","hud.titleLabel":"卡片标题","hud.resetPosition":"重置位置","hud.positionHint":"拖动卡片即可摆放，默认在右下角。","hud.collapsedHint":"展开行情小卡","hud.expand":"展开","hud.collapse":"收起","hud.settings":"悬浮行情设置","hud.close":"关闭","hud.openDashboard":"打开 OpenFin 页面","hud.updated":"更新于","hud.disclaimer":"仅供参考","hud.waiting":"等待行情数据","hud.error":"行情暂时取不到","hud.saved":"设置会自动保存","hud.searchPlaceholder":"搜索股票 / 代码","hud.searchHint":"服务端搜索，选中后把该标的固定到小卡上。","hud.searchEmpty":"没有匹配的标的","hud.searching":"搜索中…","hud.custom":"自定义","hud.remove":"移除","hud.add":"添加","hud.selectedCount":"已选","hud.market":"市场","hud.customLimit":"最多同时显示 6 个标的。","hud.panic":"老板键","hud.panicHint":"按一次立即隐藏悬浮卡，再按一次恢复显示。","hud.panicNow":"立即隐藏","hud.panicShortcut":"快捷键","hud.panicOff":"关闭","tab.terminal":"终端","terminal.title":"OpenFinLens 完整终端","terminal.hint":"原版全部功能：多市场热力图、事件地图、预测市场、个股 K 线、基金与持仓…","terminal.reload":"重新加载终端","terminal.openExternal":"在新标签打开","terminal.loading":"正在加载完整终端…","terminal.slow":"加载较慢：终端资源较大，仍不出现可点「重新加载」。","terminal.frameTitle":"OpenFinLens 完整终端"};var O=require("react"),Pr={refresh:e=>(0,O.createElement)("g",null,(0,O.createElement)("path",{d:"M20.4 12a8.4 8.4 0 1 1-2.6-6.05",strokeWidth:e}),(0,O.createElement)("path",{d:"M20.4 3.6v4.8h-4.8",strokeWidth:e})),search:e=>(0,O.createElement)("g",null,(0,O.createElement)("circle",{cx:10.8,cy:10.8,r:6.4,strokeWidth:e}),(0,O.createElement)("path",{d:"m15.6 15.6 4.2 4.2",strokeWidth:e})),close:e=>(0,O.createElement)("path",{d:"M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6",strokeWidth:e}),back:e=>(0,O.createElement)("path",{d:"M14.6 5.4 8 12l6.6 6.6",strokeWidth:e}),external:e=>(0,O.createElement)("g",null,(0,O.createElement)("path",{d:"M13.5 5.5h5v5",strokeWidth:e}),(0,O.createElement)("path",{d:"M18.5 5.5 10.8 13.2",strokeWidth:e}),(0,O.createElement)("path",{d:"M18.5 13v4.4a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 17.4V7.1a1.6 1.6 0 0 1 1.6-1.6h4.2",strokeWidth:e})),float:e=>(0,O.createElement)("g",null,(0,O.createElement)("rect",{x:3.5,y:4.5,width:17,height:14,rx:2.6,strokeWidth:e}),(0,O.createElement)("rect",{x:11,y:10.5,width:7,height:5.4,rx:1.2,fill:"currentColor",stroke:"none",opacity:.9})),chevron:e=>(0,O.createElement)("path",{d:"m8.5 5.5 6.5 6.5-6.5 6.5",strokeWidth:e}),info:e=>(0,O.createElement)("g",null,(0,O.createElement)("circle",{cx:12,cy:12,r:8.4,strokeWidth:e}),(0,O.createElement)("path",{d:"M12 11v5.2",strokeWidth:e}),(0,O.createElement)("path",{d:"M12 7.8h.01",strokeWidth:e+.6}))};function q({name:e,size:t=16,strokeWidth:o=1.7,className:a,style:r}){let n=Pr[e];return n?(0,O.createElement)("svg",{viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1,className:a,style:{display:"block",flex:"none",...r}},n(o)):null}function ve({size:e=22,radius:t=6}){return(0,O.createElement)("svg",{viewBox:"0 0 64 64",width:e,height:e,"aria-hidden":!0,focusable:!1,style:{display:"block"}},(0,O.createElement)("rect",{width:64,height:64,rx:15,fill:"transparent"}),(0,O.createElement)("circle",{cx:32,cy:33,r:18.5,fill:"none",stroke:"currentColor",strokeWidth:3.2,opacity:.9}),(0,O.createElement)("path",{d:"M14.5 39.5 24 29.5l7 6.8 9.5-11.2 8 8.4",fill:"none",stroke:"currentColor",strokeWidth:3.2,strokeLinecap:"round",strokeLinejoin:"round"}),(0,O.createElement)("circle",{cx:48.5,cy:33,r:3.1,fill:"var(--of-gold, #c79a3a)"}))}var vo=String.raw`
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
`;var Bt="dsh-openfin:hud",_t="dsh-openfin:hud-settings",Fr=400,_r=6,jr=12,Br=24,wo=20,ko=100,qr=5e3,Ur=6e5,$r=18,Kr=new Set(["s","m","l"]),Gr=/^\d{1,3}\.[A-Za-z0-9_]+$/,No="em:",Co="CommandOrControl+Shift+H",xt=Object.freeze([{id:"CommandOrControl+Shift+H",accelerator:"CommandOrControl+Shift+H",label:"Ctrl/⌘ + Shift + H"},{id:"Alt+X",accelerator:"Alt+X",label:"Alt + X"},{id:"CommandOrControl+Alt+H",accelerator:"CommandOrControl+Alt+H",label:"Ctrl/⌘ + Alt + H"},{id:"CommandOrControl+Shift+Space",accelerator:"CommandOrControl+Shift+Space",label:"Ctrl/⌘ + Shift + Space"}].map(e=>Object.freeze(e))),Xr=new Set(xt.map(e=>e.accelerator)),yt=Object.freeze([{id:"sh000001",name:"上证指数",kind:"index"},{id:"sz399001",name:"深证成指",kind:"index"},{id:"sz399006",name:"创业板指",kind:"index"},{id:"hkHSI",name:"恒生指数",kind:"index"},{id:"usIXIC",name:"纳斯达克",kind:"index"},{id:"usSPX",name:"标普500",kind:"index"},{id:"usDJIA",name:"道琼斯",kind:"index"},{id:"hfGC",name:"COMEX黄金",kind:"commodity"},{id:"fxUDI",name:"美元指数",kind:"fx"},{id:"btc",name:"BTC",kind:"crypto"},{id:"eth",name:"ETH",kind:"crypto"}].map(e=>Object.freeze(e))),Yr=new Set(yt.map(e=>e.id)),Qr=new Map(yt.map(e=>[e.id,e])),vt=Object.freeze({version:1,inline:!1,desktop:!1,collapsed:!1,symbols:Object.freeze(["sh000001","sz399001","hkHSI","usIXIC","btc"]),catalog:Object.freeze({}),opacity:85,idleOpacity:35,idleAfterMs:3e4,hoverFull:!0,size:"m",title:"OpenFin",showSpark:!0,position:Object.freeze({x:0,y:0}),panicEnabled:!0,panicShortcut:Co}),Q=null,jt=new Set,gt=0,So=!1,Ao=!1,ce=0,tt=null;function Eo(){if(typeof window>"u")return null;try{let e=window.localStorage.getItem(Bt);if(!e)return null;let t=JSON.parse(e);return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function zo(e){if(!(typeof window>"u"))try{window.localStorage.setItem(Bt,JSON.stringify(e))}catch{}}function Ke(e,t){return typeof e=="boolean"?e:t}function Ft(e,t,o,a){let r=typeof e=="number"?e:Number(e);return Number.isFinite(r)?Math.min(o,Math.max(t,Math.round(r))):a}function Vr(e,t){if(typeof e!="string")return t;let o=e.replace(/\s+/g," ").trim().slice(0,$r);return o.length>0?o:t}function qt(e){if(typeof e!="string"||!e.startsWith(No))return null;let t=e.slice(No.length);return Gr.test(t)?t:null}function Ut(e){return qt(e)!==null}function wt(e,t){let o=typeof e=="string"?e:"",a=t&&typeof t=="object"?t.catalog:null,r=a&&typeof a=="object"?a[o]:null;if(r&&typeof r.name=="string"&&r.name!=="")return r.name;let n=Qr.get(o);return n?n.name:o}function Mo(e){let t=xt.find(o=>o.accelerator===e||o.id===e);return t?t.label:""}function Jr(e,t){if(!Array.isArray(e))return t.slice();let o=new Set,a=[];for(let r of e)if(!(typeof r!="string"||o.has(r))&&!(!Yr.has(r)&&qt(r)===null)&&(o.add(r),a.push(r),a.length>=_r))break;return a.length>0?a:t.slice()}function Wr(e,t){let o=e!==null&&typeof e=="object"&&!Array.isArray(e)?e:{},a={},r=0;for(let n of t){if(r>=jr)break;let s=qt(n);if(s===null)continue;let i=o[n];if(!i||typeof i!="object"||Array.isArray(i))continue;let f=typeof i.name=="string"?i.name.trim().slice(0,Br):"";f!==""&&(a[n]={name:f,secid:s,code:typeof i.code=="string"?i.code.slice(0,12):"",market:typeof i.market=="string"?i.market.slice(0,12):"",kind:i.kind==="index"?"index":"stock"},r+=1)}return a}function Zr(e,t){if(!Ke(e.panicEnabled,t.panicEnabled!==!1))return{panicEnabled:!1,panicShortcut:""};let a=typeof e.panicShortcut=="string"?e.panicShortcut:typeof t.panicShortcut=="string"?t.panicShortcut:"";return{panicEnabled:!0,panicShortcut:Xr.has(a)?a:Co}}function ea(e,t){if(e===null||typeof e!="object")return{x:t.x,y:t.y};let o=Number(e.x),a=Number(e.y);return!Number.isFinite(o)||!Number.isFinite(a)?{x:t.x,y:t.y}:{x:Math.round(o),y:Math.round(a)}}function ot(e,t){let o=t!==null&&typeof t=="object"?t:{},a=o.symbols===void 0?e.symbols.slice():Jr(o.symbols,e.symbols),r=Wr(o.catalog===void 0?e.catalog:o.catalog,a),n=Zr(o,e);return{version:1,inline:Ke(o.inline,e.inline),desktop:Ke(o.desktop,e.desktop),collapsed:Ke(o.collapsed,e.collapsed),symbols:a,catalog:r,opacity:o.opacity===void 0?e.opacity:Ft(o.opacity,wo,ko,e.opacity),idleOpacity:o.idleOpacity===void 0?e.idleOpacity:Ft(o.idleOpacity,wo,ko,e.idleOpacity),idleAfterMs:o.idleAfterMs===void 0?e.idleAfterMs:o.idleAfterMs===0?0:Ft(o.idleAfterMs,qr,Ur,e.idleAfterMs),hoverFull:Ke(o.hoverFull,e.hoverFull),size:typeof o.size=="string"&&Kr.has(o.size)?o.size:e.size,title:o.title===void 0?e.title:Vr(o.title,e.title),showSpark:Ke(o.showSpark,e.showSpark),position:o.position===void 0?{x:e.position.x,y:e.position.y}:ea(o.position,e.position),panicEnabled:n.panicEnabled,panicShortcut:n.panicShortcut}}function ta(e){let t={};if(e!==null&&typeof e=="object")for(let[o,a]of Object.entries(e))t[o]={...a};return t}function bt(e){return{...e,symbols:Array.isArray(e.symbols)?e.symbols.slice():[],catalog:ta(e.catalog),position:{x:e.position.x,y:e.position.y}}}function To(e,t){return JSON.stringify(bt(e))===JSON.stringify(bt(t))}function rt(){return Q===null&&(Q=ot(vt,Eo()||{})),bt(Q)}function $t(){let e=rt();for(let t of Array.from(jt))try{t(e)}catch{}}function Kt(e){return Q===null&&(Q=ot(vt,Eo()||{})),Q=ot(Q,e&&typeof e=="object"?e:{}),gt+=1,zo(Q),$t(),bt(Q)}function Lo(e){return typeof e!="function"?()=>{}:(jt.add(e),Ao||(Ao=!0,oa()),So||(So=!0,ra()),()=>{jt.delete(e)})}function Gt(e){let t=e&&typeof e=="object"?e:rt(),{desktop:o,...a}=t;tt=a,ce&&clearTimeout(ce),ce=setTimeout(Oo,Fr)}function Oo(){ce&&(clearTimeout(ce),ce=0);let e=tt;tt=null,e&&He({config:e}).catch(()=>{})}function Ho(e){let t=e===!0;ce&&(clearTimeout(ce),ce=0);let o=tt;return tt=null,He(o?{config:o,desktop:t}:{desktop:t}).then(r=>r,()=>null)}function Io(){if(!(typeof window>"u"))try{window.dispatchEvent(new CustomEvent(_t))}catch{}}function Ro(e){if(typeof window>"u"||typeof e!="function")return()=>{};let t=()=>e();return window.addEventListener(_t,t),()=>{window.removeEventListener(_t,t)}}function oa(){typeof window>"u"||(window.addEventListener("storage",e=>{if(!e||e.key!==Bt||typeof e.newValue!="string")return;let t;try{t=JSON.parse(e.newValue)}catch{return}let o=ot(vt,t!==null&&typeof t=="object"?t:{});Q!==null&&To(Q,o)||(Q=o,gt+=1,$t())}),window.addEventListener("pagehide",Oo))}function ra(){if(typeof window>"u")return;let e=()=>{let t=gt;ht().then(o=>{let a=o&&o.config;if(!a||typeof a!="object"||gt!==t)return;let r=ot(vt,a),n=rt();To(n,r)||(Q=r,zo(Q),$t())},()=>{})};typeof queueMicrotask=="function"?queueMicrotask(e):setTimeout(e,0)}var u=require("react");var Do=new Map;function aa(e){let t=Do.get(e);return t===void 0&&(t=new Intl.NumberFormat("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),Do.set(e,t)),t}function Ge(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":aa(t).format(e)}function V(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":(e>0?"+":"")+e.toFixed(t)+"%"}function Po(e,t=2){return typeof e!="number"||!Number.isFinite(e)?"—":(e>0?"+":"")+e.toFixed(t)}function Nt(e){if(typeof e!="number"||!Number.isFinite(e))return"—";let t=Math.abs(e);return t>=1e12?kt(e/1e12)+"万亿":t>=1e8?kt(e/1e8)+"亿":t>=1e4?kt(e/1e4)+"万":kt(e)}function kt(e){let t=Math.abs(e),o=t>=100?0:t>=10?1:2;return e.toFixed(o)}function Fo(e){if(typeof e!="number"||!Number.isFinite(e))return"—";let t=new Date(e),o=a=>String(a).padStart(2,"0");return`${o(t.getHours())}:${o(t.getMinutes())}:${o(t.getSeconds())}`}function te(e){return typeof e!="number"||!Number.isFinite(e)||Math.abs(e)<1e-9?"flat":e>0?"up":"down"}var de=require("react");function St(e,t=420){let[o,a]=(0,de.useState)(e),r=(0,de.useRef)(e),n=(0,de.useRef)(e);return(0,de.useEffect)(()=>{if(typeof e!="number"||!Number.isFinite(e)){r.current=e,n.current=e,a(e);return}let s=typeof r.current=="number"&&Number.isFinite(r.current)?r.current:e;if(s===e){n.current!==e&&(n.current=e,a(e));return}if(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){r.current=e,a(e);return}let f=performance.now(),d=0,y=m=>{let k=Math.min(1,(m-f)/t),g=1-Math.pow(1-k,3),p=s+(e-s)*g;r.current=p,n.current=p,a(p),k<1?d=requestAnimationFrame(y):(r.current=e,n.current=e,a(e))};return d=requestAnimationFrame(y),()=>cancelAnimationFrame(d)},[e,t]),o}function _o(e){let[t,o]=(0,de.useState)(()=>typeof window<"u"&&window.matchMedia?window.matchMedia(e).matches:!1);return(0,de.useEffect)(()=>{if(typeof window>"u"||!window.matchMedia)return;let a=window.matchMedia(e),r=()=>o(a.matches);return o(a.matches),a.addEventListener("change",r),()=>a.removeEventListener("change",r)},[e]),t}var At=require("react");function Ct({values:e,up:t}){if(!Array.isArray(e)||e.length<3)return null;let o=1/0,a=-1/0;for(let d of e)d<o&&(o=d),d>a&&(a=d);let r=a-o||1,s=e.map((d,y)=>{let m=y/(e.length-1)*100,k=100-(d-o)/r*96-2;return[m,k]}).map(([d,y],m)=>(m===0?"M":"L")+d.toFixed(2)+" "+y.toFixed(2)).join(" "),i=s+" L100 100 L0 100 Z",f=t?"var(--of-up)":"var(--of-down)";return(0,At.createElement)("svg",{className:"of-quote-spark",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,focusable:!1},(0,At.createElement)("path",{d:i,fill:f,opacity:.1}),(0,At.createElement)("path",{d:s,fill:"none",stroke:f,strokeWidth:1.4,strokeLinejoin:"round",strokeLinecap:"round",opacity:.9}))}var na=3e4,Go=44,ia=62,sa=6,Xe=ia+sa+Go,Re=Go,we=8,jo=24,la=16,Bo=18,qo=Object.freeze({s:300,m:330,l:368}),Uo=Object.freeze({hkHSI:"100.HSI",usIXIC:"100.NDX",usSPX:"100.SPX",usDJIA:"100.DJIA",hfGC:"101.GC00Y",fxUDI:"100.UDI",btc:"BTC",eth:"ETH"});function ca(e){return 84+Math.max(1,e)*31}function $o(){return typeof window>"u"?{w:1280,h:800}:{w:window.innerWidth||1280,h:window.innerHeight||800}}function da(){let[e,t]=(0,u.useState)($o);return(0,u.useEffect)(()=>{let o=()=>t($o());return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)},[]),e}function Ye(e,t,o){return t>o?t:Math.min(o,Math.max(t,e))}function fa(e){return!e||typeof e!="object"?!0:Math.round(Number(e.x)||0)===0&&Math.round(Number(e.y)||0)===0}function Ko(e,t,o,a,r){let n=fa(e)?{x:t.w-Xe-jo,y:t.h-Re-jo}:{x:Number(e.x)||0,y:Number(e.y)||0},s=Ye(n.x,we,t.w-Xe-we),i=Ye(n.y,we,t.h-Re-we);if(!o){let f=Ye(s+Xe-a,we,t.w-a-we),d=Ye(i+Re-r,we,t.h-r-we);s=f+a-Xe,i=d+r-Re}return{x:Math.round(s),y:Math.round(i)}}var pa={gear:e=>(0,u.createElement)("g",null,(0,u.createElement)("circle",{cx:12,cy:12,r:3.3,strokeWidth:e}),(0,u.createElement)("path",{d:"M12 3.4v2.3M12 18.3v2.3M3.4 12h2.3M18.3 12h2.3M5.9 5.9l1.6 1.6M16.5 16.5l1.6 1.6M5.9 18.1l1.6-1.6M16.5 7.5l1.6-1.6",strokeWidth:e})),collapse:e=>(0,u.createElement)("path",{d:"M6.5 12h11",strokeWidth:e}),eye:e=>(0,u.createElement)("g",null,(0,u.createElement)("path",{d:"M2.8 12S6.4 5.6 12 5.6 21.2 12 21.2 12 17.6 18.4 12 18.4 2.8 12 2.8 12Z",strokeWidth:e}),(0,u.createElement)("circle",{cx:12,cy:12,r:2.7,strokeWidth:e}))};function Xt({name:e,size:t=13,strokeWidth:o=1.6}){let a=pa[e];return a?(0,u.createElement)("svg",{viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1,style:{display:"block",flex:"none"}},a(o)):null}function ua({fallbackName:e,quote:t,showSpark:o,onOpen:a}){let r=St(t&&typeof t.price=="number"?t.price:null,420),n=t&&typeof t.pct=="number"?t.pct:null,s=t?te(n):"flat",i=t&&t.name||e||"",f=t&&typeof t.digits=="number"?t.digits:2,d=t?Ge(r,f):"—",y=t?V(n):"—";return(0,u.createElement)("div",{className:"of-hud-row",role:"button",tabIndex:0,"data-hud-action":"open","aria-label":i+" "+d+" "+y,title:i,onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),a?.())}},(0,u.createElement)("span",{className:"of-hud-row-name"},i),(0,u.createElement)("span",{className:"of-hud-row-price"},d),(0,u.createElement)("span",{className:"of-hud-row-pct","data-tone":s},y),o?(0,u.createElement)("span",{className:"of-hud-spark","data-tone":s,"aria-hidden":!0},t&&Array.isArray(t.spark)?(0,u.createElement)(Ct,{values:t.spark,up:n>=0}):null):null)}function Xo({t:e,config:t,onChange:o,onConfigure:a,onOpenDashboard:r,hidden:n,onPanic:s}){let i=da(),f=_o("(prefers-reduced-motion: reduce)"),[d,y]=(0,u.useState)(null),[m,k]=(0,u.useState)(!0),[g,p]=(0,u.useState)(null),[w,N]=(0,u.useState)(!1),[S,b]=(0,u.useState)(!1),[C,I]=(0,u.useState)(!1),[G,ne]=(0,u.useState)(!1),[Ve,he]=(0,u.useState)(null),[Ne,Je]=(0,u.useState)(!1),[ft,Pe]=(0,u.useState)(t.title||"OpenFin"),[U,ge]=(0,u.useState)(0),J=(0,u.useRef)(null),We=(0,u.useRef)(null),be=(0,u.useRef)(null),oe=(0,u.useRef)(null),xe=(0,u.useRef)(null),W=(0,u.useRef)(0),X=(0,u.useRef)(0),Se=(0,u.useRef)(!1),Fe=(0,u.useRef)(null),Z=e("meta.direction")==="intl"?"intl":"cn",K=t.collapsed===!0,_e=qo[t.size]?t.size:"m",ie=qo[_e],re=(0,u.useMemo)(()=>(Array.isArray(t.symbols)?t.symbols:[]).map(M=>({id:M,fallbackName:wt(M,t)})),[t.symbols,t.catalog]),je=Array.isArray(t.symbols)?t.symbols.join("|"):"",Ae=(0,u.useMemo)(()=>{let h=new Map,M=d&&Array.isArray(d.quotes)?d.quotes:[];for(let R of M)R&&typeof R.id=="string"&&h.set(R.id,R);for(let R of Object.keys(Uo)){let j=h.get(Uo[R]);j&&!h.has(R)&&h.set(R,j)}return h},[d]),Ce=K?Re:U||ca(re.length),Ze=Ko(t.position,i,K,ie,Ce),se=Ve||Ze,Be=K?se.x:se.x+Xe-ie,pt=K?se.y:se.y+Re-Ce;(0,u.useEffect)(()=>{if(n)return;let h=!0,M=new AbortController,R=Array.isArray(t.symbols)?t.symbols.slice():[],j=0,le=async()=>{if(!(typeof document<"u"&&document.hidden))try{let Le=await go(R,M.signal);if(!h)return;y(Le),p(null)}catch(Le){if(!h||Le&&Le.name==="AbortError")return;p(Le&&Le.message||String(Le))}finally{h&&k(!1)}};Fe.current=le,k(!0);let Te=()=>{clearTimeout(j),j=setTimeout(async()=>{typeof document<"u"&&document.hidden||(await le(),h&&Te())},na)},lo=()=>{if(typeof document<"u"&&document.hidden){clearTimeout(j),j=0;return}le(),Te()};return le(),Te(),document.addEventListener("visibilitychange",lo),()=>{h=!1,M.abort(),clearTimeout(j),Fe.current=null,document.removeEventListener("visibilitychange",lo)}},[je,n]),(0,u.useEffect)(()=>{Ne||Pe(t.title||"")},[t.title,Ne]),(0,u.useEffect)(()=>{if(!Ne)return;let h=be.current;if(h)try{h.focus(),h.select()}catch{}},[Ne]),(0,u.useLayoutEffect)(()=>{if(K){ge(0);return}let h=We.current;if(!h)return;let M=()=>{let j=h.offsetHeight;j>0&&ge(j)};M();let R=null;return typeof ResizeObserver=="function"&&(R=new ResizeObserver(M),R.observe(h)),()=>{R&&R.disconnect()}},[K,_e,je,t.showSpark]),(0,u.useEffect)(()=>{let h=Number(t.idleAfterMs)||0;if(X.current&&clearTimeout(X.current),X.current=0,Se.current=!1,I(!1),!(h<=0))return X.current=setTimeout(()=>{Se.current=!0,I(!0)},h),()=>{X.current&&(clearTimeout(X.current),X.current=0)}},[t.idleAfterMs]);let Ee=(0,u.useCallback)(()=>{let h=Number(t.idleAfterMs)||0;X.current&&(clearTimeout(X.current),X.current=0),Se.current&&(Se.current=!1,I(!1)),h>0&&(X.current=setTimeout(()=>{Se.current=!0,I(!0)},h))},[t.idleAfterMs]),et=Ye(Number(t.opacity)||100,20,100)/100,ut=Ye(Number(t.idleOpacity)||20,20,100)/100,It=(w||G||S)&&t.hoverFull!==!1?1:C?ut:et,c=()=>{Pe(t.title||""),Je(!0)},E=()=>{Je(!1);let h=ft.replace(/\s+/g," ").trim().slice(0,Bo);h&&h!==t.title&&o?.({title:h})},D=()=>{Je(!1),Pe(t.title||"")},B=h=>{if(h.button!==0||h.isPrimary===!1)return;let M=h.target;if(!(M&&typeof M.closest=="function"&&M.closest('[data-hud-no-drag="true"]'))&&!oe.current){oe.current={pointerId:h.pointerId,x:h.clientX,y:h.clientY,origin:se,moved:!1,target:h.target};try{J.current&&J.current.setPointerCapture(h.pointerId)}catch{}Ee()}},qe=h=>{Ee();let M=oe.current;if(!M||M.pointerId!==h.pointerId)return;let R=h.clientX-M.x,j=h.clientY-M.y;if(!M.moved){if(R*R+j*j<la)return;M.moved=!0,ne(!0)}let le=Ko({x:M.origin.x+R,y:M.origin.y+j},i,K,ie,Ce);xe.current=le,!W.current&&(W.current=requestAnimationFrame(()=>{W.current=0,xe.current&&he(xe.current)}))},Y=()=>{oe.current=null,xe.current=null,he(null),ne(!1),W.current&&(cancelAnimationFrame(W.current),W.current=0)},Ue=h=>{let M=oe.current;if(!M||h&&M.pointerId!==h.pointerId)return;oe.current=null,ne(!1),W.current&&(cancelAnimationFrame(W.current),W.current=0);let R=M.moved?xe.current||M.origin:null;xe.current=null,he(null);try{J.current&&J.current.hasPointerCapture&&J.current.hasPointerCapture(M.pointerId)&&J.current.releasePointerCapture(M.pointerId)}catch{}if(M.moved){R&&o?.({position:{x:R.x,y:R.y}});return}let j=M.target,le=j&&typeof j.closest=="function"?j.closest("[data-hud-action]"):null,Te=le?le.getAttribute("data-hud-action"):"";Te==="expand"?o?.({collapsed:!1}):Te==="title"?c():Te==="open"&&r?.()};if(n)return null;let ze=re.length>0?re[0]:null,ye=ze&&Ae.get(ze.id)||null,Me=ye&&typeof ye.pct=="number"?ye.pct:null,io=ye?te(Me):"flat",so=ye?V(Me):m&&!g?"…":"—",kr=d&&typeof d.updatedAt=="number"?Fo(d.updatedAt):m?e("hud.waiting"):"—",Nr=K?(0,u.createElement)("div",{key:"chip",className:"of-hud-chip-row",role:"button",tabIndex:0,"data-hud-action":"expand","aria-label":e("hud.collapsedHint"),title:e("hud.expand"),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),o?.({collapsed:!1}))}},(0,u.createElement)("span",{className:"of-hud-pill","data-tone":io,title:ze?ze.fallbackName+" "+so:e("hud.waiting")},so),(0,u.createElement)("span",{className:"of-hud-mascot"},(0,u.createElement)(ve,{size:22}))):null,Sr=Ne?(0,u.createElement)("input",{key:"title-input",className:"of-hud-title-input",ref:be,value:ft,maxLength:Bo,"data-hud-no-drag":"true","aria-label":e("hud.titleLabel"),onChange:h=>Pe(h.target.value),onBlur:E,onKeyDown:h=>{h.key==="Enter"?(h.preventDefault(),E()):h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),D())}}):(0,u.createElement)("div",{key:"title",className:"of-hud-title","data-hud-action":"title",role:"button",tabIndex:0,title:e("hud.titleLabel"),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),c())}},t.title||e("hud.title")),Ar=(0,u.createElement)("div",{className:"of-hud-head"},(0,u.createElement)("span",{className:"of-hud-face"},(0,u.createElement)(ve,{size:15})),Sr,(0,u.createElement)("div",{className:"of-hud-actions"},typeof s=="function"?(0,u.createElement)("button",{type:"button",className:"of-hud-ibtn of-hud-panic-btn","data-hud-no-drag":"true",title:e("hud.panicNow"),"aria-label":e("hud.panicNow"),onClick:()=>s()},(0,u.createElement)(Xt,{name:"eye"})):null,(0,u.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true",title:e("hud.collapse"),"aria-label":e("hud.collapse"),onClick:()=>o?.({collapsed:!0})},(0,u.createElement)(Xt,{name:"collapse"})),(0,u.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true",title:e("hud.settings"),"aria-label":e("hud.settings"),onClick:()=>a?.()},(0,u.createElement)(Xt,{name:"gear"})),(0,u.createElement)("button",{type:"button",className:"of-hud-ibtn","data-hud-no-drag":"true","data-danger":"true",title:e("hud.close"),"aria-label":e("hud.close"),onClick:()=>o?.({inline:!1})},(0,u.createElement)(q,{name:"close",size:13})))),Cr=(0,u.createElement)("div",{className:"of-hud-rows"},re.length===0?(0,u.createElement)("div",{className:"of-hud-row",style:{cursor:"default"}},(0,u.createElement)("span",{className:"of-hud-row-name"},e("empty"))):re.map(h=>(0,u.createElement)(ua,{key:h.id,fallbackName:h.fallbackName,quote:Ae.get(h.id)||null,showSpark:t.showSpark!==!1,onOpen:r}))),Er=g?(0,u.createElement)("button",{type:"button",className:"of-hud-foot-note","data-error":"true","data-hud-no-drag":"true",title:g,onClick:()=>{Fe.current&&Fe.current()}},e("hud.error")):(0,u.createElement)("span",{className:"of-hud-foot-note",title:e("hud.disclaimer")},e("hud.disclaimer")),zr=(0,u.createElement)("div",{className:"of-hud-foot"},(0,u.createElement)("span",{className:"of-hud-foot-time",title:e("hud.updated")},kr),(0,u.createElement)("span",{className:"of-hud-foot-sep","aria-hidden":!0},"·"),Er,(0,u.createElement)("button",{type:"button",className:"of-hud-ibtn of-hud-foot-btn","data-hud-no-drag":"true",title:e("hud.openDashboard"),"aria-label":e("hud.openDashboard"),onClick:()=>r?.()},(0,u.createElement)(q,{name:"external",size:12}))),Mr=K?null:(0,u.createElement)("div",{key:"card",className:"of-hud-card",ref:We,role:"region","aria-label":t.title||e("hud.title")},Ar,Cr,zr);return(0,u.createElement)("div",{ref:J,className:"of-hud",role:"group","aria-label":K?e("hud.collapsedHint"):t.title||e("hud.title"),"data-collapsed":K?"true":"false","data-direction":Z,"data-reduced":f?"true":"false","data-idle":C?"true":"false","data-dragging":G?"true":"false","data-size":_e,"data-spark":t.showSpark!==!1?"true":"false",style:{left:Be+"px",top:pt+"px",width:(K?Xe:ie)+"px",height:(K?Re:Ce)+"px",opacity:It,"--of-hud-w":ie+"px"},onPointerDown:B,onPointerMove:qe,onPointerUp:Ue,onPointerCancel:Y,onLostPointerCapture:Y,onPointerEnter:()=>{N(!0),Ee()},onPointerLeave:()=>N(!1),onFocusCapture:()=>{b(!0),Ee()},onBlurCapture:h=>{let M=h&&h.relatedTarget;(!M||!J.current||!J.current.contains(M))&&b(!1)},onKeyDown:Ee},Nr,Mr)}var l=require("react");var Yt=18,Qt=[0,1e4,3e4,6e4],ma=[["s","hud.sizeS"],["m","hud.sizeM"],["l","hud.sizeL"]];function at({checked:e,label:t,disabled:o,onChange:a,autoFocus:r}){return(0,l.createElement)("button",{type:"button",className:"of-hset-switch",role:"switch","aria-checked":e?"true":"false","aria-label":t,title:t,disabled:!!o,"data-autofocus":r?"true":void 0,onClick:()=>a(!e)})}function Yo({t:e,config:t,onChange:o,status:a,onRefreshStatus:r,onClose:n,onPanicNow:s}){let[i,f]=(0,l.useState)(!1),[d,y]=(0,l.useState)(!1),[m,k]=(0,l.useState)(t.title||""),[g,p]=(0,l.useState)(""),[w,N]=(0,l.useState)([]),[S,b]=(0,l.useState)(!1),C=(0,l.useRef)(null),I=(0,l.useRef)(n);I.current=n;let G=(0,l.useRef)(!1),ne=(0,l.useRef)(!1),Ve=e("meta.direction")==="intl"?"intl":"cn",he=(0,l.useCallback)(()=>{typeof r=="function"&&r()},[r]);(0,l.useEffect)(()=>{if(!d)return;let c=setTimeout(he,700),E=setTimeout(he,2200),D=setTimeout(()=>y(!1),2600);return()=>{clearTimeout(c),clearTimeout(E),clearTimeout(D)}},[d,he]),(0,l.useEffect)(()=>{G.current||k(typeof t.title=="string"?t.title:"")},[t.title]),(0,l.useEffect)(()=>{let c=g.trim();if(c===""){N([]),b(!1);return}let E=new AbortController;b(!0);let D=setTimeout(()=>{ho(c,E.signal).then(B=>{E.signal.aborted||(N(Array.isArray(B&&B.results)?B.results.slice(0,8):[]),b(!1))},B=>{E.signal.aborted||B&&B.name==="AbortError"||(N([]),b(!1))})},250);return()=>{clearTimeout(D),E.abort()}},[g]),(0,l.useEffect)(()=>{let c=C.current,E=typeof document<"u"?document.activeElement:null,D=()=>c?Array.from(c.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]')).filter(Y=>Y.offsetParent!==null):[],B=c?c.querySelector('[data-autofocus="true"]')||D()[0]:null;if(B&&typeof B.focus=="function")try{B.focus()}catch{}let qe=Y=>{if(Y.key==="Escape"){let Me=Y.target;if(Me&&Me.tagName==="INPUT"&&(Me.type==="text"||Me.type==="search"))return;Y.preventDefault(),Y.stopPropagation(),I.current?.();return}if(Y.key!=="Tab"||!c)return;let Ue=D();if(Ue.length===0)return;let ze=Ue[0],ye=Ue[Ue.length-1];Y.shiftKey&&document.activeElement===ze?(Y.preventDefault(),ye.focus()):!Y.shiftKey&&document.activeElement===ye&&(Y.preventDefault(),ze.focus())};return document.addEventListener("keydown",qe,!0),()=>{if(document.removeEventListener("keydown",qe,!0),E&&typeof E.focus=="function")try{E.focus()}catch{}}},[]);let Ne=()=>{if(G.current=!1,ne.current){ne.current=!1,k(t.title||"");return}let c=m.replace(/\s+/g," ").trim().slice(0,Yt);c&&c!==t.title?o?.({title:c}):k(t.title||"")},Je=c=>{c.key==="Enter"?(c.preventDefault(),c.currentTarget.blur()):c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),ne.current=!0,c.currentTarget.blur())},ft=c=>{o?.({desktop:c}),y(!0)},Pe=()=>{i||(f(!0),He({action:"recenter"}).then(()=>{f(!1),he()},()=>f(!1)))},U=Array.isArray(t.symbols)?t.symbols:[],ge=t.catalog!==null&&typeof t.catalog=="object"?t.catalog:{},J=U.filter(c=>Ut(c)),We=U.length>=6,be=t.panicEnabled!==!1,oe=typeof t.panicShortcut=="string"?t.panicShortcut:"",xe=Mo(oe),W=c=>{if(U.includes(c)){if(U.length<=1)return;let E=U.filter(B=>B!==c);if(!Ut(c)){o?.({symbols:E});return}let D={...ge};delete D[c],o?.({symbols:E,catalog:D});return}U.length>=6||o?.({symbols:[...U,c]})},X=c=>{if(c&&typeof c.id=="string"&&c.id.startsWith("em:"))return c.id;let E=c&&typeof c.secid=="string"?c.secid:"";return E?"em:"+E:""},Se=c=>{let E=X(c);if(!E||U.includes(E)||U.length>=6)return;let D=E.slice(3),B=((c&&typeof c.name=="string"?c.name:"")||D).trim().slice(0,24),qe={...ge,[E]:{name:B,secid:D,code:c&&typeof c.code=="string"&&c.code!==""?c.code:D.slice(D.indexOf(".")+1),market:c&&typeof c.market=="string"?c.market:"",kind:c&&typeof c.kind=="string"&&c.kind!==""?c.kind:"stock"}};o?.({symbols:[...U,E],catalog:qe})},Fe=c=>{U.length<=1||W(c)},Z=a??null,K=Z?Z.available!==!1:null,_e=Z?Z.running===!0:!1,ie=Z&&Z.reason?String(Z.reason):"",re=e("hud.waiting"),je="muted";Z&&(Z.available===!1?(re=e("hud.desktopUnavailable"),je="warn"):Z.running===!0?(re=e("hud.desktopOn"),je="ok"):re=e("hud.desktopOff"));let Ae=typeof t.idleAfterMs=="number"?t.idleAfterMs:0,Ce=Qt.includes(Ae)?Qt.slice():[...Qt,Ae];Ce.sort((c,E)=>c-E);let Ze=typeof t.opacity=="number"?t.opacity:85,se=typeof t.idleOpacity=="number"?t.idleOpacity:35,[Be,pt]=(0,l.useState)(()=>({opacity:Ze,idleOpacity:se}));(0,l.useEffect)(()=>{pt({opacity:Ze,idleOpacity:se})},[Ze,se]);let Ee=c=>E=>pt(D=>({...D,[c]:Number(E.target.value)})),et=c=>E=>o?.({[c]:Number(E.target.value)}),ut=c=>({onChange:Ee(c),onPointerUp:et(c),onKeyUp:et(c),onBlur:et(c)}),no=t.size==="s"||t.size==="l"?t.size:"m",It=t.showSpark!==!1;return(0,l.createElement)("div",{className:"of-hset-backdrop","data-direction":Ve,onPointerDown:c=>{c.target===c.currentTarget&&n?.()}},(0,l.createElement)("section",{className:"of-hset",ref:C,role:"dialog","aria-modal":"true","aria-labelledby":"of-hset-title",tabIndex:-1},(0,l.createElement)("header",{className:"of-hset-head"},(0,l.createElement)("span",{className:"of-hset-mark"},(0,l.createElement)(ve,{size:18})),(0,l.createElement)("div",{className:"of-hset-titles"},(0,l.createElement)("h2",{className:"of-hset-title",id:"of-hset-title"},e("hud.title")),(0,l.createElement)("div",{className:"of-hset-sub"},e("hud.saved"))),(0,l.createElement)("button",{type:"button",className:"of-icon-btn of-hset-close",title:e("hud.close"),"aria-label":e("hud.close"),onClick:()=>n?.()},(0,l.createElement)(q,{name:"close",size:14}))),(0,l.createElement)("div",{className:"of-hset-body"},(0,l.createElement)("section",{className:"of-hset-section"},(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.inline")),(0,l.createElement)(at,{checked:t.inline===!0,label:e("hud.inline"),autoFocus:!0,onChange:c=>o?.({inline:c})})),(0,l.createElement)("div",{className:"of-hset-hint"},e("hud.inlineHint"))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.desktop")),(0,l.createElement)(at,{checked:t.desktop===!0,label:e("hud.desktop"),disabled:K===!1,onChange:ft})),(0,l.createElement)("div",{className:"of-hset-hint"},e("hud.desktopHint")),(0,l.createElement)("div",{className:"of-hset-status","data-tone":je},(0,l.createElement)("span",{className:"of-hset-dot","aria-hidden":!0}),(0,l.createElement)("span",{className:"of-hset-status-text"},re),ie&&!_e?(0,l.createElement)("span",{className:"of-hset-status-reason",title:ie},ie):null,(0,l.createElement)("button",{type:"button",className:"of-btn",style:{flex:"none",marginLeft:"auto",padding:"4px 9px",fontSize:10.5},title:e("hud.recenter"),disabled:!_e||i,onClick:Pe},e("hud.recenter"))))),(0,l.createElement)("section",{className:"of-hset-section"},(0,l.createElement)("div",{className:"of-hset-section-head"},(0,l.createElement)("span",{className:"of-hset-section-label"},e("hud.symbols")),(0,l.createElement)("span",{className:"of-hset-section-meta",title:e("hud.selectedCount")},U.length+"/6")),(0,l.createElement)("div",{className:"of-hset-symbols",role:"group","aria-label":e("hud.symbols")},yt.map(c=>{let E=U.includes(c.id);return(0,l.createElement)("button",{key:c.id,type:"button",className:"of-hset-symbol","aria-pressed":E?"true":"false",title:c.name,onClick:()=>W(c.id)},(0,l.createElement)("span",{className:"of-hset-check","aria-hidden":!0},E?"✓":""),(0,l.createElement)("span",{className:"of-hset-symbol-name"},c.name))})),(0,l.createElement)("div",{className:"of-hset-hint"},e("hud.symbolsHint")),(0,l.createElement)("div",{className:"of-hset-search"},(0,l.createElement)("input",{type:"search",className:"of-hset-input of-hset-search-input",value:g,placeholder:e("hud.searchPlaceholder"),"aria-label":e("hud.searchPlaceholder"),onChange:c=>p(c.target.value),onKeyDown:c=>{c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),p(""))}}),g.trim()===""?null:(0,l.createElement)("div",{className:"of-hset-results",role:"list"},S?(0,l.createElement)("div",{className:"of-hset-result-empty"},e("hud.searching")):w.length===0?(0,l.createElement)("div",{className:"of-hset-result-empty"},e("hud.searchEmpty")):w.map(c=>{let E=X(c),D=U.includes(E),B=D||We;return(0,l.createElement)("div",{key:E||c.code||c.name,className:"of-hset-result","data-selected":D?"true":"false",role:"listitem"},(0,l.createElement)("div",{className:"of-hset-result-main"},(0,l.createElement)("span",{className:"of-hset-result-name"},c.name||E),(0,l.createElement)("div",{className:"of-hset-result-meta"},c.code?(0,l.createElement)("span",{className:"of-hset-result-code"},String(c.code)):null,c.market?(0,l.createElement)("span",{className:"of-hset-result-market",title:e("hud.market")},String(c.market)):null)),(0,l.createElement)("button",{type:"button",className:"of-btn of-hset-result-add",disabled:B,onClick:()=>Se(c)},e(D?"hud.selectedCount":"hud.add")))})),(0,l.createElement)("div",{className:"of-hset-hint"},e("hud.searchHint"))),We?(0,l.createElement)("div",{className:"of-hset-hint of-hset-warn"},e("hud.customLimit")):null,J.length>0?(0,l.createElement)("div",{className:"of-hset-chips"},(0,l.createElement)("span",{className:"of-hset-chips-head"},e("hud.custom")),J.map(c=>(0,l.createElement)("span",{key:c,className:"of-hset-chip",title:ge[c]&&ge[c].code?String(ge[c].code):c},(0,l.createElement)("span",{className:"of-hset-chip-name"},wt(c,t)),(0,l.createElement)("button",{type:"button",className:"of-hset-chip-remove",title:e("hud.remove"),"aria-label":e("hud.remove"),disabled:U.length<=1,onClick:()=>Fe(c)},(0,l.createElement)(q,{name:"close",size:10}))))):null),(0,l.createElement)("section",{className:"of-hset-section"},(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.titleLabel")),(0,l.createElement)("span",{className:"of-hset-count"},m.length+"/"+Yt)),(0,l.createElement)("input",{type:"text",className:"of-hset-input",value:m,maxLength:Yt,placeholder:e("hud.titleLabel"),"aria-label":e("hud.titleLabel"),onFocus:()=>{G.current=!0},onBlur:Ne,onChange:c=>k(c.target.value),onKeyDown:Je})),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.opacity")),(0,l.createElement)("input",{type:"range",className:"of-hset-range",min:20,max:100,step:1,value:Be.opacity,"aria-label":e("hud.opacity"),...ut("opacity")}),(0,l.createElement)("span",{className:"of-hset-value"},Be.opacity+"%"))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.idleOpacity")),(0,l.createElement)("input",{type:"range",className:"of-hset-range",min:20,max:100,step:1,value:Be.idleOpacity,disabled:Ae===0,"aria-label":e("hud.idleOpacity"),...ut("idleOpacity")}),(0,l.createElement)("span",{className:"of-hset-value"},Be.idleOpacity+"%"))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.idleAfter")),(0,l.createElement)("select",{className:"of-hset-select",value:String(Ae),"aria-label":e("hud.idleAfter"),onChange:c=>o?.({idleAfterMs:Number(c.target.value)})},Ce.map(c=>(0,l.createElement)("option",{key:c,value:String(c)},c===0?e("hud.idleOff"):Math.round(c/1e3)+"s"))))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.hoverFull")),(0,l.createElement)(at,{checked:t.hoverFull!==!1,label:e("hud.hoverFull"),onChange:c=>o?.({hoverFull:c})}))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.size")),(0,l.createElement)("div",{className:"of-hset-seg",role:"group","aria-label":e("hud.size")},ma.map(([c,E])=>(0,l.createElement)("button",{key:c,type:"button",className:"of-hset-seg-btn","aria-pressed":no===c?"true":"false",onClick:()=>o?.({size:c})},e(E)))))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.spark")),(0,l.createElement)(at,{checked:It,label:e("hud.spark"),onChange:c=>o?.({showSpark:c})})))),(0,l.createElement)("section",{className:"of-hset-section of-hset-panic"},(0,l.createElement)("div",{className:"of-hset-section-head"},(0,l.createElement)("span",{className:"of-hset-section-label"},e("hud.panic"))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.panic")),(0,l.createElement)(at,{checked:be,label:e("hud.panic"),onChange:c=>o?.({panicEnabled:c})})),(0,l.createElement)("div",{className:"of-hset-hint"},e("hud.panicHint"))),(0,l.createElement)("div",{className:"of-hset-field"},(0,l.createElement)("div",{className:"of-hset-line"},(0,l.createElement)("span",{className:"of-hset-label"},e("hud.panicShortcut")),(0,l.createElement)("select",{className:"of-hset-select",value:be?oe:"",disabled:!be,"aria-label":e("hud.panicShortcut"),onChange:c=>{let E=c.target.value;o?.(E===""?{panicEnabled:!1}:{panicEnabled:!0,panicShortcut:E})}},(0,l.createElement)("option",{value:""},e("hud.panicOff")),xt.map(c=>(0,l.createElement)("option",{key:c.id,value:c.accelerator},c.label)))),(0,l.createElement)("div",{className:"of-hset-combo","data-off":be?"false":"true"},be?xe||oe:e("hud.panicOff")),(0,l.createElement)("div",{className:"of-hset-actions"},(0,l.createElement)("button",{type:"button",className:"of-btn",disabled:typeof s!="function",onClick:()=>{typeof s=="function"&&s()}},e("hud.panicNow"))))),(0,l.createElement)("section",{className:"of-hset-section"},(0,l.createElement)("div",{className:"of-hset-actions"},(0,l.createElement)("button",{type:"button",className:"of-btn",onClick:()=>o?.({position:{x:0,y:0}})},e("hud.resetPosition")),(0,l.createElement)("span",{className:"of-hset-hint"},e("hud.positionHint")))))))}var nt=require("react");function Qo({items:e,value:t,onChange:o,ariaLabel:a}){return(0,nt.createElement)("div",{className:"of-tabs",role:"tablist","aria-label":a},e.map(r=>(0,nt.createElement)("button",{key:r.id,type:"button",role:"tab",className:"of-tab","aria-selected":r.id===t,"aria-controls":"of-panel-"+r.id,onClick:()=>o(r.id)},r.label)))}function Vo({label:e,busy:t,onClick:o}){return(0,nt.createElement)("button",{type:"button",className:"of-icon-btn","data-busy":t?"true":"false",title:e,"aria-label":e,onClick:o},(0,nt.createElement)(q,{name:"refresh",size:15}))}var v=require("react");var ee=require("react");function $({height:e=12,width:t="100%",radius:o,style:a,className:r}){return(0,ee.createElement)("div",{className:r?"of-skeleton "+r:"of-skeleton",style:{height:e,width:t,borderRadius:o,...a},"aria-hidden":!0})}function Et({lines:e=3,gap:t=8}){return(0,ee.createElement)("div",{style:{display:"flex",flexDirection:"column",gap:t},"aria-hidden":!0},Array.from({length:e},(o,a)=>(0,ee.createElement)($,{key:a,height:10,width:a===e-1?"62%":"100%",radius:5})))}function fe({title:e,body:t,icon:o}){return(0,ee.createElement)("div",{className:"of-empty"},o?(0,ee.createElement)("div",{className:"of-empty-icon"},o):null,e?(0,ee.createElement)("div",{className:"of-error-title"},e):null,t?(0,ee.createElement)("div",null,t):null)}function pe({title:e,body:t,retryLabel:o,onRetry:a}){return(0,ee.createElement)("div",{className:"of-error",role:"alert"},(0,ee.createElement)("div",{className:"of-error-title"},e),t?(0,ee.createElement)("div",null,t):null,a&&o?(0,ee.createElement)("button",{type:"button",className:"of-btn",onClick:a,style:{marginTop:4}},o):null)}var ae=require("react");function Jo({quote:e,index:t=0}){let o=te(e.pct),a=St(e.price,460),r=Number.isFinite(e.digits)?e.digits:2;return(0,ae.createElement)("div",{className:"of-quote of-stagger",style:{"--i":t}},(0,ae.createElement)("div",{className:"of-quote-name"},(0,ae.createElement)("span",{style:{overflow:"hidden",textOverflow:"ellipsis"}},e.name),(0,ae.createElement)("span",{className:"of-quote-dot "+(o==="up"?"of-up":o==="down"?"of-down":"of-flat"),style:{background:"currentColor"}})),(0,ae.createElement)("div",{className:"of-quote-price"},Ge(a,r)),(0,ae.createElement)("div",{className:"of-quote-change of-"+o},(0,ae.createElement)("span",null,V(e.pct)),Number.isFinite(e.change)?(0,ae.createElement)("span",{style:{opacity:.62}},Po(e.change,r)):null),(0,ae.createElement)(Ct,{values:e.spark,up:o==="up"}))}var H=require("react");function Wo(e,t){let o=[];if(!Array.isArray(e)||e.length===0)return o;let a=Math.max(0,t.width),r=Math.max(0,t.height);if(!a||!r)return o;let n=e.filter(g=>g&&Number.isFinite(g.weight)&&g.weight>0).slice().sort((g,p)=>p.weight-g.weight).map(g=>({item:g,area:g.weight})),s=n.reduce((g,p)=>g+p.area,0);if(!s)return o;let i=a*r/s;for(let g of n)g.area*=i;let f=t.x,d=t.y,y=a,m=r,k=0;for(;k<n.length;){let g=Math.min(y,m);if(g<=0)break;let p=[],w=1/0;for(;k<n.length;){let b=p.concat(n[k]),C=ha(b,g);if(C>w&&p.length>0)break;w=C,p.push(n[k]),k+=1}if(p.length===0)break;let N=p.reduce((b,C)=>b+C.area,0),S=g>0?N/g:0;if(y>=m){let b=d;for(let C of p){let I=N>0?C.area/N*m:0;o.push({item:C.item,x:f,y:b,w:S,h:I}),b+=I}f+=S,y-=S}else{let b=f;for(let C of p){let I=N>0?C.area/N*y:0;o.push({item:C.item,x:b,y:d,w:I,h:S}),b+=I}d+=S,m-=S}}return o}function ha(e,t){if(t<=0)return 1/0;let o=0,a=0,r=1/0;for(let i of e)o+=i.area,i.area>a&&(a=i.area),i.area<r&&(r=i.area);if(o<=0||r===1/0||r<=0)return 1/0;let n=t*t,s=o*o;return Math.max(n*a/s,s/(n*r))}var Zo=6;function ga(e,t){let o=Math.max(56,Math.min(t.width-56,e.x)),a=e.y<62;return{left:o,top:a?e.y+(e.height||0)+6:Math.max(58,e.y-2),transform:a?"translate(-50%, 0)":"translate(-50%, -108%)"}}function ba(e){let t=e>=0?"var(--of-up)":"var(--of-down)",o=Math.min(Math.abs(e),Zo)/Zo,a=Math.round(9+o*61);return`color-mix(in srgb, ${t} ${a}%, var(--of-surface-2))`}function er({boards:e,activeCode:t,onSelect:o,t:a}){let r=(0,H.useRef)(null),[n,s]=(0,H.useState)({width:0,height:0}),[i,f]=(0,H.useState)(null);(0,H.useEffect)(()=>{let y=r.current;if(!y||typeof ResizeObserver>"u")return;let m=new ResizeObserver(k=>{let g=k[0]&&k[0].contentRect;g&&s({width:g.width,height:g.height})});return m.observe(y),s({width:y.clientWidth,height:y.clientHeight}),()=>m.disconnect()},[]);let d=(0,H.useMemo)(()=>{if(!Array.isArray(e)||n.width<20||n.height<20)return[];let y=e.map(m=>({board:m,weight:Number.isFinite(m.marketCap)&&m.marketCap>0?m.marketCap:1}));return Wo(y,{x:0,y:0,width:n.width,height:n.height})},[e,n.width,n.height]);return(0,H.createElement)("div",{className:"of-heat",ref:r,role:"group","aria-label":a("market.heatmap"),onMouseLeave:()=>f(null)},d.map(({item:y,x:m,y:k,w:g,h:p})=>{let w=y.board,N=te(w.pct),S=Math.abs(w.pct)<1.2,b=p>=32&&g>=42,C=g>=30&&p>=16;return(0,H.createElement)("button",{key:w.code,type:"button",className:"of-heat-cell","data-pale":S?"true":"false","data-active":w.code===t?"true":"false",style:{left:m+.75,top:k+.75,width:Math.max(0,g-1.5),height:Math.max(0,p-1.5),background:ba(w.pct)},title:w.name+" "+V(w.pct),onMouseEnter:()=>f({board:w,x:m+g/2,y:k,height:p}),onFocus:()=>f({board:w,x:m+g/2,y:k,height:p}),onBlur:()=>f(null),onClick:()=>o&&o(w)},C?(0,H.createElement)("div",{className:"of-heat-label"},w.name):null,b?(0,H.createElement)("div",{className:"of-heat-pct of-"+N},V(w.pct)):null)}),i?(0,H.createElement)("div",{className:"of-heat-tip",style:ga(i,n)},(0,H.createElement)("div",{className:"of-heat-tip-name"},i.board.name),(0,H.createElement)("div",{className:"of-heat-tip-row"},(0,H.createElement)("span",null,a("market.tooltipChange")),(0,H.createElement)("b",{className:"of-"+te(i.board.pct)},V(i.board.pct))),(0,H.createElement)("div",{className:"of-heat-tip-row"},(0,H.createElement)("span",null,a("market.tooltipPrice")),(0,H.createElement)("span",null,Ge(i.board.price,2))),(0,H.createElement)("div",{className:"of-heat-tip-row"},(0,H.createElement)("span",null,a("market.tooltipCap")),(0,H.createElement)("span",null,Nt(i.board.marketCap)))):null)}var z=require("react");function tr({movers:e,t}){let[o,a]=(0,z.useState)("up"),r=Array.isArray(e&&e[o])?e[o]:[],n=[{id:"up",label:t("market.gainers")},{id:"down",label:t("market.losers")},{id:"active",label:t("market.active")}];return(0,z.createElement)("div",null,(0,z.createElement)("div",{className:"of-section-head",style:{padding:"12px 14px 0"}},(0,z.createElement)("h3",{className:"of-section-title"},t("market.movers"))),(0,z.createElement)("div",{className:"of-movers-tabs",role:"tablist"},n.map(s=>(0,z.createElement)("button",{key:s.id,type:"button",role:"tab",className:"of-movers-tab","aria-selected":s.id===o,onClick:()=>a(s.id)},s.label))),r.length===0?(0,z.createElement)("div",{className:"of-empty",style:{padding:"14px 18px"}},t("empty")):(0,z.createElement)("div",{className:"of-movers",role:"tabpanel"},r.map((s,i)=>(0,z.createElement)("div",{key:s.code||i,className:"of-mover"},(0,z.createElement)("span",{className:"of-mover-rank"},i+1),(0,z.createElement)("span",{className:"of-mover-name"},s.name,(0,z.createElement)("span",{className:"of-mover-code"},s.code)),(0,z.createElement)("span",{className:"of-mover-pct of-"+te(s.pct)},o==="active"&&Number.isFinite(s.amount)?Nt(s.amount):V(s.pct))))))}function xa(e){if(typeof e!="string"||e.trim()==="")return null;try{let t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}function or({news:e,t,limit:o=8}){let a=Array.isArray(e)?e.slice(0,o):[];return(0,z.createElement)("div",null,(0,z.createElement)("div",{className:"of-section-head",style:{padding:"12px 14px 0"}},(0,z.createElement)("h3",{className:"of-section-title"},t("market.news")),(0,z.createElement)("span",{className:"of-section-hint"},t("market.newsHint"))),a.length===0?(0,z.createElement)("div",{className:"of-empty",style:{padding:"14px 18px"}},t("empty")):(0,z.createElement)("div",{className:"of-news"},a.map(r=>{let n=xa(r.url),s={key:r.id,className:"of-news-item"};return n!==null&&(s.href=n,s.target="_blank",s.rel="noreferrer noopener"),(0,z.createElement)(n!==null?"a":"div",s,(0,z.createElement)("div",{className:"of-news-time"},r.time||""),(0,z.createElement)("div",{className:"of-news-title"},r.title))})))}function ya({stock:e}){return(0,z.createElement)("div",{className:"of-stock"},(0,z.createElement)("span",{className:"of-stock-name"},e.name),(0,z.createElement)("span",{className:"of-stock-code"},e.code),(0,z.createElement)("span",{className:"of-stock-pct of-"+te(e.pct)},V(e.pct)))}function rr({sector:e,loading:t,onClose:o,t:a}){let r=!!e,n=e&&Array.isArray(e.stocks)?e.stocks:[];return(0,z.createElement)("div",{className:"of-sector","data-open":r?"true":"false"},(0,z.createElement)("div",{className:"of-sector-inner"},(0,z.createElement)("div",{className:"of-sector-pad"},(0,z.createElement)("div",{className:"of-sector-head"},(0,z.createElement)("span",{className:"of-sector-name"},e?e.name:""),e?(0,z.createElement)("span",{className:"of-chip","data-tone":"brand"},V(e.pct)):null,(0,z.createElement)("span",{style:{flex:1}}),(0,z.createElement)("button",{type:"button",className:"of-icon-btn",style:{width:26,height:26},onClick:o,"aria-label":a("market.closeSector")},(0,z.createElement)("span",{style:{fontSize:14,lineHeight:1}},"×"))),t?(0,z.createElement)("div",{className:"of-skeleton",style:{height:54}}):n.length===0?(0,z.createElement)("div",{className:"of-empty",style:{padding:"10px 0"}},a("market.sectorEmpty")):(0,z.createElement)("div",{className:"of-sector-stocks"},n.map(s=>(0,z.createElement)(ya,{key:s.code,stock:s}))),e?(0,z.createElement)("div",{className:"of-meta",style:{marginTop:8}},a("market.sectorHint")):null)))}function ar({t:e,snapshot:t,loading:o,error:a,onRetry:r}){let[n,s]=(0,v.useState)(null),[i,f]=(0,v.useState)(!1),d=(0,v.useRef)(null),y=(0,v.useCallback)(()=>{d.current&&d.current.abort(),d.current=null,s(null),f(!1)},[]),m=(0,v.useCallback)(N=>{if(!N)return;d.current&&d.current.abort();let S=new AbortController;d.current=S,s({code:N.code,name:N.name,pct:N.pct,stocks:[]}),f(!0),po(N.code,S.signal).then(b=>{S.signal.aborted||(s({code:N.code,name:b.name||N.name,pct:typeof b.pct=="number"?b.pct:N.pct,stocks:Array.isArray(b.stocks)?b.stocks:[]}),f(!1))},b=>{S.signal.aborted||(s({code:N.code,name:N.name,pct:N.pct,stocks:[]}),f(!1))})},[]);if((0,v.useEffect)(()=>()=>{d.current&&d.current.abort()},[]),!t&&o)return(0,v.createElement)(va,{t:e});if(!t&&a)return(0,v.createElement)(pe,{title:e("error.title"),body:a,retryLabel:e("retry"),onRetry:r});if(!t)return(0,v.createElement)(fe,{title:e("empty")});let k=Array.isArray(t.quotes)?t.quotes:[],g=Array.isArray(t.boards)?t.boards:[],p=t.boardBreadth||null,w=Array.isArray(t.parts)?t.parts.filter(N=>!N.ok):[];return(0,v.createElement)("div",{className:"of-dashboard"},w.length>0||t.stale?(0,v.createElement)("div",{className:"of-foot",style:{margin:"0 0 12px",paddingTop:0,borderTop:0}},(0,v.createElement)("span",{className:"of-badge"},e("partial")),(0,v.createElement)("span",null,w.map(N=>N.id).join(" · ")+(t.stale?" · cached":""))):null,(0,v.createElement)("section",{className:"of-section"},(0,v.createElement)("div",{className:"of-section-head"},(0,v.createElement)("h3",{className:"of-section-title"},e("market.indices")),(0,v.createElement)("span",{className:"of-section-hint"},e("market.indicesHint"))),k.length===0?(0,v.createElement)(fe,{title:e("empty"),body:e("market.partialBody")}):(0,v.createElement)("div",{className:"of-grid of-grid-quotes"},k.map((N,S)=>(0,v.createElement)(Jo,{key:N.id,quote:N,index:S})))),(0,v.createElement)("section",{className:"of-section"},(0,v.createElement)("div",{className:"of-grid of-grid-main"},(0,v.createElement)("div",{className:"of-card of-heat-card of-fade-in"},(0,v.createElement)("div",{className:"of-heat-top"},(0,v.createElement)("h3",{className:"of-section-title"},e("market.heatmap")),p?(0,v.createElement)("div",{className:"of-heat-breadth",title:e("market.breadth")},(0,v.createElement)("span",{className:"of-up"},String(p.up||0)),(0,v.createElement)("span",{className:"of-breadth-bar","aria-hidden":!0},(0,v.createElement)("span",{className:"of-breadth-up",style:{width:Vt(p.up,p.total)+"%"}}),(0,v.createElement)("span",{className:"of-breadth-flat",style:{width:Vt(p.flat,p.total)+"%"}}),(0,v.createElement)("span",{className:"of-breadth-down",style:{width:Vt(p.down,p.total)+"%"}})),(0,v.createElement)("span",{className:"of-down"},String(p.down||0))):null),(0,v.createElement)(er,{boards:g,activeCode:n?n.code:null,onSelect:m,t:e}),(0,v.createElement)("div",{className:"of-heat-legend"},(0,v.createElement)("span",null,"-5%"),(0,v.createElement)("span",{className:"of-legend-ramp"}),(0,v.createElement)("span",null,"+5%"),(0,v.createElement)("span",{style:{flex:1}}),(0,v.createElement)("span",null,e("market.heatmapHint"))),(0,v.createElement)(rr,{sector:n,loading:i,onClose:y,t:e})),(0,v.createElement)("div",{className:"of-rail"},(0,v.createElement)("div",{className:"of-card of-fade-in"},(0,v.createElement)(tr,{movers:t.movers,t:e})),(0,v.createElement)("div",{className:"of-card of-fade-in"},(0,v.createElement)(or,{news:t.news,t:e}))))))}function Vt(e,t){let o=Number(e)||0,a=Number(t)||0;return a?Math.round(o/a*100):0}function va({t:e}){return(0,v.createElement)("div",{"aria-label":e("loading"),"aria-busy":!0},(0,v.createElement)("div",{className:"of-grid of-grid-quotes"},Array.from({length:11},(t,o)=>(0,v.createElement)("div",{key:o,className:"of-quote"},(0,v.createElement)($,{height:10,width:"56%"}),(0,v.createElement)($,{height:20,width:"76%",style:{marginTop:10}}),(0,v.createElement)($,{height:10,width:"44%",style:{marginTop:8}})))),(0,v.createElement)("div",{className:"of-grid of-grid-main",style:{marginTop:14}},(0,v.createElement)("div",{className:"of-card of-pad"},(0,v.createElement)($,{height:400,radius:12})),(0,v.createElement)("div",{className:"of-card of-pad"},(0,v.createElement)(Et,{lines:8}))))}var L=require("react"),wa="/dsh-openfin/lens/index.html",ka=12e3;function Na(e){let t=String(e).trim();if(t.startsWith("#")){let r=t.slice(1),n=r.length===3?r.split("").map(i=>i+i).join(""):r.slice(0,6),s=Number.parseInt(n,16);return!Number.isFinite(s)||n.length!==6?null:[s>>16&255,s>>8&255,s&255]}let o=/^rgba?\(([^)]+)\)$/i.exec(t);if(!o)return null;let a=o[1].split(/[, /]+/).filter(Boolean).slice(0,3).map(Number);return a.length!==3||a.some(r=>!Number.isFinite(r))?null:a}function Jt(){try{let e=getComputedStyle(document.documentElement),t=Na(e.getPropertyValue("--dsw-alias-bg-base"));if(t!==null){let[a,r,n]=t.map(i=>i/255);return .2126*a+.7152*r+.0722*n<.42?"nexus":"daylight"}let o=String(document.documentElement.getAttribute("data-theme")??"");if(/dark/i.test(o))return"nexus"}catch{}try{if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"nexus"}catch{}return"daylight"}function nr(e){return`${wa}?embed=1&theme=${e}`}function ir({t:e,active:t=!0}){let[o,a]=(0,L.useState)(()=>nr(Jt())),[r,n]=(0,L.useState)(!1),[s,i]=(0,L.useState)(!1),f=(0,L.useRef)(null),d=(0,L.useRef)(0),y=(0,L.useCallback)(()=>{clearTimeout(d.current),i(!1),d.current=setTimeout(()=>i(!0),ka)},[]),m=(0,L.useCallback)(()=>{n(!1),a(nr(Jt())),y()},[y]);(0,L.useEffect)(()=>(y(),()=>clearTimeout(d.current)),[y]),(0,L.useEffect)(()=>{let g=p=>{let w=f.current;if(!w||p.source!==w.contentWindow)return;let N=p.data;!N||N.type!=="dsh-lens-ready"||(n(!0),i(!1),clearTimeout(d.current))};return window.addEventListener("message",g),()=>window.removeEventListener("message",g)},[]),(0,L.useEffect)(()=>{if(!t)return;let g=document.documentElement,p=document.body,w=()=>{let b=f.current;if(!(!b||!b.contentWindow))try{b.contentWindow.postMessage({type:"dsh-theme",theme:Jt()},"*")}catch{}},N=new MutationObserver(w);N.observe(g,{attributes:!0,attributeFilter:["style","class","data-theme"]}),p&&N.observe(p,{attributes:!0,attributeFilter:["style","class","data-theme"]});let S=null;try{S=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,S?.addEventListener?.("change",w)}catch{S=null}return w(),()=>{N.disconnect(),S?.removeEventListener?.("change",w)}},[t]);let k=(0,L.useCallback)(g=>{g.preventDefault();let p=f.current&&f.current.getAttribute("src")||o;window.open(p,"_blank","noopener,noreferrer")},[o]);return(0,L.createElement)("div",{className:"of-terminal"},(0,L.createElement)("div",{className:"of-terminal-bar"},(0,L.createElement)("span",{className:"of-terminal-title"},e("terminal.title")),(0,L.createElement)("span",{className:"of-terminal-hint"},e("terminal.hint")),(0,L.createElement)("span",{style:{flex:"1 1 auto"}}),(0,L.createElement)("button",{type:"button",className:"of-icon-btn",title:e("terminal.reload"),"aria-label":e("terminal.reload"),onClick:m},(0,L.createElement)("span",{style:{fontSize:13,lineHeight:1}},"⟳")),(0,L.createElement)("button",{type:"button",className:"of-icon-btn",title:e("terminal.openExternal"),"aria-label":e("terminal.openExternal"),onClick:k},(0,L.createElement)("span",{style:{fontSize:12,lineHeight:1}},"↗"))),(0,L.createElement)("iframe",{ref:f,className:"of-terminal-frame",src:o,title:e("terminal.frameTitle"),allow:"clipboard-write; fullscreen"}),r?null:(0,L.createElement)("div",{className:"of-terminal-veil","aria-live":"polite"},(0,L.createElement)("div",{className:"of-terminal-veil-card"},(0,L.createElement)("div",{className:"of-terminal-veil-title"},e("terminal.loading")),s?(0,L.createElement)("div",{className:"of-terminal-veil-hint"},e("terminal.slow")):(0,L.createElement)("div",{className:"of-terminal-veil-hint"},e("terminal.hint")))))}var F=require("react");var ke=require("react");var it=require("react");function Wt({children:e,tone:t}){return(0,it.createElement)("span",{className:"of-chip","data-tone":t},e)}function zt({children:e}){return(0,it.createElement)("span",{className:"of-tag"},e)}function Mt({value:e,label:t}){let o=Math.max(1,Math.min(4,Number(e)||1));return(0,it.createElement)("span",{className:"of-dots",title:t,"aria-label":t},[0,1,2,3].map(a=>(0,it.createElement)("span",{key:a,className:"of-dot"+(a<o?" of-dot-on":"")})))}function sr(e){let t=e.t,o=e.article||{},a=typeof e.index=="number"?e.index:0,r=Number(o.readMinutes),n=Number(o.difficulty);return(0,ke.createElement)("button",{type:"button",className:"of-acard of-stagger",style:{"--i":String(Math.min(a,6))},onClick:()=>e.onOpen(o.id)},(0,ke.createElement)("span",{className:"of-acard-title"},o.title||o.id),o.dek?(0,ke.createElement)("span",{className:"of-acard-dek"},o.dek):null,(0,ke.createElement)("span",{className:"of-acard-meta"},o.tag?(0,ke.createElement)(zt,null,o.tag):null,r>0?(0,ke.createElement)("span",{className:"of-meta"},t("academy.readMinutes",{n:r})):null,n>0?(0,ke.createElement)(Mt,{value:n,label:t("academy.difficulty",{n})}):null))}var Zt=require("react");function lr(e){let t=Array.isArray(e.sections)?e.sections:[],o=e.active,a=e.onSelect;return t.length===0?null:(0,Zt.createElement)("div",{className:"of-filters",role:"group","aria-label":e.label||void 0},t.map(r=>(0,Zt.createElement)("button",{key:r.id,type:"button",className:r.id===o?"of-filter of-filter-active":"of-filter","aria-pressed":r.id===o,onClick:()=>a(r.id)},r.label)))}var st=require("react");function Tt(e){let t=typeof e.value=="string"?e.value:"",o=e.placeholder||"",a=e.onChange;return(0,st.createElement)("div",{className:"of-search"},(0,st.createElement)("span",{className:"of-search-icon","aria-hidden":"true"},(0,st.createElement)(q,{name:"search",size:14})),(0,st.createElement)("input",{className:"of-search-input",type:"search",value:t,placeholder:o,"aria-label":o,autoComplete:"off",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,onChange:r=>a(r.target.value),onKeyDown:r=>{r.key==="Escape"&&t&&(r.preventDefault(),a(""))}}))}var Lt="all",Sa=[0,1,2,3,4,5];function Aa(e){let t=[e.title,e.dek,e.tag,e.sectionLabel,e.id];return Array.isArray(e.tags)&&t.push(e.tags.join(" ")),t.filter(Boolean).join(" ").toLowerCase()}function cr(e){let t=e.t,o=e.onOpenArticle,{loading:a,data:r,error:n,reload:s}=Ie(S=>uo(S),[]),[i,f]=(0,F.useState)(""),[d,y]=(0,F.useState)(Lt),m=(0,F.useRef)(null),k=r&&Array.isArray(r.articles)?r.articles:[],g=r&&Array.isArray(r.sections)?r.sections:[],p=g.some(S=>S.id===d)?d:Lt;(0,F.useEffect)(()=>{let S=m.current,b=S&&typeof S.closest=="function"?S.closest(".of-page"):null;b&&(b.scrollTop=0)},[]);let w=(0,F.useMemo)(()=>{let S=i.trim().toLowerCase();return k.filter(b=>p!==Lt&&b.section!==p?!1:S?Aa(b).includes(S):!0)},[k,p,i]),N=i.trim()!==""||p!==Lt;return(0,F.createElement)("div",{className:"of-academy of-fade-in",ref:m},(0,F.createElement)("div",{className:"of-toolbar"},(0,F.createElement)(Tt,{value:i,onChange:f,placeholder:t("academy.search")})),g.length>0?(0,F.createElement)(lr,{sections:g,active:p,onSelect:y,label:t("academy.title")}):null,a?(0,F.createElement)("div",{className:"of-cards","aria-busy":"true","aria-label":t("a11y.loading")},Sa.map(S=>(0,F.createElement)($,{key:S,height:118,radius:14}))):n?(0,F.createElement)(pe,{title:t("error.title"),body:n,retryLabel:t("retry"),onRetry:s}):w.length===0?(0,F.createElement)(fe,{title:t(N?"academy.searchEmpty":"academy.empty"),icon:(0,F.createElement)(q,{name:"search",size:20})}):(0,F.createElement)("div",{className:"of-cards"},w.map((S,b)=>(0,F.createElement)(sr,{key:S.id,t,article:S,index:b,onOpen:o}))))}var A=require("react");var ct=require("react");var P=require("react"),dr=/^(#{2,3})[ \t]+(.+?)[ \t]*#*[ \t]*$/,lt=/^([ \t]*)[-*+][ \t]+(.*)$/,Ot=/^([ \t]*)(\d{1,3})[.)][ \t]+(.*)$/,to=/^[ \t]*>[ \t]?(.*)$/,fr=/^[ \t]*\|/,pr=/^[ \t]*-(?:[ \t]*-){2,}[ \t]*$/,Ca=/^:?-{2,}:?$/,Ea=/^[|\s:-]+$/,za=/^(https?:|mailto:)/i;function De(e,t){let o=String(t);if(!o)return;let a=e[e.length-1];a&&a.type==="text"?a.value+=o:e.push({type:"text",value:o})}function me(e,t=0){let o=String(e??"");if(!o)return[];if(t>4)return[{type:"text",value:o}];let a=/!\[(?<imageAlt>[^\]]*)\]\((?<imageSrc>[^)\s]*)\)|\*\*(?<strong>[\s\S]+?)\*\*|\*(?<em>[^\s*\n](?:[^*\n]*[^\s*])?)\*|`(?<code>[^`\n]+)`|\[\[(?<termId>[^\]|\n]+)\|(?<termText>[^\]\n]+)\]\]|\[(?<linkText>[^\]\n]+)\]\((?<href>[^)\s]+)\)/g,r=[],n=0,s;for(;s=a.exec(o);){let i=s.groups||{};if(s.index>n&&De(r,o.slice(n,s.index)),n=a.lastIndex,i.imageAlt!==void 0)De(r,i.imageAlt);else if(i.strong!==void 0){let f=me(i.strong,t+1);f.length?r.push({type:"strong",children:f}):De(r,s[0])}else if(i.em!==void 0){let f=s.index>0?o[s.index-1]:"";if(/[0-9A-Za-z]/.test(f)){De(r,s[0]);continue}let d=me(i.em,t+1);d.length?r.push({type:"em",children:d}):De(r,s[0])}else if(i.code!==void 0)r.push({type:"code",value:i.code});else if(i.termId!==void 0)r.push({type:"term",id:i.termId.trim(),text:i.termText});else if(i.linkText!==void 0){let f=i.href;if(za.test(f)){let d=me(i.linkText,t+1);d.length&&r.push({type:"link",href:f,children:d})}else De(r,i.linkText)}}return n<o.length&&De(r,o.slice(n)),r}function eo(e){let t=String(e).trim();t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1));let o=[],a="",r=!1,n=!1;for(let s=0;s<t.length;s++){let i=t[s];if(i==="\\"&&t[s+1]==="|"){a+="|",s++;continue}if(!n&&i==="`"){n=!n,a+=i;continue}if(!n&&i==="["&&t[s+1]==="["){r=!0,a+="[[",s++;continue}if(r&&i==="]"&&t[s+1]==="]"){r=!1,a+="]]",s++;continue}if(i==="|"&&!r&&!n){o.push(a.trim()),a="";continue}a+=i}return o.push(a.trim()),o}function ur(e){let t=String(e).trim();if(!t.includes("|")||!t.includes("-")||!Ea.test(t))return!1;let o=eo(t);return o.length>0&&o.every(a=>Ca.test(a))}function mr(e,t){return fr.test(e[t])&&t+1<e.length&&ur(e[t+1])}function oo(e,t){let o=e[t];if(!o||!o.trim())return!1;let a=o.trim();return!!(dr.test(a)||to.test(o)||lt.test(o)||Ot.test(o)||pr.test(o)||mr(e,t))}function Ma(e,t){let o=eo(e[t]),a=[],r=t+2;for(;r<e.length&&fr.test(e[r])&&e[r].trim()&&!ur(e[r]);)a.push(eo(e[r])),r++;let n=o.length,s=i=>{let f=i.slice(0,n);for(;f.length<n;)f.push("");return f};return{block:{type:"table",header:o.map(i=>me(i)),rows:a.map(i=>s(i).map(f=>me(f)))},next:r}}function Ta(e,t){let o=lt.exec(e[t])||Ot.exec(e[t]),a=!lt.test(e[t]),r=o[1].length,n=[],s=t;for(;s<e.length;){let i=e[s];if(!i.trim())break;let f=lt.exec(i),d=Ot.exec(i);if(f&&!a&&f[1].length<=r){n.push(f[2].trim()),s++;continue}if(d&&a&&d[1].length<=r){n.push(d[3].trim()),s++;continue}if(f||d)break;if(n.length&&!oo(e,s)){n[n.length-1]=`${n[n.length-1]} ${i.trim()}`,s++;continue}break}return{block:{type:"list",ordered:a,items:n.map(i=>me(i))},next:s}}function La(e,t){let o=[],a=[],r=t;for(;r<e.length;){let n=to.exec(e[r]);if(n){let s=n[1].trim();s?a.push(s):a.length&&(o.push(a.join(" ")),a=[]),r++;continue}if(e[r].trim()&&a.length&&!oo(e,r)){a.push(e[r].trim()),r++;continue}break}return a.length&&o.push(a.join(" ")),{block:{type:"blockquote",paragraphs:o.map(n=>me(n))},next:r}}function Oa(e){let o=String(e??"").replace(/\r\n?/g,`
`).split(`
`),a=[],r=0;for(;r<o.length;){let n=o[r];if(!n.trim()){r++;continue}let s=dr.exec(n.trim());if(s){a.push({type:"heading",level:s[1].length,children:me(s[2].trim())}),r++;continue}if(mr(o,r)){let{block:f,next:d}=Ma(o,r);a.push(f),r=d;continue}if(to.test(n)){let{block:f,next:d}=La(o,r);a.push(f),r=d;continue}if(pr.test(n)){a.push({type:"hr"}),r++;continue}if(lt.test(n)||Ot.test(n)){let{block:f,next:d}=Ta(o,r);a.push(f),r=d;continue}let i=[];for(;r<o.length&&o[r].trim()&&!oo(o,r);)i.push(o[r].trim()),r++;i.length||(i.push(n.trim()),r++),a.push({type:"paragraph",children:me(i.join(" "))})}return a}function ue(e,t,o){return e.map((a,r)=>{let n=`${o}-${r}`;switch(a.type){case"strong":return(0,P.createElement)("strong",{key:n},...ue(a.children,t,n));case"em":return(0,P.createElement)("em",{key:n,className:"of-md-em"},...ue(a.children,t,n));case"code":return(0,P.createElement)("code",{key:n,className:"of-md-code"},a.value);case"term":return(0,P.createElement)("button",{key:n,className:"of-term-ref",type:"button","data-term":a.id,onClick:()=>t&&t(a.id)},a.text);case"link":return(0,P.createElement)("a",{key:n,className:"of-md-link",href:a.href,target:"_blank",rel:"noreferrer"},...ue(a.children,t,n));default:return a.value!=null?String(a.value):""}})}function Ha(e,{onTerm:t}={}){return e.map((o,a)=>{let r=`md-${a}`;switch(o.type){case"heading":{let n=o.level===3?3:2;return(0,P.createElement)(n===3?"h3":"h2",{key:r,className:n===3?"of-md-h3":"of-md-h2"},...ue(o.children,t,r))}case"paragraph":return(0,P.createElement)("p",{key:r,className:"of-md-p"},...ue(o.children,t,r));case"hr":return(0,P.createElement)("hr",{key:r,className:"of-md-hr"});case"list":{let n=!!o.ordered;return(0,P.createElement)(n?"ol":"ul",{key:r,className:n?"of-md-ol":"of-md-ul"},...o.items.map((s,i)=>{let f=`${r}-${i}`;return(0,P.createElement)("li",{key:f,className:"of-md-li"},...ue(s,t,f))}))}case"blockquote":return(0,P.createElement)("blockquote",{key:r,className:"of-md-quote"},...o.paragraphs.map((n,s)=>{let i=`${r}-${s}`;return(0,P.createElement)("p",{key:i,className:"of-md-p"},...ue(n,t,i))}));case"table":return(0,P.createElement)("div",{key:r,className:"of-md-table-wrap"},(0,P.createElement)("table",{className:"of-md-table"},(0,P.createElement)("thead",null,(0,P.createElement)("tr",null,...o.header.map((n,s)=>{let i=`${r}-h${s}`;return(0,P.createElement)("th",{key:i,className:"of-md-th",scope:"col"},...ue(n,t,i))}))),(0,P.createElement)("tbody",null,...o.rows.map((n,s)=>(0,P.createElement)("tr",{key:`${r}-r${s}`},...n.map((i,f)=>{let d=`${r}-r${s}c${f}`;return(0,P.createElement)("td",{key:d,className:"of-md-td"},...ue(i,t,d))}))))));default:return(0,P.createElement)("p",{key:r,className:"of-md-p"},String(o&&o.text!=null?o.text:""))}})}function hr(e,{onTerm:t}={}){return Ha(Oa(e),{onTerm:t})}function gr(e){let t=e.body,o=e.onTerm,a=(0,ct.useMemo)(()=>{if(typeof t!="string"||t.trim()==="")return null;try{let r=hr(t,{onTerm:o});return Array.isArray(r)&&r.length>0?r:null}catch{return[(0,ct.createElement)("p",{key:"of-md-fallback",className:"of-md-p"},t)]}},[t,o]);return a?(0,ct.createElement)("div",{className:"of-article-body"},a):null}var _=require("react");function Qe(e){return e.text?(0,_.createElement)("div",null,(0,_.createElement)("div",{className:"of-gcard-label"},e.label),(0,_.createElement)("div",{className:"of-gcard-text"},e.text)):null}function Ht(e){let t=e.t,o=e.term||{};return(0,_.createElement)("div",null,(0,_.createElement)("div",{className:"of-daily-term"},o.term||o.id),o.alias?(0,_.createElement)("div",{className:"of-gcard-alias"},o.alias):null,o.one?(0,_.createElement)("p",{className:"of-daily-one"},o.one):null,(0,_.createElement)(Qe,{label:t("glossary.metaphor"),text:o.metaphor}),(0,_.createElement)(Qe,{label:t("glossary.number"),text:o.number}),(0,_.createElement)(Qe,{label:t("glossary.pit"),text:o.pit}))}function br(e){let t=e.t,o=e.term||{},a=!!e.open,r=typeof e.index=="number"?e.index:0,n="of-gloss-"+String(o.id||r),s=()=>e.onToggle();return(0,_.createElement)("div",{className:"of-gcard of-stagger",style:{"--i":String(Math.min(r,10))},"data-open":a?"true":"false",role:"button",tabIndex:0,"aria-expanded":a,"aria-controls":n,onClick:s,onKeyDown:i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),s())}},(0,_.createElement)("div",{className:"of-gcard-term"},(0,_.createElement)("span",null,o.term||o.id),o.alias?(0,_.createElement)("span",{className:"of-gcard-alias"},o.alias):null),o.one?(0,_.createElement)("div",{className:"of-gcard-one"},o.one):null,(0,_.createElement)("div",{className:"of-gcard-detail"},(0,_.createElement)("div",{className:"of-gcard-detail-inner",id:n,"aria-hidden":a?"false":"true"},(0,_.createElement)(Qe,{label:t("glossary.metaphor"),text:o.metaphor}),(0,_.createElement)(Qe,{label:t("glossary.number"),text:o.number}),(0,_.createElement)(Qe,{label:t("glossary.pit"),text:o.pit}))))}function Ia(e){return(0,A.createElement)("div",{"aria-busy":"true","aria-label":e.t("a11y.loading")},(0,A.createElement)($,{height:26,width:"72%",radius:8}),(0,A.createElement)($,{height:13,width:"92%",style:{marginTop:16}}),(0,A.createElement)($,{height:13,width:"64%",style:{marginTop:8}}),(0,A.createElement)("div",{className:"of-section"},(0,A.createElement)(Et,{lines:7,gap:11})))}function Ra(e){let t=e.t,o=e.termId,{loading:a,data:r,error:n,reload:s}=Ie(y=>mt(y),[]),i=(0,A.useRef)(null);(0,A.useEffect)(()=>{let y=i.current;if(!y||typeof y.scrollIntoView!="function")return;let m=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;y.scrollIntoView({block:"nearest",behavior:m?"auto":"smooth"})},[o]);let d=(r&&Array.isArray(r.terms)?r.terms:[]).find(y=>y.id===o)||null;return(0,A.createElement)("div",{className:"of-section",ref:i,"aria-live":"polite"},(0,A.createElement)("div",{className:"of-section-head"},(0,A.createElement)("h2",{className:"of-section-title"},t("glossary.title"))),a?(0,A.createElement)("div",{className:"of-gloss-cards"},(0,A.createElement)($,{height:92,radius:12})):n?(0,A.createElement)(pe,{title:t("error.title"),body:n,retryLabel:t("retry"),onRetry:s}):d?(0,A.createElement)("div",{className:"of-daily"},(0,A.createElement)(Ht,{t,term:d})):(0,A.createElement)(fe,{title:t("glossary.empty")}))}function xr(e){let t=e.t,o=e.id,a=e.onBack,r=e.onOpenArticle,{data:n,error:s,reload:i}=Ie(C=>mo(o,C),[o]),[f,d]=(0,A.useState)(null),y=(0,A.useRef)(null),m=n&&n.id===o?n:null,k=(0,A.useCallback)(C=>{d(I=>I===C?null:C)},[]);(0,A.useEffect)(()=>{let C=y.current,I=C&&typeof C.closest=="function"?C.closest(".of-page"):null;I&&(I.scrollTop=0)},[o]),(0,A.useEffect)(()=>{d(null)},[o]);let g=m?"ready":s?"error":"loading",p=m?Number(m.readMinutes):0,w=m?Number(m.difficulty):0,N=m?m.dataAsOfActual||m.dataAsOf:null,S=m&&Array.isArray(m.points)?m.points:[],b=m&&Array.isArray(m.related)?m.related:[];return(0,A.createElement)("div",{className:"of-article",ref:y},(0,A.createElement)("button",{type:"button",className:"of-article-back",onClick:a},(0,A.createElement)(q,{name:"back",size:13}),(0,A.createElement)("span",null,t("academy.back"))),(0,A.createElement)("div",{key:o+":"+g,className:"of-fade-in"},m?(0,A.createElement)("div",null,(0,A.createElement)("h1",{className:"of-article-title"},m.title||o),m.dek?(0,A.createElement)("p",{className:"of-article-dek"},m.dek):null,(0,A.createElement)("div",{className:"of-article-meta"},m.tag?(0,A.createElement)(zt,null,m.tag):null,p>0?(0,A.createElement)("span",{className:"of-meta"},t("academy.readMinutes",{n:p})):null,w>0?(0,A.createElement)(Mt,{value:w,label:t("academy.difficulty",{n:w})}):null,N?(0,A.createElement)("span",{className:"of-meta"},t("academy.dataAsOf",{date:N})):null),S.length>0?(0,A.createElement)("div",{className:"of-section"},(0,A.createElement)("div",{className:"of-section-head"},(0,A.createElement)("h2",{className:"of-section-title"},t("academy.points"))),(0,A.createElement)("div",{className:"of-points"},S.map((C,I)=>(0,A.createElement)("div",{key:I,className:"of-point"},C)))):null,(0,A.createElement)(gr,{body:m.body,onTerm:k}),f?(0,A.createElement)(Ra,{key:"term-peek",t,termId:f}):null,b.length>0?(0,A.createElement)("div",{className:"of-related"},(0,A.createElement)("div",{className:"of-section-head"},(0,A.createElement)("h2",{className:"of-section-title"},t("academy.related"))),b.map((C,I)=>{let G=typeof C=="string"?{id:C,title:C}:C||{},ne=G.kind==="term";return(0,A.createElement)("button",{key:G.id||I,type:"button",className:"of-related-link",onClick:()=>{ne?d(Ve=>Ve===G.id?null:G.id):r(G.id)}},G.title||G.id)})):null):s?(0,A.createElement)(pe,{title:t("error.title"),body:s,retryLabel:t("retry"),onRetry:i}):(0,A.createElement)(Ia,{t})))}var T=require("react");var Da=[0,1,2,3,4,5,6,7];function yr(e,t){let o=e.find(a=>a.id===t);return o?o.label:""}function Pa(e){let t=e.t,o=e.daily,a=yr(e.categories,o.cat);return(0,T.createElement)("section",{className:"of-daily of-fade-in","aria-label":t("glossary.daily")},(0,T.createElement)("div",{style:{flex:"1 1 auto",minWidth:0}},(0,T.createElement)(Ht,{t,term:o})),(0,T.createElement)("div",{className:"of-filters"},(0,T.createElement)(Wt,{tone:"brand"},t("glossary.daily")),a?(0,T.createElement)(Wt,null,a):null))}function vr(e){let t=e.t,{loading:o,data:a,error:r,reload:n}=Ie(b=>mt(b),[]),[s,i]=(0,T.useState)(""),[f,d]=(0,T.useState)(null),y=(0,T.useRef)(null),m=a&&Array.isArray(a.terms)?a.terms:[],k=a&&Array.isArray(a.categories)?a.categories:[],g=a&&a.daily?a.daily:null,p=s.trim().toLowerCase();(0,T.useEffect)(()=>{let b=y.current,C=b&&typeof b.closest=="function"?b.closest(".of-page"):null;C&&(C.scrollTop=0)},[]);let w=(0,T.useMemo)(()=>p?m.filter(b=>[b.term,b.alias,b.one,b.cat,yr(k,b.cat)].filter(Boolean).join(" ").toLowerCase().includes(p)):m,[m,k,p]),N=(0,T.useMemo)(()=>p||!g?w:w.filter(b=>b.id!==g.id),[w,g,p]),S=[];return o?(S.push((0,T.createElement)($,{key:"daily-skeleton",height:122,radius:14})),S.push((0,T.createElement)("div",{key:"term-skeleton",className:"of-gloss-cards","aria-busy":"true","aria-label":t("a11y.loading")},Da.map(b=>(0,T.createElement)($,{key:b,height:76,radius:12}))))):r?S.push((0,T.createElement)(pe,{key:"error",title:t("error.title"),body:r,retryLabel:t("retry"),onRetry:n})):(!p&&g&&S.push((0,T.createElement)(Pa,{key:"daily",t,daily:g,categories:k})),N.length>0?S.push((0,T.createElement)("div",{key:"terms"},(0,T.createElement)("div",{className:"of-section-head"},(0,T.createElement)("h2",{className:"of-section-title"},t("glossary.terms"))),(0,T.createElement)("div",{className:"of-gloss-cards"},N.map((b,C)=>(0,T.createElement)(br,{key:b.id,t,term:b,index:C,open:f===b.id,onToggle:()=>d(I=>I===b.id?null:b.id)}))))):S.push((0,T.createElement)(fe,{key:"empty",title:t(p?"glossary.empty":"empty"),icon:(0,T.createElement)(q,{name:"search",size:20})}))),(0,T.createElement)("div",{className:"of-gloss of-fade-in",ref:y},(0,T.createElement)("div",{className:"of-toolbar"},(0,T.createElement)(Tt,{value:s,onChange:i,placeholder:t("glossary.search")})),...S)}var Fa="dsh-openfin",_a=["slots","locale"],dt="dsh-openfin",ro="dsh-openfin",ao="dsh-openfin:tab";function wr(){try{let e=window.localStorage.getItem(ao);if(e==="terminal"||e==="market"||e==="academy"||e==="glossary")return e}catch{}return"terminal"}function ja(e){try{window.localStorage.setItem(ao,e)}catch{}}function Ba(e){let[t,o]=(0,x.useState)({snapshot:null,loading:!0,error:null}),[a,r]=(0,x.useState)(0),n=(0,x.useCallback)(()=>r(s=>s+1),[]);return(0,x.useEffect)(()=>{if(!e)return;let s=typeof document>"u"?null:document,i=new AbortController,f=!0,d=0,y=0,m=p=>{clearTimeout(d),d=setTimeout(k,Math.max(1e4,Number(p)||3e4))},k=async()=>{if(clearTimeout(d),d=0,!(s!==null&&s.hidden))try{let p=await fo(i.signal);if(!f)return;y=0,o({snapshot:p,loading:!1,error:null}),m(p&&p.refreshMs)}catch(p){if(!f||p&&p.name==="AbortError")return;y+=1,o(w=>({snapshot:w.snapshot,loading:!1,error:p&&p.message||String(p)})),m(Math.min(3e4*2**(y-1),5*6e4))}},g=()=>{if(s!==null){if(s.hidden){clearTimeout(d),d=0;return}d===0&&k()}};return s?.addEventListener("visibilitychange",g),o(p=>({snapshot:p.snapshot,loading:!0,error:null})),(s===null||!s.hidden)&&k(),()=>{f=!1,i.abort(),clearTimeout(d),s?.removeEventListener("visibilitychange",g)}},[e,a]),{...t,refresh:n}}function qa(e,t){if(typeof t!="string"||t==="")return!1;let o=t.split("+").map(f=>f.trim()).filter(Boolean);if(o.length===0)return!1;let a=o[o.length-1].toLowerCase(),r=new Set(o.slice(0,-1).map(f=>f.toLowerCase())),n=r.has("commandorcontrol")||r.has("control")||r.has("ctrl")||r.has("command")||r.has("cmd"),s=r.has("shift"),i=r.has("alt")||r.has("option");return e.ctrlKey!==n&&!(r.has("commandorcontrol")&&e.metaKey)||e.shiftKey!==s||e.altKey!==i?!1:a==="space"?e.code==="Space"||e.key===" ":e.key.toLowerCase()===a}function Ua({t:e,onOpenDashboard:t}){let[o,a]=(0,x.useState)(rt),[r,n]=(0,x.useState)(!1),[s,i]=(0,x.useState)(null),[f,d]=(0,x.useState)(!1),y=(0,x.useRef)(!1),m=(0,x.useCallback)(w=>{y.current=w,d(w),He({action:"panic",hidden:w}).catch(()=>{})},[]);(0,x.useEffect)(()=>Lo(a),[]),(0,x.useEffect)(()=>Ro(()=>n(!0)),[]),(0,x.useEffect)(()=>{if(!o.panicEnabled)return;let w=N=>{qa(N,o.panicShortcut)&&(N.preventDefault(),N.stopPropagation(),m(!y.current))};return window.addEventListener("keydown",w,!0),()=>window.removeEventListener("keydown",w,!0)},[o.panicEnabled,o.panicShortcut,m]),(0,x.useEffect)(()=>{!o.inline&&f&&m(!1)},[o.inline,f,m]);let k=(0,x.useCallback)(w=>{let N=Kt(w);if(a(N),w&&w.desktop!==void 0){let S=w.desktop===!0;Ho(S).then(b=>{if(b&&b.config&&b.config.desktop===S)return;let C=Kt({desktop:!S});a(C),Gt(C)})}else Gt(N)},[]),g=(0,x.useCallback)(()=>n(!1),[]),p=(0,x.useCallback)(()=>{ht().then(i,()=>i(null))},[]);return(0,x.useEffect)(()=>{if(!o.desktop&&!r)return;p();let w=setInterval(()=>{typeof document<"u"&&document.hidden||o.desktop&&p()},15e3);return()=>clearInterval(w)},[o.desktop,r,p]),!o.inline&&!r?null:(0,x.createElement)("div",{className:"of-hud-layer"},o.inline?(0,x.createElement)(Xo,{t:e,config:o,onChange:k,onConfigure:()=>n(!0),onOpenDashboard:t,hidden:f,onPanic:()=>m(!0)}):null,r?(0,x.createElement)(Yo,{t:e,config:o,status:s,onChange:k,onRefreshStatus:p,onClose:g,onPanicNow:()=>{m(!0),n(!1)}}):null)}function $a({t:e}){let[t,o]=(0,x.useState)(wr),[a,r]=(0,x.useState)(null),[n,s]=(0,x.useState)(()=>wr()==="terminal"),i=Ba(t!=="terminal"),f=e("meta.direction")==="intl"?"intl":"cn",d=(0,x.useCallback)(k=>{r(null),o(k),ja(k),k==="terminal"&&s(!0)},[]);(0,x.useEffect)(()=>{let k=g=>{let p=g&&g.detail;(p==="terminal"||p==="market"||p==="academy"||p==="glossary")&&d(p)};return window.addEventListener("dsh-openfin:open-tab",k),()=>window.removeEventListener("dsh-openfin:open-tab",k)},[d]);let y=(0,x.useCallback)(k=>{r(k),o("academy")},[]),m=i.snapshot&&i.snapshot.updatedAt;return(0,x.createElement)("div",{className:"of-page","data-direction":f,"data-view":t},(0,x.createElement)("div",{className:"of-inner"},(0,x.createElement)("header",{className:"of-head"},(0,x.createElement)("div",{className:"of-mark"},(0,x.createElement)(ve,{size:23})),(0,x.createElement)("div",{className:"of-titles"},(0,x.createElement)("h1",{className:"of-title"},e("title")),(0,x.createElement)("div",{className:"of-sub"},e("subtitle"))),(0,x.createElement)("div",{className:"of-head-actions"},(0,x.createElement)(Qo,{items:[{id:"terminal",label:e("tab.terminal")},{id:"market",label:e("tab.market")},{id:"academy",label:e("tab.academy")},{id:"glossary",label:e("tab.glossary")}],value:t,onChange:d,ariaLabel:e("title")}),(0,x.createElement)("button",{type:"button",className:"of-icon-btn",title:e("hud.settings"),"aria-label":e("hud.settings"),onClick:()=>Io()},(0,x.createElement)(q,{name:"float",size:15})),t==="market"?(0,x.createElement)(Vo,{label:e("refresh"),busy:i.loading,onClick:i.refresh}):null)),(0,x.createElement)("main",{id:"of-panel-"+t,role:"tabpanel"},n?(0,x.createElement)("div",{className:"of-terminal-holder","data-active":t==="terminal"?"true":"false"},(0,x.createElement)(ir,{t:e,active:t==="terminal"})):null,t==="terminal"?null:t==="market"?(0,x.createElement)(ar,{t:e,snapshot:i.snapshot,loading:i.loading,error:i.error,onRetry:i.refresh}):t==="academy"?a?(0,x.createElement)(xr,{t:e,id:a,onBack:()=>r(null),onOpenArticle:y}):(0,x.createElement)(cr,{t:e,onOpenArticle:y}):(0,x.createElement)(vr,{t:e})),t==="terminal"?null:(0,x.createElement)("footer",{className:"of-foot"},(0,x.createElement)("span",{className:"of-live-dot","data-stale":i.snapshot&&i.snapshot.stale?"true":"false"}),(0,x.createElement)("span",{className:"of-foot-meta"},e("market.updated")+" "+(m?new Date(m).toLocaleTimeString():"—")),i.snapshot&&i.snapshot.stale?(0,x.createElement)("span",{className:"of-badge"},e("stale")):null,(0,x.createElement)("span",{style:{flex:1}}),(0,x.createElement)("a",{href:"https://github.com/5777-wq/openfinlens",target:"_blank",rel:"noreferrer noopener"},"OpenFinLens"),(0,x.createElement)("span",null,"·"),(0,x.createElement)("a",{href:"https://github.com/5777-wq/openfin-academy",target:"_blank",rel:"noreferrer noopener"},"OpenFin Academy"),(0,x.createElement)("span",null,"·"),(0,x.createElement)("span",null,e("market.disclaimer")))))}function Ka(e){e.effect(()=>e.locale.register(dt,{zh:yo,en:xo}),"dsh-openfin: dictionaries");let t=e.locale.bind(dt),o=(r,n)=>{let s=t(r);return typeof s!="string"?r:n===void 0?s:s.replace(/\{(\w+)\}/g,(i,f)=>n[f]===void 0||n[f]===null?i:String(n[f]))};e.effect(()=>{let r=document.createElement("style");return r.setAttribute("data-dsh-openfin",""),r.textContent=bo+vo,document.head.appendChild(r),()=>{r.remove()}},"dsh-openfin: stylesheet"),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ro,order:2,label:()=>o("nav"),locale:dt,inject:()=>({t:o})},r=>(0,x.createElement)(ve,{size:r&&r.size||16}))),e.slots.inject("main",()=>e.slots.register({name:"main",key:ro,locale:dt,inject:()=>({t:o})},r=>(0,x.createElement)($a,{t:r&&r.t||o})));let a=e.get?e.get("layout"):void 0;e.slots.inject("shell.overlay",()=>e.slots.register({name:"shell.overlay",id:"dsh-openfin-hud",order:60,label:()=>o("hud.title"),locale:dt,inject:()=>({t:o})},r=>(0,x.createElement)(Ua,{t:r&&r.t||o,onOpenDashboard:()=>{a&&typeof a.selectPanel=="function"&&a.selectPanel(ro);try{window.localStorage.setItem(ao,"market")}catch{}try{window.dispatchEvent(new CustomEvent("dsh-openfin:open-tab",{detail:"market"}))}catch{}}})))}
    return module.exports;
  },
});
