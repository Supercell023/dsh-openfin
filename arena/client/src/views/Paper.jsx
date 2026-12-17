import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../api.js';
import { calcFees, priceDigitsFor } from '../rules.js';
import {
  fmtMoney, fmtPct, fmtNum, pctClass, Loading, ErrorBox, Modal, Sparkline,
} from '../components.jsx';

function lotFloor(n) {
  const q = Math.floor(n / 100) * 100;
  return q >= 100 ? q : 0;
}

export default function Paper({ profile, notify, reloadProfile }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState('');
  const [side, setSide] = useState('buy');
  const [qty, setQty] = useState('');
  const [reason, setReason] = useState('normal');
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [unlocked, setUnlocked] = useState([]);
  const aliveRef = useRef(true);

  const load = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const d = await api.paper();
      if (!aliveRef.current) return;
      setData(d);
      setError('');
    } catch (e) {
      if (aliveRef.current) setError(e.message);
    } finally {
      if (aliveRef.current) setLoading(false);
    }
  };

  useEffect(() => {
    aliveRef.current = true;
    load();
    const timer = setInterval(() => load(true), 20000);
    return () => { aliveRef.current = false; clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return undefined; }
    setSearching(true);
    const t = setTimeout(async () => {
      try {
        const r = await api.search(query.trim());
        setResults(r.items.slice(0, 8));
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [query]);

  const metrics = data?.metrics;
  const positions = metrics?.positions || [];
  const quote = selected ? data?.quotes?.[selected] : null;
  const pos = positions.find((p) => p.symbol === selected) || null;
  const price = quote?.price || pos?.price || 0;
  const qtyNum = Number(qty) || 0;
  const amount = qtyNum * price;
  const fee = amount > 0 && quote ? calcFees({ side, amount, code: quote.code }).total : 0;
  const maxBuy = quote ? lotFloor((metrics.cash - 10) / ((price || 1) * 1.0012)) : 0;
  const maxSell = pos?.shares || 0;

  const settings = profile.settings || { stopLossPct: 8, takeProfitPct: 20, maxSinglePositionPct: 30 };

  const pick = (symbol, nextSide = 'buy', nextReason = 'normal', presetQty = '') => {
    setSelected(symbol);
    setSide(nextSide);
    setReason(nextReason);
    setQty(presetQty);
    setMsg(null); setErr('');
  };

  const fill = (fraction) => {
    const max = side === 'buy' ? maxBuy : maxSell;
    const q = lotFloor(max * fraction);
    setQty(q ? String(q) : '');
  };

  const chooseResult = async (item) => {
    const symbol = item.secid || item.id?.replace(/^em:/, '');
    if (!symbol) return;
    try {
      let d = data;
      if (!d.watch?.includes(symbol)) {
        if (d.watch?.length >= 12) { notify('自选列表已满（最多 12 只），请先移除一只', 'error'); return; }
        d = await api.paperWatch('add', symbol);
        setData(d);
      }
      setQuery('');
      setResults([]);
      pick(symbol, 'buy', 'normal');
    } catch (e) {
      notify(e.message, 'error');
    }
  };

  const removeWatch = async (symbol) => {
    try {
      const d = await api.paperWatch('remove', symbol);
      setData(d);
      if (selected === symbol) { setSelected(''); setQty(''); }
    } catch (e) {
      notify(e.message, 'error');
    }
  };

  const submit = async (e) => {
    e?.preventDefault?.();
    setErr(''); setMsg(null);
    if (!selected || !quote) { setErr('请先选择一只标的'); return; }
    if (!(qtyNum >= 100) || qtyNum % 100 !== 0) { setErr('数量需为 100 股（1 手）的整数倍'); return; }
    setBusy('order');
    try {
      const res = await api.paperOrder({ symbol: selected, side, qty: qtyNum, reason: side === 'sell' ? reason : undefined });
      setData(res);
      setMsg({ text: res.trade.note, side, pnl: res.trade.realizedPnl, name: res.trade.name, qty: res.trade.qty, price: res.trade.price, amount: res.trade.amount, fee: res.trade.fee });
      setQty('');
      if (res.newlyUnlocked?.length) {
        const list = res.newlyUnlocked.map((b) => `${b.icon} ${b.title}`);
        setUnlocked((u) => [...new Set([...u, ...list])]);
        notify(`解锁徽章：${res.newlyUnlocked.map((b) => b.title).join('、')}`);
      }
      reloadProfile?.();
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy('');
    }
  };

  const doReset = async () => {
    setBusy('reset');
    try {
      const d = await api.paperReset();
      setData(d);
      setSelected(''); setQty(''); setMsg(null); setErr('');
      setConfirmReset(false);
      notify('模拟账户已重置为 ¥1,000,000');
      reloadProfile?.();
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setBusy('');
    }
  };

  if (loading) return <div className="view"><Loading text="正在获取实时行情…" /></div>;
  if (error && !data) return <div className="view"><ErrorBox message={error} onRetry={() => load()} /></div>;
  if (!data) return null;

  const totalReturn = metrics.equity - metrics.initialCash;
  const stopPrice = pos ? pos.avgCost * (1 - settings.stopLossPct / 100) : 0;
  const takePrice = pos ? pos.avgCost * (1 + settings.takeProfitPct / 100) : 0;

  return (
    <div className="view paper-view">
      <header className="page-head">
        <div>
          <div className="eyebrow">PAPER TRADING · 自由模拟盘</div>
          <h1>用今天的真实行情，练你的手</h1>
          <p className="page-sub">按实时价格市价成交，真实计算佣金、过户费与印花税，遵守 A 股 T+1。每笔成交都会附上一条教练点评——不是为了夸你，而是逼你问自己：这笔交易计划好了吗？</p>
        </div>
        <div className="paper-head-right">
          <span className={`status-pill ${data.status?.open ? 'live' : ''}`}>{data.status?.label} · {data.status?.time}</span>
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>重置账户</button>
        </div>
      </header>

      <section className="kpi-row">
        <div className="kpi"><span>总资产</span><b>{fmtMoney(metrics.equity)}</b><em className="dim">初始 {fmtMoney(metrics.initialCash, 0)}</em></div>
        <div className="kpi"><span>累计收益</span><b className={pctClass(metrics.returnPct)}>{fmtPct(metrics.returnPct)}</b><em className={pctClass(totalReturn)}>{fmtMoney(totalReturn)}</em></div>
        <div className="kpi"><span>可用现金</span><b>{fmtMoney(metrics.cash)}</b><em className="dim">市值 {fmtMoney(metrics.marketValue)}</em></div>
        <div className="kpi"><span>已实现盈亏</span><b className={pctClass(metrics.realizedPnl)}>{fmtMoney(metrics.realizedPnl)}</b><em className="dim">累计费用 {fmtMoney(metrics.feePaid)}</em></div>
        <div className="kpi"><span>交易笔数</span><b>{metrics.tradeCount}</b><em className="dim">{metrics.winRate == null ? '暂无卖出' : `卖出胜率 ${metrics.winRate}%`}</em></div>
        <div className="kpi"><span>追高次数</span><b>{profile.mistakes?.chased || 0}</b><em className="dim">当日涨幅 ≥ 5% 时买入</em></div>
      </section>

      {unlocked.length > 0 && (
        <div className="unlock-banner">
          <span>🏅 新解锁：</span>
          {unlocked.map((u) => <span key={u} className="reward-badge">{u}</span>)}
        </div>
      )}

      <div className="paper-grid">
        <div className="paper-main">
          <section className="panel">
            <div className="panel-head">
              <h3>自选与行情</h3>
              <span className="dim">每 20 秒自动刷新 · 点击标的进入下单</span>
            </div>
            <div className="watch-search">
              <input
                type="search"
                placeholder="搜索股票、ETF 或输入 6 位代码，例如：贵州茅台 / 510300"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query.trim() && (
                <div className="search-drop">
                  {searching && <div className="search-tip">正在搜索…</div>}
                  {!searching && results.length === 0 && <div className="search-tip">没有找到匹配的 A 股或 ETF</div>}
                  {results.map((item) => (
                    <button key={item.id} type="button" className="search-item" onClick={() => chooseResult(item)}>
                      <span className="si-name">{item.name}</span>
                      <span className="dim">{item.code} · {item.kind === 'fund' ? 'ETF/基金' : 'A股'}</span>
                      <span className="si-add">加入自选并下单 →</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="watch-grid">
              {data.watch.map((sym) => {
                const q = data.quotes?.[sym];
                const p = positions.find((x) => x.symbol === sym);
                if (!q) {
                  return (
                    <div key={sym} className="watch-card disabled">
                      <div className="wc-name">{data.watchNames?.[sym] || sym}</div>
                      <div className="dim">暂无行情</div>
                    </div>
                  );
                }
                return (
                  <button key={sym} type="button" className={`watch-card ${selected === sym ? 'selected' : ''}`} onClick={() => pick(sym, 'buy', 'normal')}>
                    <div className="wc-top">
                      <div>
                        <div className="wc-name">{q.name}</div>
                        <div className="wc-code">{q.code}</div>
                      </div>
                      <button type="button" className="wc-remove" title="移出自选" onClick={(e) => { e.stopPropagation(); removeWatch(sym); }}>×</button>
                    </div>
                    <div className="wc-price-row">
                      <span className="wc-price">{fmtNum(q.price, priceDigitsFor(q.code))}</span>
                      <span className={pctClass(q.pct)}>{fmtPct(q.pct)}</span>
                    </div>
                    <div className="wc-bottom">
                      <span className="dim">{q.prevClose ? `昨收 ${fmtNum(q.prevClose, priceDigitsFor(q.code))}` : ''}</span>
                      {p && <span className="held-chip sm">持 {p.shares} 股</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>我的持仓</h3>
              <span className="dim">T+1：今日买入的股份，下一交易日才能卖出</span>
            </div>
            {positions.length === 0 ? (
              <div className="panel-empty">空仓中。从自选里挑一只你真正了解的公司，或者先买一手沪深300ETF（510300）练练手。</div>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr><th>标的</th><th>持仓</th><th>成本价</th><th>现价</th><th>市值</th><th>浮动盈亏</th><th>操作</th></tr>
                  </thead>
                  <tbody>
                    {positions.map((p) => (
                      <tr key={p.symbol}>
                        <td><b>{p.name}</b> <span className="dim">{p.code}</span></td>
                        <td>{p.shares} 股</td>
                        <td>{fmtNum(p.avgCost, 3)}</td>
                        <td>{fmtNum(p.price, 3)}</td>
                        <td>{fmtMoney(p.marketValue)}</td>
                        <td className={pctClass(p.pnl)}>{fmtMoney(p.pnl)}<br /><span className="sm">{fmtPct(p.pnlPct)}</span></td>
                        <td className="op-cell">
                          <button className="btn btn-ghost btn-xs" onClick={() => pick(p.symbol, 'sell', 'normal', String(p.shares))}>卖出</button>
                          <button className="btn btn-ghost btn-xs" title={`按成本价回撤 ${settings.stopLossPct}% 止损`} onClick={() => pick(p.symbol, 'sell', 'stop', String(p.shares))}>止损</button>
                          <button className="btn btn-ghost btn-xs" title={`按成本价上涨 ${settings.takeProfitPct}% 止盈`} onClick={() => pick(p.symbol, 'sell', 'take_profit', String(p.shares))}>止盈</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>交易记录与教练点评</h3>
              <span className="dim">最近 {data.trades?.length || 0} 笔</span>
            </div>
            {(!data.trades || data.trades.length === 0) ? (
              <div className="panel-empty">还没有交易。第一笔买入之后，这里会记下你的每一次出手和当时的情绪温度。</div>
            ) : (
              <ul className="trade-log">
                {data.trades.map((t) => (
                  <li key={t.id}>
                    <div className="tl-head">
                      <span className={`side-badge ${t.side}`}>{t.side === 'buy' ? '买入' : '卖出'}</span>
                      <b>{t.name}</b>
                      <span>{t.qty} 股 @ ¥{fmtNum(t.price, priceDigitsFor(t.code))}</span>
                      <span className="dim">{t.tradeDate}</span>
                      <span className="dim">费用 {fmtMoney(t.fee)}</span>
                      {t.side === 'sell' && <span className={pctClass(t.realizedPnl)}>{fmtMoney(t.realizedPnl)}（{fmtPct(t.returnPct)}）</span>}
                    </div>
                    <div className="tl-note">💬 {t.note}</div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="paper-side">
          <section className="panel ticket sticky">
            <div className="panel-head">
              <h3>下单</h3>
              <span className="dim">市价 · 实时成交</span>
            </div>
            {!selected || !quote ? (
              <div className="panel-empty">从左侧自选或搜索里选择一只标的，开始交易。</div>
            ) : (
              <>
                <div className="ticket-symbol">
                  <div><b>{quote.name}</b> <span className="dim">{quote.code}</span></div>
                  <div className="ticket-price">{fmtNum(quote.price, priceDigitsFor(quote.code))} <span className={pctClass(quote.pct)}>{fmtPct(quote.pct)}</span></div>
                </div>
                <div className="quote-mini">
                  <span>今开 {fmtNum(quote.open, 2)}</span>
                  <span>最高 {fmtNum(quote.high, 2)}</span>
                  <span>最低 {fmtNum(quote.low, 2)}</span>
                </div>
                <div className="seg-row">
                  <button className={`seg buy ${side === 'buy' ? 'on' : ''}`} onClick={() => { setSide('buy'); setQty(''); setErr(''); }}>买入</button>
                  <button className={`seg sell ${side === 'sell' ? 'on' : ''}`} onClick={() => { setSide('sell'); setQty(''); setErr(''); }}>卖出</button>
                </div>
                <form onSubmit={submit}>
                  <label className="field">
                    <span>数量（股）</span>
                    <input type="number" min="100" step="100" inputMode="numeric" placeholder="100 的整数倍" value={qty} onChange={(e) => { setQty(e.target.value); setErr(''); }} />
                  </label>
                  <div className="quick-row">
                    {[0.25, 0.5, 1].map((f) => (
                      <button type="button" key={f} className="quick" onClick={() => fill(f)}>{f === 1 ? '全部' : f === 0.5 ? '半仓' : '1/4'}</button>
                    ))}
                    {[100, 500, 1000].map((q) => <button type="button" key={q} className="quick" onClick={() => setQty(String(q))}>{q}</button>)}
                  </div>
                  {side === 'sell' && (
                    <div className="reason-row">
                      <span className="dim">卖出原因</span>
                      <div className="seg-row seg-3">
                        {[['normal', '计划内'], ['stop', '止损'], ['take_profit', '止盈']].map(([v, l]) => (
                          <button type="button" key={v} className={`seg small ${reason === v ? 'on' : ''}`} onClick={() => setReason(v)}>{l}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="ticket-est">
                    <div><span>可用资金</span><b>{fmtMoney(metrics.cash)}</b></div>
                    <div><span>{side === 'buy' ? '可买上限' : '可卖数量'}</span><b>{side === 'buy' ? `${maxBuy} 股` : `${maxSell} 股`}</b></div>
                    <div><span>预估金额</span><b>{fmtMoney(amount)}</b></div>
                    <div><span>预估费用</span><b>{fmtMoney(fee)}</b></div>
                  </div>
                  {side === 'sell' && pos && (
                    <div className="stop-hint">
                      按你的纪律（止损 {settings.stopLossPct}% / 止盈 {settings.takeProfitPct}%）：止损参考价 {fmtNum(stopPrice, 2)}，止盈参考价 {fmtNum(takePrice, 2)}。
                      {reason === 'stop' && <b> 当前现价 {fmtNum(quote.price, 2)} {quote.price <= stopPrice ? '已到止损位，执行纪律。' : '尚未到止损位，属于提前离场。'}</b>}
                    </div>
                  )}
                  {err && <div className="inline-error">⚠️ {err}</div>}
                  {msg && (
                    <div className="inline-ok">
                      ✓ 已成交：{msg.name} {msg.qty} 股 @ ¥{fmtNum(msg.price, 3)}，金额 {fmtMoney(msg.amount)}，费用 {fmtMoney(msg.fee)}{msg.side === 'sell' ? `，实现盈亏 ${fmtMoney(msg.pnl)}` : ''}。
                      <div className="ok-note">💬 {msg.text}</div>
                    </div>
                  )}
                  <button type="submit" className={`btn btn-block ${side === 'buy' ? 'btn-buy' : 'btn-sell'}`} disabled={busy === 'order'}>
                    {busy === 'order' ? '正在提交…' : `${side === 'buy' ? '买入' : '卖出'} ${quote.name}`}
                  </button>
                </form>
                <div className="ticket-note">成交价以当前实时行情为准；非交易时段按最近一笔价格成交，用于练习。</div>
              </>
            )}
          </section>
        </aside>
      </div>

      {confirmReset && (
        <Modal
          title="重置模拟账户"
          onClose={() => setConfirmReset(false)}
          footer={(
            <>
              <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>再想想</button>
              <button className="btn btn-sell" disabled={busy === 'reset'} onClick={doReset}>{busy === 'reset' ? '正在重置…' : '确认重置'}</button>
            </>
          )}
        >
          <p>将清空模拟盘的持仓、委托与交易记录，资金恢复为 ¥1,000,000。挑战进度与成长经验不受影响。</p>
        </Modal>
      )}
    </div>
  );
}
