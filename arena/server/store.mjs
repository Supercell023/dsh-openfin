// 本地持久化：profile 与挑战进度以 JSON 落盘，原子写入 + .bak 备份。
import fs from 'node:fs';
import path from 'node:path';
import { createPaper } from '../core/paper.mjs';
import { levelInfo } from '../core/gamification.mjs';

export function defaultProfile() {
  const now = new Date().toISOString();
  return {
    version: 1,
    name: '探险家',
    createdAt: now,
    updatedAt: now,
    xp: 0,
    level: 1,
    streak: { current: 0, best: 0, lastDay: null },
    badges: {},
    stats: { completedRuns: 0, threeStarRuns: 0, paperTrades: 0, quizBest: 0 },
    mistakes: { chased: 0 },
    runs: {},
    paper: createPaper(),
    settings: { stopLossPct: 8, takeProfitPct: 20, maxSinglePositionPct: 30 },
    quiz: { best: 0, attempts: 0, total: 0 },
  };
}

export function sanitizeProfile(raw) {
  const base = defaultProfile();
  if (!raw || typeof raw !== 'object') return base;
  const p = { ...base, ...raw };
  p.streak = { ...base.streak, ...(raw.streak || {}) };
  p.badges = raw.badges && typeof raw.badges === 'object' ? raw.badges : {};
  p.stats = { ...base.stats, ...(raw.stats || {}) };
  p.mistakes = { ...base.mistakes, ...(raw.mistakes || {}) };
  p.runs = raw.runs && typeof raw.runs === 'object' ? raw.runs : {};
  p.settings = { ...base.settings, ...(raw.settings || {}) };
  p.quiz = { ...base.quiz, ...(raw.quiz || {}) };
  p.paper = raw.paper && Array.isArray(raw.paper.positions) && Array.isArray(raw.paper.trades)
    ? { ...createPaper(), ...raw.paper }
    : createPaper();
  p.xp = Math.max(0, Number(p.xp) || 0);
  p.level = levelInfo(p.xp).level;
  return p;
}

export function readProfile(file) {
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    return sanitizeProfile(raw);
  } catch (error) {
    if (error?.code === 'ENOENT') return defaultProfile();
    // 文件损坏：保留现场，回到默认档案。
    try {
      if (fs.existsSync(file)) fs.copyFileSync(file, `${file}.corrupt-${Date.now()}`);
    } catch { /* ignore */ }
    return defaultProfile();
  }
}

export function writeProfile(file, profile) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  profile.updatedAt = new Date().toISOString();
  profile.level = levelInfo(profile.xp || 0).level;
  const tmp = `${file}.tmp-${process.pid}`;
  if (fs.existsSync(file)) {
    try { fs.copyFileSync(file, `${file}.bak`); } catch { /* ignore */ }
  }
  fs.writeFileSync(tmp, JSON.stringify(profile, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

export function readRun(file, challengeId = null) {
  try {
    const run = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!run || (challengeId && run.challengeId !== challengeId)) return null;
    return run;
  } catch {
    return null;
  }
}

export function writeRun(file, run) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(run, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

export function removeRun(file) {
  try { fs.unlinkSync(file); } catch { /* ignore */ }
}
