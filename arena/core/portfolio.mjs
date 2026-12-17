// 模拟赛季引擎：开户、费用、T+1、市价/限价/条件单、持仓估值、对手排名、赛季结算。
// 约定：所有函数就地修改传入的 state / season，并且在任何修改之前完成校验（失败抛 ArenaError）。
import {
  FEE_RULES,
  calcFees,
  validateQty,
  validateNotional,
  limitPrices,
  alignPrice,
  isFundCode,
  priceDigitsFor,
  orderTypeLabel,
} from './rules.mjs';
import { ArenaError, badRequest, notFound, conflict } from './errors.mjs';
import { round, newId, nowIso, parseSecid, clamp } from './util.mjs';
import {
  BENCHMARK,
  BOTS,
} from '../content/market-people.mjs';
import { SEASON_DAYS } from '../content/career.mjs';

export function validateInitialCash(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 10000) throw badRequest('初始资金至少 10,000 元');
  if (n > 100000000) throw badRequest('初始资金最多 100,000,000 元');
  return round(n, 2);
}

function quoteOf(quotes, symbol) {
  if (!quotes) return null;
  return quotes[symbol] || (typeof quotes.get === 'function' ? quotes.get(symbol) : null) || null;
}

function normalizeCodeName(symbol, quote, fallback = {}) {
  const parsed = parseSecid(symbol) || {};
  return {
    code: quote?.code || parsed.code || fallback.code || '',
    name: quote?.name || fallback.name || symbol,
  };
}

function buildBot(def, initialCash, tradeDate, quotes) {
  const bot = {
    id: def.id,
    name: def.name,
    avatar: def.avatar,
    style: def.style,
    tagline: def.tagline,
    color: def.color,
    cash: initialCash,
    initialCash,
    positions: [],
    feePaid: 0,
  };
  for (const alloc of def.alloc) {
    const quote = quoteOf(quotes, alloc.symbol);
    if (!quote || !(quote.price > 0)) continue;
    const budget = initialCash * alloc.weight * 0.9995;
    let qty = Math.floor(budget / quote.price / FEE_RULES.lotSize) * FEE_RULES.lotSize;
    while (qty >= FEE_RULES.lotSize) {
      const amount = round(qty * quote.price, 2);
      const fee = calcFees({ side: 'buy', amount, code: quote.code }).total;
      if (amount + fee <= bot.cash) break;
      qty -= FEE_RULES.lotSize;
    }
    if (qty < FEE_RULES.lotSize) continue;
    const amount = round(qty * quote.price, 2);
    const fee = calcFees({ side: 'buy', amount, code: quote.code }).total;
    bot.cash = round(bot.cash - amount - fee, 2);
    bot.feePaid = round(bot.feePaid + fee, 2);
    const { code, name } = normalizeCodeName(alloc.symbol, quote, alloc);
    bot.positions.push({
      symbol: alloc.symbol,
      code,
      name,
      shares: qty,
      costBasis: round(amount + fee, 2),
    });
  }
  return bot;
}

/** 新赛季开户：记录基准起点，并按权重为六位对手建仓 */
export function createSeason({
  id = 1,
  initialCash,
  now = Date.now(),
  tradeDate,
  quotes,
  durationDays = SEASON_DAYS,
  botDefs = BOTS,
  benchmark = BENCHMARK,
}) {
  const cash = validateInitialCash(initialCash);
  if (!tradeDate) throw badRequest('无法确定交易日');
  const benchQuote = quoteOf(quotes, benchmark.symbol);
  if (!benchQuote || !(benchQuote.price > 0)) {
    throw new ArenaError('沪深300 基准行情暂时不可用，请稍后再试', { status: 503, code: 'benchmark_unavailable' });
  }
  const at = nowIso(now);
  const endsAt = new Date(now + durationDays * 86400000).toISOString();
  const bots = botDefs.map((def) => buildBot(def, cash, tradeDate, quotes));
  return {
    id,
    name: `模拟交易 · 第 ${id} 赛季`,
    status: 'active',
    initialCash: cash,
    cash,
    startedAt: at,
    endsAt,
    durationDays,
    positions: [],
    orders: [],
    trades: [],
    equityHistory: [
      {
        date: tradeDate,
        equity: cash,
        cash,
        marketValue: 0,
        benchmark: round(benchQuote.price, 2),
        at,
      },
    ],
    benchmark: {
      symbol: benchmark.symbol,
      code: benchmark.code,
      name: benchmark.name,
      startClose: round(benchQuote.price, 2),
      startDate: tradeDate,
      lastClose: round(benchQuote.price, 2),
    },
    bots,
    missions: null,
    peakEquity: cash,
    lastTradeDate: tradeDate,
    lastRefreshAt: at,
    endedAt: null,
    summary: null,
  };
}

function ensureActive(state) {
  if (!state.season) throw badRequest('还没有开启赛季，请先开户');
  if (state.season.status !== 'active') throw conflict('赛季已结束，请开始新赛季', 'season_ended');
}

export function findPosition(state, symbol) {
  return state.season.positions.find((p) => p.symbol === symbol) || null;
}

/** 买入挂单冻结的资金（按挂单价格与费用估算） */
export function reserveOfOrder(order) {
  if (!order || order.status !== 'pending' || order.side !== 'buy') return 0;
  const amount = round(order.qty * order.price, 2);
  return round(amount + calcFees({ side: 'buy', amount, code: order.code }).total, 2);
}

export function reservedCash(state) {
  return round(
    state.season.orders
      .filter((o) => o.status === 'pending' && o.side === 'buy')
      .reduce((sum, o) => sum + reserveOfOrder(o), 0),
    2,
  );
}

export function availableCash(state) {
  return round(state.season.cash - reservedCash(state), 2);
}

/** 可卖数量：扣除当日买入（T+1）与在途卖单冻结 */
export function availableShares(state, symbol, tradeDate, ignoreOrderId = null) {
  const pos = findPosition(state, symbol);
  if (!pos) return 0;
  const frozenToday = (pos.lots || [])
    .filter((lot) => lot.date === tradeDate)
    .reduce((sum, lot) => sum + lot.shares, 0);
  const reservedSell = state.season.orders
    .filter(
      (o) =>
        o.status === 'pending' &&
        o.side === 'sell' &&
        o.symbol === symbol &&
        o.id !== ignoreOrderId,
    )
    .reduce((sum, o) => sum + o.qty, 0);
  return Math.max(0, pos.shares - frozenToday - reservedSell);
}

export function tradeCoachNote(trade) {
  const pct = Number(trade.pctAtTrade) || 0;
  if (trade.side === 'buy') {
    if (pct >= 5) {
      return `追高警示：当日已涨 ${pct.toFixed(2)}%，你买在了情绪偏热的位置。先问自己：如果明天低开 5%，还拿得住吗？`;
    }
    if (pct <= -5) {
      return `逆势低吸：当日下跌 ${Math.abs(pct).toFixed(2)}%。便宜不等于安全，先确认逻辑没变再出手。`;
    }
    return `按计划买入，仓位决定心态——下单前想好止损位了吗？`;
  }
  const pnl = trade.realizedPnl || 0;
  const ret = Number(trade.returnPct) || 0;
  if (pnl > 0) {
    return `落袋为安：实现盈利 +¥${pnl.toFixed(2)}（+${ret.toFixed(2)}%）。问问自己：当初的买入逻辑兑现了吗？`;
  }
  if (pnl < 0) {
    return `止损离场：实现亏损 ¥${Math.abs(pnl).toFixed(2)}（${ret.toFixed(2)}%）。截断亏损是纪律，不是失败；别让一次小亏拖成深套。`;
  }
  return '保本离场：这笔交易几乎没赚没亏，但费用和时间也是成本。';
}

function applyBuy(state, { symbol, code, name, qty, fillPrice, fee, amount, total, tradeDate, at, type, conditional, orderId, pctAtTrade, pnl, extra = {} }) {
  const season = state.season;
  season.cash = round(season.cash - total, 2);
  let pos = findPosition(state, symbol);
  if (!pos) {
    pos = {
      symbol,
      code,
      name,
      shares: 0,
      costBasis: 0,
      lots: [],
    };
    season.positions.push(pos);
  }
  pos.name = name || pos.name;
  pos.shares += qty;
  pos.costBasis = round(pos.costBasis + total, 2);
  const sameDay = pos.lots.find((lot) => lot.date === tradeDate);
  if (sameDay) {
    sameDay.shares += qty;
    sameDay.price = round((sameDay.price * (sameDay.shares - qty) + qty * fillPrice) / sameDay.shares, 3);
  } else {
    pos.lots.push({ shares: qty, date: tradeDate, price: fillPrice });
  }
  const trade = {
    id: newId('trd'),
    symbol,
    code,
    name: pos.name,
    side: 'buy',
    type,
    qty,
    price: fillPrice,
    amount,
    fee,
    feeDetail: extra.feeDetail,
    realizedPnl: 0,
    returnPct: 0,
    at,
    tradeDate,
    pctAtTrade,
    conditional: Boolean(conditional),
    orderId,
    note: '',
    ...extra.fields,
  };
  trade.note = tradeCoachNote(trade);
  season.trades.push(trade);
  return trade;
}

function reduceLots(pos, qty, frozenDate) {
  let left = qty;
  for (const lot of pos.lots) {
    if (left <= 0) break;
    if (lot.date === frozenDate) continue;
    const take = Math.min(lot.shares, left);
    lot.shares -= take;
    left -= take;
  }
  pos.lots = pos.lots.filter((lot) => lot.shares > 0);
}

function applySell(state, { symbol, code, name, qty, fillPrice, fee, amount, tradeDate, at, type, conditional, orderId, pctAtTrade, extra = {} }) {
  const season = state.season;
  const pos = findPosition(state, symbol);
  if (!pos) throw badRequest('没有可卖出的持仓');
  const soldCost = round(pos.costBasis * (qty / pos.shares), 2);
  const proceeds = round(amount - fee, 2);
  const realizedPnl = round(proceeds - soldCost, 2);
  const returnPct = soldCost > 0 ? round((realizedPnl / soldCost) * 100, 2) : 0;
  season.cash = round(season.cash + proceeds, 2);
  pos.shares -= qty;
  pos.costBasis = round(pos.costBasis - soldCost, 2);
  reduceLots(pos, qty, tradeDate);
  if (pos.shares <= 0) {
    season.positions = season.positions.filter((p) => p.symbol !== symbol);
  }
  const trade = {
    id: newId('trd'),
    symbol,
    code,
    name: name || pos.name,
    side: 'sell',
    type,
    qty,
    price: fillPrice,
    amount,
    fee,
    feeDetail: extra.feeDetail,
    realizedPnl,
    returnPct,
    at,
    tradeDate,
    pctAtTrade,
    conditional: Boolean(conditional),
    orderId,
    soldCost,
    note: '',
    ...extra.fields,
  };
  trade.note = tradeCoachNote(trade);
  season.trades.push(trade);
  return trade;
}

function checkQuote(quote) {
  if (!quote || !(quote.price > 0)) {
    throw new ArenaError('该标的暂无有效行情（可能停牌或代码有误）', { status: 422, code: 'no_quote' });
  }
}

function checkPriceBounds(price, quote, code, name) {
  let up = quote.limitUp > 0 ? quote.limitUp : null;
  let down = quote.limitDown > 0 ? quote.limitDown : null;
  if (up == null || down == null) {
    const lp = limitPrices(quote.prevClose, code, name);
    up = up ?? lp.limitUp;
    down = down ?? lp.limitDown;
  }
  const aligned = alignPrice(price, code);
  if (up != null && aligned > up + 1e-9) {
    throw badRequest(`委托价不能高于涨停价 ¥${up.toFixed(priceDigitsFor(code))}`);
  }
  if (down != null && aligned < down - 1e-9) {
    throw badRequest(`委托价不能低于跌停价 ¥${down.toFixed(priceDigitsFor(code))}`);
  }
  return aligned;
}

function trimOrders(season, max = 160) {
  if (season.orders.length <= max) return;
  const pending = season.orders.filter((o) => o.status === 'pending');
  const rest = season.orders.filter((o) => o.status !== 'pending');
  const keep = Math.max(0, max - pending.length);
  season.orders = [...pending, ...rest.slice(-keep)];
}

function createOrderRecord({ symbol, quote, side, type, qty, price, at }) {
  const { code, name } = normalizeCodeName(symbol, quote);
  return {
    id: newId('ord'),
    symbol,
    code,
    name,
    side,
    type,
    qty,
    price: round(price, priceDigitsFor(code)),
    status: 'pending',
    createdAt: at,
    updatedAt: at,
    filledAt: null,
    filledPrice: null,
    fee: 0,
    note: '',
  };
}

function fillExistingOrder(state, order, quote, { tradeDate, now, ignoreReserve = false }) {
  const at = nowIso(now);
  const season = state.season;
  checkQuote(quote);
  const { code, name } = normalizeCodeName(order.symbol, quote);
  const fillPrice = round(quote.price, priceDigitsFor(code));
  const amount = round(order.qty * fillPrice, 2);
  const feeDetail = calcFees({ side: order.side, amount, code });
  const fee = feeDetail.total;
  if (order.side === 'buy') {
    const total = round(amount + fee, 2);
    const avail = ignoreReserve ? round(availableCash(state) + reserveOfOrder(order), 2) : availableCash(state);
    if (total > avail + 1e-9 || total > season.cash + 1e-9) {
      throw new ArenaError('可用资金不足', { status: 422, code: 'insufficient_cash' });
    }
    order.status = 'filled';
    order.updatedAt = at;
    order.filledAt = at;
    order.filledPrice = fillPrice;
    order.fee = fee;
    order.note = '';
    const trade = applyBuy(state, {
      symbol: order.symbol,
      code,
      name,
      qty: order.qty,
      fillPrice,
      fee,
      amount,
      total,
      tradeDate,
      at,
      type: order.type,
      conditional: order.type !== 'market',
      orderId: order.id,
      pctAtTrade: quote.pct,
      extra: { feeDetail, fields: {} },
    });
    return trade;
  }
  const sellable = availableShares(state, order.symbol, tradeDate, order.id);
  if (order.qty > sellable + 1e-9) {
    throw new ArenaError('可卖数量不足（T+1 或持仓已变化）', { status: 422, code: 'insufficient_shares' });
  }
  order.status = 'filled';
  order.updatedAt = at;
  order.filledAt = at;
  order.filledPrice = fillPrice;
  order.fee = fee;
  const trade = applySell(state, {
    symbol: order.symbol,
    code,
    name,
    qty: order.qty,
    fillPrice,
    fee,
    amount,
    tradeDate,
    at,
    type: order.type,
    conditional: order.type !== 'market',
    orderId: order.id,
    pctAtTrade: quote.pct,
    extra: { feeDetail },
  });
  return trade;
}

function orderTriggered(order, price) {
  if (order.type === 'limit') return order.side === 'buy' ? price <= order.price : price >= order.price;
  if (order.type === 'stop_loss') return price <= order.price;
  if (order.type === 'take_profit') return price >= order.price;
  return false;
}

/**
 * 下单入口：市价单立即成交；限价/止损/止盈单若当前价已满足条件也立即成交，否则挂单等待刷新撮合。
 * 返回 { order, trade }；trade 为 null 表示挂单成功。
 */
export function placeOrder(state, { symbol, side, type = 'market', qty, price, quote, tradeDate, now = Date.now() }) {
  ensureActive(state);
  const season = state.season;
  if (!['buy', 'sell'].includes(side)) throw badRequest('交易方向有误');
  if (!['market', 'limit', 'stop_loss', 'take_profit'].includes(type)) throw badRequest('订单类型有误');
  if ((type === 'stop_loss' || type === 'take_profit') && side !== 'sell') {
    throw badRequest('止损单/止盈单仅支持卖出');
  }
  checkQuote(quote);
  const { code, name } = normalizeCodeName(symbol, quote);
  const qtyError = validateQty(qty);
  if (qtyError) throw badRequest(qtyError);
  const qtyNum = Number(qty);
  const at = nowIso(now);
  const digits = priceDigitsFor(code);

  if (type === 'market') {
    const fillPrice = round(quote.price, digits);
    const amount = round(qtyNum * fillPrice, 2);
    const notionalError = validateNotional(amount);
    if (notionalError) throw badRequest(notionalError);
    const feeDetail = calcFees({ side, amount, code });
    if (side === 'buy') {
      const total = round(amount + feeDetail.total, 2);
      if (total > availableCash(state) + 1e-9) {
        throw new ArenaError(
          `可用资金不足：需要 ¥${total.toFixed(2)}（含费用），当前可用 ¥${availableCash(state).toFixed(2)}`,
          { status: 422, code: 'insufficient_cash' },
        );
      }
    } else {
      const sellable = availableShares(state, symbol, tradeDate);
      if (qtyNum > sellable + 1e-9) {
        throw new ArenaError(
          `可卖数量不足：可卖 ${sellable} 股${qtyNum > sellable ? '（当日买入的部分需 T+1 次日才能卖出）' : ''}`,
          { status: 422, code: 'insufficient_shares' },
        );
      }
    }
    const order = createOrderRecord({ symbol, quote, side, type, qty: qtyNum, price: fillPrice, at });
    order.status = 'filled';
    order.filledAt = at;
    order.filledPrice = fillPrice;
    order.fee = feeDetail.total;
    season.orders.push(order);
    const trade =
      side === 'buy'
        ? applyBuy(state, {
            symbol,
            code,
            name,
            qty: qtyNum,
            fillPrice,
            fee: feeDetail.total,
            amount,
            total: round(amount + feeDetail.total, 2),
            tradeDate,
            at,
            type,
            conditional: false,
            orderId: order.id,
            pctAtTrade: quote.pct,
            extra: { feeDetail, fields: {} },
          })
        : applySell(state, {
            symbol,
            code,
            name,
            qty: qtyNum,
            fillPrice,
            fee: feeDetail.total,
            amount,
            tradeDate,
            at,
            type,
            conditional: false,
            orderId: order.id,
            pctAtTrade: quote.pct,
            extra: { feeDetail },
          });
    trimOrders(season);
    return { order, trade };
  }

  // 限价 / 止损 / 止盈
  if (!(Number(price) > 0)) throw badRequest('请输入有效的委托价');
  const aligned = checkPriceBounds(Number(price), quote, code, name);
  const amountAtPrice = round(qtyNum * aligned, 2);
  const notionalError = validateNotional(amountAtPrice);
  if (notionalError) throw badRequest(notionalError);
  const atPriceFees = calcFees({ side, amount: amountAtPrice, code });
  const currentPrice = round(quote.price, digits);
  const triggeredNow = orderTriggered({ type, side, price: aligned }, quote.price);

  if (!triggeredNow) {
    if (side === 'buy') {
      const reserve = round(amountAtPrice + atPriceFees.total, 2);
      if (reserve > availableCash(state) + 1e-9) {
        throw new ArenaError(
          `可用资金不足：挂单需冻结 ¥${reserve.toFixed(2)}（含费用），当前可用 ¥${availableCash(state).toFixed(2)}`,
          { status: 422, code: 'insufficient_cash' },
        );
      }
    } else {
      const sellable = availableShares(state, symbol, tradeDate);
      if (qtyNum > sellable + 1e-9) {
        throw new ArenaError(
          `可卖数量不足：可卖 ${sellable} 股${qtyNum > sellable ? '（当日买入的部分需 T+1 次日才能卖出）' : ''}`,
          { status: 422, code: 'insufficient_shares' },
        );
      }
    }
  }

  const order = createOrderRecord({ symbol, quote, side, type, qty: qtyNum, price: aligned, at });
  season.orders.push(order);
  if (triggeredNow) {
    // 当前价已满足条件 → 按当前价立即成交（对买方不会高于限价，对卖方不会低于限价）
    const feeDetail = calcFees({ side, amount: round(qtyNum * currentPrice, 2), code });
    if (side === 'buy') {
      const total = round(qtyNum * currentPrice + feeDetail.total, 2);
      // 本单仍为 pending，availableCash 会扣掉它自己的冻结额，这里加回来
      const ownReserve = reserveOfOrder(order);
      if (total > availableCash(state) + ownReserve + 1e-9) {
        // 撤销刚才加入的订单
        season.orders = season.orders.filter((o) => o.id !== order.id);
        throw new ArenaError('可用资金不足', { status: 422, code: 'insufficient_cash' });
      }
      order.status = 'filled';
      order.updatedAt = at;
      order.filledAt = at;
      order.filledPrice = currentPrice;
      order.fee = feeDetail.total;
      const trade = applyBuy(state, {
        symbol,
        code,
        name,
        qty: qtyNum,
        fillPrice: currentPrice,
        fee: feeDetail.total,
        amount: round(qtyNum * currentPrice, 2),
        total,
        tradeDate,
        at,
        type,
        conditional: true,
        orderId: order.id,
        pctAtTrade: quote.pct,
        extra: { feeDetail, fields: {} },
      });
      trimOrders(season);
      return { order, trade };
    }
    const sellable = availableShares(state, symbol, tradeDate, order.id);
    if (qtyNum > sellable + 1e-9) {
      season.orders = season.orders.filter((o) => o.id !== order.id);
      throw new ArenaError('可卖数量不足（T+1 或持仓已变化）', { status: 422, code: 'insufficient_shares' });
    }
    order.status = 'filled';
    order.updatedAt = at;
    order.filledAt = at;
    order.filledPrice = currentPrice;
    order.fee = feeDetail.total;
    const trade = applySell(state, {
      symbol,
      code,
      name,
      qty: qtyNum,
      fillPrice: currentPrice,
      fee: feeDetail.total,
      amount: round(qtyNum * currentPrice, 2),
      tradeDate,
      at,
      type,
      conditional: true,
      orderId: order.id,
      pctAtTrade: quote.pct,
      extra: { feeDetail },
    });
    trimOrders(season);
    return { order, trade };
  }
  trimOrders(season);
  return { order, trade: null };
}

export function cancelOrder(state, { orderId, now = Date.now() }) {
  ensureActive(state);
  const order = state.season.orders.find((o) => o.id === orderId);
  if (!order) throw notFound('订单不存在', 'order_not_found');
  if (order.status !== 'pending') throw conflict('只有挂单中的委托可以撤销', 'order_not_pending');
  order.status = 'cancelled';
  order.updatedAt = nowIso(now);
  return order;
}

/**
 * 刷新时撮合挂单（按挂单先后）。返回 { filled: [{order, trade}], rejected: [order], events }
 */
export function evaluatePendingOrders(state, { quotes, tradeDate, now = Date.now() }) {
  const season = state.season;
  const result = { filled: [], rejected: [], events: [] };
  if (!season || season.status !== 'active') return result;
  const pending = season.orders.filter((o) => o.status === 'pending').sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
  for (const order of pending) {
    const quote = quoteOf(quotes, order.symbol);
    if (!quote || !(quote.price > 0)) continue;
    if (!orderTriggered(order, quote.price)) continue;
    try {
      const trade = fillExistingOrder(state, order, quote, { tradeDate, now, ignoreReserve: true });
      result.filled.push({ order, trade });
      result.events.push({
        kind: 'order',
        icon: order.side === 'buy' ? '🟢' : '🔴',
        title: `${orderTypeLabel(order.type)}触发`,
        text: `${order.name} ${order.side === 'buy' ? '买入' : '卖出'} ${order.qty} 股 @ ¥${order.filledPrice}（${order.type === 'limit' ? '限价' : order.type === 'stop_loss' ? '止损' : '止盈'} ¥${order.price}）`,
      });
    } catch (err) {
      if (!(err instanceof ArenaError)) throw err;
      order.status = 'rejected';
      order.updatedAt = nowIso(now);
      order.note = err.message || '撮合失败';
      result.rejected.push(order);
      result.events.push({
        kind: 'order',
        icon: '⚠️',
        title: '条件单失效',
        text: `${order.name} ${order.side === 'buy' ? '买入' : '卖出'} ${order.qty} 股：${order.note}`,
      });
    }
  }
  return result;
}

export function positionCostBasis(pos) {
  return pos.costBasis;
}

/** 估值：持仓明细、收益、基准对比、回撤、对手排行榜、诊断所需统计 */
export function valuate(state, quotes) {
  const season = state.season;
  if (!season) return null;
  const benchQuote = quoteOf(quotes, season.benchmark.symbol);
  const benchmarkClose = benchQuote?.price > 0 ? benchQuote.price : season.benchmark.lastClose || season.benchmark.startClose;
  const benchStart = season.benchmark.startClose || benchmarkClose || 1;

  const positions = season.positions.map((pos) => {
    const quote = quoteOf(quotes, pos.symbol);
    const avgCost = pos.shares > 0 ? pos.costBasis / pos.shares : 0;
    const price = quote?.price > 0 ? quote.price : avgCost;
    const prevClose = quote?.prevClose > 0 ? quote.prevClose : price;
    const marketValue = round(pos.shares * price, 2);
    const pnl = round(marketValue - pos.costBasis, 2);
    const pnlPct = pos.costBasis > 0 ? round((pnl / pos.costBasis) * 100, 2) : 0;
    const todayPnl = round((price - prevClose) * pos.shares, 2);
    return {
      symbol: pos.symbol,
      code: pos.code,
      name: pos.name,
      shares: pos.shares,
      avgCost: round(avgCost, 4),
      costBasis: round(pos.costBasis, 2),
      price,
      prevClose,
      change: quote?.change ?? round(price - prevClose, 3),
      pct: quote?.pct ?? (prevClose > 0 ? round(((price - prevClose) / prevClose) * 100, 2) : 0),
      marketValue,
      pnl,
      pnlPct,
      todayPnl,
      quoteAvailable: Boolean(quote?.price > 0),
    };
  });
  const marketValue = round(positions.reduce((sum, p) => sum + p.marketValue, 0), 2);
  const equity = round(season.cash + marketValue, 2);
  const returnPct = season.initialCash > 0 ? round(((equity - season.initialCash) / season.initialCash) * 100, 2) : 0;
  const benchReturnPct = benchStart > 0 ? round(((benchmarkClose - benchStart) / benchStart) * 100, 2) : 0;
  const alphaPct = round(returnPct - benchReturnPct, 2);
  const todayPnl = round(positions.reduce((sum, p) => sum + p.todayPnl, 0), 2);
  const baseForToday = equity - todayPnl;
  const todayPnlPct = baseForToday > 0 ? round((todayPnl / baseForToday) * 100, 2) : 0;

  // 最大回撤（用每日权益历史 + 当前权益）
  const curve = [...season.equityHistory.map((h) => h.equity), equity];
  let peak = -Infinity;
  let maxDrawdownPct = 0;
  for (const value of curve) {
    if (value > peak) peak = value;
    if (peak > 0) {
      const dd = ((peak - value) / peak) * 100;
      if (dd > maxDrawdownPct) maxDrawdownPct = dd;
    }
  }
  maxDrawdownPct = round(maxDrawdownPct, 2);

  const trades = season.trades;
  const sells = trades.filter((t) => t.side === 'sell');
  const wins = sells.filter((t) => t.realizedPnl > 0);
  const losses = sells.filter((t) => t.realizedPnl < 0);
  const grossProfit = round(wins.reduce((s, t) => s + t.realizedPnl, 0), 2);
  const grossLoss = round(Math.abs(losses.reduce((s, t) => s + t.realizedPnl, 0)), 2);
  const avgWin = wins.length ? round(grossProfit / wins.length, 2) : 0;
  const avgLoss = losses.length ? round(grossLoss / losses.length, 2) : 0;
  const winRate = sells.length ? round((wins.length / sells.length) * 100, 2) : 0;
  const profitFactor = grossLoss > 0 ? round(grossProfit / grossLoss, 2) : grossProfit > 0 ? 99 : 0;
  const tradeDates = [...new Set(trades.map((t) => t.tradeDate).filter(Boolean))];
  const activeDays = season.equityHistory.length;
  const totalFees = round(trades.reduce((s, t) => s + (t.fee || 0), 0), 2);
  const buys = trades.filter((t) => t.side === 'buy');
  const chaseBuys = buys.filter((t) => (t.pctAtTrade ?? 0) >= 5).length;
  const panicSells = sells.filter((t) => (t.pctAtTrade ?? 0) <= -5).length;
  const conditionalFilled = trades.filter((t) => t.conditional).length;
  const stopLossOrders = season.orders.filter((o) => o.type === 'stop_loss' && o.status === 'pending').length;
  const stopLossSells = sells.filter((t) => t.type === 'stop_loss').length;

  const largestPositionPct = equity > 0 ? round(Math.max(0, ...positions.map((p) => (p.marketValue / equity) * 100)), 2) : 0;
  const cashRatio = equity > 0 ? round((season.cash / equity) * 100, 2) : 100;

  // 对手排行榜
  const rows = season.bots.map((bot) => {
    let mv = 0;
    let missing = 0;
    for (const p of bot.positions) {
      const q = quoteOf(quotes, p.symbol);
      if (q?.price > 0) mv += p.shares * q.price;
      else {
        mv += p.costBasis;
        missing += 1;
      }
    }
    const botEquity = round(bot.cash + mv, 2);
    return {
      id: bot.id,
      name: bot.name,
      avatar: bot.avatar,
      style: bot.style,
      tagline: bot.tagline,
      color: bot.color,
      isUser: false,
      equity: botEquity,
      returnPct: round(((botEquity - bot.initialCash) / bot.initialCash) * 100, 2),
      holdingsCount: bot.positions.length,
      missingQuotes: missing,
    };
  });
  const profile = state.profile || {};
  rows.push({
    id: 'user',
    name: profile.nickname || '我',
    avatar: profile.avatar || '🦊',
    style: '试炼者',
    tagline: '正在用真行情练手',
    color: '#f5c451',
    isUser: true,
    equity,
    returnPct,
    holdingsCount: positions.length,
    missingQuotes: positions.filter((p) => !p.quoteAvailable).length,
  });
  rows.sort((a, b) => b.equity - a.equity || (a.isUser ? -1 : 1));
  rows.forEach((row, index) => {
    row.rank = index + 1;
  });
  const userRow = rows.find((r) => r.isUser);
  const leaderboard = rows;

  return {
    at: nowIso(),
    tradeDate: season.lastTradeDate || null,
    cash: round(season.cash, 2),
    marketValue,
    equity,
    initialCash: season.initialCash,
    returnPct,
    benchmark: {
      symbol: season.benchmark.symbol,
      name: season.benchmark.name,
      close: round(benchmarkClose, 2),
      startClose: round(benchStart, 2),
      returnPct: benchReturnPct,
    },
    alphaPct,
    todayPnl,
    todayPnlPct,
    peakEquity: Math.max(season.peakEquity || season.initialCash, equity),
    maxDrawdownPct,
    positionsCount: positions.length,
    largestPositionPct,
    cashRatio,
    activeDays,
    trades: trades.length,
    buys: buys.length,
    sells: sells.length,
    wins: wins.length,
    losses: losses.length,
    winRate,
    avgWin,
    avgLoss,
    profitFactor,
    totalFees,
    tradeDays: tradeDates.length,
    avgTradesPerActiveDay: tradeDates.length ? round(trades.length / tradeDates.length, 2) : 0,
    chaseBuys,
    panicSells,
    conditionalFilled,
    pendingOrders: season.orders.filter((o) => o.status === 'pending').length,
    stopLossOrders,
    stopLossSells,
    positions,
    leaderboard,
    userRank: userRow?.rank || 1,
    participants: rows.length,
    champion: userRow?.rank === 1,
    seasonChampion: userRow?.rank === 1,
  };
}

/** 更新每日权益记录（同一交易日覆盖，新交易日追加） */
export function updateEquityHistory(state, metrics, tradeDate, now = Date.now()) {
  const season = state.season;
  if (!season || !metrics) return;
  const at = nowIso(now);
  const record = {
    date: tradeDate,
    equity: metrics.equity,
    cash: metrics.cash,
    marketValue: metrics.marketValue,
    benchmark: metrics.benchmark.close,
    at,
  };
  const last = season.equityHistory[season.equityHistory.length - 1];
  if (!last) season.equityHistory.push(record);
  else if (last.date === tradeDate) season.equityHistory[season.equityHistory.length - 1] = record;
  else if (String(tradeDate) > String(last.date)) season.equityHistory.push(record);
  else {
    const existing = season.equityHistory.find((h) => h.date === tradeDate);
    if (existing && season.equityHistory.indexOf(existing) === season.equityHistory.length - 1) {
      season.equityHistory[season.equityHistory.length - 1] = record;
    }
  }
  if (season.equityHistory.length > 400) season.equityHistory = season.equityHistory.slice(-400);
  season.peakEquity = Math.max(season.peakEquity || season.initialCash, metrics.equity);
  season.benchmark.lastClose = metrics.benchmark.close;
  season.lastTradeDate = tradeDate;
  season.lastRefreshAt = at;
}

/** 赛季到期结算（由 hub 在刷新时调用）。返回 summary */
export function finalizeSeason(state, { now = Date.now(), metrics, totalChallengesUnused } = {}) {
  const season = state.season;
  if (!season || season.status !== 'active') return season?.summary || null;
  const m = metrics || valuate(state, {});
  season.status = 'ended';
  season.endedAt = nowIso(now);
  season.summary = {
    finalEquity: m.equity,
    initialCash: season.initialCash,
    returnPct: m.returnPct,
    benchmarkReturnPct: m.benchmark.returnPct,
    alphaPct: m.alphaPct,
    maxDrawdownPct: m.maxDrawdownPct,
    trades: m.trades,
    rank: m.userRank,
    participants: m.participants,
    champion: m.champion,
    beatBenchmark: m.alphaPct > 0,
    finishedAt: season.endedAt,
  };
  return season.summary;
}
