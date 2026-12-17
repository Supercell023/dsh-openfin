import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { calcFees, tickFor, priceDigitsFor } from '../rules.js';
import {
  fmtMoney, fmtPct, fmtNum, pctClass, Stars, Sparkline, EquityChart, Modal, Loading, ErrorBox,
} from '../components.jsx';

const TYPE_LABEL = { market: '市价', limit: '限价', stop_loss: '止损', take_profit: '止盈' };
const SIDE_LABEL = { buy: '买入', sell: '卖出' };

function roundToLot(qty, max) {
  const q = Math.floor(Math.min(qty, max) / 100) * 100;
  return q >= 100 ? q : 0;
}

export default function Challenge({ id, go, notify, reloadProfile }) {
  const [view, setView] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [selected, setSelected] = useState('');
  const [ticket, setTicket] = useState({ side: 'buy', type: 'market', qty: '', price: '' });
  const [orderError, setOrderError] = useState('');
  const [orderOk, setOrderOk] = useState('');
  const [reveal, setReveal] = useState(null);
  const [feed, setFeed] = useState([]);
  const [showLesson, setShowLesson] = useState(false);

  const load = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const v = await api.challenge(id);
      setView(v);
      setError('');
      setSelected((cur) => cur || v.meta.symbols[0]?.symbol || '');
      if (v.status === 'finished') setShowLesson(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setView(null);
    setFeed([]);
    setSelected('');
    setReveal(null);
    setTicket({ side: 'buy', type: 'market', qty: '', price: '' });
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const meta = view?.meta;
  const run = view?.run;
  const metrics = view?.metrics;
  const market = view?.market;

  const symbolRows = useMemo(() => {
    if (!meta) return [];
    return meta.symbols.map((s) => {
      const bars = market?.kline?.[s.symbol] || [];
      const last = bars[bars.length - 1] || null;
      const closes = bars.slice(-30).map((b) => b.close);
      const pos = metrics?.positions?.find((p) => p.symbol === s.symbol) || null;
      return { ...s, last, closes, pos, price: run?.lastPrices?.[s.symbol] ?? last?.close ?? null, pct: last?.pct ?? 0 };
    });
  }, [meta, market, metrics, run]);

  const sel = symbolRows.find((r) => r.symbol === selected) || symbolRows[0] || null;

  const qtyNum = Number(ticket.qty) || 0;
  const refPrice = sel?.price || 0;
  const orderPrice = ticket.type === 'market' ? refPrice : Number(ticket.price) || 0;
  const estAmount = qtyNum * orderPrice;
  const estFee = estAmount > 0 && sel ? calcFees({ side: ticket.side, amount: estAmount, code: sel.code }).total : 0;

  const queuedFor = (symbol, side) => run?.orders?.filter((o) => o.symbol === symbol && o.side === side && o.status === 'queued') || [];
  const availableCash = metrics ? metrics.cash - (run?.orders || []).filter((o) => o.side === 'buy' && o.status === 'queued').reduce((sum, o) => {
    const p = o.price ?? (run.lastPrices[o.symbol] || 0) * 1.02;
    return sum + o.qty * p + calcFees({ side: 'buy', amount: o.qty * p, code: o.code }).total;
  }, 0) : 0;
  const heldShares = sel?.pos?.shares || 0;
  const sellable = Math.max(0, heldShares - queuedFor(selected, 'sell').reduce((s, o) => s + o.qty, 0));
  const maxBuyQty = sel ? roundToLot((availableCash - 10) / ((refPrice || 1) * 1.021), 10 ** 9) : 0;

  const selectSymbol = (symbol) => {
    setSelected(symbol);
    setOrderError(''); setOrderOk('');
    setTicket((t) => ({ ...t, qty: '', price: '' }));
  };

  const setSide = (side) => {
    setTicket((t) => ({
      ...t,
      side,
      type: side === 'buy' && (t.type === 'stop_loss' || t.type === 'take_profit') ? 'market' : t.type,
      qty: '', price: '',
    }));
    setOrderError(''); setOrderOk('');
  };

  const setType = (type) => {
    setTicket((t) => ({
      ...t,
      type,
      side: type === 'stop_loss' || type === 'take_profit' ? 'sell' : t.side,
      price: '',
    }));
    setOrderError(''); setOrderOk('');
  };

  const fillQty = (fraction) => {
    if (!sel) return;
    let q = 0;
    if (ticket.side === 'buy') q = roundToLot(maxBuyQty * fraction, maxBuyQty);
    else q = roundToLot(sellable * fraction, sellable);
    setTicket((t) => ({ ...t, qty: q ? String(q) : '' }));
  };

  const submitOrder = async (e) => {
    e?.preventDefault?.();
    setOrderError(''); setOrderOk('');
    if (!sel) return;
    if (!(qtyNum >= 100) || qtyNum % 100 !== 0) { setOrderError('数量需为 100 股（1 手）的整数倍'); return; }
    if (ticket.type !== 'market') {
      const p = Number(ticket.price);
      if (!(p > 0)) { setOrderError('请输入有效的委托价格'); return; }
      const tick = tickFor(sel.code);
      if (Math.abs(Math.round(p / tick) * tick - p) > tick * 0.51) { setOrderError(`价格需为 ${tick} 的整数倍`); return; }
      if (ticket.type === 'stop_loss' && p >= refPrice) { setOrderError(`止损价需低于当前参考价 ${refPrice}`); return; }
      if (ticket.type === 'take_profit' && p <= refPrice) { setOrderError(`止盈价需高于当前参考价 ${refPrice}`); return; }
    }
    setBusy('order');
    try {
      const nv = await api.order(id, {
        symbol: sel.symbol, side: ticket.side, type: ticket.type, qty: qtyNum,
        price: ticket.type === 'market' ? undefined : Number(ticket.price),
      });
      setView(nv);
      setTicket((t) => ({ ...t, qty: '', price: '' }));
      setOrderOk(`已挂单：${SIDE_LABEL[ticket.side]} ${sel.name} ${qtyNum} 股 · ${TYPE_LABEL[ticket.type]}。将在下一交易日按行情撮合。`);
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setBusy('');
    }
  };

  const cancel = async (orderId) => {
    setBusy('cancel:' + orderId);
    try {
      const nv = await api.cancelOrder(id, orderId);
      setView(nv);
      notify('已撤单');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  const start = async () => {
    setBusy('start');
    try {
      const nv = await api.startChallenge(id);
      setView(nv);
      setFeed([]);
      setShowLesson(false);
      const first = nv.meta.symbols[0]?.symbol || '';
      setSelected(first);
      notify(`挑战开始：${nv.run.currentDate} 收盘，开始第一天的决策。`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy('');
    }
  };

  const advance = async () => {
    if (busy) return;
    setBusy('advance');
    try {
      const res = await api.advance(id);
      setView(res);
      const evs = res.events || [];
      setFeed((f) => [...evs, ...f].slice(0, 40));
      setReveal({ date: res.reveal?.date, reveal: res.reveal, events: evs, finished: res.finished, reward: res.reward || null });
      if (res.finished) {
        reloadProfile?.();
        setShowLesson(true);
      }
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  const replay = async () => {
    setBusy('replay');
    try {
      await api.resetChallenge(id);
      const nv = await api.startChallenge(id);
      setView(nv);
      setFeed([]);
      setReveal(null);
      setShowLesson(false);
      setSelected(nv.meta.symbols[0]?.symbol || '');
      setTicket({ side: 'buy', type: 'market', qty: '', price: '' });
      notify('已开启新一轮挑战');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy('');
    }
  };

  if (loading) return <div className="view"><Loading text="正在调取历史行情…" /></div>;
  if (error && !view) return <div className="view"><ErrorBox message={error} onRetry={() => load()} /></div>;
  if (!view) return null;

  // ---------------- 简报页面 ----------------
  if (view.status === 'idle') {
    return (
      <div className="view challenge-page">
        <div className="crumbs"><button className="link-btn" onClick={() => go('/challenges')}>← 全部挑战</button></div>
        <header className="brief-head">
          <div className="era-tag">{meta.era}</div>
          <h1>{meta.title}</h1>
          <div className="brief-sub">{meta.subtitle}</div>
          <div className="brief-meta">
            <span>📅 {meta.startDate} → {meta.endDate}</span>
            <span>⏱ {meta.days} 个交易日</span>
            <span>💰 初始资金 {fmtMoney(meta.initialCash, 0)}</span>
            <span>🔥 首通奖励 · 最高 90 XP</span>
          </div>
        </header>
        <div className="brief-grid">
          <section className="panel brief-story">
            <h3>剧本</h3>
            <p className="story-text">{meta.intro}</p>
            <div className="prompt-box">
              <div className="prompt-label">你的任务</div>
              <div className="prompt-text">{meta.prompt}</div>
            </div>
            {view.best && (
              <div className="best-banner">
                <Stars n={view.best.stars} size={20} />
                <span>历史最佳：收益 {fmtPct(view.best.returnPct)} · 超额 {fmtPct(view.best.alphaPct)}</span>
              </div>
            )}
            <div className="brief-symbols">
              {meta.symbols.map((s) => (
                <div key={s.symbol} className="brief-symbol">
                  <span className="bs-name">{s.name}</span>
                  <span className="bs-code">{s.code}</span>
                </div>
              ))}
              <div className="brief-symbol bench">
                <span className="bs-name">{meta.benchmark.name}</span>
                <span className="bs-code">业绩基准</span>
              </div>
            </div>
          </section>
          <aside className="panel brief-stars">
            <h3>星级目标</h3>
            <ul className="star-goals">
              <li><span className="sg-star">★</span><span>活下来：把挑战推进到最后一天</span></li>
              <li><span className="sg-star">★</span><span>{meta.twoStarLabel}<em>（至少完成 1 笔成交）</em></span></li>
              <li><span className="sg-star">★</span><span>{meta.threeStarLabel}<em>（收益 ≥ {meta.targets.threeStarReturn}% 且最大回撤 ≤ {meta.targets.threeStarMaxDrawdown}%）</em></span></li>
            </ul>
            <h3>交易规则</h3>
            <ul className="rule-list">
              <li>每个交易日收盘后挂单，按<strong>下一交易日</strong>的真实行情撮合。</li>
              <li>A 股 T+1：今天买到的股票，下一个交易日才可卖出。</li>
              <li>支持市价单、限价单、止损单、止盈单；未触发的委托自动顺延。</li>
              <li>佣金、过户费、印花税按 A 股规则计算；涨停买不到、跌停卖不出。</li>
              <li>挑战期间<strong>不揭示未来行情</strong>，你只能看到当天及之前的 K 线。</li>
            </ul>
            <button className="btn btn-gold btn-lg brief-start" disabled={busy === 'start'} onClick={start}>
              {busy === 'start' ? '正在开局…' : `开始挑战 · 用 ${fmtMoney(meta.initialCash, 0)} 穿越 ${meta.era}`}
            </button>
            <div className="brief-note">开局后你可以先看当天行情，再决定第一笔委托。</div>
            {view.best && (
              <div className="brief-lesson-preview">
                <div className="dim">历史课：</div>
                <p>{meta.lesson}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    );
  }

  // ---------------- 挑战进行中 / 已结束 ----------------
  const isFinished = view.status === 'finished';
  const summary = run?.summary;
  const queuedOrders = (run?.orders || []).filter((o) => o.status === 'queued');
  const recentOrders = (run?.orders || []).slice().reverse().slice(0, 10);

  return (
    <div className="view challenge-page">
      <div className="crumbs"><button className="link-btn" onClick={() => go('/challenges')}>← 全部挑战</button></div>
      <header className="ch-head">
        <div className="ch-head-left">
          <span className="era-tag">{meta.era}</span>
          <h1>{meta.title}</h1>
          <span className="ch-head-sub">{meta.subtitle}</span>
        </div>
        <div className="ch-head-right">
          <span className={`day-pill ${isFinished ? 'done' : ''}`}>
            {isFinished ? '已完赛' : `第 ${run.step + 1} / ${run.totalDays} 个交易日`} · {run.currentDate}
          </span>
          {isFinished && <span className="stars-big"><Stars n={summary.stars} size={26} /></span>}
        </div>
      </header>

      {isFinished && summary && (
        <section className="finish-banner">
          <div className="finish-left">
            <div className="finish-stars"><Stars n={summary.stars} size={40} /></div>
            <div>
              <div className="finish-title">{summary.stars === 3 ? '完美穿越 · 三星操盘手' : summary.stars === 2 ? '成功穿越 · 跑赢了大盘' : summary.stars === 1 ? '活下来了 · 但还没赢过市场' : '挑战结束'}</div>
              <div className="finish-sub">{meta.startDate} → {meta.endDate} · 你最终拿到的成绩单</div>
            </div>
          </div>
          <div className="finish-actions">
            <button className="btn btn-outline" onClick={() => setShowLesson((v) => !v)}>{showLesson ? '收起复盘' : '查看复盘与历史课'}</button>
            <button className="btn btn-gold" disabled={busy === 'replay'} onClick={replay}>{busy === 'replay' ? '正在重开…' : '再战一次'}</button>
          </div>
        </section>
      )}

      {isFinished && showLesson && summary && (
        <section className="panel lesson-panel">
          <div className="lesson-grid">
            <div>
              <h3>🎓 这一课</h3>
              <p>{meta.lesson}</p>
              <h3 style={{ marginTop: 16 }}>📜 史实结局</h3>
              <p>{meta.outcome}</p>
            </div>
            <div className="review-stats">
              <h3>成绩单</h3>
              <div className="rs-grid">
                <div><span>总收益</span><b className={pctClass(summary.returnPct)}>{fmtPct(summary.returnPct)}</b></div>
                <div><span>基准收益</span><b className={pctClass(summary.benchmarkReturnPct)}>{fmtPct(summary.benchmarkReturnPct)}</b></div>
                <div><span>超额收益</span><b className={pctClass(summary.alphaPct)}>{fmtPct(summary.alphaPct)}</b></div>
                <div><span>最大回撤</span><b>{summary.maxDrawdownPct.toFixed(2)}%</b></div>
                <div><span>成交笔数</span><b>{summary.trades}（买 {summary.buys} / 卖 {summary.sells}）</b></div>
                <div><span>胜率</span><b>{summary.sells ? summary.winRate + '%' : '—'}</b></div>
                <div><span>交易费用</span><b>{fmtMoney(summary.totalFees)}</b></div>
                <div><span>最终总资产</span><b>{fmtMoney(summary.finalEquity)}</b></div>
              </div>
              <ul className="stars-detail">
                {summary.starsDetail.map((s) => (
                  <li key={s.star} className={s.achieved ? 'ok' : 'no'}>
                    <span>{s.achieved ? '✓' : '✗'}</span> {`★`.repeat(s.star)} {s.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="kpi-row">
        <div className="kpi">
          <span>总资产</span>
          <b>{fmtMoney(metrics.equity)}</b>
          <em className="dim">初始 {fmtMoney(metrics.initialCash, 0)}</em>
        </div>
        <div className="kpi">
          <span>累计收益</span>
          <b className={pctClass(metrics.returnPct)}>{fmtPct(metrics.returnPct)}</b>
          <em className={pctClass(metrics.returnPct)}>{summary ? fmtMoney(summary.finalEquity - summary.initialCash) : fmtMoney(metrics.equity - metrics.initialCash)}</em>
        </div>
        <div className="kpi">
          <span>沪深300 同期</span>
          <b className={pctClass(metrics.benchmarkReturnPct)}>{fmtPct(metrics.benchmarkReturnPct)}</b>
          <em className="dim">基准 {meta.benchmark.name}</em>
        </div>
        <div className="kpi">
          <span>超额收益 α</span>
          <b className={pctClass(metrics.alphaPct)}>{fmtPct(metrics.alphaPct)}</b>
          <em className="dim">你 − 大盘</em>
        </div>
        <div className="kpi">
          <span>最大回撤</span>
          <b>{metrics.maxDrawdownPct.toFixed(2)}%</b>
          <em className="dim">峰值到谷底</em>
        </div>
        <div className="kpi">
          <span>可用现金</span>
          <b>{fmtMoney(metrics.cash)}</b>
          <em className="dim">持仓市值 {fmtMoney(metrics.marketValue)}</em>
        </div>
      </section>

      <div className="ch-grid">
        <div className="ch-main">
          <section className="panel">
            <div className="panel-head">
              <h3>可选标的</h3>
              <span className="dim">点击卡片选择 / 切换下单标的 · 仅展示截至今日的行情</span>
            </div>
            <div className="symbol-grid">
              {symbolRows.map((r) => (
                <button
                  key={r.symbol}
                  className={`symbol-card ${selected === r.symbol ? 'selected' : ''} ${r.pos ? 'held' : ''}`}
                  onClick={() => selectSymbol(r.symbol)}
                >
                  <div className="sc-top">
                    <div>
                      <div className="sc-name">{r.name}</div>
                      <div className="sc-code">{r.code}</div>
                    </div>
                    {r.pos && <span className="held-chip">持仓 {r.pos.shares} 股</span>}
                  </div>
                  <div className="sc-price-row">
                    <span className="sc-price">{fmtNum(r.price, priceDigitsFor(r.code))}</span>
                    <span className={`sc-pct ${pctClass(r.pct)}`}>{fmtPct(r.pct)}</span>
                  </div>
                  <div className="sc-bottom">
                    <Sparkline values={r.closes} positive={r.pct >= 0} width={104} height={30} />
                    {r.last && <span className="dim sc-range">高 {fmtNum(r.last.high, 2)} 低 {fmtNum(r.last.low, 2)}</span>}
                  </div>
                  {r.pos && (
                    <div className="sc-pos">
                      成本 {fmtNum(r.pos.avgCost, 3)} · 浮盈 <span className={pctClass(r.pos.pnl)}>{fmtPct(r.pos.pnlPct)}</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>净值曲线</h3>
              <span className="dim">你的账户 vs 沪深300（相对初始收益率）</span>
            </div>
            <EquityChart history={market?.equityHistory || []} initialCash={run.initialCash} />
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>盘面速递</h3>
              <span className="dim">成交、跳空、停牌与每日收盘都会记录在这里</span>
            </div>
            {feed.length === 0 ? (
              <div className="feed-empty">还没有新的交易日。挂好单，然后点击右下角的「推进到下一交易日」。</div>
            ) : (
              <ul className="feed">
                {feed.map((ev, i) => (
                  <li key={i} className={`feed-item ${ev.kind === 'trade' ? 'trade' : ''} ${ev.kind === 'challenge-finish' ? 'finish' : ''}`}>
                    <span className="feed-icon">{ev.icon}</span>
                    <div>
                      <div className="feed-title">{ev.title}</div>
                      <div className="feed-text">{ev.text}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="ch-side">
          {!isFinished && (
            <section className="panel ticket">
              <div className="panel-head">
                <h3>下单</h3>
                <span className="dim">收盘后挂单 · 次日撮合</span>
              </div>
              {sel && (
                <>
                  <div className="ticket-symbol">
                    <div><b>{sel.name}</b> <span className="dim">{sel.code}</span></div>
                    <div className="ticket-price">{fmtNum(sel.price, priceDigitsFor(sel.code))} <span className={pctClass(sel.pct)}>{fmtPct(sel.pct)}</span></div>
                  </div>
                  <div className="seg-row">
                    <button className={`seg buy ${ticket.side === 'buy' ? 'on' : ''}`} onClick={() => setSide('buy')}>买入</button>
                    <button className={`seg sell ${ticket.side === 'sell' ? 'on' : ''}`} onClick={() => setSide('sell')}>卖出</button>
                  </div>
                  <div className="seg-row seg-4">
                    {['market', 'limit', 'stop_loss', 'take_profit'].map((tp) => (
                      <button key={tp} className={`seg small ${ticket.type === tp ? 'on' : ''}`} onClick={() => setType(tp)}>{TYPE_LABEL[tp]}</button>
                    ))}
                  </div>
                  <form onSubmit={submitOrder}>
                    <label className="field">
                      <span>数量（股）</span>
                      <input type="number" min="100" step="100" inputMode="numeric" placeholder="100 的整数倍" value={ticket.qty} onChange={(e) => setTicket((t) => ({ ...t, qty: e.target.value }))} />
                    </label>
                    <div className="quick-row">
                      {[0.25, 0.5, 1].map((f) => (
                        <button type="button" key={f} className="quick" onClick={() => fillQty(f)}>{f === 1 ? '全部' : f === 0.5 ? '半仓' : '1/4'}</button>
                      ))}
                      {[100, 500, 1000].map((q) => <button type="button" key={q} className="quick" onClick={() => setTicket((t) => ({ ...t, qty: String(q) }))}>{q}</button>)}
                    </div>
                    {ticket.type !== 'market' && (
                      <label className="field">
                        <span>{ticket.type === 'limit' ? '限价' : ticket.type === 'stop_loss' ? '止损触发价（需低于现价）' : '止盈触发价（需高于现价）'}</span>
                        <input type="number" step={tickFor(sel.code)} inputMode="decimal" placeholder={`参考价 ${fmtNum(refPrice, priceDigitsFor(sel.code))}`} value={ticket.price} onChange={(e) => setTicket((t) => ({ ...t, price: e.target.value }))} />
                      </label>
                    )}
                    <div className="ticket-est">
                      <div><span>可用资金</span><b>{fmtMoney(availableCash)}</b></div>
                      <div><span>{ticket.side === 'buy' ? '预估金额' : '可卖数量'}</span><b>{ticket.side === 'buy' ? fmtMoney(estAmount) : `${sellable} 股`}</b></div>
                      <div><span>预估费用</span><b>{fmtMoney(estFee)}</b></div>
                      {ticket.side === 'buy' && ticket.type === 'market' && <div className="dim est-hint">市价单按次日开盘成交，实际金额以成交价为准</div>}
                    </div>
                    {orderError && <div className="inline-error">⚠️ {orderError}</div>}
                    {orderOk && <div className="inline-ok">✓ {orderOk}</div>}
                    <button type="submit" className={`btn btn-block ${ticket.side === 'buy' ? 'btn-buy' : 'btn-sell'}`} disabled={busy === 'order'}>
                      {busy === 'order' ? '正在提交…' : `${SIDE_LABEL[ticket.side]}挂单 · ${TYPE_LABEL[ticket.type]}`}
                    </button>
                  </form>
                  <div className="ticket-note">限价单：买价 ≥ 次日最低价才可能成交；卖价 ≤ 次日最高价才可能成交。止损/止盈单在触发价被跌破/突破时以市价或触发价成交。</div>
                </>
              )}
            </section>
          )}

          <section className="panel">
            <div className="panel-head">
              <h3>当前委托</h3>
              <span className="dim">{queuedOrders.length} 笔待撮合</span>
            </div>
            {queuedOrders.length === 0 ? <div className="panel-empty">没有待撮合的委托</div> : (
              <ul className="order-list">
                {queuedOrders.map((o) => (
                  <li key={o.id} className="order-item">
                    <div className="oi-main">
                      <span className={`side-badge ${o.side}`}>{SIDE_LABEL[o.side]}</span>
                      <div>
                        <div className="oi-name">{o.name} <span className="dim">{o.qty} 股</span></div>
                        <div className="dim">{TYPE_LABEL[o.type]} · {o.price != null ? `¥${fmtNum(o.price, priceDigitsFor(o.code))}` : '按次日开盘价'}</div>
                      </div>
                    </div>
                    {!isFinished && (
                      <button className="btn btn-ghost btn-xs" disabled={busy === 'cancel:' + o.id} onClick={() => cancel(o.id)}>
                        {busy === 'cancel:' + o.id ? '…' : '撤单'}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>我的持仓</h3>
              <span className="dim">{metrics.positions.length} 只</span>
            </div>
            {metrics.positions.length === 0 ? <div className="panel-empty">空仓。第一笔买入，从看懂一家公司开始。</div> : (
              <table className="mini-table">
                <thead><tr><th>标的</th><th>股数</th><th>成本</th><th>现价</th><th>盈亏</th></tr></thead>
                <tbody>
                  {metrics.positions.map((p) => (
                    <tr key={p.symbol} onClick={() => selectSymbol(p.symbol)} className="clickable">
                      <td>{p.name}</td>
                      <td>{p.shares}</td>
                      <td>{fmtNum(p.avgCost, 3)}</td>
                      <td>{fmtNum(p.price, 3)}</td>
                      <td className={pctClass(p.pnl)}>{fmtPct(p.pnlPct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {recentOrders.length > 0 && (
            <section className="panel">
              <div className="panel-head">
                <h3>委托记录</h3>
                <span className="dim">最近 {recentOrders.length} 笔</span>
              </div>
              <ul className="order-list compact">
                {recentOrders.map((o) => (
                  <li key={o.id} className="order-item">
                    <div className="oi-main">
                      <span className={`side-badge ${o.side}`}>{SIDE_LABEL[o.side]}</span>
                      <div>
                        <div className="oi-name">{o.name} <span className="dim">{o.qty} 股 · {TYPE_LABEL[o.type]}</span></div>
                        <div className="dim">
                          {o.status === 'filled' && `成交 ¥${fmtNum(o.fillPrice, priceDigitsFor(o.code))} · ${o.filledDate}`}
                          {o.status === 'rejected' && (o.note || '委托作废')}
                          {o.status === 'cancelled' && (o.note || '已撤销')}
                          {o.status === 'queued' && '待撮合'}
                        </div>
                      </div>
                    </div>
                    <span className={`status-tag ${o.status}`}>
                      {{ queued: '待撮合', filled: '已成交', rejected: '已作废', cancelled: '已撤销' }[o.status]}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {!isFinished && (
        <div className="advance-bar">
          <div className="advance-hint">
            <b>今日收盘 · {run.currentDate}</b>
            <span>挂好单后推进到下一交易日；限价单与条件单若未触发，会自动顺延等待。</span>
          </div>
          <button className="btn btn-gold btn-lg advance-btn" disabled={busy === 'advance'} onClick={advance}>
            {busy === 'advance' ? '正在揭晓行情…' : '推进到下一交易日 →'}
          </button>
        </div>
      )}

      {reveal && (
        <Modal
          title={reveal.finished ? `挑战结束 · ${reveal.reveal?.date || ''}` : `行情揭晓 · ${reveal.reveal?.date || ''}`}
          wide
          onClose={() => setReveal(null)}
          footer={
            reveal.finished ? (
              <button className="btn btn-gold" onClick={() => setReveal(null)}>收下战报</button>
            ) : (
              <button className="btn btn-gold" onClick={() => setReveal(null)}>继续交易</button>
            )
          }
        >
          {reveal.reveal && (
            <>
              <div className="reveal-bench">
                {meta.benchmark.name} 当日
                <b className={pctClass(reveal.reveal.benchmark?.pct)}> {fmtPct(reveal.reveal.benchmark?.pct)}</b>
                <span className="dim"> · 收于 {fmtNum(reveal.reveal.benchmark?.close, 2)} · 你的净值 {fmtMoney(reveal.reveal.equity)}</span>
              </div>
              <table className="reveal-table">
                <thead><tr><th>标的</th><th>开盘</th><th>最高</th><th>最低</th><th>收盘</th><th>涨跌幅</th></tr></thead>
                <tbody>
                  {meta.symbols.map((s) => {
                    const b = reveal.reveal.bars?.[s.symbol];
                    if (!b) return <tr key={s.symbol}><td>{s.name}</td><td colSpan="5" className="dim">停牌 / 无行情</td></tr>;
                    return (
                      <tr key={s.symbol}>
                        <td>{s.name}</td>
                        <td>{fmtNum(b.open, 2)}</td>
                        <td>{fmtNum(b.high, 2)}</td>
                        <td>{fmtNum(b.low, 2)}</td>
                        <td>{fmtNum(b.close, 2)}</td>
                        <td className={pctClass(b.pct)}>{fmtPct(b.pct)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
          <div className="reveal-events">
            {reveal.events.map((ev, i) => (
              <div key={i} className={`reveal-event ${ev.kind}`}>
                <span>{ev.icon}</span>
                <div><b>{ev.title}</b><p>{ev.text}</p></div>
              </div>
            ))}
          </div>
          {reveal.reward && (
            <div className="reward-box">
              <div className="reward-xp">+{reveal.reward.xpGained} XP</div>
              {reveal.reward.newlyUnlocked?.length > 0 && (
                <div className="reward-badges">
                  {reveal.reward.newlyUnlocked.map((b) => <span key={b.id} className="reward-badge">{b.icon} {b.title}</span>)}
                </div>
              )}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
