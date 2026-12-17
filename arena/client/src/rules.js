// 前端使用的交易规则函数（与 core/rules.mjs 保持一致，不依赖 node 模块以便打包进浏览器）。
export const FEE_RULES = {
  commissionRate: 0.00025,
  commissionMin: 5,
  stampRate: 0.0005,
  transferRate: 0.00001,
  lotSize: 100,
};

export function isFundCode(code) {
  const c = String(code || '');
  return ['5', '1'].some((p) => c.startsWith(p)) && c.length === 6;
}

export function tickFor(code) {
  return isFundCode(code) ? 0.001 : 0.01;
}

export function priceDigitsFor(code) {
  return isFundCode(code) ? 3 : 2;
}

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

export function calcFees({ side, amount, code }) {
  const value = Math.max(0, Number(amount) || 0);
  const fund = isFundCode(code);
  const commission = round2(Math.max(FEE_RULES.commissionMin, value * FEE_RULES.commissionRate));
  const transfer = fund ? 0 : round2(value * FEE_RULES.transferRate);
  const stamp = side === 'sell' && !fund ? round2(value * FEE_RULES.stampRate) : 0;
  return { commission, transfer, stamp, total: round2(commission + transfer + stamp) };
}
