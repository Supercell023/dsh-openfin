/**
 * "我的" tab: the personal layer of OpenFin.
 *
 * - The watchlist is the same `hud-config.symbols` list the floating HUD
 *   uses, so pinning a stock here also pins it on the desktop widget.
 * - Rules and paper positions only reference watchlist symbols.
 * - Everything is stored in localStorage; nothing leaves this device.
 */
import { createElement as h, useCallback, useEffect, useMemo, useState } from 'react'
import { getHudQuotes, searchInstruments } from '../api.js'
import { fmtClock, fmtPct, fmtPrice, signClass } from '../format.js'
import {
  SYMBOLS,
  instrumentName,
  loadHudConfig,
  saveHudConfig,
  subscribeHudConfig,
  syncHudConfig,
} from '../hud-config.js'
import {
  addAlert,
  addPosition,
  portfolioToCsv,
  removeAlert,
  removePosition,
  summarizePortfolio,
} from '../personal-core.js'
import {
  downloadText,
  loadPersonal,
  notificationPermission,
  personalExportJson,
  requestNotificationPermission,
  updatePersonal,
  usePersonal,
} from '../personal.js'

function dateStamp() {
  return new Date().toISOString().slice(0, 10)
}

function announceAlertsChanged() {
  try {
    window.dispatchEvent(new Event('dsh-openfin:alerts-changed'))
  } catch {
    /* dispatch is a nicety; polling still picks the rule up */
  }
}

export function Personal({ t }) {
  const [config, setConfig] = useState(loadHudConfig)
  const personal = usePersonal()
  const [quotes, setQuotes] = useState([])
  const [quotesAt, setQuotesAt] = useState(0)
  const [quotesError, setQuotesError] = useState(null)
  const [notice, setNotice] = useState('')

  const symbolsKey = Array.isArray(config.symbols) ? config.symbols.join('|') : ''
  const symbols = useMemo(() => (Array.isArray(config.symbols) ? config.symbols : []), [config.symbols])

  useEffect(() => subscribeHudConfig(setConfig), [])

  /* ------------------------------------------------------------- quotes */
  useEffect(() => {
    if (!symbolsKey) {
      setQuotes([])
      return undefined
    }
    let alive = true
    const controller = new AbortController()
    const load = async () => {
      if (typeof document !== 'undefined' && document.hidden) return
      try {
        const data = await getHudQuotes(symbolsKey.split('|'), controller.signal)
        if (!alive) return
        setQuotes(Array.isArray(data.quotes) ? data.quotes : [])
        setQuotesAt(Number(data.updatedAt) || Date.now())
        setQuotesError(null)
      } catch (error) {
        if (!alive || (error && error.name === 'AbortError')) return
        setQuotesError((error && error.message) || String(error))
      }
    }
    void load()
    const timer = setInterval(load, 20_000)
    const onVisibility = () => {
      if (typeof document !== 'undefined' && !document.hidden) void load()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      alive = false
      controller.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [symbolsKey])

  const quoteMap = useMemo(() => {
    const map = new Map()
    for (const quote of quotes) if (quote && typeof quote.id === 'string') map.set(quote.id, quote)
    return map
  }, [quotes])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  /* ----------------------------------------------------------- watchlist */
  const addSymbol = useCallback(
    (item) => {
      if (!item || typeof item.id !== 'string' || item.id === '') return
      const current = loadHudConfig()
      if (current.symbols.includes(item.id)) {
        setNotice(t('personal.exists'))
        return
      }
      if (current.symbols.length >= 6) {
        setNotice(t('personal.full'))
        return
      }
      const catalog = { ...current.catalog }
      if (item.id.startsWith('em:')) {
        catalog[item.id] = {
          name: item.name,
          secid: item.secid,
          code: item.code,
          market: item.market,
          kind: item.kind,
        }
      }
      const next = saveHudConfig({ symbols: [...current.symbols, item.id], catalog })
      syncHudConfig(next)
      setConfig(next)
      setNotice(t('personal.added', { name: item.name || item.id }))
    },
    [t],
  )

  const removeSymbol = useCallback(
    (id) => {
      const current = loadHudConfig()
      if (current.symbols.length <= 1) {
        setNotice(t('personal.keepOne'))
        return
      }
      const next = saveHudConfig({ symbols: current.symbols.filter((item) => item !== id), catalog: current.catalog })
      syncHudConfig(next)
      setConfig(next)
    },
    [t],
  )

  const missingBuiltins = useMemo(
    () => SYMBOLS.filter((symbol) => !symbols.includes(symbol.id)),
    [symbols],
  )

  /* ------------------------------------------------------------- search */
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)

  useEffect(() => {
    const text = query.trim()
    if (!text) {
      setResults([])
      setSearchError(null)
      setSearching(false)
      return undefined
    }
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const data = await searchInstruments(text, controller.signal)
        if (controller.signal.aborted) return
        setResults(Array.isArray(data.results) ? data.results : [])
        setSearchError(null)
      } catch (error) {
        if (controller.signal.aborted || (error && error.name === 'AbortError')) return
        setSearchError((error && error.message) || String(error))
      } finally {
        if (!controller.signal.aborted) setSearching(false)
      }
    }, 300)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  /* ------------------------------------------------------------- alerts */
  const [alertSymbol, setAlertSymbol] = useState('')
  const [alertOp, setAlertOp] = useState('above')
  const [alertPrice, setAlertPrice] = useState('')
  const [alertError, setAlertError] = useState('')
  const [permission, setPermission] = useState(notificationPermission)

  useEffect(() => {
    if (symbols.length === 0) return
    if (!symbols.includes(alertSymbol)) setAlertSymbol(symbols[0])
  }, [symbols, alertSymbol])

  const [posSymbol, setPosSymbol] = useState('')
  useEffect(() => {
    if (symbols.length === 0) {
      setPosSymbol('')
      return
    }
    if (!symbols.includes(posSymbol)) setPosSymbol(symbols[0])
  }, [symbols, posSymbol])

  const submitAlert = (event) => {
    event.preventDefault()
    const price = Number(alertPrice)
    if (!alertSymbol || !Number.isFinite(price) || price <= 0) {
      setAlertError(t('personal.alertInvalid'))
      return
    }
    const previousAlerts = loadPersonal().alerts
    const candidate = addAlert(previousAlerts, {
      symbol: alertSymbol,
      name: instrumentName(alertSymbol, config),
      op: alertOp,
      price,
    })
    if (candidate === previousAlerts) {
      setAlertError(t('personal.alertLimit'))
      return
    }
    updatePersonal((previous) => ({ ...previous, alerts: candidate }))
    announceAlertsChanged()
    setAlertPrice('')
    setAlertError('')
  }

  const askNotifications = async () => {
    const result = await requestNotificationPermission()
    setPermission(result)
  }

  /* ---------------------------------------------------------- portfolio */
  const [shares, setShares] = useState('')
  const [cost, setCost] = useState('')
  const [posError, setPosError] = useState('')

  const submitPosition = (event) => {
    event.preventDefault()
    const shareCount = Number(shares)
    const costPrice = Number(cost)
    if (
      !posSymbol ||
      !Number.isFinite(shareCount) ||
      shareCount <= 0 ||
      !Number.isFinite(costPrice) ||
      costPrice < 0
    ) {
      setPosError(t('personal.posInvalid'))
      return
    }
    const candidate = addPosition(personal.portfolio, {
      symbol: posSymbol,
      name: instrumentName(posSymbol, config),
      shares: shareCount,
      cost: costPrice,
    })
    if (candidate === personal.portfolio) {
      setPosError(t('personal.posLimit'))
      return
    }
    updatePersonal((previous) => ({ ...previous, portfolio: candidate }))
    setShares('')
    setCost('')
    setPosError('')
  }

  const portfolio = summarizePortfolio(personal.portfolio, quoteMap)

  /* ------------------------------------------------------------- export */
  const exportJson = () => {
    downloadText(`openfin-personal-${dateStamp()}.json`, personalExportJson(personal), 'application/json')
    setNotice(t('personal.exportedJson'))
  }
  const exportCsv = () => {
    downloadText(`openfin-portfolio-${dateStamp()}.csv`, portfolioToCsv(personal.portfolio, quoteMap), 'text/csv')
    setNotice(t('personal.exportedCsv'))
  }

  const alerts = personal.alerts
  const alertLog = personal.alertLog

  return h(
    'div',
    { className: 'of-personal' },
    h(
      'div',
      { className: 'of-personal-top', role: 'status', 'aria-live': 'polite' },
      notice ? h('span', { className: 'of-badge of-badge-accent' }, notice) : null,
      quotesError ? h('span', { className: 'of-badge' }, t('personal.quoteError') + ' ' + quotesError) : null,
      quotesAt ? h('span', { className: 'of-personal-stamp' }, t('personal.synced') + ' ' + fmtClock(quotesAt)) : null,
    ),

    /* watchlist */
    h(
      'section',
      { className: 'of-card of-pad of-personal-card', 'aria-labelledby': 'of-watch-title' },
      h(
        'div',
        { className: 'of-personal-head' },
        h('h3', { id: 'of-watch-title', className: 'of-section-title' }, t('personal.watchlist')),
        h('span', { className: 'of-section-hint' }, t('personal.watchlistHint')),
      ),
      symbols.length === 0
        ? h('p', { className: 'of-personal-muted' }, t('personal.watchlistEmpty'))
        : h(
            'div',
            { className: 'of-watch-grid' },
            symbols.map((id) => {
              const quote = quoteMap.get(id)
              const pct = quote && typeof quote.pct === 'number' ? quote.pct : null
              return h(
                'div',
                { className: 'of-watch-item', key: id },
                h(
                  'div',
                  { className: 'of-watch-main' },
                  h('span', { className: 'of-watch-name' }, instrumentName(id, config)),
                  h(
                    'span',
                    { className: 'of-watch-price' },
                    quote ? fmtPrice(quote.price, quote.digits) : '—',
                  ),
                  h(
                    'span',
                    { className: 'of-watch-pct ' + 'of-' + signClass(pct) },
                    pct === null ? '—' : fmtPct(pct),
                  ),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'of-mini-btn',
                    'aria-label': t('personal.removeSymbol', { name: instrumentName(id, config) }),
                    onClick: () => removeSymbol(id),
                    disabled: symbols.length <= 1,
                  },
                  '×',
                ),
              )
            }),
          ),
      missingBuiltins.length > 0
        ? h(
            'div',
            { className: 'of-watch-builtins' },
            h('span', { className: 'of-personal-label' }, t('personal.addBuiltin')),
            missingBuiltins.map((symbol) =>
              h(
                'button',
                {
                  type: 'button',
                  key: symbol.id,
                  className: 'of-chip-btn',
                  onClick: () => addSymbol({ id: symbol.id, name: symbol.name }),
                },
                '+ ' + symbol.name,
              ),
            ),
          )
        : null,
      h(
        'div',
        { className: 'of-watch-search' },
        h(
          'label',
          { className: 'of-personal-label', htmlFor: 'of-watch-query' },
          t('personal.searchLabel'),
        ),
        h('input', {
          id: 'of-watch-query',
          type: 'search',
          className: 'of-input',
          value: query,
          placeholder: t('personal.searchPlaceholder'),
          onChange: (event) => setQuery(event.target.value),
          autoComplete: 'off',
        }),
        searching ? h('span', { className: 'of-personal-muted' }, t('personal.searching')) : null,
        searchError ? h('span', { className: 'of-personal-error' }, searchError) : null,
      ),
      results.length > 0
        ? h(
            'ul',
            { className: 'of-watch-results' },
            results.map((item) =>
              h(
                'li',
                { key: item.id || item.secid + item.code },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'of-result-btn',
                    onClick: () => addSymbol(item),
                  },
                  h('span', { className: 'of-result-name' }, item.name),
                  h('span', { className: 'of-result-code' }, [item.market, item.code].filter(Boolean).join(' ')),
                  h('span', { className: 'of-result-add' }, symbols.includes(item.id) ? t('personal.inWatchlist') : '+'),
                ),
              ),
            ),
          )
        : null,
    ),

    /* alerts */
    h(
      'section',
      { className: 'of-card of-pad of-personal-card', 'aria-labelledby': 'of-alert-title' },
      h(
        'div',
        { className: 'of-personal-head' },
        h('h3', { id: 'of-alert-title', className: 'of-section-title' }, t('personal.alerts')),
        h('span', { className: 'of-section-hint' }, t('personal.alertsHint')),
      ),
      h(
        'div',
        { className: 'of-perm-row' },
        h('span', { className: 'of-personal-muted' }, t('personal.notify_' + permission)),
        permission === 'default'
          ? h(
              'button',
              { type: 'button', className: 'of-chip-btn', onClick: askNotifications },
              t('personal.enableNotify'),
            )
          : null,
      ),
      symbols.length > 0
        ? h(
            'form',
            { className: 'of-personal-form', onSubmit: submitAlert },
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.symbol'),
              h(
                'select',
                {
                  className: 'of-input',
                  value: alertSymbol,
                  onChange: (event) => setAlertSymbol(event.target.value),
                },
                symbols.map((id) => h('option', { key: id, value: id }, instrumentName(id, config))),
              ),
            ),
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.condition'),
              h(
                'select',
                {
                  className: 'of-input',
                  value: alertOp,
                  onChange: (event) => setAlertOp(event.target.value),
                },
                h('option', { value: 'above' }, t('alerts.above')),
                h('option', { value: 'below' }, t('alerts.below')),
              ),
            ),
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.alertPrice'),
              h('input', {
                className: 'of-input',
                type: 'number',
                min: '0',
                step: 'any',
                inputMode: 'decimal',
                value: alertPrice,
                placeholder: '0.00',
                onChange: (event) => setAlertPrice(event.target.value),
              }),
            ),
            h(
              'button',
              { type: 'submit', className: 'of-chip-btn of-chip-primary' },
              t('personal.addAlert'),
            ),
          )
        : h('p', { className: 'of-personal-muted' }, t('personal.needWatchlist')),
      alertError ? h('p', { className: 'of-personal-error', role: 'alert' }, alertError) : null,
      alerts.length === 0
        ? h('p', { className: 'of-personal-muted' }, t('personal.alertsEmpty'))
        : h(
            'ul',
            { className: 'of-personal-list' },
            alerts.map((rule) => {
              const quote = quoteMap.get(rule.symbol)
              const current = quote && typeof quote.price === 'number' ? quote.price : null
              const status = !rule.armed
                ? t('personal.triggered')
                : current === null
                  ? t('personal.waiting')
                  : t('personal.monitoring')
              return h(
                'li',
                { key: rule.id, className: 'of-alert-row' },
                h(
                  'span',
                  { className: 'of-alert-main' },
                  h('strong', null, rule.name),
                  ' ',
                  t(rule.op === 'below' ? 'alerts.below' : 'alerts.above') + ' ' + fmtPrice(rule.price),
                  current !== null ? h('span', { className: 'of-personal-muted' }, ' · ' + t('personal.now') + ' ' + fmtPrice(current)) : null,
                  rule.lastTriggeredAt
                    ? h('span', { className: 'of-personal-muted' }, ' · ' + fmtClock(rule.lastTriggeredAt))
                    : null,
                ),
                h('span', { className: 'of-badge' }, status),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'of-mini-btn',
                    'aria-label': t('personal.remove'),
                    onClick: () =>
                      updatePersonal((previous) => ({ ...previous, alerts: removeAlert(previous.alerts, rule.id) })),
                  },
                  '×',
                ),
              )
            }),
          ),
      alertLog.length > 0
        ? h(
            'details',
            { className: 'of-personal-details' },
            h('summary', null, t('personal.history') + ' (' + alertLog.length + ')'),
            h(
              'ul',
              { className: 'of-personal-list' },
              alertLog.slice(0, 5).map((entry, index) =>
                h(
                  'li',
                  { key: entry.id + '-' + entry.at + '-' + index, className: 'of-log-row' },
                  fmtClock(entry.at) + ' · ' + entry.name + ' ' + fmtPrice(entry.price) + ' (' + t(entry.op === 'below' ? 'alerts.below' : 'alerts.above') + ') → ' + fmtPrice(entry.quotePrice),
                ),
              ),
            ),
          )
        : null,
    ),

    /* portfolio */
    h(
      'section',
      { className: 'of-card of-pad of-personal-card', 'aria-labelledby': 'of-portfolio-title' },
      h(
        'div',
        { className: 'of-personal-head' },
        h('h3', { id: 'of-portfolio-title', className: 'of-section-title' }, t('personal.portfolio')),
        h('span', { className: 'of-section-hint' }, t('personal.portfolioHint')),
      ),
      h(
        'div',
        { className: 'of-portfolio-summary' },
        h('div', null, h('span', { className: 'of-personal-label' }, t('personal.totalValue')), h('strong', null, fmtPrice(portfolio.totalValue))),
        h('div', null, h('span', { className: 'of-personal-label' }, t('personal.totalCost')), h('strong', null, fmtPrice(portfolio.totalCost))),
        h(
          'div',
          null,
          h('span', { className: 'of-personal-label' }, t('personal.totalPnl')),
          h(
            'strong',
            { className: 'of-' + signClass(portfolio.totalPnl) },
            fmtPrice(portfolio.totalPnl) + ' (' + fmtPct(portfolio.totalPnlPct) + ')',
          ),
        ),
      ),
      symbols.length > 0
        ? h(
            'form',
            { className: 'of-personal-form', onSubmit: submitPosition },
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.symbol'),
              h(
                'select',
                { className: 'of-input', value: posSymbol, onChange: (event) => setPosSymbol(event.target.value) },
                symbols.map((id) => h('option', { key: id, value: id }, instrumentName(id, config))),
              ),
            ),
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.shares'),
              h('input', {
                className: 'of-input',
                type: 'number',
                min: '0',
                step: 'any',
                inputMode: 'decimal',
                value: shares,
                placeholder: '100',
                onChange: (event) => setShares(event.target.value),
              }),
            ),
            h(
              'label',
              { className: 'of-personal-label' },
              t('personal.cost'),
              h('input', {
                className: 'of-input',
                type: 'number',
                min: '0',
                step: 'any',
                inputMode: 'decimal',
                value: cost,
                placeholder: '0.00',
                onChange: (event) => setCost(event.target.value),
              }),
            ),
            h('button', { type: 'submit', className: 'of-chip-btn of-chip-primary' }, t('personal.addPosition')),
          )
        : null,
      posError ? h('p', { className: 'of-personal-error', role: 'alert' }, posError) : null,
      personal.portfolio.length === 0
        ? h('p', { className: 'of-personal-muted' }, t('personal.portfolioEmpty'))
        : h(
            'div',
            { className: 'of-table-wrap' },
            h(
              'table',
              { className: 'of-personal-table' },
              h(
                'thead',
                null,
                h(
                  'tr',
                  null,
                  h('th', { scope: 'col' }, t('personal.symbol')),
                  h('th', { scope: 'col' }, t('personal.shares')),
                  h('th', { scope: 'col' }, t('personal.cost')),
                  h('th', { scope: 'col' }, t('personal.now')),
                  h('th', { scope: 'col' }, t('personal.value')),
                  h('th', { scope: 'col' }, t('personal.pnl')),
                  h('th', { scope: 'col' }, ''),
                ),
              ),
              h(
                'tbody',
                null,
                portfolio.rows.map((row) =>
                  h(
                    'tr',
                    { key: row.id },
                    h('td', null, row.name),
                    h('td', null, String(row.shares)),
                    h('td', null, fmtPrice(row.cost)),
                    h('td', null, row.price === null ? '—' : fmtPrice(row.price)),
                    h('td', null, row.value === null ? '—' : fmtPrice(row.value)),
                    h(
                      'td',
                      { className: 'of-' + signClass(row.pnl) },
                      row.pnl === null ? '—' : fmtPrice(row.pnl) + ' / ' + fmtPct(row.pnlPct),
                    ),
                    h(
                      'td',
                      null,
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'of-mini-btn',
                          'aria-label': t('personal.remove'),
                          onClick: () =>
                            updatePersonal((prev) => ({ ...prev, portfolio: removePosition(prev.portfolio, row.id) })),
                        },
                        '×',
                      ),
                    ),
                  ),
                ),
              ),
            ),
            portfolio.missing > 0
              ? h('p', { className: 'of-personal-muted' }, t('personal.missingQuotes', { count: portfolio.missing }))
              : null,
          ),
    ),

    /* export */
    h(
      'section',
      { className: 'of-card of-pad of-personal-card' },
      h(
        'div',
        { className: 'of-personal-head' },
        h('h3', { className: 'of-section-title' }, t('personal.export')),
        h('span', { className: 'of-section-hint' }, t('personal.exportHint')),
      ),
      h(
        'div',
        { className: 'of-personal-actions' },
        h('button', { type: 'button', className: 'of-chip-btn', onClick: exportJson }, t('personal.exportJson')),
        h('button', { type: 'button', className: 'of-chip-btn', onClick: exportCsv, disabled: personal.portfolio.length === 0 }, t('personal.exportCsv')),
      ),
    ),
  )
}
