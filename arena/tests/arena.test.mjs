import test from 'node:test';
import assert from 'node:assert/strict';
import { calcFees, tickFor, alignPrice, limitPrices, validateQty } from '../core/rules.mjs';
import { createPaper, paperBuy, paperSell, paperMetrics, PAPER_INITIAL_CASH } from '../core/paper.mjs';
import {
  startRun,
  primeLastPrices,
  queueOrder,
  advanceRun,
  runMetrics,
  visibleMarket,
  challengeDates,
  finalizeRun,
} from '../core/challenges.mjs';
import { applyRunResult, levelInfo, starsToXp, badgeList } from '../core/gamification.mjs';
import { defaultProfile } from '../server/store.mjs';
import { CHALLENGES } from '../content/challenges.mjs';
import { QUIZ, QUIZ_CATEGORIES } from '../content/quiz.mjs';

test('费用计算：买卖佣金、印花税、过户费与最低佣金', () => {
  const buy = calcFees({ side: 'buy', amount: 10000, code: '600519' });
  assert.equal(buy.commission, 5);
  assert.equal(buy.stamp, 0);
  assert.equal(buy.transfer, 0.1);
  assert.equal(buy.total, 5.1);

  const sell = calcFees({ side: 'sell', amount: 100000, code: '600519' });
  assert.equal(sell.commission, 25);
  assert.equal(sell.stamp, 50);
  assert.equal(sell.transfer, 1);
  assert.equal(sell.total, 76);

  const etf = calcFees({ side: 'sell', amount: 100000, code: '510300' });
  assert.equal(etf.stamp, 0);
  assert.equal(etf.transfer, 0);
  assert.equal(etf.total, 25);
});

test('价格与涨跌停规则', () => {
  assert.equal(tickFor('600519'), 0.01);
  assert.equal(tickFor('510300'), 0.001);
  assert.equal(alignPrice(10.004, '600519'), 10);
  assert.equal(alignPrice(10.005, '600519'), 10.01);
  const main = limitPrices(10, '600519');
  assert.equal(main.limitUp, 11);
  assert.equal(main.limitDown, 9);
  const st = limitPrices(10, '600519', 'ST测试');
  assert.equal(st.limitUp, 10.5);
  assert.equal(st.limitPct, 0.05);
  const gem = limitPrices(10, '300750');
  assert.equal(gem.limitPct, 0.2);
  assert.match(validateQty(150), /整手/);
  assert.equal(validateQty(200), null);
});

test('自由模拟盘：买入、T+1、卖出与指标', () => {
  const paper = createPaper();
  const quote = { symbol: '1.600519', code: '600519', name: '贵州茅台', price: 100, pct: 1.2 };
  const t1 = paperBuy(paper, { quote, qty: 1000, now: new Date('2024-01-02T03:00:00Z').getTime() });
  assert.equal(t1.amount, 100000);
  assert.equal(paper.cash, PAPER_INITIAL_CASH - 100000 - t1.fee);
  assert.equal(paper.positions[0].shares, 1000);

  // 当日卖出应被 T+1 拒绝
  assert.throws(
    () => paperSell(paper, { quote: { ...quote, price: 105 }, qty: 1000, now: new Date('2024-01-02T05:00:00Z').getTime() }),
    /T\+1/,
  );

  // 次日可以卖出
  const t2 = paperSell(paper, { quote: { ...quote, price: 110, pct: 6 }, qty: 1000, now: new Date('2024-01-03T03:00:00Z').getTime() });
  assert.equal(t2.side, 'sell');
  assert.ok(t2.realizedPnl > 0);
  assert.equal(paper.positions.length, 0);
  assert.match(t2.note, /落袋为安/);

  const metrics = paperMetrics(paper, {});
  assert.equal(metrics.equity, paper.cash);
  assert.equal(metrics.winRate, 100);
  assert.ok(metrics.returnPct > 0);
});

test('自由模拟盘：资金不足与未持仓校验', () => {
  const paper = createPaper();
  assert.throws(() => paperBuy(paper, { quote: { symbol: 's', code: '600000', price: 1000, pct: 0 }, qty: 10000 }), /资金不足/);
  assert.throws(() => paperSell(paper, { quote: { symbol: 's', code: '600000', price: 10, pct: 0 }, qty: 100 }), /没有持有/);
});

function makeFixture() {
  const challenge = {
    id: 'test',
    title: '测试剧本',
    startDate: '2024-01-02',
    endDate: '2024-01-05',
    initialCash: 100000,
    symbols: [{ symbol: 'sh600000', code: '600000', name: '测试股' }],
    targets: { threeStarReturn: 5, threeStarMaxDrawdown: 5 },
    twoStarLabel: '有成交且跑赢基准',
    threeStarLabel: '收益≥5% 且回撤≤5%',
  };
  const benchmark = [
    { date: '2024-01-02', close: 1000, open: 1000, high: 1000, low: 1000, pct: 0 },
    { date: '2024-01-03', close: 1010, open: 1000, high: 1010, low: 1000, pct: 1 },
    { date: '2024-01-04', close: 1020, open: 1010, high: 1020, low: 1010, pct: 1 },
    { date: '2024-01-05', close: 1030, open: 1020, high: 1030, low: 1020, pct: 1 },
  ];
  const bars = [
    { date: '2024-01-02', open: 10, high: 10, low: 10, close: 10, pct: 0, volume: 1000 },
    { date: '2024-01-03', open: 10, high: 10.5, low: 9.8, close: 10.2, pct: 2, volume: 1000 },
    { date: '2024-01-04', open: 10.2, high: 11.5, low: 10.1, close: 11, pct: 7.8, volume: 1000 },
    { date: '2024-01-05', open: 11, high: 11.2, low: 9.9, close: 11, pct: 0, volume: 1000 },
  ];
  const barsMap = new Map([['sh600000', bars]]);
  return { challenge, benchmark, bars, barsMap };
}

test('历史挑战：日期、市价买入与未来信息隔离', () => {
  const { challenge, benchmark, bars, barsMap } = makeFixture();
  assert.deepEqual(challengeDates(challenge, benchmark), [
    '2024-01-02',
    '2024-01-03',
    '2024-01-04',
    '2024-01-05',
  ]);
  const run = startRun(challenge, { benchmark, now: new Date('2024-01-02T08:00:00Z').getTime() });
  primeLastPrices(run, challenge, barsMap, benchmark);
  assert.equal(run.lastPrices.sh600000, 10);
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'market', qty: 1000 });
  const { run: next, events } = advanceRun(challenge, run, {
    bars: barsMap,
    benchmark,
    now: new Date('2024-01-03T08:00:00Z').getTime(),
  });
  assert.equal(next.step, 1);
  assert.equal(next.orders[0].status, 'filled');
  assert.equal(next.orders[0].fillPrice, 10);
  assert.equal(next.positions[0].shares, 1000);
  assert.ok(events.some((e) => e.kind === 'trade'));

  const view = visibleMarket(challenge, next, barsMap, benchmark);
  assert.equal(view.dates.length, 2);
  assert.equal(view.kline.sh600000.length, 2);
  assert.equal(view.equityHistory.length, 2);
  assert.equal(view.benchmark[1].close, 1010);
});

test('历史挑战：限价单、止损单、止盈单触发规则', () => {
  const { challenge, benchmark, barsMap } = makeFixture();
  const run = startRun(challenge, { benchmark });
  primeLastPrices(run, challenge, barsMap, benchmark);
  // 限价 9.9 低于次日最低价？次日 low=9.8，因此会在 9.9 成交
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'limit', qty: 1000, price: 9.9 });
  assert.throws(() => queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'stop_loss', qty: 100, price: 9 }), /仅支持卖出/);
  let res = advanceRun(challenge, run, { bars: barsMap, benchmark });
  assert.equal(res.run.orders[0].status, 'filled');
  assert.equal(res.run.orders[0].fillPrice, 9.9);

  // 当日收盘后挂止损单：10.0 低于参考价 10.2；第三日最低 10.1 未触发
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'sell', type: 'stop_loss', qty: 1000, price: 10 });
  res = advanceRun(challenge, run, { bars: barsMap, benchmark });
  assert.equal(res.run.orders[1].status, 'queued');
  // 第四日最低 9.9 跌破止损价，按止损价 10 成交，并在最后一个交易日结算
  res = advanceRun(challenge, run, { bars: barsMap, benchmark });
  assert.equal(res.run.orders[1].status, 'filled');
  assert.equal(res.run.orders[1].fillPrice, 10);
  assert.equal(res.run.status, 'finished');
  assert.ok(res.run.summary);
  assert.ok(res.run.summary.stars >= 1);
});

test('历史挑战：T+1 卖出限制与资金预留', () => {
  const { challenge, benchmark, barsMap } = makeFixture();
  const run = startRun(challenge, { benchmark, now: 0 });
  primeLastPrices(run, challenge, barsMap, benchmark);
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'limit', qty: 9900, price: 9.9 });
  assert.throws(() => queueOrder(run, challenge, { symbol: 'sh600000', side: 'sell', type: 'market', qty: 1000 }), /可卖数量不足/);
  advanceRun(challenge, run, { bars: barsMap, benchmark });
  // 几乎全仓买入后资金用尽，无法再买
  assert.throws(() => queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'market', qty: 1000 }), /资金不足/);
  // 已持有可卖
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'sell', type: 'market', qty: 1000 });
  assert.equal(run.orders.filter((o) => o.status === 'queued').length, 1);
});

test('星级与成长体系', () => {
  const { challenge, benchmark, barsMap } = makeFixture();
  const run = startRun(challenge, { benchmark });
  primeLastPrices(run, challenge, barsMap, benchmark);
  queueOrder(run, challenge, { symbol: 'sh600000', side: 'buy', type: 'market', qty: 9000 });
  for (let i = 0; i < 3; i += 1) advanceRun(challenge, run, { bars: barsMap, benchmark });
  assert.equal(run.status, 'finished');
  const metrics = runMetrics(challenge, run, { benchmark });
  assert.equal(metrics.totalDays, 4);
  assert.ok(run.summary.returnPct > 0);
  assert.equal(run.summary.stars, 3, '收益超过 5% 且回撤小于 5% 应为三星');
  assert.equal(levelInfo(0).level, 1);
  assert.equal(levelInfo(1500).next, null);
  assert.equal(starsToXp(3, true), 100);

  const profile = defaultProfile();
  const result = applyRunResult(profile, challenge, run.summary, { firstClear: true, today: '2024-01-05' });
  assert.ok(result.xpGained >= 70);
  assert.ok(result.newlyUnlocked.some((b) => b.id === 'first_challenge'));
  assert.equal(profile.runs.test.best.stars, 3);
  assert.equal(badgeList(profile).filter((b) => b.unlocked).length, result.newlyUnlocked.length);
});

test('剧本与题库内容完整性', () => {
  assert.ok(CHALLENGES.length >= 6);
  for (const ch of CHALLENGES) {
    assert.ok(ch.startDate < ch.endDate, `${ch.id} 日期区间`);
    assert.ok(ch.symbols.length >= 3, `${ch.id} 标的数量`);
    assert.ok(ch.lesson && ch.prompt && ch.intro, `${ch.id} 教学文本`);
    assert.ok(ch.targets && typeof ch.targets.threeStarReturn === 'number', `${ch.id} 目标`);
    const symbols = new Set(ch.symbols.map((s) => s.symbol));
    assert.equal(symbols.size, ch.symbols.length, `${ch.id} 标的重复`);
  }
  assert.ok(QUIZ.length >= 20);
  const cats = new Set(QUIZ_CATEGORIES.map((c) => c.id));
  const ids = new Set();
  for (const q of QUIZ) {
    assert.ok(!ids.has(q.id), `题目 id 重复：${q.id}`);
    ids.add(q.id);
    assert.ok(cats.has(q.cat), `${q.id} 分类未知`);
    assert.ok(q.options.length === 4, `${q.id} 选项数`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${q.id} 答案下标`);
    assert.ok(q.explain && q.q, `${q.id} 解析/题干`);
  }
});
