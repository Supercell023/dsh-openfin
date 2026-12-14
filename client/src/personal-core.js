/**
 * Pure helpers for the local "personal" layer: watchlist alerts, paper
 * portfolio, reading state and exports.
 *
 * Everything here is synchronous and DOM-free so it can be unit-tested in
 * Node. Browser storage, React and Notification wiring live in personal.js.
 */

export const PERSONAL_KEY = 'dsh-openfin:personal'
export const MAX_ALERTS = 30
export const MAX_ALERT_LOG = 30
export const MAX_POSITIONS = 40

export function finiteNumber(value, fallback = null) {
  const n = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(n) ? n : fallback
}

export function clampRatio(value) {
  const n = finiteNumber(value, 0)
  return Math.min(1, Math.max(0, n))
}

function cleanText(value, max = 80) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function cleanIds(value) {
  if (!Array.isArray(value)) return []
  const out = []
  const seen = new Set()
  for (const item of value) {
    if (typeof item !== 'string' || item === '' || seen.has(item)) continue
    if (out.length >= 500) break
    seen.add(item)
    out.push(item)
  }
  return out
}

function normalizeAlert(raw) {
  if (raw === null || typeof raw !== 'object') return null
  const id = cleanText(raw.id, 80)
  const symbol = cleanText(raw.symbol, 120)
  const name = cleanText(raw.name, 60)
  const price = finiteNumber(raw.price)
  if (!id || !symbol || !name || price === null || price <= 0) return null
  const op = raw.op === 'below' ? 'below' : 'above'
  return {
    id,
    symbol,
    name,
    op,
    price,
    createdAt: finiteNumber(raw.createdAt, 0) || 0,
    armed: raw.armed !== false,
    lastTriggeredAt: finiteNumber(raw.lastTriggeredAt, null),
  }
}

function normalizeLogEntry(raw) {
  if (raw === null || typeof raw !== 'object') return null
  const id = cleanText(raw.id, 80)
  const symbol = cleanText(raw.symbol, 120)
  const name = cleanText(raw.name, 60)
  const price = finiteNumber(raw.price)
  const quotePrice = finiteNumber(raw.quotePrice)
  const at = finiteNumber(raw.at)
  if (!id || !symbol || !name || price === null || at === null) return null
  return {
    id,
    symbol,
    name,
    op: raw.op === 'below' ? 'below' : 'above',
    price,
    quotePrice,
    at,
  }
}

function normalizePosition(raw) {
  if (raw === null || typeof raw !== 'object') return null
  const id = cleanText(raw.id, 80)
  const symbol = cleanText(raw.symbol, 120)
  const name = cleanText(raw.name, 60)
  const shares = finiteNumber(raw.shares)
  const cost = finiteNumber(raw.cost)
  if (!id || !symbol || !name || shares === null || shares <= 0 || cost === null || cost < 0) return null
  return {
    id,
    symbol,
    name,
    shares,
    cost,
    createdAt: finiteNumber(raw.createdAt, 0) || 0,
  }
}

/**
 * Repair whatever came out of localStorage. Unknown fields are dropped and
 * malformed entries skipped; a corrupt file never breaks the page.
 */
export function normalizePersonal(value) {
  const source = value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {}
  const alerts = []
  for (const raw of Array.isArray(source.alerts) ? source.alerts : []) {
    const entry = normalizeAlert(raw)
    if (entry && !alerts.some((a) => a.id === entry.id)) alerts.push(entry)
    if (alerts.length >= MAX_ALERTS) break
  }
  const alertLog = []
  for (const raw of Array.isArray(source.alertLog) ? source.alertLog : []) {
    const entry = normalizeLogEntry(raw)
    if (entry) alertLog.push(entry)
    if (alertLog.length >= MAX_ALERT_LOG) break
  }
  const portfolio = []
  for (const raw of Array.isArray(source.portfolio) ? source.portfolio : []) {
    const entry = normalizePosition(raw)
    if (entry && !portfolio.some((p) => p.id === entry.id)) portfolio.push(entry)
    if (portfolio.length >= MAX_POSITIONS) break
  }
  const mark = source.bookmarks !== null && typeof source.bookmarks === 'object' ? source.bookmarks : {}
  const bookmarks = {
    articles: cleanIds(mark.articles),
    terms: cleanIds(mark.terms),
  }
  const progress = {}
  const rawProgress = source.progress !== null && typeof source.progress === 'object' ? source.progress : {}
  for (const [id, raw] of Object.entries(rawProgress)) {
    if (typeof id !== 'string' || id === '' || raw === null || typeof raw !== 'object') continue
    progress[id] = { ratio: clampRatio(raw.ratio), at: finiteNumber(raw.at, 0) || 0 }
  }
  let lastRead = null
  if (source.lastRead !== null && typeof source.lastRead === 'object') {
    const id = cleanText(source.lastRead.id, 100)
    if (id) lastRead = { id, at: finiteNumber(source.lastRead.at, 0) || 0 }
  }
  return {
    version: 1,
    alerts,
    alertLog,
    portfolio,
    bookmarks,
    progress,
    lastRead,
  }
}

export function makeId(prefix = 'id', now = Date.now(), random = Math.random) {
  return `${prefix}-${now.toString(36)}-${Math.floor(random() * 0xffffff).toString(36)}`
}

/* ------------------------------------------------------------------ alerts */

export function addAlert(alerts, input, now = Date.now()) {
  const list = Array.isArray(alerts) ? alerts : []
  const symbol = cleanText(input && input.symbol, 120)
  const name = cleanText(input && input.name, 60)
  const price = finiteNumber(input && input.price)
  if (!symbol || !name || price === null || price <= 0) return list
  if (list.length >= MAX_ALERTS) return list
  const op = input && input.op === 'below' ? 'below' : 'above'
  return [
    ...list,
    {
      id: input && typeof input.id === 'string' && input.id ? input.id : makeId('alert', now),
      symbol,
      name,
      op,
      price,
      createdAt: now,
      armed: true,
      lastTriggeredAt: null,
    },
  ]
}

export function removeAlert(alerts, id) {
  return (Array.isArray(alerts) ? alerts : []).filter((alert) => alert.id !== id)
}

function quotePrice(quotes, symbol) {
  if (!quotes) return null
  const quote =
    typeof quotes.get === 'function'
      ? quotes.get(symbol)
      : Object.prototype.hasOwnProperty.call(quotes, symbol)
        ? quotes[symbol]
        : undefined
  const price = quote ? finiteNumber(quote.price) : null
  return price !== null ? { price, quote } : null
}

/**
 * Evaluate every rule against the latest prices.
 *
 * An alert fires once when the condition becomes true and must leave the
 * condition before it can fire again (armed=false until price crosses back).
 * A missing quote is ignored, never treated as a trigger or a re-arm.
 *
 * @returns {{ rules: object[], triggered: object[], changed: boolean }}
 */
export function evaluateAlerts(rules, quotes, now = Date.now()) {
  const list = Array.isArray(rules) ? rules : []
  const triggered = []
  let changed = false
  const next = list.map((rule) => {
    const current = quotePrice(quotes, rule.symbol)
    if (current === null) return rule
    const hit = rule.op === 'below' ? current.price <= rule.price : current.price >= rule.price
    if (hit && rule.armed !== false) {
      changed = true
      triggered.push({ ...rule, quotePrice: current.price, at: now })
      return { ...rule, armed: false, lastTriggeredAt: now }
    }
    if (!hit && rule.armed === false) {
      changed = true
      return { ...rule, armed: true }
    }
    return rule
  })
  return { rules: next, triggered, changed }
}

export function appendAlertLog(log, triggered, max = MAX_ALERT_LOG) {
  const list = Array.isArray(log) ? log : []
  const fresh = Array.isArray(triggered) ? triggered : []
  if (fresh.length === 0) return list
  return [...fresh.slice().reverse(), ...list].slice(0, max)
}

/* --------------------------------------------------------------- portfolio */

export function addPosition(portfolio, input, now = Date.now()) {
  const list = Array.isArray(portfolio) ? portfolio : []
  const symbol = cleanText(input && input.symbol, 120)
  const name = cleanText(input && input.name, 60)
  const shares = finiteNumber(input && input.shares)
  const cost = finiteNumber(input && input.cost)
  if (!symbol || !name || shares === null || shares <= 0 || cost === null || cost < 0) return list
  if (list.length >= MAX_POSITIONS) return list
  return [
    ...list,
    {
      id: input && typeof input.id === 'string' && input.id ? input.id : makeId('pos', now),
      symbol,
      name,
      shares,
      cost,
      createdAt: now,
    },
  ]
}

export function removePosition(portfolio, id) {
  return (Array.isArray(portfolio) ? portfolio : []).filter((position) => position.id !== id)
}

/**
 * Mark positions to market. Positions without a live quote are kept in `rows`
 * with price/value/pnl = null and excluded from the totals.
 */
export function summarizePortfolio(positions, quotes) {
  const list = Array.isArray(positions) ? positions : []
  let totalValue = 0
  let totalCost = 0
  let priced = 0
  let missing = 0
  const rows = list.map((position) => {
    const current = quotePrice(quotes, position.symbol)
    const costValue = position.shares * position.cost
    if (current === null) {
      missing += 1
      return { ...position, price: null, value: null, costValue, pnl: null, pnlPct: null }
    }
    priced += 1
    const value = position.shares * current.price
    const pnl = value - costValue
    totalValue += value
    totalCost += costValue
    return {
      ...position,
      price: current.price,
      value,
      costValue,
      pnl,
      pnlPct: costValue > 0 ? (pnl / costValue) * 100 : null,
    }
  })
  const totalPnl = totalValue - totalCost
  return {
    rows,
    totalValue,
    totalCost,
    totalPnl,
    totalPnlPct: totalCost > 0 ? (totalPnl / totalCost) * 100 : null,
    priced,
    missing,
  }
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value)
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text
}

/** CSV for the paper portfolio, including the latest marks when available. */
export function portfolioToCsv(positions, quotes) {
  const summary = summarizePortfolio(positions, quotes)
  const header = ['symbol', 'name', 'shares', 'cost', 'price', 'value', 'pnl', 'pnlPct']
  const lines = [header.join(',')]
  for (const row of summary.rows) {
    lines.push(
      [
        row.symbol,
        row.name,
        row.shares,
        row.cost,
        row.price === null ? '' : row.price,
        row.value === null ? '' : row.value.toFixed(2),
        row.pnl === null ? '' : row.pnl.toFixed(2),
        row.pnlPct === null ? '' : row.pnlPct.toFixed(2),
      ]
        .map(csvCell)
        .join(','),
    )
  }
  return '\ufeff' + lines.join('\r\n') + '\r\n'
}

/* ---------------------------------------------------------------- reading */

export function recordArticleProgress(state, id, ratio, now = Date.now()) {
  if (!state || typeof id !== 'string' || id === '') return state
  const value = clampRatio(ratio)
  const previous = state.progress && state.progress[id]
  // Never move a remembered position backwards just because the user reopened
  // the article to skim it; explicit scroll-up within the session still saves
  // through `force`.
  const remembered = previous ? clampRatio(previous.ratio) : 0
  const chosen = value >= remembered ? value : remembered
  return {
    ...state,
    progress: { ...state.progress, [id]: { ratio: chosen, at: now } },
    lastRead: { id, at: now },
  }
}

export function isRead(state, kind, id) {
  if (kind === 'terms') {
    return !!(state && state.bookmarks && state.bookmarks.terms && state.bookmarks.terms.includes(id))
  }
  if (kind === 'article') {
    const item = state && state.progress ? state.progress[id] : null
    return !!(item && item.ratio >= 0.9)
  }
  const list = state && state.bookmarks ? state.bookmarks[kind] : null
  return Array.isArray(list) && list.includes(id)
}

export function toggleBookmark(state, kind, id) {
  if (!state || typeof id !== 'string' || id === '') return state
  const key = kind === 'terms' ? 'terms' : 'articles'
  const current = Array.isArray(state.bookmarks[key]) ? state.bookmarks[key] : []
  const has = current.includes(id)
  const next = has ? current.filter((item) => item !== id) : [id, ...current]
  return { ...state, bookmarks: { ...state.bookmarks, [key]: next } }
}
