/**
 * Host-side tests for lib/agent.js: the DSH 0.3 `openfin_market` tool and the
 * `/openfin` slash command. No network, no DSH runtime: `snapshot()` is a stub
 * that returns a canonical snapshot shape.
 */
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  MARKET_COMMAND_NAME,
  MARKET_OUTPUT_SCHEMA,
  MARKET_SECTIONS,
  MARKET_TOOL_NAME,
  createMarketCommand,
  createMarketTool,
  normalizeToolArgs,
  parseCommandInput,
  renderCommandSummary,
  renderMarketSnapshot,
  selectMarketSnapshot,
} from '../../lib/agent.js'

const UPDATED_AT = Date.UTC(2026, 11, 14, 13, 0, 0)

function fixtureSnapshot() {
  return {
    updatedAt: UPDATED_AT,
    refreshMs: 30000,
    stale: false,
    parts: [
      { id: 'quotes', ok: true, ms: 4 },
      { id: 'boards', ok: false, ms: 2, error: 'board feed timed out' },
      { id: 'movers', ok: true, ms: 3 },
      { id: 'news', ok: true, ms: 1 },
    ],
    quotes: [
      { id: 'sh000001', name: '上证指数', price: 3632.59, change: 3.49, pct: 0.1, digits: 2, kind: 'index' },
      { id: 'btc', name: 'BTC', price: 92000, change: null, pct: null, digits: 2, kind: 'crypto' },
    ],
    boardBreadth: { up: 73, down: 22, flat: 1, total: 96 },
    movers: {
      up: [
        { code: '300001', name: '特锐德', price: 20.1, pct: 10.01, amount: 100 },
        { code: '300002', name: '神州泰岳', price: 12.2, pct: 9.5, amount: 90 },
        { code: '300003', name: '乐普医疗', price: 11.3, pct: 8.2, amount: 80 },
        { code: '300004', name: '南风股份', price: 5.4, pct: 7.1, amount: 70 },
      ],
      down: [
        { code: '600001', name: '邯郸钢铁', price: 3.1, pct: -9.9 },
        { code: '600002', name: '齐鲁石化', price: 4.2, pct: -5.5 },
      ],
      active: [
        { code: '000001', name: '平安银行', price: 11.5, pct: 1.2 },
        { code: '000002', name: '万科A', price: 8.8, pct: -1.1 },
        { code: '000003', name: 'PT金田A', price: 1.2, pct: 0 },
        { code: '000004', name: 'ST国农', price: 6.1, pct: 2.3 },
      ],
    },
    news: [
      { id: 'n1', title: '第一条快讯', time: '2026-12-14 21:00:00', url: 'https://example.com/1' },
      { id: 'n2', title: '第二条快讯', time: '2026-12-14 20:59:00', url: 'https://example.com/2' },
      { id: 'n3', title: '第三条快讯', time: '2026-12-14 20:58:00', url: 'https://example.com/3' },
      { id: 'n4', title: '第四条快讯', time: '2026-12-14 20:57:00', url: 'https://example.com/4' },
    ],
  }
}

describe('normalizeToolArgs', () => {
  it('defaults to every section and three rows', () => {
    assert.deepEqual(normalizeToolArgs({}), { sections: MARKET_SECTIONS, limit: 3 })
    assert.deepEqual(normalizeToolArgs(undefined), { sections: MARKET_SECTIONS, limit: 3 })
  })

  it('accepts a section subset and de-duplicates in canonical order', () => {
    assert.deepEqual(normalizeToolArgs({ sections: ['news', 'quotes', 'news'], limit: 7 }), {
      sections: ['quotes', 'news'],
      limit: 7,
    })
    assert.deepEqual(normalizeToolArgs({ sections: 'breadth' }), { sections: ['breadth'], limit: 3 })
  })

  it('rejects bad arguments with actionable messages', () => {
    assert.throws(() => normalizeToolArgs({ sections: [] }), /non-empty/)
    assert.throws(() => normalizeToolArgs({ sections: ['sports'] }), /unknown section/)
    assert.throws(() => normalizeToolArgs({ limit: 0 }), /between 1 and 10/)
    assert.throws(() => normalizeToolArgs({ limit: 11 }), /between 1 and 10/)
    assert.throws(() => normalizeToolArgs({ limit: 1.5 }), /between 1 and 10/)
    assert.throws(() => normalizeToolArgs({ limit: '3' }), /between 1 and 10/)
    assert.throws(() => normalizeToolArgs({ unexpected: true }), /unknown argument/)
  })
})

describe('selectMarketSnapshot', () => {
  it('returns only the requested sections and respects the limit', () => {
    const value = selectMarketSnapshot(fixtureSnapshot(), { sections: ['movers', 'news'], limit: 2 })
    assert.equal('quotes' in value, false)
    assert.equal('breadth' in value, false)
    assert.equal(value.movers.up.length, 2)
    assert.equal(value.movers.active.length, 2)
    assert.equal(value.news.length, 2)
    assert.deepEqual(value.movers.up[0], { code: '300001', name: '特锐德', price: 20.1, pct: 10.01 })
    assert.deepEqual(value.news[0], fixtureSnapshot().news[0])
    assert.equal(value.asOf, '2026-12-14T13:00:00.000Z')
    assert.equal(value.updatedAt, UPDATED_AT)
    assert.equal(value.stale, false)
  })

  it('copies the whole snapshot by default and keeps nulls for missing numbers', () => {
    const value = selectMarketSnapshot(fixtureSnapshot())
    assert.deepEqual(Object.keys(value), [
      'asOf',
      'updatedAt',
      'refreshMs',
      'stale',
      'parts',
      'quotes',
      'breadth',
      'movers',
      'news',
    ])
    assert.deepEqual(value.quotes[1], {
      id: 'btc',
      name: 'BTC',
      price: 92000,
      change: null,
      pct: null,
      digits: 2,
      kind: 'crypto',
    })
    assert.deepEqual(value.breadth, { up: 73, down: 22, flat: 1, total: 96 })
    assert.deepEqual(value.parts[1], { id: 'boards', ok: false, error: 'board feed timed out' })
    assert.deepEqual(value.parts[0], { id: 'quotes', ok: true })
  })

  it('never throws on an empty or malformed snapshot', () => {
    const value = selectMarketSnapshot({ parts: [{ id: 'news', ok: false }], movers: null })
    assert.equal(value.asOf, '1970-01-01T00:00:00.000Z')
    assert.deepEqual(value.quotes, [])
    assert.deepEqual(value.breadth, { up: 0, down: 0, flat: 0, total: 0 })
    assert.deepEqual(value.movers, { up: [], down: [], active: [] })
    assert.deepEqual(value.news, [])
    assert.deepEqual(value.parts, [{ id: 'news', ok: false }])
    assert.deepEqual(selectMarketSnapshot(null).quotes, [])
  })
})

describe('renderers', () => {
  it('renders a compact English snapshot with failures and disclaimer', () => {
    const text = renderMarketSnapshot(selectMarketSnapshot(fixtureSnapshot()))
    assert.match(text, /OpenFin market snapshot · 2026-12-14T13:00:00\.000Z/)
    assert.match(text, /Unavailable parts: boards \(board feed timed out\)/)
    assert.match(text, /- 上证指数: 3632\.59 \(\+3\.49, \+0\.10%\)/)
    assert.match(text, /- BTC: 92000\.00 \(—, —%\)/)
    assert.match(text, /A-share sector breadth: 73 up \/ 22 down \/ 1 flat \(96 sectors\)/)
    assert.match(text, /- Gainers: 特锐德 \+10\.01%; 神州泰岳 \+9\.50%; 乐普医疗 \+8\.20%/)
    assert.match(text, /- 第一条快讯 \(2026-12-14 21:00:00\) https:\/\/example\.com\/1/)
    assert.match(text, /Not investment advice\./)
  })

  it('renders a Chinese command summary', () => {
    const text = renderCommandSummary(selectMarketSnapshot(fixtureSnapshot(), { sections: ['quotes', 'breadth'] }))
    assert.match(text, /OpenFin 行情快照/)
    assert.match(text, /数据源异常：boards \(board feed timed out\)/)
    assert.match(text, /上证指数  3632\.59  \+0\.10%/)
    assert.match(text, /A 股板块涨跌：上涨 73 · 下跌 22 · 平盘 1（共 96 个板块）/)
    assert.match(text, /不构成投资建议。/)
  })
})

describe('openfin_market tool definition', () => {
  it('advertises the expected name and schema', () => {
    const tool = createMarketTool({ snapshot: async () => fixtureSnapshot() })
    assert.equal(tool.name, MARKET_TOOL_NAME)
    assert.equal(typeof tool.description, 'string')
    assert.equal(tool.parameters.type, 'object')
    assert.deepEqual(tool.parameters.properties.sections.items.enum, MARKET_SECTIONS)
    assert.equal(tool.parameters.properties.limit.maximum, 10)
    assert.equal(tool.output.schema, MARKET_OUTPUT_SCHEMA)
    assert.equal(typeof tool.output.render, 'function')
    assert.equal(typeof tool.execute, 'function')
  })

  it('executes against the shared snapshot and renders text blocks', async () => {
    const calls = []
    const tool = createMarketTool({
      snapshot: async () => {
        calls.push(1)
        return fixtureSnapshot()
      },
    })
    const value = await tool.execute({ sections: ['quotes', 'breadth'], limit: 1 }, { signal: new AbortController().signal })
    assert.equal(calls.length, 1)
    assert.equal(value.quotes.length, 2)
    assert.deepEqual(value.breadth, { up: 73, down: 22, flat: 1, total: 96 })
    assert.equal('movers' in value, false)
    const blocks = tool.output.render({}, value)
    assert.equal(Array.isArray(blocks), true)
    assert.equal(blocks.length, 1)
    assert.equal(blocks[0].type, 'text')
    assert.match(blocks[0].text, /上证指数/)
    assert.equal(tool.timeoutMs, undefined)
  })

  it('rejects bad arguments before calling the snapshot', async () => {
    let called = 0
    const tool = createMarketTool({ snapshot: async () => { called += 1; return fixtureSnapshot() } })
    await assert.rejects(() => tool.execute({ limit: 99 }, {}), /between 1 and 10/)
    assert.equal(called, 0)
  })

  it('propagates snapshot failures', async () => {
    const tool = createMarketTool({ snapshot: async () => { throw new Error('upstream down') } })
    await assert.rejects(() => tool.execute({}, {}), /upstream down/)
  })

  it('honours an already-aborted or late-aborted signal', async () => {
    let release
    const tool = createMarketTool({
      snapshot: () => new Promise((resolve) => { release = () => resolve(fixtureSnapshot()) }),
    })
    const pre = new AbortController()
    pre.abort(new Error('cancelled'))
    await assert.rejects(() => tool.execute({}, { signal: pre.signal }), /cancelled/)

    const late = new AbortController()
    const pending = tool.execute({}, { signal: late.signal })
    await new Promise((resolve) => setTimeout(resolve, 1))
    late.abort()
    await assert.rejects(() => pending, (error) => error.name === 'AbortError')
    release()
  })
})

describe('parseCommandInput', () => {
  it('defaults to every section', () => {
    assert.deepEqual(parseCommandInput(''), { sections: MARKET_SECTIONS, limit: 3 })
    assert.deepEqual(parseCommandInput('  '), { sections: MARKET_SECTIONS, limit: 3 })
    assert.deepEqual(parseCommandInput('all'), { sections: MARKET_SECTIONS, limit: 3 })
  })

  it('accepts a section and an optional limit', () => {
    assert.deepEqual(parseCommandInput('news'), { sections: ['news'], limit: 3 })
    assert.deepEqual(parseCommandInput('Movers 5'), { sections: ['movers'], limit: 5 })
    assert.deepEqual(parseCommandInput('7'), { sections: MARKET_SECTIONS, limit: 7 })
  })

  it('explains invalid input', () => {
    assert.throws(() => parseCommandInput('stocks'), /用法/)
    assert.throws(() => parseCommandInput('news 0'), /1–10/)
    assert.throws(() => parseCommandInput('news 99'), /1–10/)
    assert.throws(() => parseCommandInput('news five'), /数量/)
    assert.throws(() => parseCommandInput('news 2 extra'), /用法/)
  })
})

describe('/openfin command definition', () => {
  it('returns the Chinese summary for a successful snapshot', async () => {
    let called = 0
    const command = createMarketCommand({
      snapshot: async () => {
        called += 1
        return fixtureSnapshot()
      },
    })
    assert.equal(command.name, MARKET_COMMAND_NAME)
    assert.equal(typeof command.description, 'string')
    const result = await command.handler({ rawInput: 'quotes 1', signal: new AbortController().signal })
    assert.equal(called, 1)
    assert.equal(result.kind, 'success')
    assert.match(result.text, /上证指数/)
    assert.match(result.text, /全球行情/)
    assert.doesNotMatch(result.text, /A 股异动/)
  })

  it('returns kind=error for invalid input, upstream failure and cancellation', async () => {
    const ok = createMarketCommand({ snapshot: async () => fixtureSnapshot() })
    const invalid = await ok.handler({ rawInput: 'nope' })
    assert.equal(invalid.kind, 'error')
    assert.match(invalid.text, /用法/)

    const failing = createMarketCommand({ snapshot: async () => { throw new Error('network offline') } })
    const failure = await failing.handler({ rawInput: '' })
    assert.equal(failure.kind, 'error')
    assert.match(failure.text, /network offline/)

    const aborted = new AbortController()
    aborted.abort()
    const cancelled = await ok.handler({ rawInput: '', signal: aborted.signal })
    assert.equal(cancelled.kind, 'error')
    assert.match(cancelled.text, /取消/)
  })
})
