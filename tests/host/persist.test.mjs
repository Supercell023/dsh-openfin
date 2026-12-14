import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { createCache } from '../../lib/cache.js'
import {
  CACHE_FILE_VERSION,
  loadCacheFile,
  saveCacheFile,
} from '../../lib/persist.js'

function tempDir() {
  return mkdtempSync(join(tmpdir(), 'openfin-persist-'))
}

test('cache export/import restores values and expiry across instances', () => {
  let now = 1_000
  const first = createCache({ now: () => now })
  first.set('a', { n: 1 }, 5_000)
  first.set('b', 'two', 100)

  const snapshot = first.exportEntries()
  assert.deepEqual(Object.keys(snapshot).sort(), ['a', 'b'])
  assert.equal(snapshot.a.storedAt, 1_000)
  assert.equal(snapshot.a.expiresAt, 6_000)

  now = 2_000
  const second = createCache({ now: () => now })
  assert.equal(second.importEntries(snapshot), 2)
  assert.deepEqual(second.peek('a')?.value, { n: 1 })
  assert.equal(second.peek('a')?.fresh, true)
  // 'b' expired in the meantime but stays as a stale fallback, exactly like
  // entries that expire while the process is running.
  assert.equal(second.peek('b')?.fresh, false)
  assert.equal(second.peek('b')?.value, 'two')
})

test('cache import drops malformed, future-dated and over-age entries', () => {
  const now = 100_000
  const cache = createCache({ now: () => now })
  const restored = cache.importEntries(
    {
      ok: { value: 1, storedAt: now - 10, expiresAt: now + 10 },
      old: { value: 'old', storedAt: now - 10_000, expiresAt: now - 1 },
      future: { value: 'f', storedAt: now + 120_000, expiresAt: now + 200_000 },
      broken: { value: 2, storedAt: 'x', expiresAt: now },
      nothing: { storedAt: now, expiresAt: now + 10 },
    },
    { maxAgeMs: 5_000 },
  )
  assert.equal(restored, 1)
  assert.deepEqual(cache.peek('ok')?.value, 1)
  assert.equal(cache.peek('old'), undefined)
})

test('saveCacheFile writes a versioned envelope and loadCacheFile restores it', () => {
  const dir = tempDir()
  try {
    const file = join(dir, 'nested', 'snapshot-cache.json')
    const cache = createCache({ now: () => 50_000 })
    cache.set('part:quotes', [{ id: 'sh000001', price: 3900.5 }], 30_000)

    assert.equal(saveCacheFile(file, cache, { now: () => 50_000 }), true)
    const doc = JSON.parse(readFileSync(file, 'utf8'))
    assert.equal(doc.version, CACHE_FILE_VERSION)
    assert.equal(doc.savedAt, 50_000)
    assert.deepEqual(doc.entries['part:quotes'].value, [{ id: 'sh000001', price: 3900.5 }])

    const now = 90_000
    const restored = createCache({ now: () => now })
    assert.equal(loadCacheFile(file, restored), 1)
    assert.deepEqual(restored.peek('part:quotes')?.value, [{ id: 'sh000001', price: 3900.5 }])
    assert.equal(restored.peek('part:quotes')?.fresh, false)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('loadCacheFile tolerates missing, corrupt and wrong-version files', () => {
  const dir = tempDir()
  try {
    const cache = createCache()
    assert.equal(loadCacheFile(join(dir, 'missing.json'), cache), 0)

    const corrupt = join(dir, 'corrupt.json')
    writeFileSync(corrupt, '{ not json')
    assert.equal(loadCacheFile(corrupt, cache), 0)

    const wrong = join(dir, 'wrong.json')
    writeFileSync(wrong, JSON.stringify({ version: 999, entries: { a: { value: 1, storedAt: 1, expiresAt: 2 } } }))
    assert.equal(loadCacheFile(wrong, cache), 0)
    assert.equal(cache.size(), 0)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
