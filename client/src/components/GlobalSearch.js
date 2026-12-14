/**
 * One search box across instruments, sectors, academy articles and glossary
 * terms. Client-side lists filter locally; instrument lookup goes through the
 * Host's `/api/hud/search` (the upstream has no CORS).
 */
import { createElement as h, useEffect, useMemo, useRef, useState } from 'react'
import { getAcademy, getGlossary, searchInstruments, useResource } from '../api.js'

const MAX_PER_GROUP = 5

function includesAny(haystack, needle) {
  return String(haystack || '').toLowerCase().includes(needle)
}

function Group({ t, title, children }) {
  if (!children || children.length === 0) return null
  return h(
    'section',
    { className: 'of-search-group', 'aria-label': title },
    h('h4', { className: 'of-search-group-title' }, title),
    h('ul', { className: 'of-search-list' }, children),
  )
}

export function GlobalSearch({ t, snapshot, watchlistIds, onClose, onOpenArticle, onOpenTerm, onOpenSector, onAddSymbol }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const inputRef = useRef(null)
  const normalized = query.trim().toLowerCase()

  const academy = useResource((signal) => getAcademy(signal), [])
  const glossary = useResource((signal) => getGlossary(signal), [])

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [onClose])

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
    }, 280)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  const boards = useMemo(() => {
    if (!normalized) return []
    const list = snapshot && Array.isArray(snapshot.boards) ? snapshot.boards : []
    return list
      .filter((board) => board && (includesAny(board.name, normalized) || includesAny(board.code, normalized)))
      .slice(0, MAX_PER_GROUP)
  }, [snapshot, normalized])

  const articles = useMemo(() => {
    if (!normalized) return []
    const list = academy.data && Array.isArray(academy.data.articles) ? academy.data.articles : []
    return list
      .filter(
        (article) =>
          article &&
          (includesAny(article.title, normalized) ||
            includesAny(article.dek, normalized) ||
            includesAny(article.sectionLabel, normalized) ||
            (Array.isArray(article.tags) && article.tags.some((tag) => includesAny(tag, normalized)))),
      )
      .slice(0, MAX_PER_GROUP)
  }, [academy.data, normalized])

  const terms = useMemo(() => {
    if (!normalized) return []
    const list = glossary.data && Array.isArray(glossary.data.terms) ? glossary.data.terms : []
    return list
      .filter(
        (term) =>
          term &&
          (includesAny(term.term, normalized) ||
            includesAny(term.alias, normalized) ||
            includesAny(term.one, normalized)),
      )
      .slice(0, MAX_PER_GROUP)
  }, [glossary.data, normalized])

  const instrumentItems = (results || []).slice(0, MAX_PER_GROUP)
  const hasAny = instrumentItems.length + boards.length + articles.length + terms.length > 0
  const loadingAny = searching || academy.loading || glossary.loading

  const submitInstrument = (item) => {
    onAddSymbol(item)
    onClose()
  }

  return h(
    'div',
    {
      className: 'of-search-backdrop',
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose()
      },
    },
    h(
      'div',
      {
        className: 'of-search-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'of-search-title',
      },
      h(
        'div',
        { className: 'of-search-head' },
        h('h3', { id: 'of-search-title', className: 'of-search-title' }, t('search.title')),
        h(
          'button',
          { type: 'button', className: 'of-icon-btn', 'aria-label': t('search.close'), onClick: onClose },
          h('span', { 'aria-hidden': true }, '×'),
        ),
      ),
      h(
        'div',
        { className: 'of-search-input-row' },
        h('input', {
          ref: inputRef,
          type: 'search',
          className: 'of-input of-search-input',
          value: query,
          placeholder: t('search.placeholder'),
          'aria-label': t('search.placeholder'),
          onChange: (event) => setQuery(event.target.value),
          autoComplete: 'off',
          spellCheck: false,
        }),
      ),
      searchError ? h('p', { className: 'of-personal-error' }, searchError) : null,
      !normalized
        ? h('p', { className: 'of-personal-muted of-search-hint' }, t('search.hint'))
        : !hasAny && !loadingAny
          ? h('p', { className: 'of-personal-muted of-search-hint' }, t('search.noResults'))
          : h(
              'div',
              { className: 'of-search-results' },
              loadingAny ? h('p', { className: 'of-personal-muted' }, t('search.loading')) : null,
              h(
                Group,
                { t, title: t('search.instruments') },
                instrumentItems.map((item) =>
                  h(
                    'li',
                    { key: 'inst-' + (item.id || item.secid) },
                    h(
                      'button',
                      { type: 'button', className: 'of-search-item', onClick: () => submitInstrument(item) },
                      h('span', { className: 'of-search-item-title' }, item.name),
                      h('span', { className: 'of-search-item-meta' }, [item.market, item.code].filter(Boolean).join(' ')),
                      h(
                        'span',
                        { className: 'of-search-item-tag' },
                        (watchlistIds || []).includes(item.id) ? t('search.inWatchlist') : t('search.addWatchlist'),
                      ),
                    ),
                  ),
                ),
              ),
              h(
                Group,
                { t, title: t('search.boards') },
                boards.map((board) =>
                  h(
                    'li',
                    { key: 'board-' + board.code },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'of-search-item',
                        onClick: () => {
                          onOpenSector(board)
                          onClose()
                        },
                      },
                      h('span', { className: 'of-search-item-title' }, board.name),
                      h('span', { className: 'of-search-item-meta' }, board.code),
                    ),
                  ),
                ),
              ),
              h(
                Group,
                { t, title: t('search.articles') },
                articles.map((article) =>
                  h(
                    'li',
                    { key: 'article-' + article.id },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'of-search-item',
                        onClick: () => {
                          onOpenArticle(article.id)
                          onClose()
                        },
                      },
                      h('span', { className: 'of-search-item-title' }, article.title),
                      h('span', { className: 'of-search-item-meta' }, article.sectionLabel || article.tag || ''),
                    ),
                  ),
                ),
              ),
              h(
                Group,
                { t, title: t('search.terms') },
                terms.map((term) =>
                  h(
                    'li',
                    { key: 'term-' + term.id },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'of-search-item',
                        onClick: () => {
                          onOpenTerm(term)
                          onClose()
                        },
                      },
                      h('span', { className: 'of-search-item-title' }, term.term),
                      h('span', { className: 'of-search-item-meta' }, term.one || ''),
                    ),
                  ),
                ),
              ),
            ),
    ),
  )
}
