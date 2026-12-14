/**
 * Best-effort persistent cache for the aggregate snapshot.
 *
 * The in-process cache dies with the Host, so a restart during an upstream
 * outage used to paint four empty sections even when a good snapshot had been
 * on disk seconds earlier. This module stores the cache map under the plugin
 * state directory and restores it on boot, with the same stale fallbacks the
 * in-memory cache provides. Every failure is non-fatal: persistence is an
 * optimisation, never a reason for the plugin not to load.
 */
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

/** Version of the on-disk envelope; bump when the shape changes. */
export const CACHE_FILE_VERSION = 1
/** Entries older than this are ignored on load. */
export const CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000

/**
 * @param {string} file
 * @param {{ importEntries: Function }} cache
 * @param {{ maxAgeMs?: number }} [options]
 * @returns {number}
 */
export function loadCacheFile(file, cache, { maxAgeMs = CACHE_MAX_AGE_MS } = {}) {
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'))
    if (parsed === null || typeof parsed !== 'object') return 0
    if (parsed.version !== CACHE_FILE_VERSION) return 0
    return cache.importEntries(parsed.entries, { maxAgeMs })
  } catch {
    return 0
  }
}

/**
 * @param {string} file
 * @param {{ exportEntries: Function }} cache
 * @param {{ now?: () => number }} [options]
 * @returns {boolean}
 */
export function saveCacheFile(file, cache, { now = Date.now } = {}) {
  try {
    const entries = cache.exportEntries()
    const doc = JSON.stringify({ version: CACHE_FILE_VERSION, savedAt: now(), entries })
    mkdirSync(dirname(file), { recursive: true })
    const temporary = file + '.tmp'
    writeFileSync(temporary, doc, 'utf8')
    renameSync(temporary, file)
    return true
  } catch {
    return false
  }
}
