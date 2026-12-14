/**
 * DSH-native surfaces over the dashboard snapshot.
 *
 * DSH 0.3 exposes two plugin registries that fit this plugin well:
 *
 *   - `ctx.tools`: an agent-facing tool, `openfin_market`, so a conversation
 *     can ask for the same snapshot the dashboard shows without the user
 *     opening a panel or pasting numbers into the prompt.
 *   - `ctx.commands`: a human slash command, `/openfin`, whose text result is
 *     rendered directly by the UI and never reaches the model.
 *
 * Both read the shared `snapshot()` closure supplied by `index.js`, so calling
 * them warms the dashboard's cache and never adds a second upstream poll.
 *
 * `index.js` only requires `webServer` and reaches these services through
 * optional `ctx.inject([...])` children. On a DSH release that predates
 * `tools` or `commands` the child simply stays pending and the rest of the
 * plugin keeps working; no `@deepseek-ai/*` import is needed here.
 */

/** Agent-facing tool name exposed in the model's tool catalog. */
export const MARKET_TOOL_NAME = 'openfin_market'
/** Human-facing slash command (without the leading slash). */
export const MARKET_COMMAND_NAME = 'openfin'

/** Sections a caller may request, in display order. */
export const MARKET_SECTIONS = ['quotes', 'breadth', 'movers', 'news']

const DEFAULT_LIMIT = 3
const MIN_LIMIT = 1
const MAX_LIMIT = 10

const nullableNumber = { oneOf: [{ type: 'number' }, { type: 'null' }] }

const QUOTE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['id', 'name', 'price', 'change', 'pct', 'digits', 'kind'],
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    price: nullableNumber,
    change: nullableNumber,
    pct: nullableNumber,
    digits: { type: 'number' },
    kind: { type: 'string' },
  },
}

const MOVER_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['code', 'name', 'price', 'pct'],
  properties: {
    code: { type: 'string' },
    name: { type: 'string' },
    price: nullableNumber,
    pct: nullableNumber,
  },
}

const NEWS_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['id', 'title', 'time', 'url'],
  properties: {
    id: { type: 'string' },
    title: { type: 'string' },
    time: { type: 'string' },
    url: { type: 'string' },
  },
}

const NUMBER_FIELD = { type: 'number' }

/** Canonical value schema for `openfin_market` (the enforced JSON-Schema subset). */
export const MARKET_OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['asOf', 'updatedAt', 'refreshMs', 'stale', 'parts'],
  properties: {
    asOf: { type: 'string' },
    updatedAt: { type: 'number' },
    refreshMs: { type: 'number' },
    stale: { type: 'boolean' },
    parts: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'ok'],
        properties: {
          id: { type: 'string' },
          ok: { type: 'boolean' },
          error: { type: 'string' },
        },
      },
    },
    quotes: { type: 'array', items: QUOTE_SCHEMA },
    breadth: {
      type: 'object',
      additionalProperties: false,
      required: ['up', 'down', 'flat', 'total'],
      properties: {
        up: NUMBER_FIELD,
        down: NUMBER_FIELD,
        flat: NUMBER_FIELD,
        total: NUMBER_FIELD,
      },
    },
    movers: {
      type: 'object',
      additionalProperties: false,
      required: ['up', 'down', 'active'],
      properties: {
        up: { type: 'array', items: MOVER_SCHEMA },
        down: { type: 'array', items: MOVER_SCHEMA },
        active: { type: 'array', items: MOVER_SCHEMA },
      },
    },
    news: { type: 'array', items: NEWS_SCHEMA },
  },
}

/** Raw JSON Schema for the tool's arguments (validated in `normalizeToolArgs`). */
export const MARKET_TOOL_PARAMETERS = {
  type: 'object',
  properties: {
    sections: {
      type: 'array',
      items: { type: 'string', enum: MARKET_SECTIONS },
      uniqueItems: true,
      description:
        'Optional subset of sections to return. Omit for everything. "movers" includes gainers, losers and most active A-shares; "breadth" is the up/down/flat sector count.',
    },
    limit: {
      type: 'integer',
      minimum: MIN_LIMIT,
      maximum: MAX_LIMIT,
      description: 'Maximum rows per mover list and number of news headlines (1-10, default 3).',
    },
  },
  additionalProperties: false,
}

const TOOL_DESCRIPTION =
  'Read a cached snapshot of the OpenFin market dashboard: 11 global quotes (mainland China, Hong Kong, US indices, COMEX gold, dollar index, BTC, ETH), A-share sector breadth, top movers and financial news headlines. ' +
  'Use when the user asks how markets are doing, for current index levels or for recent market news. ' +
  'Data comes from public third-party feeds, may be delayed and is not investment advice. Returns data, never orders.'

/**
 * Validate and normalize the raw arguments of `openfin_market`.
 *
 * The raw `ToolDefinition` path does not validate arguments for us, so every
 * branch is checked here and failures are plain `Error`s (the registry turns
 * them into an `isError` tool result).
 *
 * @param {unknown} args
 * @returns {{ sections: string[], limit: number }}
 */
export function normalizeToolArgs(args) {
  const value = args !== null && typeof args === 'object' && !Array.isArray(args) ? args : {}
  const unknown = Object.keys(value).filter((key) => key !== 'sections' && key !== 'limit')
  if (unknown.length > 0) {
    throw new Error(`openfin_market: unknown argument ${unknown.join(', ')} (allowed: sections, limit)`)
  }

  let sections = MARKET_SECTIONS.slice()
  if (value.sections !== undefined) {
    const requested = typeof value.sections === 'string' ? [value.sections] : value.sections
    if (!Array.isArray(requested) || requested.length === 0) {
      throw new Error('openfin_market: sections must be a non-empty array of quotes, breadth, movers, news')
    }
    for (const entry of requested) {
      if (typeof entry !== 'string' || !MARKET_SECTIONS.includes(entry)) {
        throw new Error(
          `openfin_market: unknown section ${JSON.stringify(entry)} (allowed: ${MARKET_SECTIONS.join(', ')})`,
        )
      }
    }
    sections = MARKET_SECTIONS.filter((entry) => requested.includes(entry))
  }

  let limit = DEFAULT_LIMIT
  if (value.limit !== undefined) {
    if (!Number.isInteger(value.limit) || value.limit < MIN_LIMIT || value.limit > MAX_LIMIT) {
      throw new Error(`openfin_market: limit must be an integer between ${MIN_LIMIT} and ${MAX_LIMIT}`)
    }
    limit = value.limit
  }

  return { sections, limit }
}

function finiteOrNull(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function textOf(value) {
  return typeof value === 'string' ? value : ''
}

/**
 * Reduce the dashboard snapshot to the exact canonical value declared by
 * `MARKET_OUTPUT_SCHEMA`. Only requested sections are copied, which keeps the
 * model-facing payload small.
 *
 * @param {object} snapshot the value returned by `buildSnapshot`
 * @param {{ sections?: string[], limit?: number }} [options]
 */
export function selectMarketSnapshot(snapshot, options = {}) {
  const sections = Array.isArray(options.sections) ? options.sections : MARKET_SECTIONS
  const limit = Number.isInteger(options.limit) ? Math.min(MAX_LIMIT, Math.max(MIN_LIMIT, options.limit)) : DEFAULT_LIMIT
  const source = snapshot !== null && typeof snapshot === 'object' ? snapshot : {}
  const updatedAt = typeof source.updatedAt === 'number' && Number.isFinite(source.updatedAt) ? source.updatedAt : 0

  /** @type {Record<string, unknown>} */
  const value = {
    asOf: new Date(updatedAt).toISOString(),
    updatedAt,
    refreshMs: typeof source.refreshMs === 'number' ? source.refreshMs : 0,
    stale: source.stale === true,
    parts: (Array.isArray(source.parts) ? source.parts : []).map((part) => {
      const entry = { id: textOf(part?.id), ok: part?.ok === true }
      if (!entry.ok && typeof part?.error === 'string' && part.error.length > 0) entry.error = part.error
      return entry
    }),
  }

  if (sections.includes('quotes')) {
    value.quotes = (Array.isArray(source.quotes) ? source.quotes : []).map((quote) => ({
      id: textOf(quote?.id),
      name: textOf(quote?.name),
      price: finiteOrNull(quote?.price),
      change: finiteOrNull(quote?.change),
      pct: finiteOrNull(quote?.pct),
      digits: finiteOrNull(quote?.digits) ?? 2,
      kind: textOf(quote?.kind) || 'index',
    }))
  }

  if (sections.includes('breadth')) {
    const breadth = source.boardBreadth !== null && typeof source.boardBreadth === 'object' ? source.boardBreadth : {}
    value.breadth = {
      up: finiteOrNull(breadth.up) ?? 0,
      down: finiteOrNull(breadth.down) ?? 0,
      flat: finiteOrNull(breadth.flat) ?? 0,
      total: finiteOrNull(breadth.total) ?? 0,
    }
  }

  if (sections.includes('movers')) {
    const movers = source.movers !== null && typeof source.movers === 'object' ? source.movers : {}
    const rows = (list) =>
      (Array.isArray(list) ? list : []).slice(0, limit).map((row) => ({
        code: textOf(row?.code),
        name: textOf(row?.name),
        price: finiteOrNull(row?.price),
        pct: finiteOrNull(row?.pct),
      }))
    value.movers = {
      up: rows(movers.up),
      down: rows(movers.down),
      active: rows(movers.active),
    }
  }

  if (sections.includes('news')) {
    value.news = (Array.isArray(source.news) ? source.news : []).slice(0, limit).map((item) => ({
      id: textOf(item?.id),
      title: textOf(item?.title),
      time: textOf(item?.time),
      url: textOf(item?.url),
    }))
  }

  return value
}

function signed(value, digits) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
  return `${value > 0 ? '+' : ''}${value.toFixed(digits)}`
}

function priceText(value, digits) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
  return value.toFixed(digits)
}

function failedParts(value) {
  return (value.parts || []).filter((part) => part.ok !== true).map((part) => (part.error ? `${part.id} (${part.error})` : part.id))
}

/**
 * Model-facing text for a canonical snapshot value (English, compact).
 *
 * @param {object} value
 * @returns {string}
 */
export function renderMarketSnapshot(value) {
  const lines = []
  lines.push(`OpenFin market snapshot · ${value.asOf}${value.stale ? ' · stale cache' : ''}`)
  const failed = failedParts(value)
  if (failed.length > 0) lines.push(`Unavailable parts: ${failed.join(', ')}`)

  if (Array.isArray(value.quotes)) {
    lines.push('', 'Global quotes:')
    if (value.quotes.length === 0) lines.push('- (no quotes available)')
    for (const quote of value.quotes) {
      const digits = Number.isFinite(quote.digits) ? quote.digits : 2
      lines.push(
        `- ${quote.name || quote.id}: ${priceText(quote.price, digits)} (${signed(quote.change, digits)}, ${signed(quote.pct, 2)}%)`,
      )
    }
  }

  if (value.breadth) {
    const { up, down, flat, total } = value.breadth
    lines.push('', `A-share sector breadth: ${up} up / ${down} down / ${flat} flat (${total} sectors)`)
  }

  if (value.movers) {
    const label = { up: 'Gainers', down: 'Losers', active: 'Most active' }
    lines.push('', 'A-share movers:')
    for (const key of ['up', 'down', 'active']) {
      const rows = Array.isArray(value.movers[key]) ? value.movers[key] : []
      const body = rows.length === 0 ? '(none)' : rows.map((row) => `${row.name || row.code} ${signed(row.pct, 2)}%`).join('; ')
      lines.push(`- ${label[key]}: ${body}`)
    }
  }

  if (Array.isArray(value.news)) {
    lines.push('', 'Latest headlines:')
    if (value.news.length === 0) lines.push('- (none)')
    for (const item of value.news) {
      lines.push(`- ${item.title}${item.time ? ` (${item.time})` : ''}${item.url ? ` ${item.url}` : ''}`)
    }
  }

  lines.push('', 'Source: public third-party market feeds; may be delayed. Not investment advice.')
  return lines.join('\n')
}

/**
 * Human-facing text for `/openfin` (Chinese, direct UI result).
 *
 * @param {object} value
 * @returns {string}
 */
export function renderCommandSummary(value) {
  const lines = []
  lines.push(`OpenFin 行情快照 · ${value.asOf}${value.stale ? ' · 缓存数据' : ''}`)
  const failed = failedParts(value)
  if (failed.length > 0) lines.push(`数据源异常：${failed.join('、')}`)

  if (Array.isArray(value.quotes)) {
    lines.push('', '全球行情：')
    if (value.quotes.length === 0) lines.push('· 暂无行情')
    for (const quote of value.quotes) {
      const digits = Number.isFinite(quote.digits) ? quote.digits : 2
      lines.push(`· ${quote.name || quote.id}  ${priceText(quote.price, digits)}  ${signed(quote.pct, 2)}%`)
    }
  }

  if (value.breadth) {
    const { up, down, flat, total } = value.breadth
    lines.push('', `A 股板块涨跌：上涨 ${up} · 下跌 ${down} · 平盘 ${flat}（共 ${total} 个板块）`)
  }

  if (value.movers) {
    const label = { up: '涨幅榜', down: '跌幅榜', active: '成交活跃' }
    lines.push('', 'A 股异动：')
    for (const key of ['up', 'down', 'active']) {
      const rows = Array.isArray(value.movers[key]) ? value.movers[key] : []
      const body = rows.length === 0 ? '暂无' : rows.map((row) => `${row.name || row.code} ${signed(row.pct, 2)}%`).join('、')
      lines.push(`· ${label[key]}：${body}`)
    }
  }

  if (Array.isArray(value.news)) {
    lines.push('', '最新快讯：')
    if (value.news.length === 0) lines.push('· 暂无快讯')
    for (const item of value.news) {
      lines.push(`· ${item.title}${item.time ? `（${item.time}）` : ''}`)
    }
  }

  lines.push('', '数据来自公开第三方行情源，可能延迟，不构成投资建议。')
  return lines.join('\n')
}

/**
 * Turn an aborted signal into the error thrown by tool/command bodies.
 *
 * @param {AbortSignal | undefined} signal
 * @returns {Error}
 */
function abortError(signal) {
  if (signal && signal.reason instanceof Error) return signal.reason
  const error = new Error('openfin request aborted')
  error.name = 'AbortError'
  return error
}

/**
 * Wait for `promise`, rejecting promptly when `signal` aborts.
 *
 * @template T
 * @param {Promise<T>} promise
 * @param {AbortSignal | undefined} signal
 * @returns {Promise<T>}
 */
function withSignal(promise, signal) {
  if (signal === undefined || signal === null) return promise
  if (signal.aborted) {
    promise.catch(() => {})
    return Promise.reject(abortError(signal))
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(abortError(signal))
    signal.addEventListener('abort', onAbort, { once: true })
    promise.then(
      (value) => {
        signal.removeEventListener('abort', onAbort)
        resolve(value)
      },
      (error) => {
        signal.removeEventListener('abort', onAbort)
        reject(error)
      },
    )
  })
}

/**
 * Build the raw `ToolDefinition` for `openfin_market`.
 *
 * A raw definition (rather than `defineTool`) keeps this module free of
 * `@deepseek-ai/*` imports: the plugin can be installed from a linked local
 * directory where those packages are not resolvable from the plugin's graph.
 *
 * @param {{ snapshot: () => Promise<object> }} options
 */
export function createMarketTool({ snapshot }) {
  return {
    name: MARKET_TOOL_NAME,
    description: TOOL_DESCRIPTION,
    parameters: MARKET_TOOL_PARAMETERS,
    output: {
      schema: MARKET_OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: renderMarketSnapshot(value) }],
    },
    async execute(args, exec) {
      const options = normalizeToolArgs(args)
      const signal = exec && exec.signal ? exec.signal : undefined
      if (signal && signal.aborted) throw abortError(signal)
      const data = await withSignal(Promise.resolve().then(() => snapshot()), signal)
      return selectMarketSnapshot(data, options)
    },
  }
}

/**
 * Parse the free-form text after `/openfin`.
 *
 * Accepted: nothing (everything), a section name, or a section name followed
 * by a limit 1-10. `all` (or `summary`) is accepted as an explicit no-filter.
 *
 * @param {unknown} rawInput
 * @returns {{ sections: string[], limit: number }}
 */
export function parseCommandInput(rawInput) {
  const text = String(rawInput ?? '').trim().toLowerCase()
  if (text === '') return { sections: MARKET_SECTIONS.slice(), limit: DEFAULT_LIMIT }
  const tokens = text.split(/\s+/)
  let sections = MARKET_SECTIONS.slice()
  let rest = tokens
  if (tokens[0] === 'all' || tokens[0] === 'summary') {
    rest = tokens.slice(1)
  } else if (MARKET_SECTIONS.includes(tokens[0])) {
    sections = [tokens[0]]
    rest = tokens.slice(1)
  } else if (!/^\d+$/.test(tokens[0])) {
    throw new Error(`未知参数 ${JSON.stringify(tokens[0])}。用法：/openfin [quotes|breadth|movers|news] [1-10]`)
  }
  let limit = DEFAULT_LIMIT
  if (rest.length > 1) throw new Error('用法：/openfin [quotes|breadth|movers|news] [1-10]')
  if (rest.length === 1) {
    if (!/^\d+$/.test(rest[0])) throw new Error('数量必须是 1–10 的整数')
    limit = Number(rest[0])
    if (!Number.isInteger(limit) || limit < MIN_LIMIT || limit > MAX_LIMIT) {
      throw new Error(`数量必须在 ${MIN_LIMIT}–${MAX_LIMIT} 之间`)
    }
  }
  return { sections, limit }
}

/**
 * Build the `CommandDefinition` for `/openfin`.
 *
 * @param {{ snapshot: () => Promise<object> }} options
 */
export function createMarketCommand({ snapshot }) {
  return {
    name: MARKET_COMMAND_NAME,
    description: '查看 OpenFin 行情快照（全球指数、A 股涨跌家数、异动榜与快讯）',
    input: { hint: '[quotes|breadth|movers|news] [1-10]' },
    async handler(invocation) {
      let options
      try {
        options = parseCommandInput(invocation ? invocation.rawInput : '')
      } catch (error) {
        return { kind: 'error', text: error instanceof Error ? error.message : String(error) }
      }
      const signal = invocation && invocation.signal ? invocation.signal : undefined
      try {
        if (signal && signal.aborted) throw abortError(signal)
        const data = await withSignal(Promise.resolve().then(() => snapshot()), signal)
        const value = selectMarketSnapshot(data, options)
        return { kind: 'success', text: renderCommandSummary(value) }
      } catch (error) {
        if (signal && signal.aborted) return { kind: 'error', text: 'OpenFin 行情请求已取消' }
        const message = error instanceof Error ? error.message : String(error)
        return { kind: 'error', text: `OpenFin 行情快照获取失败：${message}` }
      }
    },
  }
}
