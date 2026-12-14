import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  MAX_ALERTS,
  addAlert,
  addPosition,
  appendAlertLog,
  clampRatio,
  evaluateAlerts,
  isRead,
  normalizePersonal,
  portfolioToCsv,
  recordArticleProgress,
  removeAlert,
  removePosition,
  summarizePortfolio,
  toggleBookmark,
} from '../client/src/personal-core.js'
import {
  NEWS_TOPIC_IDS,
  analyzeNews,
  newsSentiment,
  newsTopic,
  topicLabelKey,
} from '../client/src/news-topics.js'

test('normalizePersonal repairs corrupt input and dedupes', () => {
  assert.deepEqual(normalizePersonal(null), {
    version: 1,
    alerts: [],
    alertLog: [],
    portfolio: [],
    bookmarks: { articles: [], terms: [] },
    progress: {},
    lastRead: null,
  })

  const source = {
    alerts: [
      null,
      { id: 'a1', symbol: 'sh000001', name: '上证指数', op: 'below', price: 3000 },
      { id: 'a1', symbol: 'sh000001', name: 'dup', op: 'above', price: 1 },
      { id: 'bad', symbol: 'x', name: 'y', price: -1 },
    ],
    portfolio: [
      { id: 'p1', symbol: 'sh000001', name: '上证指数', shares: 2, cost: 3000 },
      { id: 'p2', symbol: 'sh000001', name: 'bad', shares: 0, cost: 1 },
    ],
    bookmarks: { articles: ['a1', 'a1', 5, ''], terms: ['t1'] },
    progress: { a1: { ratio: 1.7, at: 10 }, a2: { ratio: -2 } },
    lastRead: { id: 'a1', at: '20' },
    extra: 'dropped',
  }
  const clean = normalizePersonal(source)
  assert.equal(clean.alerts.length, 1)
  assert.equal(clean.alerts[0].op, 'below')
  assert.equal(clean.portfolio.length, 1)
  assert.deepEqual(clean.bookmarks, { articles: ['a1'], terms: ['t1'] })
  assert.equal(clean.progress.a1.ratio, 1)
  assert.equal(clean.progress.a2.ratio, 0)
  assert.equal(clean.lastRead.at, 20)
  assert.equal(clean.extra, undefined)
  assert.equal(clampRatio(Number.NaN), 0)
  assert.equal(clampRatio('0.5'), 0.5)
})

test('alerts are validated, capped and removable', () => {
  let alerts = addAlert([], { symbol: 'sh000001', name: '上证指数', price: 3000, op: 'below' }, 100)
  assert.equal(alerts.length, 1)
  assert.equal(alerts[0].armed, true)
  assert.equal(alerts[0].op, 'below')
  assert.equal(alerts[0].createdAt, 100)
  assert.equal(addAlert(alerts, { symbol: 'x', name: 'x', price: 0 }, 1), alerts)
  assert.equal(addAlert(alerts, { symbol: '', name: 'x', price: 1 }, 1), alerts)

  let full = []
  for (let i = 0; i < MAX_ALERTS; i += 1) full = addAlert(full, { symbol: 's' + i, name: 'N' + i, price: i + 1 }, i)
  assert.equal(full.length, MAX_ALERTS)
  assert.equal(addAlert(full, { symbol: 'extra', name: 'extra', price: 1 }), full)
  const reduced = removeAlert(full, full[0].id)
  assert.equal(reduced.length, MAX_ALERTS - 1)
  assert.equal(reduced.some((rule) => rule.id === full[0].id), false)
})

test('evaluateAlerts fires once, re-arms after leaving, and ignores missing quotes', () => {
  const rules = [
    { id: 'a', symbol: 's1', name: 'S1', op: 'above', price: 10, armed: true },
    { id: 'b', symbol: 's2', name: 'S2', op: 'below', price: 5, armed: true },
    { id: 'c', symbol: 'missing', name: 'M', op: 'above', price: 1, armed: true },
  ]
  const quotes = new Map([
    ['s1', { price: 10 }],
    ['s2', { price: 6 }],
  ])
  const first = evaluateAlerts(rules, quotes, 1000)
  assert.equal(first.changed, true)
  assert.deepEqual(first.triggered.map((rule) => rule.id), ['a'])
  assert.equal(first.triggered[0].quotePrice, 10)
  assert.equal(first.rules[0].armed, false)
  assert.equal(first.rules[1].armed, true)
  assert.equal(first.rules[2], rules[2])

  const repeat = evaluateAlerts(first.rules, quotes, 2000)
  assert.equal(repeat.changed, false)
  assert.equal(repeat.triggered.length, 0)

  const left = evaluateAlerts(first.rules, new Map([['s1', { price: 9 }], ['s2', { price: 4 }]]), 3000)
  assert.equal(left.rules[0].armed, true)
  assert.deepEqual(left.triggered.map((rule) => rule.id), ['b'])
  assert.equal(left.rules[1].armed, false)

  const objectQuotes = evaluateAlerts(rules, { s1: { price: 11 } }, 4000)
  assert.deepEqual(objectQuotes.triggered.map((rule) => rule.id), ['a'])
  assert.equal(evaluateAlerts(rules, null, 4000).changed, false)
})

test('appendAlertLog keeps newest first and caps the history', () => {
  const log = appendAlertLog([{ id: 'old' }], [{ id: 'x' }, { id: 'y' }], 2)
  assert.deepEqual(log.map((entry) => entry.id), ['y', 'x'])
  assert.equal(appendAlertLog(log, [], 2), log)
})

test('portfolio marks to market, keeps missing quotes visible and escapes CSV', () => {
  const positions = [
    { id: 'p1', symbol: 's1', name: 'Alpha, "Inc"', shares: 10, cost: 8 },
    { id: 'p2', symbol: 's2', name: 'Beta', shares: 2, cost: 0 },
  ]
  const summary = summarizePortfolio(positions, new Map([['s1', { price: 10 }]]))
  assert.equal(summary.priced, 1)
  assert.equal(summary.missing, 1)
  assert.equal(summary.totalValue, 100)
  assert.equal(summary.totalCost, 80)
  assert.equal(summary.totalPnl, 20)
  assert.equal(summary.totalPnlPct, 25)
  assert.equal(summary.rows[0].pnl, 20)
  assert.equal(summary.rows[1].price, null)
  assert.equal(summary.rows[1].pnl, null)

  const zeroCost = summarizePortfolio([positions[1]], { s2: { price: 3 } })
  assert.equal(zeroCost.totalValue, 6)
  assert.equal(zeroCost.totalPnlPct, null)

  const csv = portfolioToCsv(positions, new Map([['s1', { price: 10 }]]))
  assert.ok(csv.startsWith('\ufeffsymbol,name,shares,cost,price,value,pnl,pnlPct\r\n'))
  assert.ok(csv.includes('"Alpha, ""Inc"""'))
  assert.ok(csv.includes('s2,Beta,2,0,,,,\r\n'))
  assert.ok(csv.endsWith('\r\n'))
})

test('positions validate and remove by id', () => {
  let list = addPosition([], { symbol: 's1', name: 'S1', shares: 10, cost: 8.5 }, 5)
  assert.equal(list.length, 1)
  assert.equal(list[0].createdAt, 5)
  assert.equal(addPosition(list, { symbol: '', name: 'x', shares: 1, cost: 1 }), list)
  assert.equal(addPosition(list, { symbol: 'x', name: 'x', shares: 0, cost: 1 }), list)
  assert.equal(addPosition(list, { symbol: 'x', name: 'x', shares: 1, cost: -1 }), list)
  assert.equal(removePosition(list, list[0].id).length, 0)
})

test('reading progress never decreases, bookmarks toggle, isRead thresholds', () => {
  let state = normalizePersonal({})
  state = recordArticleProgress(state, 'a1', 0.4, 100)
  state = recordArticleProgress(state, 'a1', 0.2, 200)
  assert.equal(state.progress.a1.ratio, 0.4)
  assert.equal(state.progress.a1.at, 200)
  assert.deepEqual(state.lastRead, { id: 'a1', at: 200 })
  state = recordArticleProgress(state, 'a1', 0.95, 300)
  assert.equal(isRead(state, 'article', 'a1'), true)
  assert.equal(isRead(state, 'article', 'missing'), false)

  state = toggleBookmark(state, 'articles', 'a1')
  assert.deepEqual(state.bookmarks.articles, ['a1'])
  assert.equal(isRead(state, 'articles', 'a1'), true)
  state = toggleBookmark(state, 'articles', 'a1')
  assert.deepEqual(state.bookmarks.articles, [])
  state = toggleBookmark(state, 'terms', 'roe')
  assert.equal(isRead(state, 'terms', 'roe'), true)
  assert.equal(toggleBookmark(state, 'terms', ''), state)
})

test('news topic and sentiment rules are deterministic and count totals', () => {
  assert.deepEqual(NEWS_TOPIC_IDS, ['all', 'policy', 'market', 'tech', 'company', 'global'])
  assert.equal(newsTopic('央行宣布降准 0.5 个百分点'), 'policy')
  assert.equal(newsTopic('A股三大指数走强'), 'market')
  assert.equal(newsTopic('国产大模型算力突破'), 'tech')
  assert.equal(newsTopic('某集团发布业绩预增公告'), 'company')
  assert.equal(newsTopic('美联储维持利率不变'), 'global')
  assert.equal(newsTopic('今日天气晴朗'), 'other')
  assert.equal(newsTopic(null), 'other')

  assert.equal(newsSentiment('公司回购股份 业绩增长超预期'), 'positive')
  assert.equal(newsSentiment('业绩下滑 被立案调查'), 'negative')
  assert.equal(newsSentiment('公司召开股东大会'), 'neutral')

  const analysis = analyzeNews([
    { title: '央行降准 市场大涨' },
    { title: '某公司亏损 股价大跌' },
    { title: '无关标题' },
    null,
  ])
  assert.equal(analysis.withMeta.length, 4)
  assert.equal(analysis.sentiments.positive, 1)
  assert.equal(analysis.sentiments.negative, 1)
  assert.equal(analysis.sentiments.neutral, 2)
  assert.deepEqual(analysis.topics, { policy: 1, company: 1, other: 2 })
  assert.equal(analysis.withMeta[0].index, 0)
  assert.equal(analysis.withMeta[0].item.title, '央行降准 市场大涨')
  assert.equal(topicLabelKey('all'), 'news.topics.all')
  assert.equal(topicLabelKey('tech'), 'news.topics.tech')
  assert.equal(topicLabelKey('other'), 'news.topics.other')
})
