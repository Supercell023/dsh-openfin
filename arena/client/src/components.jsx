import { useEffect, useRef } from 'react';
import { markdownToHtml } from './md.js';

export function fmtMoney(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return `¥${v.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export function fmtNum(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return v.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function fmtPct(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return `${v > 0 ? '+' : ''}${v.toFixed(digits)}%`;
}

export function pctClass(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v === 0) return 'flat';
  return v > 0 ? 'up' : 'down';
}

export function signClass(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v === 0) return 'flat';
  return v > 0 ? 'up' : 'down';
}

export function Stars({ n = 0, size = 18 }) {
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={`${n} 星`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= n ? 'star on' : 'star off'}>★</span>
      ))}
    </span>
  );
}

export function Sparkline({ values = [], width = 96, height = 30, positive = true }) {
  if (!values || values.length < 2) return <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} />;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = width / (values.length - 1);
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(height - 3 - ((v - min) / span) * (height - 6)).toFixed(1)}`);
  const color = positive ? 'var(--up)' : 'var(--down)';
  const fill = positive ? 'rgba(245,72,74,0.14)' : 'rgba(31,191,117,0.14)';
  return (
    <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polygon points={`0,${height} ${pts.join(' ')} ${width},${height}`} fill={fill} />
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** 账户净值 vs 基准（均为相对初始的收益率 %） */
export function EquityChart({ history = [], initialCash = 500000, height = 250, heightClass = '' }) {
  const width = 680;
  const padL = 42;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  if (!history || history.length < 2) {
    return <div className="chart-empty">推进一个交易日后，这里会画出你的净值曲线。</div>;
  }
  const firstBench = history.find((h) => Number.isFinite(h.benchmark))?.benchmark;
  const mine = history.map((h) => ((h.equity - initialCash) / initialCash) * 100);
  const bench = history.map((h, i) => (firstBench ? ((h.benchmark - firstBench) / firstBench) * 100 : i === 0 ? 0 : null));
  const all = [...mine, ...bench.filter((b) => Number.isFinite(b))];
  let lo = Math.min(...all, 0);
  let hi = Math.max(...all, 0);
  const pad = Math.max((hi - lo) * 0.12, 0.6);
  lo -= pad; hi += pad;
  const n = history.length;
  const x = (i) => padL + (i / (n - 1)) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (height - padT - padB);
  const line = (arr) => arr.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}` : '')).join(' ');
  const area = `${line(mine)} L${x(n - 1).toFixed(1)},${y(lo).toFixed(1)} L${x(0).toFixed(1)},${y(lo).toFixed(1)} Z`;
  const ticks = 4;
  const grid = [];
  for (let i = 0; i <= ticks; i += 1) {
    const v = lo + ((hi - lo) * i) / ticks;
    grid.push({ v, y: y(v) });
  }
  const lastMine = mine[mine.length - 1];
  const lastBench = bench[bench.length - 1];
  return (
    <div className={`equity-chart ${heightClass}`}>
      <div className="chart-legend">
        <span><i className="lg lg-mine" /> 我的账户 <b className={pctClass(lastMine)}>{fmtPct(lastMine)}</b></span>
        <span><i className="lg lg-bench" /> 沪深300 <b className={pctClass(lastBench)}>{Number.isFinite(lastBench) ? fmtPct(lastBench) : '—'}</b></span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="账户与沪深300收益对比">
        {grid.map((g) => (
          <g key={g.v.toFixed(2)}>
            <line x1={padL} x2={width - padR} y1={g.y} y2={g.y} stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            <text x={padL - 8} y={g.y + 3.5} textAnchor="end" fontSize="10" fill="#64748b">{g.v.toFixed(1)}%</text>
          </g>
        ))}
        <line x1={padL} x2={width - padR} y1={y(0)} y2={y(0)} stroke="rgba(148,163,184,0.28)" strokeWidth="1" strokeDasharray="3 3" />
        <path d={area} fill="rgba(245,196,81,0.08)" />
        <path d={line(bench)} fill="none" stroke="#6aa9ff" strokeWidth="1.7" strokeDasharray="5 4" />
        <path d={line(mine)} fill="none" stroke="#f5c451" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(n - 1)} cy={y(lastMine)} r="3.2" fill="#f5c451" />
        <text x={padL} y={height - 8} fontSize="10" fill="#64748b">{history[0].date}</text>
        <text x={width - padR} y={height - 8} textAnchor="end" fontSize="10" fill="#64748b">{history[n - 1].date}</text>
      </svg>
    </div>
  );
}

export function Modal({ title, onClose, children, wide = false, footer = null }) {
  const ref = useRef(null);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    ref.current?.focus?.();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} ref={ref} tabIndex={-1} role="dialog" aria-modal="true">
        <div className="modal-head">
          <h3>{title}</h3>
          {onClose && <button className="icon-btn" onClick={onClose} aria-label="关闭">×</button>}
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function Markdown({ text }) {
  return <div className="md" dangerouslySetInnerHTML={{ __html: markdownToHtml(text) }} />;
}

export function Loading({ text = '加载中…' }) {
  return <div className="loading"><span className="spinner" />{text}</div>;
}

export function ErrorBox({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="error-box">
      <span>⚠️ {message}</span>
      {onRetry && <button className="btn btn-ghost btn-sm" onClick={onRetry}>重试</button>}
    </div>
  );
}

export function Empty({ title, hint, children }) {
  return (
    <div className="empty">
      <div className="empty-title">{title}</div>
      {hint && <div className="empty-hint">{hint}</div>}
      {children}
    </div>
  );
}
