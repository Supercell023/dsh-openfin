// 成长体系：经验/等级、连续打卡、每日任务、成就判定。纯函数，修改传入对象。
import {
  LEVELS,
  MISSION_POOL,
  MISSION_SLOTS,
  ACHIEVEMENTS,
  STREAK_MILESTONES,
} from '../content/career.mjs';
import { dateDiff } from './util.mjs';

export function createCareer() {
  return {
    xp: 0,
    streak: { current: 0, longest: 0, lastActiveDate: null, milestones: {} },
    achievements: {},
    quiz: {},
    lessonsRead: [],
    glossaryRead: [],
    challenges: {},
    runs: {},
    history: [],
    xpLog: [],
    daily: { date: null, tradeXp: 0, journalXp: 0 },
    counters: {
      trades: 0,
      buys: 0,
      sells: 0,
      wins: 0,
      losses: 0,
      conditionalFilled: 0,
      chaseBuys: 0,
      journalEntries: 0,
      quizCorrect: 0,
      quizAnswered: 0,
      lessonsRead: 0,
      glossaryRead: 0,
      bestTradeReturnPct: 0,
      completedChallenges: 0,
      threeStarChallenges: 0,
      missionsDone: 0,
      seasonsFinished: 0,
      ordersPlaced: 0,
    },
  };
}

/** 把旧数据补齐为完整结构（存档兼容） */
export function normalizeCareer(career) {
  const base = createCareer();
  if (!career || typeof career !== 'object') return base;
  const merged = { ...base, ...career };
  merged.streak = { ...base.streak, ...(career.streak || {}) };
  merged.streak.milestones = { ...(career.streak?.milestones || {}) };
  merged.daily = { ...base.daily, ...(career.daily || {}) };
  merged.counters = { ...base.counters, ...(career.counters || {}) };
  merged.achievements = { ...(career.achievements || {}) };
  merged.quiz = { ...(career.quiz || {}) };
  merged.challenges = { ...(career.challenges || {}) };
  merged.runs = { ...(career.runs || {}) };
  merged.lessonsRead = Array.isArray(career.lessonsRead) ? career.lessonsRead : [];
  merged.glossaryRead = Array.isArray(career.glossaryRead) ? career.glossaryRead : [];
  merged.history = Array.isArray(career.history) ? career.history : [];
  merged.xpLog = Array.isArray(career.xpLog) ? career.xpLog : [];
  return merged;
}

export function levelInfo(xp) {
  const value = Math.max(0, Number(xp) || 0);
  let index = 0;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (value >= LEVELS[i].minXp) index = i;
  }
  const current = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  const span = next ? next.minXp - current.minXp : 1;
  const gained = value - current.minXp;
  const progress = next ? Math.max(0, Math.min(1, gained / span)) : 1;
  return {
    level: current.level,
    title: current.title,
    icon: current.icon,
    minXp: current.minXp,
    nextXp: next ? next.minXp : null,
    nextTitle: next ? next.title : null,
    progress,
    toNext: next ? Math.max(0, next.minXp - value) : 0,
    xp: value,
  };
}

export function awardXp(career, amount, reason, at, events = []) {
  const value = Math.round(Number(amount) || 0);
  if (value <= 0) return null;
  const before = levelInfo(career.xp);
  career.xp += value;
  const after = levelInfo(career.xp);
  career.xpLog.push({ at, amount: value, reason });
  if (career.xpLog.length > 80) career.xpLog = career.xpLog.slice(-80);
  if (after.level > before.level) {
    events.push({
      kind: 'levelup',
      icon: after.icon,
      title: `升级！Lv.${after.level} · ${after.title}`,
      text: `累计 ${career.xp} XP，继续用纪律和耐心升级。`,
    });
  }
  return { before, after };
}

function hashDate(date) {
  let h = 2166136261;
  for (const ch of String(date)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** 依据日期确定当天的 3 个任务（确定性，刷新不变） */
export function missionTemplatesForDate(date) {
  const pool = MISSION_POOL.map((t) => ({ ...t }));
  let seed = hashDate(date);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, MISSION_SLOTS).map((t) => ({
    key: t.key,
    metric: t.metric,
    title: t.title,
    desc: t.desc,
    target: t.target,
    xp: t.xp,
    icon: t.icon,
    progress: 0,
    done: false,
    doneAt: null,
  }));
}

/** 每日任务按自然日（上海时间）刷新；依赖 season 存在 */
export function ensureDaily(state, career, date) {
  if (!state.season) return;
  if (!career.daily || career.daily.date !== date) {
    career.daily = { date, tradeXp: 0, journalXp: 0 };
  }
  if (!state.season.missions || state.season.missions.date !== date) {
    state.season.missions = { date, items: missionTemplatesForDate(date) };
  }
}

/** 推进任务进度；完成时自动发放 XP 并写入 events */
export function bumpMission(state, career, metric, at, events = [], amount = 1) {
  if (!state.season?.missions) return 0;
  let gained = 0;
  for (const item of state.season.missions.items) {
    if (item.done || item.metric !== metric) continue;
    item.progress = Math.min(item.target, item.progress + amount);
    if (item.progress >= item.target) {
      item.done = true;
      item.doneAt = at;
      career.counters.missionsDone += 1;
      awardXp(career, item.xp, `每日任务：${item.title}`, at, events);
      events.push({
        kind: 'mission',
        icon: item.icon,
        title: '每日任务完成',
        text: `${item.title} · +${item.xp} XP`,
        xp: item.xp,
      });
      gained += item.xp;
    }
  }
  return gained;
}

/** 记录当天有学习/交易/挑战行为，维护连续打卡 */
export function touchActivity(career, date, at, events = []) {
  const streak = career.streak;
  if (streak.lastActiveDate === date) return { changed: false, current: streak.current };
  const gap = streak.lastActiveDate ? dateDiff(streak.lastActiveDate, date) : null;
  streak.current = gap === 1 ? streak.current + 1 : 1;
  streak.lastActiveDate = date;
  streak.longest = Math.max(streak.longest || 0, streak.current);
  let gained = 0;
  for (const milestone of STREAK_MILESTONES) {
    if (streak.current >= milestone.days && !streak.milestones[milestone.days]) {
      streak.milestones[milestone.days] = date;
      awardXp(career, milestone.xp, `连续打卡 ${milestone.days} 天`, at, events);
      gained += milestone.xp;
      events.push({
        kind: 'streak',
        icon: '🔥',
        title: `连续打卡 ${milestone.days} 天`,
        text: `坚持正在复利 · +${milestone.xp} XP`,
        xp: milestone.xp,
      });
    }
  }
  return { changed: true, current: streak.current, gained };
}

/** 把一笔成交计入成就/统计口径 */
export function recordTradeOutcome(career, trade) {
  const c = career.counters;
  c.trades += 1;
  if (trade.side === 'buy') {
    c.buys += 1;
    if (Number(trade.pctAtTrade) >= 5) c.chaseBuys += 1;
  } else {
    c.sells += 1;
    if (trade.realizedPnl > 0) {
      c.wins += 1;
      if (Number.isFinite(trade.returnPct)) {
        c.bestTradeReturnPct = Math.max(c.bestTradeReturnPct, trade.returnPct);
      }
    } else if (trade.realizedPnl < 0) {
      c.losses += 1;
    }
  }
  if (trade.conditional) c.conditionalFilled += 1;
}

const ACHIEVEMENT_TESTS = {
  'first-trade': ({ career }) => career.counters.trades >= 1,
  'first-profit': ({ career }) => career.counters.wins >= 1,
  'stop-loss': ({ career }) => career.counters.losses >= 1,
  diversify: ({ metrics }) => (metrics?.positionsCount || 0) >= 3,
  'five-holdings': ({ metrics }) => (metrics?.positionsCount || 0) >= 5,
  conditional: ({ career }) => career.counters.conditionalFilled >= 1,
  'no-chase': ({ career }) => career.counters.buys >= 5 && career.counters.chaseBuys === 0,
  journal: ({ career }) => career.counters.journalEntries >= 5,
  'quiz-10': ({ career }) => career.counters.quizCorrect >= 10,
  'lesson-5': ({ career }) => career.counters.lessonsRead >= 5,
  'challenge-first': ({ career }) => career.counters.completedChallenges >= 1,
  'challenge-star-3': ({ career }) => career.counters.threeStarChallenges >= 1,
  'challenge-all': ({ career, totalChallenges }) =>
    totalChallenges > 0 && career.counters.completedChallenges >= totalChallenges,
  'beat-market': ({ metrics }) =>
    (metrics?.activeDays || 0) >= 5 && (metrics?.trades || 0) >= 3 && (metrics?.alphaPct || 0) > 0,
  'positive-season': ({ metrics }) =>
    (metrics?.activeDays || 0) >= 5 && (metrics?.returnPct || 0) > 0,
  'streak-3': ({ career }) => (career.streak.longest || 0) >= 3,
  'streak-7': ({ career }) => (career.streak.longest || 0) >= 7,
  'big-win': ({ career }) => career.counters.bestTradeReturnPct >= 10,
  'season-finish': ({ career }) => career.counters.seasonsFinished >= 1,
  'season-champion': ({ metrics }) => Boolean(metrics?.seasonChampion),
};

/** 评估并解锁成就；返回新解锁列表 */
export function evaluateAchievements({ career, state, metrics, events = [], now = Date.now(), totalChallenges = 0 }) {
  const unlocked = [];
  for (const def of ACHIEVEMENTS) {
    if (career.achievements[def.id]) continue;
    const test = ACHIEVEMENT_TESTS[def.id];
    if (!test) continue;
    let ok = false;
    try {
      ok = Boolean(test({ career, state, metrics: metrics || state?.snapshot?.metrics, totalChallenges }));
    } catch {
      ok = false;
    }
    if (!ok) continue;
    career.achievements[def.id] = new Date(now).toISOString();
    awardXp(career, def.xp, `成就：${def.name}`, now, events);
    events.push({
      kind: 'achievement',
      icon: def.icon,
      title: `成就解锁 · ${def.name}`,
      text: `${def.desc} · +${def.xp} XP`,
      xp: def.xp,
    });
    unlocked.push(def.id);
  }
  return unlocked;
}
