/**
 * Global alert watcher. Mounted once in the overlay HUD layer so threshold
 * alerts keep working while the user is on another OpenFin tab or panel.
 *
 * It polls the exact symbols referenced by rules (built-in ids and custom
 * `em:<secid>` ids are both accepted by `/api/hud/quotes`). State changes are
 * written through the same personal store the personal tab reads.
 */
import { useEffect, useRef } from 'react'
import { getHudQuotes } from '../api.js'
import { appendAlertLog, evaluateAlerts } from '../personal-core.js'
import { loadPersonal, subscribePersonal, updatePersonal } from '../personal.js'

const POLL_MS = 20_000

function showNotification(rule, t) {
  // The in-page HUD listens for this even when the browser notification
  // permission was never granted, so the alert still has a visible surface.
  try {
    window.dispatchEvent(
      new CustomEvent('dsh-openfin:alert-fired', {
        detail: {
          id: rule.id,
          symbol: rule.symbol,
          name: rule.name,
          op: rule.op,
          price: rule.price,
          quotePrice: rule.quotePrice,
        },
      }),
    )
  } catch {
    /* CustomEvent is best-effort */
  }
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try {
    const body = t('alerts.notifBody', {
      name: rule.name,
      op: t(rule.op === 'below' ? 'alerts.below' : 'alerts.above'),
      price: rule.price,
      quote: rule.quotePrice,
    })
    const notification = new Notification(t('alerts.notifTitle'), { body, tag: rule.id })
    notification.onclick = () => {
      try {
        window.focus()
        window.dispatchEvent(new CustomEvent('dsh-openfin:open-tab', { detail: 'personal' }))
        window.dispatchEvent(new CustomEvent('dsh-openfin:alert-click', { detail: rule.id }))
      } catch {
        /* notifications must never break the watcher */
      }
      notification.close()
    }
  } catch {
    /* some embedded Chromium builds expose Notification but refuse to construct it */
  }
}

export function useAlertWatch(t) {
  const tRef = useRef(t)
  tRef.current = t

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    let alive = true
    let timer = 0
    let running = false
    let suppressUntil = 0
    let controller = null

    const schedule = (delay = POLL_MS) => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        void tick()
      }, Math.max(500, delay))
    }

    const tick = async () => {
      if (!alive || running) return
      if (typeof document !== 'undefined' && document.hidden) return
      const personal = loadPersonal()
      const rules = Array.isArray(personal.alerts) ? personal.alerts : []
      if (rules.length === 0) {
        schedule()
        return
      }
      running = true
      controller = new AbortController()
      try {
        const ids = Array.from(new Set(rules.map((rule) => rule.symbol)))
        const data = await getHudQuotes(ids, controller.signal)
        if (!alive) return
        const map = new Map()
        for (const quote of Array.isArray(data.quotes) ? data.quotes : []) {
          if (quote && typeof quote.id === 'string') map.set(quote.id, quote)
        }
        const latest = loadPersonal()
        const result = evaluateAlerts(latest.alerts, map, Date.now())
        if (result.changed) {
          suppressUntil = Date.now() + 1500
          updatePersonal((previous) => ({
            ...previous,
            alerts: result.rules,
            alertLog: appendAlertLog(previous.alertLog, result.triggered),
          }))
        }
        for (const rule of result.triggered) showNotification(rule, tRef.current)
      } catch (error) {
        if (alive && error && error.name !== 'AbortError') {
          /* a failed poll just retries on the next tick */
        }
      } finally {
        running = false
        controller = null
        if (alive) schedule()
      }
    }

    const unsubscribe = subscribePersonal(() => {
      if (!alive || Date.now() < suppressUntil) return
      schedule(300)
    })
    const onVisibility = () => {
      if (typeof document !== 'undefined' && !document.hidden) schedule(300)
    }
    const onCreated = () => schedule(300)

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('dsh-openfin:alerts-changed', onCreated)
    schedule(300)

    return () => {
      alive = false
      clearTimeout(timer)
      unsubscribe()
      if (controller) controller.abort()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('dsh-openfin:alerts-changed', onCreated)
    }
  }, [])
}
