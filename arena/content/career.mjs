// 成长体系静态配置：等级、每日任务池、成就。前后端共用（客户端只读取元数据）。
// 不依赖任何运行环境。

export const LEVELS = [
  { level: 1, title: '市场萌新', minXp: 0, icon: '🌱' },
  { level: 2, title: '观察学徒', minXp: 120, icon: '🔍' },
  { level: 3, title: '纪律交易员', minXp: 300, icon: '📗' },
  { level: 4, title: '策略练习生', minXp: 600, icon: '🧭' },
  { level: 5, title: '风控操盘手', minXp: 1000, icon: '🛡️' },
  { level: 6, title: '组合架构师', minXp: 1600, icon: '🏛️' },
  { level: 7, title: '逆势猎手', minXp: 2400, icon: '🦅' },
  { level: 8, title: '周期行者', minXp: 3500, icon: '🌊' },
  { level: 9, title: '投资大师', minXp: 5000, icon: '🧙' },
  { level: 10, title: '传说', minXp: 7000, icon: '👑' },
];

export const MISSION_POOL = [
  {
    key: 'trade',
    metric: 'trade',
    title: '完成 1 笔成交',
    desc: '买入或卖出任意标的，迈出今天的第一步',
    target: 1,
    xp: 20,
    icon: '⚡',
  },
  {
    key: 'journal',
    metric: 'journal',
    title: '写 1 条交易日记',
    desc: '记录今天的判断、情绪与理由',
    target: 1,
    xp: 15,
    icon: '📓',
  },
  {
    key: 'quiz',
    metric: 'quiz',
    title: '答对 1 道闯关题',
    desc: '去学院完成一次知识闯关',
    target: 1,
    xp: 20,
    icon: '🧠',
  },
  {
    key: 'conditional',
    metric: 'conditional',
    title: '设置 1 笔条件单',
    desc: '限价单、止损单或止盈单都算',
    target: 1,
    xp: 20,
    icon: '🎯',
  },
  {
    key: 'learn',
    metric: 'learn',
    title: '读 1 张卡片或词条',
    desc: '去学院补充一个投资知识点',
    target: 1,
    xp: 15,
    icon: '📚',
  },
  {
    key: 'challenge',
    metric: 'challenge',
    title: '推进 1 个历史挑战日',
    desc: '在试炼中穿越一个交易日',
    target: 1,
    xp: 20,
    icon: '⏳',
  },
];

export const MISSION_SLOTS = 3;

/**
 * 成就元数据。unlock 判定在后端 core/career.mjs 的 ACHIEVEMENT_TESTS 中实现。
 * secret=false 时展示描述；所有成就都展示，便于用户有目标感。
 */
export const ACHIEVEMENTS = [
  { id: 'first-trade', name: '初入江湖', desc: '完成第一笔模拟成交', icon: '🎯', xp: 20 },
  { id: 'first-profit', name: '落袋为安', desc: '完成一笔盈利的卖出', icon: '💰', xp: 25 },
  { id: 'stop-loss', name: '断腕求生', desc: '完成一笔亏损的卖出——止损是纪律，不是失败', icon: '🛡️', xp: 25 },
  { id: 'diversify', name: '不把鸡蛋放一个篮子', desc: '同时持有 3 只及以上不同标的', icon: '🧺', xp: 20 },
  { id: 'five-holdings', name: '五湖四海', desc: '同时持有 5 只及以上不同标的', icon: '🌍', xp: 30 },
  { id: 'conditional', name: '条件单猎人', desc: '第一笔条件单（限价/止损/止盈）成交', icon: '⏱️', xp: 25 },
  { id: 'no-chase', name: '冷静猎手', desc: '累计 5 笔买入，没有一笔买在当日涨幅 5% 以上', icon: '🧊', xp: 30 },
  { id: 'journal', name: '复盘者', desc: '累计写下 5 条交易日记', icon: '📓', xp: 30 },
  { id: 'quiz-10', name: '学而时习', desc: '知识闯关累计答对 10 题', icon: '🧠', xp: 30 },
  { id: 'lesson-5', name: '好学不倦', desc: '读完 5 张学习卡片', icon: '📚', xp: 25 },
  { id: 'challenge-first', name: '穿越者', desc: '完成 1 个历史复盘挑战', icon: '⏳', xp: 30 },
  { id: 'challenge-star-3', name: '三星操盘手', desc: '在任意历史挑战中获得 3 星', icon: '🌟', xp: 60 },
  { id: 'challenge-all', name: '历史通关者', desc: '完成全部历史复盘挑战', icon: '🏆', xp: 80 },
  { id: 'beat-market', name: '战胜市场', desc: '赛季运行 5 个交易日以上、交易 3 笔以上，且收益跑赢沪深300', icon: '📈', xp: 50 },
  { id: 'positive-season', name: '正收益赛季', desc: '赛季运行 5 个交易日以上且总收益为正', icon: '🟢', xp: 30 },
  { id: 'streak-3', name: '三日之约', desc: '连续 3 天在竞技场里交易、学习或挑战', icon: '🔥', xp: 20 },
  { id: 'streak-7', name: '一周不辍', desc: '连续打卡 7 天', icon: '🔥', xp: 50 },
  { id: 'big-win', name: '单笔大捷', desc: '单笔实现收益达到 10% 以上', icon: '🚀', xp: 40 },
  { id: 'season-finish', name: '完赛', desc: '完整经历一个赛季（赛季到期结算）', icon: '🏁', xp: 50 },
  { id: 'season-champion', name: '赛季冠军', desc: '赛季结束时在全部参赛者中排名第一', icon: '👑', xp: 100 },
];

export const INITIAL_CASH_OPTIONS = [100000, 500000, 1000000];
export const DEFAULT_INITIAL_CASH = 500000;
export const SEASON_DAYS = 60;

export const AVATARS = ['🦊', '🐯', '🐼', '🦉', '🐳', '🐲', '🦅', '🐺', '🦁', '🐙'];

export const STREAK_MILESTONES = [
  { days: 3, xp: 20 },
  { days: 7, xp: 50 },
  { days: 14, xp: 100 },
  { days: 30, xp: 200 },
];
