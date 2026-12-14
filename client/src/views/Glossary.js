/**
 * Glossary — the term-of-the-day hero plus the searchable 293-term grid.
 *
 * Each card expands in place (see GlossaryCard) instead of opening a detail
 * page: the daily hero already shows the full record format, and the grid is
 * where readers scan. Search matches term, alias, one-liner and category label;
 * category chips, an A–Z index and saved-term bookmarks narrow the same grid.
 */
import { createElement as h, useEffect, useMemo, useRef, useState } from 'react'
import { getGlossary, useResource } from '../api.js'
import { Chip } from '../components/Chip.js'
import { EmptyState, ErrorState, Skeleton } from '../components/Feedback.js'
import { GlossaryCard, GlossaryRecord } from '../components/GlossaryCard.js'
import { Icon } from '../components/Icon.js'
import { SearchBox } from '../components/SearchBox.js'
import { toggleBookmark } from '../personal-core.js'
import { updatePersonal, usePersonal } from '../personal.js'

const LOADING_TERMS = [0, 1, 2, 3, 4, 5, 6, 7]
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

function categoryLabel(categories, id) {
  const match = categories.find((category) => category.id === id)
  return match ? match.label : ''
}

function letterOf(term) {
  const raw = String((term && term.term) || '').replace(/^[^\p{L}\p{N}]+/u, '')
  const first = raw.charAt(0).toUpperCase()
  if (first >= 'A' && first <= 'Z') return first
  const alias = String((term && term.alias) || '').trim().toUpperCase()
  if (alias && alias[0] >= 'A' && alias[0] <= 'Z') return alias[0]
  return '#'
}

/** Term of the day: same record format as an expanded card, hero styling. */
function DailyWord(props) {
  const t = props.t
  const daily = props.daily
  const category = categoryLabel(props.categories, daily.cat)
  return h(
    'section',
    { className: 'of-daily of-fade-in', 'aria-label': t('glossary.daily') },
    h('div', { style: { flex: '1 1 auto', minWidth: 0 } }, h(GlossaryRecord, { t, term: daily })),
    h(
      'div',
      { className: 'of-filters' },
      h(Chip, { tone: 'brand' }, t('glossary.daily')),
      category ? h(Chip, null, category) : null,
    ),
  )
}

export function Glossary(props) {
  const t = props.t
  const { loading, data, error, reload } = useResource((signal) => getGlossary(signal), [])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [letter, setLetter] = useState('all')
  const [bookmarksOnly, setBookmarksOnly] = useState(false)
  const [openId, setOpenId] = useState(null)
  const rootRef = useRef(null)
  const personal = usePersonal()

  const terms = data && Array.isArray(data.terms) ? data.terms : []
  const categories = data && Array.isArray(data.categories) ? data.categories : []
  const daily = data && data.daily ? data.daily : null
  const bookmarks = personal && personal.bookmarks && Array.isArray(personal.bookmarks.terms) ? personal.bookmarks.terms : []
  const needle = query.trim().toLowerCase()

  // A fresh Glossary tab starts at the top of the page (the page scrolls).
  useEffect(() => {
    const node = rootRef.current
    const page = node && typeof node.closest === 'function' ? node.closest('.of-page') : null
    if (page) page.scrollTop = 0
  }, [])

  // Jumping in from global search: clear filters, open the target card and
  // bring it into view once the glossary has loaded.
  useEffect(() => {
    const focus = props.focus
    if (!focus || !focus.id || terms.length === 0) return
    if (!terms.some((term) => term.id === focus.id)) return
    setQuery('')
    setCategory('all')
    setLetter('all')
    setBookmarksOnly(false)
    setOpenId(focus.id)
    const frame =
      typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame(() => {
            const node = document.getElementById('of-gloss-card-' + String(focus.id))
            if (node && typeof node.scrollIntoView === 'function') {
              node.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
          })
        : 0
    return () => {
      if (frame && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame)
    }
  }, [props.focus, terms])

  const letterCounts = useMemo(() => {
    const counts = {}
    for (const term of terms) {
      const key = letterOf(term)
      counts[key] = (counts[key] || 0) + 1
    }
    return counts
  }, [terms])

  const filtered = useMemo(() => {
    return terms.filter((term) => {
      if (category !== 'all' && term.cat !== category) return false
      if (letter !== 'all' && letterOf(term) !== letter) return false
      if (bookmarksOnly && !bookmarks.includes(term.id)) return false
      if (!needle) return true
      const parts = [term.term, term.alias, term.one, term.cat, categoryLabel(categories, term.cat)]
      return parts.filter(Boolean).join(' ').toLowerCase().includes(needle)
    })
  }, [terms, categories, needle, category, letter, bookmarksOnly, bookmarks])

  const browsing = !needle && category === 'all' && letter === 'all' && !bookmarksOnly

  // The daily hero is only shown while browsing; filtering stays literal.
  const shown = useMemo(() => {
    if (browsing && daily) return filtered.filter((term) => term.id !== daily.id)
    return filtered
  }, [filtered, daily, browsing])

  const body = []
  if (loading) {
    body.push(h(Skeleton, { key: 'daily-skeleton', height: 122, radius: 14 }))
    body.push(
      h(
        'div',
        { key: 'term-skeleton', className: 'of-gloss-cards', 'aria-busy': 'true', 'aria-label': t('a11y.loading') },
        LOADING_TERMS.map((index) => h(Skeleton, { key: index, height: 76, radius: 12 })),
      ),
    )
  } else if (error) {
    body.push(
      h(ErrorState, {
        key: 'error',
        title: t('error.title'),
        body: error,
        retryLabel: t('retry'),
        onRetry: reload,
      }),
    )
  } else {
    if (browsing && daily) body.push(h(DailyWord, { key: 'daily', t, daily, categories }))
    if (shown.length > 0) {
      body.push(
        h(
          'div',
          { key: 'terms' },
          h(
            'div',
            { className: 'of-section-head' },
            h('h2', { className: 'of-section-title' }, t('glossary.terms')),
            h('span', { className: 'of-section-hint' }, String(shown.length) + ' / ' + String(terms.length)),
          ),
          h(
            'div',
            { className: 'of-gloss-cards' },
            shown.map((term, index) =>
              h(GlossaryCard, {
                key: term.id,
                t,
                term,
                index,
                open: openId === term.id,
                bookmarked: bookmarks.includes(term.id),
                onBookmark: () => updatePersonal((state) => toggleBookmark(state, 'terms', term.id)),
                onToggle: () => setOpenId((current) => (current === term.id ? null : term.id)),
              }),
            ),
          ),
        ),
      )
    } else if (bookmarksOnly && !needle) {
      body.push(
        h(EmptyState, {
          key: 'empty',
          title: t('glossary.bookmarksEmpty'),
          body: t('glossary.bookmarksEmptyBody'),
          icon: h(Icon, { name: 'bookmark', size: 20 }),
        }),
      )
    } else {
      body.push(
        h(EmptyState, {
          key: 'empty',
          title: needle ? t('glossary.empty') : t('empty'),
          icon: h(Icon, { name: 'search', size: 20 }),
        }),
      )
    }
  }

  const filterbar =
    terms.length > 0
      ? h(
          'div',
          { className: 'of-gloss-filters' },
          h(
            'div',
            { className: 'of-gloss-filter-row', role: 'group', 'aria-label': t('glossary.categories') },
            h(
              'button',
              {
                type: 'button',
                className: 'of-chip of-chip-btn',
                'data-tone': category === 'all' ? 'brand' : undefined,
                'aria-pressed': category === 'all' ? 'true' : 'false',
                onClick: () => setCategory('all'),
              },
              t('glossary.all'),
            ),
            categories.map((item) =>
              h(
                'button',
                {
                  key: item.id,
                  type: 'button',
                  className: 'of-chip of-chip-btn',
                  'data-tone': category === item.id ? 'brand' : undefined,
                  'aria-pressed': category === item.id ? 'true' : 'false',
                  onClick: () => setCategory((current) => (current === item.id ? 'all' : item.id)),
                },
                item.label,
              ),
            ),
          ),
          h(
            'div',
            { className: 'of-gloss-filter-row', role: 'group', 'aria-label': t('glossary.letterIndex') },
            h('span', { className: 'of-gloss-filter-label' }, t('glossary.letterIndex')),
            h(
              'div',
              { className: 'of-letter-index' },
              LETTERS.map((item) => {
                const count = letterCounts[item] || 0
                return h(
                  'button',
                  {
                    key: item,
                    type: 'button',
                    className: 'of-letter-btn',
                    disabled: count === 0,
                    'aria-pressed': letter === item ? 'true' : 'false',
                    'aria-label': item + ' (' + count + ')',
                    onClick: () => setLetter((current) => (current === item ? 'all' : item)),
                  },
                  item,
                )
              }),
              h(
                'button',
                {
                  type: 'button',
                  className: 'of-letter-btn',
                  disabled: !(letterCounts['#'] > 0),
                  'aria-pressed': letter === '#' ? 'true' : 'false',
                  'aria-label': '# (' + (letterCounts['#'] || 0) + ')',
                  onClick: () => setLetter((current) => (current === '#' ? 'all' : '#')),
                },
                '#',
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'of-chip of-chip-btn of-gloss-bookmark-filter',
                'data-tone': bookmarksOnly ? 'brand' : undefined,
                'aria-pressed': bookmarksOnly ? 'true' : 'false',
                onClick: () => setBookmarksOnly((value) => !value),
              },
              '★ ' + t('glossary.bookmarks') + ' (' + String(bookmarks.length) + ')',
            ),
          ),
        )
      : null

  return h(
    'div',
    { className: 'of-gloss of-fade-in', ref: rootRef },
    h(
      'div',
      { className: 'of-toolbar' },
      h(SearchBox, { value: query, onChange: setQuery, placeholder: t('glossary.search') }),
    ),
    filterbar,
    ...body,
  )
}
