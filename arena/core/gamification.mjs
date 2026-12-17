// 成长体系：等级、XP 与徽章。纯函数，前后端共用。
import { BADGES } from '../content/gamification.mjs';

export const LEVELS = [
  { level: 1, title: '初入市场', xp: 0 },
  { level: 2, title: '模拟学徒', xp: 100 },
  { level: 3, title: '盘感练习生', xp: 250 },
  { level: 4, title: '风控操盘手', xp: 500 },
  { level: 5, title: '策略研究员', xp: 900 },
  { level: 6, title: '独立投资人', xp: 1500 },
];

export function levelInfo(xp) {
  const safe = Math.max(0, Number(xp) || 0);
  let current = LEVELS[0];
  let next = null;
  for (let i = 0; i < LEVELS.length; i += 1) {
    const lv = LEVELS[i];
    if (safe >= lv.xp) {
      current = lv;
      next = LEVELS[i + 1] || null;
    }
  }
  const span = next ? next.xp - current.xp : 1;
  const progressPct = next ? Math.min(100, Math.round(((safe - current.xp) / span) * 100)) : 100;
  return {
    ...current,
    xp: safe,
    next,
    nextXp: next ? next.xp : null,
    progressPct,
  };
}

/** 单局完赛奖励：每颗星 20xp，首通加成 30xp（contents 由调用方决定是否首通）。 */
export function starsToXp(stars, firstClear = false) {
  const s = Math.max(0, Math.min(3, Number(stars) || 0));
  return s * 20 + (s > 0 && firstClear ? 30 : 0) + 10; // 完赛基础 10
}

function dateStr(d) {
  return new Date(d).toISOString().slice(0, 10);
}

function shiftDay(date, delta) {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + delta));
  return t.toISOString().slice(0, 10);
}

/** 更新连续学习天数（以北京时间为准，由调用方传入 'YYYY-MM-DD'）。返回新 streak。 */
export function touchStreak(streak, today) {
  const s = { current: 0, best: 0, lastDay: null, ...(streak || {}) };
  if (s.lastDay === today) return s;
  const yesterday = shiftDay(today, -1);
  if (s.lastDay === yesterday) s.current += 1;
  else s.current = 1;
  s.lastDay = today;
  s.best = Math.max(s.best || 0, s.current);
  return s;
}

export function badgeUnlocked(id, stats) {
  switch (id) {
    case 'first_trade':
      return (stats.trades || 0) >= 1;
    case 'first_challenge':
      return (stats.completedRuns || 0) >= 1;
    case 'three_star':
      return (stats.threeStarRuns || 0) >= 1;
    case 'no_loss_run':
      return Boolean(stats.noLossRun);
    case 'paper_first':
      return (stats.paperTrades || 0) >= 1;
    case 'stop_loss':
      return Boolean(stats.stopLossUsed);
    case 'quiz_master':
      return Boolean(stats.quizMaster);
    case 'streak_3':
      return (stats.streakBest || 0) >= 3;
    case 'risk_keeper':
      return (stats.completedRuns || 0) >= 1 && (stats.maxDrawdownEver ?? 100) <= 10;
    default:
      return false;
  }
}

export function badgeList(profile) {
  const owned = profile.badges || {};
  return BADGES.map((b) => ({ ...b, unlocked: Boolean(owned[b.id]), unlockedAt: owned[b.id] || null }));
}

export function applyRunResult(profile, challenge, summary, { firstClear = false, today } = {}) {
  const before = profile.xp || 0;
  const gained = starsToXp(summary.stars, firstClear);
  profile.xp = before + gained;
  profile.level = levelInfo(profile.xp).level;
  profile.streak = touchStreak(profile.streak, today || dateStr(Date.now()));
  const runs = profile.runs || (profile.runs = {});
  const rec = runs[challenge.id] || { plays: 0, best: null, last: null };
  rec.plays += 1;
  rec.last = { ...summary, playedAt: new Date().toISOString() };
  const better = !rec.best || summary.stars > rec.best.stars || (summary.stars === rec.best.stars && summary.returnPct > rec.best.returnPct);
  if (better) rec.best = { stars: summary.stars, returnPct: summary.returnPct, alphaPct: summary.alphaPct, maxDrawdownPct: summary.maxDrawdownPct, finishedAt: summary.finishedAt };
  runs[challenge.id] = rec;
  profile.stats = profile.stats || {};
  profile.stats.completedRuns = (profile.stats.completedRuns || 0) + 1;
  if (summary.stars >= 3) profile.stats.threeStarRuns = (profile.stats.threeStarRuns || 0) + 1;
  if (summary.returnPct >= 0) profile.stats.noLossRun = true;
  profile.stats.maxDrawdownEver = Math.min(profile.stats.maxDrawdownEver ?? 100, summary.maxDrawdownPct);
  const newly = [];
  for (const b of BADGES) {
    if (!profile.badges?.[b.id] && badgeUnlocked(b.id, { ...profile.stats, streakBest: profile.streak.best })) {
      profile.badges = profile.badges || {};
      profile.badges[b.id] = new Date().toISOString();
      newly.push(b);
    }
  }
  return { xpGained: gained, newlyUnlocked: newly };
}

export { BADGES };
