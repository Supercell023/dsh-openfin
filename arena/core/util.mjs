// 通用工具：日期（Asia/Shanghai）、取整、ID。纯函数，无外部依赖。
import { randomBytes } from 'node:crypto';

export function round(value, digits = 2) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round((n + Number.EPSILON * Math.sign(n)) * f) / f;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function newId(prefix = 'id') {
  return `${prefix}_${randomBytes(5).toString('hex')}`;
}

export function nowIso(now = Date.now()) {
  return new Date(now).toISOString();
}

const SH_TZ = 'Asia/Shanghai';

/** 上海时区的 YYYY-MM-DD */
export function shanghaiDate(now = Date.now()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SH_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(now));
}

/** 上海时区的 HH:mm */
export function shanghaiTime(now = Date.now()) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: SH_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(now));
}

/** YYYY-MM-DD → 当天 UTC 零点的毫秒数（仅用于日期差） */
export function dateToUtc(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(dateStr, days) {
  const t = dateToUtc(dateStr) + days * 86400000;
  const dt = new Date(t);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

export function dateDiff(a, b) {
  return Math.round((dateToUtc(b) - dateToUtc(a)) / 86400000);
}

/** 由 secid（1.600519 / 0.159915）拆出市场与代码 */
export function parseSecid(secid) {
  const m = /^(\d+)\.(\d+)$/.exec(String(secid || ''));
  if (!m) return null;
  return { market: Number(m[1]), code: m[2], secid: `${m[1]}.${m[2]}` };
}

export function deepClone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

export function safeNumber(value, fallback = null) {
  if (value === null || value === undefined || value === '' || value === '-') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}
