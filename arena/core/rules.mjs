// A 股模拟交易规则：板块、涨跌停、整手、费用。
// 费率口径：佣金万 2.5（最低 5 元）；卖出印花税 0.05%；过户费 0.001%（买卖双向，ETF 免）。
// 这是教学模拟，不构成真实交易建议；真实券商费率以账户约定为准。
import { round } from './util.mjs';

export const FEE_RULES = {
  commissionRate: 0.00025,
  commissionMin: 5,
  stampRate: 0.0005,
  transferRate: 0.00001,
  lotSize: 100,
  label: '佣金万2.5（最低5元）+ 卖出印花税0.05% + 过户费0.001%',
};

export const LIMIT_RULES = {
  main: 0.1,
  growth: 0.2,
  star: 0.2,
  bse: 0.3,
  st: 0.05,
  fund: 0.1,
};

const FUND_PREFIXES = ['5', '1'];

export function isFundCode(code) {
  const c = String(code || '');
  return FUND_PREFIXES.some((p) => c.startsWith(p)) && c.length === 6;
}

export function boardOf(code) {
  const c = String(code || '');
  if (c.startsWith('688') || c.startsWith('689')) return 'star';
  if (c.startsWith('300') || c.startsWith('301')) return 'growth';
  if (c.startsWith('8') || c.startsWith('4') || c.startsWith('92')) return 'bse';
  return 'main';
}

export function boardLabel(code) {
  const board = boardOf(code);
  return { main: '主板', growth: '创业板', star: '科创板', bse: '北交所' }[board] || 'A股';
}

/** 当日涨跌幅限制（比例，例如 0.1 表示 10%） */
export function limitPctFor(code, name = '') {
  const c = String(code || '');
  if (isFundCode(c)) return LIMIT_RULES.fund;
  const board = boardOf(c);
  if (board === 'growth') return LIMIT_RULES.growth;
  if (board === 'star') return LIMIT_RULES.star;
  if (board === 'bse') return LIMIT_RULES.bse;
  if (/ST/i.test(String(name || ''))) return LIMIT_RULES.st;
  return LIMIT_RULES.main;
}

/** 价格最小变动单位：ETF/LOF 为 0.001，股票为 0.01 */
export function tickFor(code) {
  return isFundCode(code) ? 0.001 : 0.01;
}

export function priceDigitsFor(code) {
  return isFundCode(code) ? 3 : 2;
}

export function alignPrice(price, code) {
  const tick = tickFor(code);
  return round(Math.round(Number(price) / tick) * tick, isFundCode(code) ? 3 : 2);
}

/** 按涨跌幅限制计算涨跌停价 */
export function limitPrices(prevClose, code, name = '') {
  if (!(prevClose > 0)) return { limitUp: null, limitDown: null, limitPct: limitPctFor(code, name) };
  const pct = limitPctFor(code, name);
  return {
    limitUp: alignPrice(prevClose * (1 + pct), code),
    limitDown: alignPrice(prevClose * (1 - pct), code),
    limitPct: pct,
  };
}

/** 交易费用（amount 为成交金额；返回各项及合计，均保留两位小数） */
export function calcFees({ side, amount, code }) {
  const value = Math.max(0, Number(amount) || 0);
  const fund = isFundCode(code);
  const commission = round(Math.max(FEE_RULES.commissionMin, value * FEE_RULES.commissionRate), 2);
  const transfer = fund ? 0 : round(value * FEE_RULES.transferRate, 2);
  const stamp = side === 'sell' && !fund ? round(value * FEE_RULES.stampRate, 2) : 0;
  return {
    commission,
    transfer,
    stamp,
    total: round(commission + transfer + stamp, 2),
  };
}

export function validateQty(qty) {
  const n = Number(qty);
  if (!Number.isInteger(n) || n <= 0) return '数量必须是正整数';
  if (n % FEE_RULES.lotSize !== 0) return `A 股按整手交易，数量需为 ${FEE_RULES.lotSize} 股的整数倍`;
  return null;
}

/** 单笔交易上限（教学保护）：单笔委托金额不超过 2000 万，避免明显误操作 */
export function validateNotional(amount) {
  if (amount > 20000000) return '单笔委托金额过大（上限 2000 万元）';
  return null;
}

export function orderTypeLabel(type) {
  return {
    market: '市价单',
    limit: '限价单',
    stop_loss: '止损单',
    take_profit: '止盈单',
  }[type] || type;
}

export function sideLabel(side) {
  return side === 'buy' ? '买入' : '卖出';
}
