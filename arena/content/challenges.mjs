// 历史复盘挑战剧本。所有日期、价格与涨跌幅均由东方财富日K（不复权）在编写时核对：
// 校验区间与关键统计见 docs/DATA-CHECK.md。挑战为教学模拟，不构成投资建议。
// 交易规则：每个交易日收盘后你为「下一交易日」挂单；点击推进后按下一日 OHLC 撮合。

export const CHALLENGES = [
  {
    id: 'c2008',
    title: '雷曼时刻',
    subtitle: '2008 金融危机',
    era: '2008',
    difficulty: 3,
    days: 31,
    startDate: '2008-09-16',
    endDate: '2008-11-04',
    initialCash: 500000,
    xpReward: 60,
    tags: ['系统性危机', '现金为王', '止损'],
    symbols: [
      { symbol: '1.600519', code: '600519', name: '贵州茅台', kind: 'stock' },
      { symbol: '1.600036', code: '600036', name: '招商银行', kind: 'stock' },
      { symbol: '0.000002', code: '000002', name: '万科A', kind: 'stock' },
      { symbol: '1.601318', code: '601318', name: '中国平安', kind: 'stock' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2008 年 9 月 15 日，雷曼兄弟申请破产，全球金融体系瞬间冻结。接下来 31 个交易日，沪深300 从 2050 点跌到 1628 点（-20.6%），中国平安 -38.7%，招商银行 -31.4%，贵州茅台 -32.4%，万科A -3.3%。你手里只有股票和现金，没有做空工具——怎样才能不在恐慌里被清洗出局？',
    prompt: '先别急着抄底。想清楚：这是流动性危机，还是单纯的情绪杀跌？每一笔买入，如果明天下跌 8%，你还睡得着吗？',
    lesson:
      '系统性危机里，"分散持有股票"不等于分散风险——危机时相关性会趋近于 1。真正保护你的是现金仓位、分批买入和预设止损；杠杆和满仓抄底会让你死在黎明前。',
    outcome:
      '31 个交易日后，沪深300 下跌 20.6%。回头看，这还不是 2008 年的底部：11 月之后市场仍继续探底，直到 2009 年才迎来反弹。',
    targets: { threeStarReturn: 0, threeStarMaxDrawdown: 8 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 0% 且 最大回撤 ≤ 8%',
  },
  {
    id: 'c2015',
    title: '杠杆牛崩塌',
    subtitle: '2015 股灾',
    era: '2015',
    difficulty: 4,
    days: 22,
    startDate: '2015-06-08',
    endDate: '2015-07-08',
    initialCash: 500000,
    xpReward: 70,
    tags: ['杠杆', '流动性危机', '止损纪律'],
    symbols: [
      { symbol: '1.600519', code: '600519', name: '贵州茅台', kind: 'stock' },
      { symbol: '1.600030', code: '600030', name: '中信证券', kind: 'stock' },
      { symbol: '0.300059', code: '300059', name: '东方财富', kind: 'stock' },
      { symbol: '0.000002', code: '000002', name: '万科A', kind: 'stock' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2015 年上半年，杠杆资金把 A 股推上 5178 点；6 月中旬清理场外配资，连环爆仓开始。6 月 8 日到 7 月 8 日，仅 22 个交易日，沪深300 跌 30.4%，中信证券 -26.6%，东方财富 -48.2%（最后一个交易日停牌），万科A -15.0%，只有贵州茅台 -5.8%。',
    prompt: '下跌中每天都有"政策底"的传闻。你的计划是什么：抢反弹、止损离场，还是保留现金？注意：停牌的股票当天无法交易。',
    lesson:
      '杠杆会把下跌变成强制平仓，把浮亏变成永久损失。下跌趋势中，"看起来便宜"不是买入理由；分批、止损和保留现金，比精准抄底更现实。',
    outcome:
      '22 个交易日沪深300 下跌 30.4%。暴跌之后市场在 7 月 9 日迎来强力反弹，但随后仍有反复——抄底抄在半山腰的人，往往等不到反弹。',
    targets: { threeStarReturn: 0, threeStarMaxDrawdown: 10 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 0% 且 最大回撤 ≤ 10%',
  },
  {
    id: 'c2020',
    title: '疫情黑天鹅',
    subtitle: '2020 春节后 V 型反转',
    era: '2020',
    difficulty: 3,
    days: 30,
    startDate: '2020-02-03',
    endDate: '2020-03-13',
    initialCash: 500000,
    xpReward: 60,
    tags: ['黑天鹅', 'V型反转', '资产配置'],
    symbols: [
      { symbol: '1.510300', code: '510300', name: '沪深300ETF', kind: 'fund' },
      { symbol: '1.600519', code: '600519', name: '贵州茅台', kind: 'stock' },
      { symbol: '0.159915', code: '159915', name: '创业板ETF', kind: 'fund' },
      { symbol: '1.518880', code: '518880', name: '黄金ETF', kind: 'fund' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2020 年 2 月 3 日，疫情后的首个交易日，A 股大幅补跌：沪深300 单日 -7.88%，沪深300ETF 开盘 -8.4%。但随后市场 V 型反转，30 个交易日沪深300 反而 +7.0%，创业板ETF +16.9%，贵州茅台 +12.9%，而黄金ETF -0.2%。最难的时刻，往往也是机会浮现的时刻——但 2 月底追高科技股的人，很快又坐了一趟过山车。',
    prompt: '2 月 3 日开盘就是 -8%，你是割肉、加仓，还是等一等？记住：你只能为下一交易日挂单，无法预知明天。',
    lesson:
      '黑天鹅同时带来恐慌和机会。真正赚钱的不是"预测疫情"，而是仓位管理：恐慌时不轻易割在地板上，反弹时也不要把子弹一次打光。',
    outcome:
      '区间结束时沪深300 回到 3895 点，较起点 +7.0%；创业板ETF +16.9%。但 2 月底到 3 月中旬全球疫情扩散，外围市场暴跌，A 股也出现明显回撤。',
    targets: { threeStarReturn: 10, threeStarMaxDrawdown: 8 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 10% 且 最大回撤 ≤ 8%',
  },
  {
    id: 'c2022',
    title: '加息与寒冬',
    subtitle: '2022 成长股杀估值',
    era: '2022',
    difficulty: 3,
    days: 22,
    startDate: '2022-04-06',
    endDate: '2022-05-10',
    initialCash: 500000,
    xpReward: 60,
    tags: ['加息', '成长股', '黄金对冲'],
    symbols: [
      { symbol: '0.300750', code: '300750', name: '宁德时代', kind: 'stock' },
      { symbol: '1.601012', code: '601012', name: '隆基绿能', kind: 'stock' },
      { symbol: '1.510300', code: '510300', name: '沪深300ETF', kind: 'fund' },
      { symbol: '1.518880', code: '518880', name: '黄金ETF', kind: 'fund' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2022 年，美联储激进加息、地缘冲突与疫情反复叠加，高估值成长股遭遇杀估值。4 月 6 日到 5 月 10 日，宁德时代 -26.6%，隆基绿能 -2.3%，沪深300 -8.0%，黄金ETF 逆势 +1.8%。',
    prompt: '"好公司"也会暴跌。当贴现率上升时，你愿意为多年后的增长付多少钱？',
    lesson:
      '利率上行时，估值越依赖远期现金流的资产（高 PE 成长股）越脆弱。资产配置——黄金、现金、宽基——往往比选股更决定你的回撤。',
    outcome: '22 个交易日沪深300 下跌 8.0%，宁德时代跌 26.6%；黄金ETF 小幅上涨 1.8%。',
    targets: { threeStarReturn: 0, threeStarMaxDrawdown: 8 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 0% 且 最大回撤 ≤ 8%',
  },
  {
    id: 'c2024',
    title: '924 政策牛',
    subtitle: '2024 绝地反击',
    era: '2024',
    difficulty: 2,
    days: 18,
    startDate: '2024-09-18',
    endDate: '2024-10-18',
    initialCash: 500000,
    xpReward: 55,
    tags: ['政策转向', '情绪周期', '止盈'],
    symbols: [
      { symbol: '1.510300', code: '510300', name: '沪深300ETF', kind: 'fund' },
      { symbol: '1.600519', code: '600519', name: '贵州茅台', kind: 'stock' },
      { symbol: '0.300059', code: '300059', name: '东方财富', kind: 'stock' },
      { symbol: '0.159915', code: '159915', name: '创业板ETF', kind: 'fund' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2024 年 9 月 24 日，政策组合拳点燃行情。18 个交易日里，沪深300 +24.3%，沪深300ETF +24.5%，贵州茅台 +18.5%，创业板ETF +43.3%，东方财富 +120.7%。但 10 月 8 日开盘即是阶段高点，当日冲高回落，追高的人几天内回撤惨重。',
    prompt: '上涨会让人忘记风险。你打算什么时候止盈？能不能在别人贪婪时保持一点清醒？',
    lesson:
      '政策拐点的爆发力很强，但情绪顶点的波动同样巨大。分批建仓、分批止盈、不追涨停板，是参与这种行情的生存法则。',
    outcome:
      '18 个交易日沪深300 上涨 24.3%，东方财富上涨 120.7%。10 月 8 日沪深300 开盘 4450 点后回落至 4256 点，追高者短期被套。',
    targets: { threeStarReturn: 25, threeStarMaxDrawdown: 10 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 25% 且 最大回撤 ≤ 10%',
  },
  {
    id: 'c2025',
    title: '关税冲击',
    subtitle: '2025 对等关税震荡',
    era: '2025',
    difficulty: 3,
    days: 33,
    startDate: '2025-03-20',
    endDate: '2025-05-09',
    initialCash: 500000,
    xpReward: 60,
    tags: ['黑天鹅', '避险资产', '全球联动'],
    symbols: [
      { symbol: '1.510300', code: '510300', name: '沪深300ETF', kind: 'fund' },
      { symbol: '1.600519', code: '600519', name: '贵州茅台', kind: 'stock' },
      { symbol: '1.518880', code: '518880', name: '黄金ETF', kind: 'fund' },
      { symbol: '1.513100', code: '513100', name: '纳指ETF', kind: 'fund' },
    ],
    benchmark: { symbol: '1.000300', code: '000300', name: '沪深300' },
    intro:
      '2025 年 4 月，美国宣布"对等关税"，全球市场巨震。4 月 7 日沪深300 单日下跌 7.05%，随后在政策维稳与增持资金推动下逐步修复。33 个交易日里，沪深300 -4.1%，黄金ETF +10.4%，纳指ETF +1.7%，贵州茅台 -2.7%。',
    prompt: '关税消息落地那一刻，你是跟着恐慌卖出，还是检查组合里有没有真正的避险资产？',
    lesson:
      '全球冲击面前，单一市场的股票往往同涨同跌；黄金、债券、海外资产和现金能提供真正的分散。恐慌暴跌当天卖出，常常卖在阶段低点。',
    outcome:
      '区间结束时沪深300 下跌 4.1%，黄金ETF 上涨 10.4%。4 月 7 日单日 -7.05% 之后，市场用 5 个交易日收复了大半跌幅。',
    targets: { threeStarReturn: 5, threeStarMaxDrawdown: 8 },
    twoStarLabel: '有成交且跑赢沪深300',
    threeStarLabel: '收益 ≥ 5% 且 最大回撤 ≤ 8%',
  },
];

export function findChallenge(id) {
  return CHALLENGES.find((c) => c.id === id) || null;
}
