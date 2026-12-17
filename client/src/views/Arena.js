import { createElement as h, useCallback, useRef } from 'react'

/** The arena is vendored under `arena/` and served by the Host under this prefix. */
const ARENA_URL = '/dsh-openfin/arena/'

/**
 * Full-bleed view of the simulated-trading arena: historical replay
 * challenges, the paper account, quiz and growth profile.
 *
 * It is a same-origin iframe on purpose, like the OpenFinLens terminal: the
 * arena is its own React build with its own replay engine and persistence, so
 * embedding keeps the standalone app and the plugin entry on one codebase.
 * `main.js` keeps this frame mounted while other tabs are open, preserving the
 * user's place in a challenge and the paper account's loaded state.
 */
export function Arena({ t }) {
  const frameRef = useRef(null)
  const reload = useCallback(() => {
    if (frameRef.current) frameRef.current.src = ARENA_URL + '?reload=' + Date.now()
  }, [])
  const openExternal = useCallback(() => {
    window.open(ARENA_URL, '_blank', 'noopener,noreferrer')
  }, [])

  return h(
    'div',
    { className: 'of-arena' },
    h(
      'div',
      { className: 'of-arena-bar' },
      h('span', { className: 'of-arena-title' }, t('arena.title')),
      h('span', { className: 'of-arena-hint' }, t('arena.hint')),
      h('span', { style: { flex: '1 1 auto' } }),
      h(
        'button',
        {
          type: 'button',
          className: 'of-icon-btn',
          title: t('arena.reload'),
          'aria-label': t('arena.reload'),
          onClick: reload,
        },
        h('span', { style: { fontSize: 13, lineHeight: 1 } }, '⟳'),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'of-icon-btn',
          title: t('arena.openExternal'),
          'aria-label': t('arena.openExternal'),
          onClick: openExternal,
        },
        h('span', { style: { fontSize: 12, lineHeight: 1 } }, '↗'),
      ),
    ),
    h('iframe', {
      ref: frameRef,
      className: 'of-arena-frame',
      src: ARENA_URL,
      title: t('arena.frameTitle'),
      allow: 'clipboard-write; fullscreen',
    }),
  )
}
