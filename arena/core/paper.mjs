// 自由模拟盘：用实时行情以市价成交，带 T+1、费用、教练点评。
import { badRequest } from './errors.mjs';
import { round, newId } from './util.mjs';
import { calcFees, validateQty, priceDigitsFor, sideLabel } from './rules.mjs';
import { tradeCoachNote } from './portfolio.mjs';

export const PAPER_INITIAL_CASH = 1_000_000;

export function createPaper() {
  return {
    initialCash: PAPER_INITIAL_CASH,
    cash: PAPER_INITIAL_CASH,
    positions: [],
    trades: [],
    realizedPnl: 0,
    feePaid: 0,
  };
}

function todayStr(now) {
  return new Date(now).toISOString().slice(0, 10);
}

function reduceLots(pos, qty, frozenDate) {
  let left = qty;
  while (left > 0 && pos.lots.length) {
    const lot = pos.lots.find((l) => l.date !== frozenDate && l.shares > 0) || null;
    if (!lot) throw badRequest('A 股 T+1：当日买入的股份要下一交易日才能卖出');
    const take = Math.min(lot.shares, left);
    lot.shares -= take;
    left -= take;
    if (lot.shares <= 0) pos.lots = pos.lots.filter((l) => l !== lot);
  }
}

export function paperBuy(paper, { quote, qty, now = Date.now() }) {
  if (!quote || !(quote.price > 0)) throw badRequest('暂时拿不到该标的的实时价格');
  validateQty(qty);
  const amount = round(qty * quote.price, 2);
  const fee = round(calcFees({ side: 'buy', amount, code: quote.code }).total, 2);
  const total = round(amount + fee, 2);
  if (total > paper.cash + 1e-9) throw badRequest(`可用资金不足：需要 ¥${total.toFixed(2)}，可用 ¥${paper.cash.toFixed(2)}`);
  const tradeDate = todayStr(now);
  paper.cash = round(paper.cash - total, 2);
  paper.feePaid = round((paper.feePaid || 0) + fee, 2);
  let pos = paper.positions.find((p) => p.symbol === quote.symbol);
  if (!pos) {
    pos = { symbol: quote.symbol, code: quote.code, name: quote.name, shares: 0, costBasis: 0, lots: [] };
    paper.positions.push(pos);
  }
  pos.shares += qty;
  pos.costBasis = round(pos.costBasis + total, 2);
  const same = pos.lots.find((l) => l.date === tradeDate);
  if (same) same.shares += qty;
  else pos.lots.push({ shares: qty, date: tradeDate, price: quote.price });
  const trade = {
    id: newId('ptr'),
    symbol: quote.symbol,
    code: quote.code,
    name: quote.name,
    side: 'buy',
    qty,
    price: round(quote.price, priceDigitsFor(quote.code)),
    amount,
    fee,
    realizedPnl: 0,
    returnPct: 0,
    pctAtTrade: quote.pct,
    tradeDate,
    at: new Date(now).toISOString(),
  };
  trade.note = tradeCoachNote(trade);
  paper.trades.push(trade);
  if (paper.trades.length > 200) paper.trades = paper.trades.slice(-200);
  return trade;
}

export function paperSell(paper, { quote, qty, now = Date.now() }) {
  if (!quote || !(quote.price > 0)) throw badRequest('暂时拿不到该标的的实时价格');
  validateQty(qty);
  const pos = paper.positions.find((p) => p.symbol === quote.symbol);
  if (!pos) throw badRequest('你没有持有这只标的');
  if (qty > pos.shares) throw badRequest(`持仓不足：最多可卖 ${pos.shares} 股`);
  const tradeDate = todayStr(now);
  reduceLots(pos, qty, tradeDate);
  const amount = round(qty * quote.price, 2);
  const fee = round(calcFees({ side: 'sell', amount, code: quote.code }).total, 2);
  const proceeds = round(amount - fee, 2);
  const soldCost = round((pos.costBasis * qty) / pos.shares, 2);
  const realizedPnl = round(proceeds - soldCost, 2);
  const returnPct = soldCost > 0 ? round((realizedPnl / soldCost) * 100, 2) : 0;
  paper.cash = round(paper.cash + proceeds, 2);
  paper.feePaid = round((paper.feePaid || 0) + fee, 2);
  paper.realizedPnl = round((paper.realizedPnl || 0) + realizedPnl, 2);
  pos.shares -= qty;
  pos.costBasis = round(pos.costBasis - soldCost, 2);
  if (pos.shares <= 0) paper.positions = paper.positions.filter((p) => p.symbol !== quote.symbol);
  const trade = {
    id: newId('ptr'),
    symbol: quote.symbol,
    code: quote.code,
    name: quote.name,
    side: 'sell',
    qty,
    price: round(quote.price, priceDigitsFor(quote.code)),
    amount,
    fee,
    realizedPnl,
    returnPct,
    pctAtTrade: quote.pct,
    tradeDate,
    at: new Date(now).toISOString(),
  };
  trade.note = tradeCoachNote(trade);
  paper.trades.push(trade);
  if (paper.trades.length > 200) paper.trades = paper.trades.slice(-200);
  return trade;
}

export function paperMetrics(paper, quotes = {}) {
  let marketValue = 0;
  const positions = paper.positions.map((p) => {
    const q = quotes[p.symbol];
    const price = q && q.price > 0 ? q.price : p.lots.at(-1)?.price || 0;
    const value = round(p.shares * price, 2);
    marketValue += value;
    const avgCost = p.shares > 0 ? round(p.costBasis / p.shares, 3) : 0;
    const pnl = round(value - p.costBasis, 2);
    return { ...p, avgCost, price, marketValue: value, pnl, pnlPct: p.costBasis > 0 ? round((pnl / p.costBasis) * 100, 2) : 0 };
  });
  marketValue = round(marketValue, 2);
  const equity = round(paper.cash + marketValue, 2);
  return {
    cash: round(paper.cash, 2),
    marketValue,
    equity,
    initialCash: paper.initialCash,
    returnPct: paper.initialCash > 0 ? round(((equity - paper.initialCash) / paper.initialCash) * 100, 2) : 0,
    realizedPnl: round(paper.realizedPnl || 0, 2),
    feePaid: round(paper.feePaid || 0, 2),
    positions,
    tradeCount: paper.trades.length,
    winRate: (() => {
      const sells = paper.trades.filter((t) => t.side === 'sell');
      if (!sells.length) return null;
      const wins = sells.filter((t) => t.realizedPnl > 0).length;
      return round((wins / sells.length) * 100, 1);
    })(),
  };
}
