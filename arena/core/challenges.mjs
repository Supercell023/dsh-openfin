// 历史复盘挑战引擎。纯函数：输入剧本 + 日K数据，产出状态与事件。
// 机制：T 日收盘后为 T+1 日挂单（市价/限价/止损/止盈），推进时按 T+1 的 OHLC 撮合。
// 不引入未来函数：客户端只能拿到当前 step 及之前的数据。
import { round, clamp, newId, nowIso } from './util.mjs';
import {
  validateQty,
  calcFees,
  alignPrice,
  priceDigitsFor,
  tickFor,
  sideLabel,
  orderTypeLabel,
} from './rules.mjs';
import { ArenaError, badRequest, notFound } from './errors.mjs';
import { tradeCoachNote } from './portfolio.mjs';

export function challengeDates(challenge, benchmark) {
  const bars = Array.isArray(benchmark) ? benchmark : [];
  return bars
    .filter((b) => b.date >= challenge.startDate && b.date <= challenge.endDate)
    .map((b) => b.date)
    .sort();
}

function indexBars(bars) {
  const map = new Map();
  for (const b of bars || []) map.set(b.date, b);
  return map;
}

function barOf(barIndex, symbol, date) {
  return barIndex.get(symbol)?.get(date) || null;
}

function lastKnownPrice(run, symbol) {
  const price = run.lastPrices?.[symbol];
  return Number(price) > 0 ? price : null;
}

export function startRun(challenge, { benchmark, now = Date.now() } = {}) {
  const dates = challengeDates(challenge, benchmark);
  if (dates.length < 2) throw badRequest('挑战数据尚未准备好（历史日K不足）', 'challenge_data_missing');
  const benchIndex = indexBars(benchmark);
  const firstBar = benchIndex.get(dates[0]);
  const run = {
    challengeId: challenge.id,
    status: 'active',
    step: 0,
    initialCash: challenge.initialCash,
    cash: challenge.initialCash,
    positions: [],
    orders: [],
    trades: [],
    lastPrices: {},
    equityHistory: [
      {
        date: dates[0],
        equity: challenge.initialCash,
        cash: challenge.initialCash,
        marketValue: 0,
        benchmark: firstBar ? firstBar.close : null,
      },
    ],
    peakEquity: challenge.initialCash,
    startedAt: nowIso(now),
    finishedAt: null,
    summary: null,
  };
  return run;
}

/** 用首个交易日的收盘价初始化各标的的最新价（startRun 之后由 server 传入 bars 调用） */
export function primeLastPrices(run, challenge, bars, benchmark) {
  const dates = challengeDates(challenge, benchmark);
  const idx = new Map();
  for (const sym of challenge.symbols) idx.set(sym.symbol, indexBars(bars.get(sym.symbol) || []));
  for (const s of challenge.symbols) {
    const bar = barOf(idx, s.symbol, dates[0]);
    if (bar) run.lastPrices[s.symbol] = bar.close;
  }
  return run;
}

export function queueOrder(run, challenge, input, now = Date.now()) {
  if (!run || run.status !== 'active') throw badRequest('挑战已结束，无法下单', 'challenge_not_active');
  const { symbol, side, type = 'market', qty, price } = input || {};
  const meta = challenge.symbols.find((s) => s.symbol === symbol);
  if (!meta) throw badRequest('该标的不可交易', 'symbol_not_allowed');
  if (side !== 'buy' && side !== 'sell') throw badRequest('方向只能是买入或卖出', 'bad_side');
  if (!['market', 'limit', 'stop_loss', 'take_profit'].includes(type)) throw badRequest('不支持的委托类型', 'bad_type');
  if (side === 'buy' && (type === 'stop_loss' || type === 'take_profit')) {
    throw badRequest('止损单/止盈单仅支持卖出', 'bad_type');
  }
  const qtyError = validateQty(qty);
  if (qtyError) throw badRequest(qtyError, 'bad_qty');
  const qtyNum = Number(qty);
  const last = lastKnownPrice(run, symbol);
  if (!last) throw badRequest('该标的当前没有参考价，可能停牌', 'no_price');

  let orderPrice = null;
  if (type !== 'market') {
    const p = Number(price);
    if (!Number.isFinite(p) || p <= 0) throw badRequest('请输入有效的委托价格', 'bad_price');
    orderPrice = alignPrice(p, meta.code);
    if (Math.abs(orderPrice - p) > tickFor(meta.code) * 0.51) {
      throw badRequest(`价格需为最小变动单位 ${tickFor(meta.code)} 的整数倍`, 'bad_price');
    }
    if (type === 'stop_loss' && orderPrice >= last) {
      throw badRequest(`止损价需低于当前参考价 ${last}`, 'bad_price');
    }
    if (type === 'take_profit' && orderPrice <= last) {
      throw badRequest(`止盈价需高于当前参考价 ${last}`, 'bad_price');
    }
  }

  if (side === 'sell') {
    const pos = run.positions.find((p) => p.symbol === symbol);
    const queuedSell = run.orders
      .filter((o) => o.symbol === symbol && o.side === 'sell' && o.status === 'queued')
      .reduce((sum, o) => sum + o.qty, 0);
    const available = (pos?.shares || 0) - queuedSell;
    if (qtyNum > available) {
      throw badRequest(`可卖数量不足：当前可卖 ${Math.max(0, available)} 股（已含在途卖单）`, 'insufficient_shares');
    }
  } else {
    const refPrice = orderPrice ?? round(last * 1.02, priceDigitsFor(meta.code));
    const reserve = round(qtyNum * refPrice + calcFees({ side: 'buy', amount: qtyNum * refPrice, code: meta.code }).total, 2);
    const queuedReserve = run.orders
      .filter((o) => o.side === 'buy' && o.status === 'queued')
      .reduce((sum, o) => {
        const p = o.price ?? round(lastKnownPrice(run, o.symbol) * 1.02, 2);
        return sum + round(o.qty * p + calcFees({ side: 'buy', amount: o.qty * p, code: o.code }).total, 2);
      }, 0);
    const available = round(run.cash - queuedReserve, 2);
    if (reserve > available + 1e-9) {
      throw badRequest(`可用资金不足：本单需预留约 ¥${reserve}，当前可用约 ¥${Math.max(0, available)}`, 'insufficient_cash');
    }
  }

  const order = {
    id: newId('cord'),
    symbol,
    code: meta.code,
    name: meta.name,
    side,
    type,
    qty: qtyNum,
    price: orderPrice,
    status: 'queued',
    placedAt: nowIso(now),
    placedStep: run.step,
    filledAt: null,
    filledDate: null,
    fillPrice: null,
    note: null,
  };
  run.orders.push(order);
  return order;
}

export function cancelQueuedOrder(run, orderId) {
  if (!run) throw badRequest('挑战尚未开始', 'challenge_not_active');
  const order = run.orders.find((o) => o.id === orderId);
  if (!order) throw new ArenaError('委托不存在', { status: 404, code: 'order_not_found' });
  if (order.status !== 'queued') throw badRequest('只有待成交的委托可以撤销', 'order_not_queued');
  order.status = 'cancelled';
  order.note = '已手动撤销';
  return order;
}

function fillPriceFor(order, bar) {
  if (!bar) return null;
  const o = bar.open;
  switch (order.type) {
    case 'market':
      return o;
    case 'limit':
      if (order.side === 'buy') {
        if (o <= order.price) return o;
        if (bar.low <= order.price) return order.price;
        return null;
      }
      if (o >= order.price) return o;
      if (bar.high >= order.price) return order.price;
      return null;
    case 'stop_loss':
      if (o <= order.price) return o;
      if (bar.low <= order.price) return order.price;
      return null;
    case 'take_profit':
      if (o >= order.price) return o;
      if (bar.high >= order.price) return order.price;
      return null;
    default:
      return null;
  }
}

function applyBuy(run, meta, qty, price) {
  const amount = round(qty * price, 2);
  const feeDetail = calcFees({ side: 'buy', amount, code: meta.code });
  const total = round(amount + feeDetail.total, 2);
  if (run.cash + 1e-9 < total) return { error: '资金不足' };
  run.cash = round(run.cash - total, 2);
  let pos = run.positions.find((p) => p.symbol === meta.symbol);
  if (!pos) {
    pos = { symbol: meta.symbol, code: meta.code, name: meta.name, shares: 0, costBasis: 0 };
    run.positions.push(pos);
  }
  pos.shares += qty;
  pos.costBasis = round(pos.costBasis + total, 2);
  return { amount, feeDetail, fee: feeDetail.total, total, realizedPnl: null, returnPct: null };
}

function applySell(run, meta, qty, price) {
  const pos = run.positions.find((p) => p.symbol === meta.symbol);
  if (!pos || pos.shares < qty) return { error: '持仓不足' };
  const amount = round(qty * price, 2);
  const feeDetail = calcFees({ side: 'sell', amount, code: meta.code });
  const proceeds = round(amount - feeDetail.total, 2);
  const soldCost = round(pos.costBasis * (qty / pos.shares), 4);
  const realizedPnl = round(proceeds - soldCost, 2);
  const returnPct = soldCost > 0 ? round((realizedPnl / soldCost) * 100, 2) : 0;
  pos.shares -= qty;
  pos.costBasis = round(pos.costBasis - soldCost, 2);
  if (pos.shares <= 0) run.positions = run.positions.filter((p) => p.symbol !== meta.symbol);
  run.cash = round(run.cash + proceeds, 2);
  return { amount, feeDetail, fee: feeDetail.total, proceeds, soldCost, realizedPnl, returnPct };
}

export function maxDrawdownFromHistory(history, initialCash) {
  let peak = initialCash;
  let maxDd = 0;
  for (const h of history || []) {
    peak = Math.max(peak, h.equity);
    if (peak > 0) maxDd = Math.max(maxDd, ((peak - h.equity) / peak) * 100);
  }
  return round(maxDd, 2);
}

/** 推进一个交易日：按下一日 OHLC 撮合挂单 → 收盘估值 → 写入权益曲线 → 若到终点则结算 */
export function advanceRun(challenge, run, { bars, benchmark, now = Date.now() } = {}) {
  if (!run || run.status !== 'active') throw badRequest('挑战已结束', 'challenge_not_active');
  const dates = challengeDates(challenge, benchmark);
  const nextIndex = run.step + 1;
  if (nextIndex >= dates.length) {
    finalizeRun(challenge, run, { dates, benchmark, now });
    return { run, events: [], finished: true, date: dates[run.step], reveal: null };
  }
  const targetDate = dates[nextIndex];
  const barIndex = new Map();
  for (const s of challenge.symbols) barIndex.set(s.symbol, indexBars(bars.get(s.symbol) || []));
  const benchIndex = indexBars(benchmark);
  const benchBar = benchIndex.get(targetDate);
  const events = [];
  const revealBars = {};

  for (const order of run.orders) {
    if (order.status !== 'queued') continue;
    const meta = challenge.symbols.find((s) => s.symbol === order.symbol);
    if (!meta) continue;
    const bar = barOf(barIndex, order.symbol, targetDate);
    if (!bar) {
      // 停牌：委托自动顺延
      continue;
    }
    const fillPrice = fillPriceFor(order, bar);
    if (fillPrice == null) {
      continue; // 未触发，条件单/限价单顺延
    }
    const price = alignPrice(fillPrice, meta.code);
    const digits = priceDigitsFor(meta.code);
    const result =
      order.side === 'buy' ? applyBuy(run, meta, order.qty, price) : applySell(run, meta, order.qty, price);
    if (result.error) {
      order.status = 'rejected';
      order.note = `${result.error}，委托作废`;
      order.filledDate = targetDate;
      events.push({
        kind: 'order',
        icon: '⚠️',
        title: '委托未成交',
        text: `${order.name} ${sideLabel(order.side)} ${order.qty} 股：${result.error}，委托作废。`,
      });
      continue;
    }
    order.status = 'filled';
    order.fillPrice = round(price, digits);
    order.filledDate = targetDate;
    order.filledAt = nowIso(now);
    order.fee = result.fee;
    const trade = {
      id: newId('ctr'),
      symbol: order.symbol,
      code: meta.code,
      name: meta.name,
      side: order.side,
      type: order.type,
      qty: order.qty,
      price: round(price, digits),
      amount: result.amount,
      fee: result.fee,
      feeDetail: result.feeDetail,
      realizedPnl: result.realizedPnl ?? null,
      returnPct: result.returnPct ?? null,
      date: targetDate,
      step: nextIndex,
      pctAtTrade: bar.pct,
      conditional: order.type !== 'market',
      orderId: order.id,
      at: nowIso(now),
      note: null,
    };
    trade.note = tradeCoachNote(trade);
    run.trades.push(trade);
    events.push({
      kind: 'trade',
      icon: order.side === 'buy' ? '🟢' : '🔴',
      title: `${order.type === 'market' ? '市价单' : orderTypeLabel(order.type) + '触发'} · ${sideLabel(order.side)}`,
      text: `${order.name} ${order.qty} 股 @ ¥${trade.price}，成交额 ¥${trade.amount}，费用 ¥${trade.fee}。${trade.note}`,
      tone: order.side === 'buy' ? 'buy' : 'sell',
    });
  }

  // 收盘更新
  for (const s of challenge.symbols) {
    const bar = barOf(barIndex, s.symbol, targetDate);
    if (bar) run.lastPrices[s.symbol] = bar.close;
    revealBars[s.symbol] = bar ? { ...bar } : null;
  }
  let marketValue = 0;
  for (const pos of run.positions) {
    const price = run.lastPrices[pos.symbol] ?? 0;
    marketValue += pos.shares * price;
  }
  marketValue = round(marketValue, 2);
  const cash = round(run.cash, 2);
  const equity = round(cash + marketValue, 2);
  const benchmarkClose = benchBar ? benchBar.close : run.equityHistory[run.equityHistory.length - 1]?.benchmark;
  const record = { date: targetDate, equity, cash, marketValue, benchmark: benchmarkClose };
  const lastRecord = run.equityHistory[run.equityHistory.length - 1];
  if (lastRecord && lastRecord.date === targetDate) run.equityHistory[run.equityHistory.length - 1] = record;
  else run.equityHistory.push(record);
  run.step = nextIndex;
  run.peakEquity = Math.max(run.peakEquity || run.initialCash, equity);

  const benchPct = benchBar && benchBar.pct != null ? benchBar.pct : null;
  events.push({
    kind: 'day',
    icon: '📅',
    title: `${targetDate} 收盘`,
    text: `沪深300 当日 ${benchPct == null ? '—' : (benchPct >= 0 ? '+' : '') + benchPct + '%'}，指数收于 ${round(benchmarkClose, 2)}；你的净值 ¥${equity}。`,
  });

  let reveal = {
    date: targetDate,
    benchmark: benchBar
      ? { date: targetDate, close: benchBar.close, pct: benchBar.pct, open: benchBar.open, high: benchBar.high, low: benchBar.low }
      : null,
    bars: revealBars,
    equity,
    cash,
    marketValue,
    benchmarkClose,
  };

  if (nextIndex >= dates.length - 1) {
    finalizeRun(challenge, run, { dates, benchmark, now, events });
  }
  return { run, events, finished: run.status === 'finished', date: targetDate, reveal };
}

export function finalizeRun(challenge, run, { dates, benchmark, now = Date.now(), events = [] } = {}) {
  if (run.status === 'finished') return run;
  const ds = dates || challengeDates(challenge, benchmark);
  for (const order of run.orders) {
    if (order.status === 'queued') {
      order.status = 'cancelled';
      order.note = '挑战结束，未成交委托自动取消';
    }
  }
  const benchIndex = indexBars(benchmark);
  const firstBar = benchIndex.get(ds[0]);
  const lastBar = benchIndex.get(ds[ds.length - 1]);
  const startClose = firstBar ? firstBar.close : null;
  const endClose = lastBar ? lastBar.close : null;
  const lastEq = run.equityHistory[run.equityHistory.length - 1];
  const finalEquity = lastEq ? lastEq.equity : run.cash;
  const returnPct = round(((finalEquity - run.initialCash) / run.initialCash) * 100, 2);
  const benchmarkReturnPct =
    startClose && endClose ? round(((endClose - startClose) / startClose) * 100, 2) : 0;
  const alphaPct = round(returnPct - benchmarkReturnPct, 2);
  const maxDrawdownPct = maxDrawdownFromHistory(run.equityHistory, run.initialCash);
  const sells = run.trades.filter((t) => t.side === 'sell');
  const wins = sells.filter((t) => t.realizedPnl > 0);
  const losses = sells.filter((t) => t.realizedPnl < 0);
  const totalFees = round(run.trades.reduce((s, t) => s + (t.fee || 0), 0), 2);

  const star1 = true;
  const star2 = run.trades.length >= 1 && alphaPct > 0;
  const t3Return = challenge.targets?.threeStarReturn ?? 8;
  const t3Dd = challenge.targets?.threeStarMaxDrawdown ?? 10;
  const star3 = star2 && returnPct >= t3Return && maxDrawdownPct <= t3Dd;
  const stars = star1 ? (star3 ? 3 : star2 ? 2 : 1) : 0;
  if (stars >= 1 && events) {
    events.push({
      kind: 'challenge-finish',
      icon: stars === 3 ? '🌟' : stars === 2 ? '⭐' : '🏁',
      title: `挑战结束 · ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`,
      text: `${challenge.title}：收益 ${returnPct >= 0 ? '+' : ''}${returnPct}%，沪深300 ${benchmarkReturnPct >= 0 ? '+' : ''}${benchmarkReturnPct}%，超额 ${alphaPct >= 0 ? '+' : ''}${alphaPct}%。`,
    });
  }
  run.status = 'finished';
  run.finishedAt = nowIso(now);
  run.summary = {
    challengeId: challenge.id,
    dateRange: { start: ds[0], end: ds[ds.length - 1] },
    finalEquity,
    initialCash: run.initialCash,
    returnPct,
    benchmarkReturnPct,
    alphaPct,
    maxDrawdownPct,
    trades: run.trades.length,
    buys: run.trades.filter((t) => t.side === 'buy').length,
    sells: sells.length,
    wins: wins.length,
    losses: losses.length,
    winRate: sells.length ? Math.round((wins.length / sells.length) * 100) : 0,
    totalFees,
    activeDays: run.equityHistory.length,
    stars,
    starsDetail: [
      { star: 1, achieved: star1, label: '活下来：推进到挑战结束' },
      { star: 2, achieved: star2, label: `${challenge.twoStarLabel}（需至少 1 笔成交）` },
      { star: 3, achieved: star3, label: challenge.threeStarLabel },
    ],
    finishedAt: run.finishedAt,
    totalAssets: round(finalEquity, 2),
    positionsLeft: run.positions.map((p) => ({
      symbol: p.symbol,
      name: p.name,
      shares: p.shares,
      costBasis: p.costBasis,
      lastPrice: run.lastPrices[p.symbol] ?? null,
      marketValue: round(p.shares * (run.lastPrices[p.symbol] ?? 0), 2),
    })),
  };
  return run;
}

/** 当前（进行中或已结束）的运行指标 */
export function runMetrics(challenge, run, { benchmark } = {}) {
  if (!run) return null;
  const lastEq = run.equityHistory[run.equityHistory.length - 1];
  const ds = benchmark ? challengeDates(challenge, benchmark) : [];
  const benchIndex = indexBars(benchmark || []);
  const startClose = ds.length ? benchIndex.get(ds[0])?.close : null;
  const currentDate = ds[run.step] || lastEq?.date;
  const currentClose = currentDate ? benchIndex.get(currentDate)?.close : lastEq?.benchmark;
  const equity = lastEq ? lastEq.equity : run.cash;
  const returnPct = round(((equity - run.initialCash) / run.initialCash) * 100, 2);
  const benchmarkReturnPct =
    startClose && currentClose ? round(((currentClose - startClose) / startClose) * 100, 2) : 0;
  const alphaPct = round(returnPct - benchmarkReturnPct, 2);
  const positions = run.positions.map((p) => {
    const price = run.lastPrices[p.symbol] ?? 0;
    const marketValue = round(p.shares * price, 2);
    return {
      symbol: p.symbol,
      code: p.code,
      name: p.name,
      shares: p.shares,
      costBasis: p.costBasis,
      avgCost: p.shares ? round(p.costBasis / p.shares, 3) : 0,
      price,
      marketValue,
      pnl: round(marketValue - p.costBasis, 2),
      pnlPct: p.costBasis > 0 ? round(((marketValue - p.costBasis) / p.costBasis) * 100, 2) : 0,
    };
  });
  return {
    at: nowIso(),
    challengeId: challenge.id,
    step: run.step,
    totalDays: ds.length || null,
    currentDate,
    equity,
    cash: round(run.cash, 2),
    marketValue: round(positions.reduce((s, p) => s + p.marketValue, 0), 2),
    initialCash: run.initialCash,
    returnPct,
    benchmarkReturnPct,
    alphaPct,
    maxDrawdownPct: maxDrawdownFromHistory(run.equityHistory, run.initialCash),
    trades: run.trades.length,
    positions,
    queuedOrders: run.orders.filter((o) => o.status === 'queued').length,
  };
}

/** 只返回当前 step 及之前的行情，杜绝未来函数 */
export function visibleMarket(challenge, run, bars, benchmark) {
  const ds = challengeDates(challenge, benchmark);
  const visibleDates = ds.slice(0, run.step + 1);
  const cutoff = visibleDates[visibleDates.length - 1] || '';
  const benchIndex = indexBars(benchmark);
  const kline = {};
  for (const s of challenge.symbols) {
    const arr = (bars.get(s.symbol) || []).filter((b) => b.date <= cutoff);
    kline[s.symbol] = arr.map((b) => ({
      date: b.date,
      open: b.open,
      high: b.high,
      low: b.low,
      close: b.close,
      pct: b.pct,
      volume: b.volume,
    }));
  }
  const bench = visibleDates.map((d) => {
    const b = benchIndex.get(d);
    return b ? { date: d, close: b.close, pct: b.pct } : { date: d, close: null, pct: null };
  });
  return {
    dates: visibleDates,
    kline,
    benchmark: bench,
    equityHistory: run.equityHistory.filter((h) => h.date <= cutoff),
  };
}

/** 组装给前端的挑战视图 */
export function challengeView(challenge, run, { bars, benchmark, career } = {}) {
  const meta = {
    id: challenge.id,
    title: challenge.title,
    subtitle: challenge.subtitle,
    era: challenge.era,
    difficulty: challenge.difficulty,
    days: challenge.days,
    startDate: challenge.startDate,
    endDate: challenge.endDate,
    initialCash: challenge.initialCash,
    xpReward: challenge.xpReward,
    tags: challenge.tags,
    symbols: challenge.symbols,
    benchmark: challenge.benchmark,
    intro: challenge.intro,
    prompt: challenge.prompt,
    lesson: challenge.lesson,
    outcome: challenge.outcome,
    targets: challenge.targets,
    twoStarLabel: challenge.twoStarLabel,
    threeStarLabel: challenge.threeStarLabel,
  };
  const best = career?.runs?.[challenge.id] || null;
  if (!run) {
    return { meta, status: 'idle', run: null, metrics: null, market: null, best };
  }
  const dates = benchmark ? challengeDates(challenge, benchmark) : [];
  const totalDays = dates.length || challenge.days;
  return {
    meta,
    status: run.status,
    run: {
      challengeId: run.challengeId,
      status: run.status,
      step: run.step,
      totalDays,
      currentDate: dates[run.step] || run.equityHistory[run.equityHistory.length - 1]?.date,
      isLastDay: dates.length ? run.step >= dates.length - 1 : false,
      initialCash: run.initialCash,
      cash: run.cash,
      positions: run.positions,
      orders: run.orders,
      trades: run.trades,
      lastPrices: run.lastPrices,
      equityHistory: run.equityHistory,
      startedAt: run.startedAt,
      finishedAt: run.finishedAt,
      summary: run.summary,
    },
    metrics: runMetrics(challenge, run, { benchmark }),
    market: bars && benchmark ? visibleMarket(challenge, run, bars, benchmark) : null,
    best,
  };
}

