// 赛季对手（模拟参赛者）与默认观察列表、市场指数。静态配置，前后端共用。

export const BENCHMARK = { symbol: '1.000300', code: '000300', name: '沪深300' };

export const INDICES = [
  { symbol: '1.000001', code: '000001', name: '上证指数' },
  { symbol: '0.399001', code: '399001', name: '深证成指' },
  { symbol: '0.399006', code: '399006', name: '创业板指' },
  { symbol: '1.000300', code: '000300', name: '沪深300' },
];

export const DEFAULT_WATCHLIST = [
  { symbol: '1.600519', code: '600519', name: '贵州茅台' },
  { symbol: '0.300750', code: '300750', name: '宁德时代' },
  { symbol: '1.600036', code: '600036', name: '招商银行' },
  { symbol: '1.510300', code: '510300', name: '沪深300ETF华泰柏瑞' },
  { symbol: '1.518880', code: '518880', name: '黄金ETF华安' },
  { symbol: '1.513100', code: '513100', name: '纳指ETF国泰' },
];

/**
 * 六位风格迥异的模拟对手。赛季开始时按目标权重一次性买入并持有（不调仓、不交易），
 * 这样用户能直观看到：追热点、买赛道、守指数、抱黄金，在同一个赛季里谁更能打。
 */
export const BOTS = [
  {
    id: 'laochen',
    name: '老陈',
    avatar: '🧔',
    style: '价值长持',
    tagline: '只买看得懂的好公司，跌了也不慌。',
    color: '#4f9dff',
    alloc: [
      { symbol: '1.600519', name: '贵州茅台', weight: 0.25 },
      { symbol: '1.600036', name: '招商银行', weight: 0.25 },
      { symbol: '1.600900', name: '长江电力', weight: 0.25 },
      { symbol: '1.601318', name: '中国平安', weight: 0.25 },
    ],
  },
  {
    id: 'xiaoai',
    name: '小艾',
    avatar: '🧘',
    style: '指数信徒',
    tagline: '不猜个股，用宽基和红利拿住市场平均。',
    color: '#34d399',
    alloc: [
      { symbol: '1.510300', name: '沪深300ETF华泰柏瑞', weight: 0.6 },
      { symbol: '1.510880', name: '红利ETF华泰柏瑞', weight: 0.4 },
    ],
  },
  {
    id: 'afei',
    name: '阿飞',
    avatar: '🚀',
    style: '赛道追风',
    tagline: '哪里热就去哪里，波动越大越兴奋。',
    color: '#fb7185',
    alloc: [
      { symbol: '0.300750', name: '宁德时代', weight: 0.4 },
      { symbol: '0.002594', name: '比亚迪', weight: 0.3 },
      { symbol: '1.688981', name: '中芯国际', weight: 0.3 },
    ],
  },
  {
    id: 'daliu',
    name: '大刘',
    avatar: '🐂',
    style: '券商旗手',
    tagline: '牛市买券商，旗手先涨。',
    color: '#f59e0b',
    alloc: [
      { symbol: '0.300059', name: '东方财富', weight: 0.5 },
      { symbol: '1.600030', name: '中信证券', weight: 0.5 },
    ],
  },
  {
    id: 'jinshu',
    name: '金叔',
    avatar: '🛡️',
    style: '黄金避险',
    tagline: '乱世买黄金，平时收水电。',
    color: '#eab308',
    alloc: [
      { symbol: '1.518880', name: '黄金ETF华安', weight: 0.6 },
      { symbol: '1.600900', name: '长江电力', weight: 0.4 },
    ],
  },
  {
    id: 'alphabot',
    name: '阿尔法',
    avatar: '🤖',
    style: '量化轮动',
    tagline: '数据说什么就买什么，跨境、成长、黄金各来一点。',
    color: '#a78bfa',
    alloc: [
      { symbol: '0.159915', name: '创业板ETF易方达', weight: 0.4 },
      { symbol: '1.513100', name: '纳指ETF国泰', weight: 0.3 },
      { symbol: '1.518880', name: '黄金ETF华安', weight: 0.3 },
    ],
  },
];
