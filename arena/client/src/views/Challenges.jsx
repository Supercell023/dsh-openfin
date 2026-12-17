import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { fmtPct, fmtMoney, Stars, Loading, ErrorBox, pctClass } from '../components.jsx';

export default function Challenges({ go }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api.challenges().then((d) => { if (alive) setList(d.challenges); }).catch((e) => { if (alive) setError(e.message); });
    return () => { alive = false; };
  }, []);

  return (
    <div className="view challenges-view">
      <header className="page-head">
        <div>
          <div className="eyebrow">HISTORY REPLAY · 历史复盘</div>
          <h1>六段真实历史，六次穿越</h1>
          <p className="page-sub">每一场都从真实行情的起点出发。你不知道后面会发生什么——但在当时，也没有人知道。用 ¥500,000 本金，按真实交易规则挂单、成交、持仓，看看自己能在风暴里活成什么样。</p>
        </div>
        <div className="rule-chips">
          <span className="rule-chip">T+1 · 今日买入明日可卖</span>
          <span className="rule-chip">100 股一手</span>
          <span className="rule-chip">佣金/过户费/印花税</span>
          <span className="rule-chip">涨跌停无法成交</span>
          <span className="rule-chip">市价 / 限价 / 止损 / 止盈</span>
        </div>
      </header>

      {error && <ErrorBox message={error} />}
      {!list ? <Loading text="正在准备挑战…" /> : (
        <div className="challenge-grid">
          {list.map((c, idx) => (
            <article key={c.id} className={`challenge-card ${c.active ? 'is-active' : ''}`}>
              <div className="cc-rail">
                <span className="cc-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="cc-era">{c.era}</span>
                <span className="cc-diff">{'●'.repeat(Math.min(5, c.difficulty))}<span className="dim">{'●'.repeat(Math.max(0, 5 - c.difficulty))}</span></span>
              </div>
              <div className="cc-body">
                <h2>{c.title}</h2>
                <div className="cc-sub">{c.subtitle}</div>
                <p className="cc-intro">{c.intro}</p>
                <div className="cc-tags">
                  {c.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="cc-symbols">
                  {c.symbols.map((s) => <span key={s.symbol} className="symbol-chip">{s.name}</span>)}
                  <span className="symbol-chip bench">{c.benchmark.name} · 基准</span>
                </div>
                <div className="cc-rule-row">
                  <span>📅 {c.startDate} → {c.endDate}</span>
                  <span>⏱ {c.days} 个交易日</span>
                  <span>💰 初始 {fmtMoney(c.initialCash, 0)}</span>
                </div>
                <div className="cc-stars">
                  <div className="cc-star-line"><Stars n={0} size={14} /><span>① 活下来：推进到挑战结束</span></div>
                  <div className="cc-star-line"><Stars n={1} size={14} /><span>② {c.twoStarLabel}</span></div>
                  <div className="cc-star-line"><Stars n={3} size={14} /><span>③ {c.threeStarLabel}</span></div>
                </div>
              </div>
              <div className="cc-side">
                {c.best ? (
                  <div className="cc-best">
                    <div className="dim">历史最佳</div>
                    <Stars n={c.best.stars} size={22} />
                    <div className="cc-best-num">{fmtPct(c.best.returnPct)}</div>
                    <div className="dim">超额 {fmtPct(c.best.alphaPct)}</div>
                  </div>
                ) : (
                  <div className="cc-best">
                    <div className="dim">尚未挑战</div>
                    <div className="cc-unplayed">?</div>
                    <div className="dim">首通 +30 XP</div>
                  </div>
                )}
                {c.active ? (
                  <div className="cc-active">
                    <div>进行中 · 第 {c.active.step + 1}/{c.active.totalDays} 日</div>
                    <div className={pctClass(c.active.returnPct)}>{fmtPct(c.active.returnPct)}</div>
                  </div>
                ) : null}
                <button className="btn btn-gold cc-btn" onClick={() => go(`/challenge/${c.id}`)}>
                  {c.active ? '继续挑战 →' : c.best ? '再战此局 →' : '进入挑战 →'}
                </button>
                {c.plays > 0 && <div className="dim cc-plays">已完赛 {c.plays} 次</div>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
