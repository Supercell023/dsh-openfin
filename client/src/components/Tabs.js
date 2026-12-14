import { createElement as h, useRef } from 'react'
import { Icon } from './Icon.js'

/**
 * Segmented tab control.
 * @param {{ items: Array<{id: string, label: string}>, value: string, onChange: (id: string) => void, ariaLabel?: string }} props
 */
export function Tabs({ items, value, onChange, ariaLabel }) {
  const buttons = useRef([])
  const onKeyDown = (event, index) => {
    const { key } = event
    if (key !== 'ArrowLeft' && key !== 'ArrowRight' && key !== 'Home' && key !== 'End') return
    event.preventDefault()
    let next = index
    if (key === 'ArrowLeft') next = (index - 1 + items.length) % items.length
    else if (key === 'ArrowRight') next = (index + 1) % items.length
    else if (key === 'Home') next = 0
    else if (key === 'End') next = items.length - 1
    const target = items[next]
    if (!target) return
    onChange(target.id)
    const button = buttons.current[next]
    if (button && typeof button.focus === 'function') button.focus()
  }
  return h(
    'div',
    { className: 'of-tabs', role: 'tablist', 'aria-label': ariaLabel },
    items.map((item, index) =>
      h(
        'button',
        {
          key: item.id,
          ref: (node) => {
            buttons.current[index] = node
          },
          type: 'button',
          role: 'tab',
          className: 'of-tab',
          id: 'of-tab-' + item.id,
          tabIndex: item.id === value ? 0 : -1,
          'aria-selected': item.id === value,
          'aria-controls': 'of-panel-' + item.id,
          onClick: () => onChange(item.id),
          onKeyDown: (event) => onKeyDown(event, index),
        },
        item.label,
      ),
    ),
  )
}

export function RefreshButton({ label, busy, onClick }) {
  return h(
    'button',
    {
      type: 'button',
      className: 'of-icon-btn',
      'data-busy': busy ? 'true' : 'false',
      title: label,
      'aria-label': label,
      onClick,
    },
    h(Icon, { name: 'refresh', size: 15 }),
  )
}
