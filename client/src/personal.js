/**
 * Browser-side personal data store. All data stays in localStorage on this
 * device; nothing is posted to the Host or any third party.
 */
import { useEffect, useState } from 'react'
import { PERSONAL_KEY, normalizePersonal } from './personal-core.js'

let cache = null
const listeners = new Set()
let storageBound = false

function readStored() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(PERSONAL_KEY)
    if (!raw) return null
    return normalizePersonal(JSON.parse(raw))
  } catch {
    return null
  }
}

function persist(state) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PERSONAL_KEY, JSON.stringify(state))
  } catch {
    /* storage can be disabled or full; the in-memory copy still works */
  }
}

function notify() {
  const current = loadPersonal()
  for (const listener of Array.from(listeners)) {
    try {
      listener(current)
    } catch {
      /* one broken subscriber must not starve the others */
    }
  }
}

export function loadPersonal() {
  if (cache === null) cache = normalizePersonal(readStored())
  return cache
}

export function subscribePersonal(listener) {
  if (typeof listener !== 'function') return () => {}
  listeners.add(listener)
  if (!storageBound && typeof window !== 'undefined') {
    storageBound = true
    window.addEventListener('storage', (event) => {
      if (event.key !== PERSONAL_KEY && event.key !== null) return
      cache = null
      notify()
    })
  }
  return () => {
    listeners.delete(listener)
  }
}

export function updatePersonal(updater) {
  const previous = loadPersonal()
  const candidate = typeof updater === 'function' ? updater(previous) : updater
  if (candidate === previous || candidate === undefined || candidate === null) return previous
  const next = normalizePersonal(candidate)
  const same = JSON.stringify(next) === JSON.stringify(previous)
  if (same) return previous
  cache = next
  persist(next)
  notify()
  return next
}

/** Subscribe a React component to the personal store. */
export function usePersonal() {
  const [state, setState] = useState(loadPersonal)
  useEffect(() => {
    setState(loadPersonal())
    return subscribePersonal(setState)
  }, [])
  return state
}

/* --------------------------------------------------------------- downloads */

export function downloadText(filename, text, mime = 'application/json') {
  if (typeof document === 'undefined' || typeof Blob === 'undefined') return
  const blob = new Blob([text], { type: mime + ';charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function personalExportJson(state) {
  return JSON.stringify(
    {
      app: 'dsh-openfin',
      exportedAt: new Date().toISOString(),
      personal: state,
    },
    null,
    2,
  )
}

/** "支持桌面提醒" / permission request, resolving to granted/denied/unsupported. */
export async function requestNotificationPermission() {
  if (typeof Notification === 'undefined') return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

export function notificationPermission() {
  if (typeof Notification === 'undefined') return 'unsupported'
  return Notification.permission
}
