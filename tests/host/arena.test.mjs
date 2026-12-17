/**
 * Tests for the in-plugin arena adapter (`lib/arena.js`).
 *
 * The arena's own server and engine are covered by `arena/tests`; here we
 * verify the embedding contract: the prefix redirect that keeps relative
 * assets/API URLs inside the prefix, prefix stripping, JSON errors and the
 * static-path containment check for encoded traversal. Temp dirs only, no
 * network (only the arena's health/profile endpoints are called).
 */
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, it } from 'node:test'

import { ARENA_PREFIX, createArena } from '../../lib/arena.js'

const tempDirs = []

function makeRoot() {
  const root = mkdtempSync(join(tmpdir(), 'dsh-openfin-arena-root-'))
  tempDirs.push(root)
  mkdirSync(join(root, 'client', 'dist'), { recursive: true })
  writeFileSync(join(root, 'client', 'dist', 'index.html'), '<!doctype html><title>Arena</title>')
  writeFileSync(join(root, 'client', 'dist', 'app.js'), 'console.log("arena")')
  return root
}

function makeDataDir() {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-openfin-arena-data-'))
  tempDirs.push(dir)
  return dir
}

function fakeResponse() {
  return {
    statusCode: 0,
    headers: {},
    headersSent: false,
    chunks: [],
    writeHead(code, headers) {
      this.statusCode = code
      this.headers = headers ?? {}
      this.headersSent = true
    },
    write(chunk) {
      this.chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)))
      return true
    },
    end(body) {
      if (body !== undefined) this.chunks.push(Buffer.isBuffer(body) ? body : Buffer.from(String(body)))
    },
    get text() {
      return Buffer.concat(this.chunks).toString('utf8')
    },
    get json() {
      return this.text === '' ? undefined : JSON.parse(this.text)
    },
  }
}

async function call(adapter, method, url) {
  const res = fakeResponse()
  await adapter.handleNode({ method, url, headers: {} }, res)
  return res
}

afterEach(() => {
  while (tempDirs.length > 0) {
    try {
      rmSync(tempDirs.pop(), { recursive: true, force: true })
    } catch {
      /* best effort */
    }
  }
})

describe('createArena', () => {
  it('validates root and dataDir', () => {
    assert.throws(() => createArena({ dataDir: 'x' }), /root is required/)
    assert.throws(() => createArena({ root: 'x' }), /dataDir is required/)
  })

  it('redirects the bare prefix to the trailing-slash form so relative URLs resolve inside it', async () => {
    const adapter = createArena({ root: makeRoot(), dataDir: makeDataDir() })
    const res = await call(adapter, 'GET', ARENA_PREFIX + '?reload=1')
    assert.equal(res.statusCode, 308)
    assert.equal(res.headers.location, ARENA_PREFIX + '/?reload=1')
  })

  it('serves the arena index and static assets under the prefix', async () => {
    const adapter = createArena({ root: makeRoot(), dataDir: makeDataDir() })
    const index = await call(adapter, 'GET', ARENA_PREFIX + '/')
    assert.equal(index.statusCode, 200)
    assert.match(index.headers['Content-Type'], /text\/html/)
    assert.match(index.text, /Arena/)
    const asset = await call(adapter, 'GET', ARENA_PREFIX + '/app.js')
    assert.equal(asset.statusCode, 200)
    assert.match(asset.headers['Content-Type'], /javascript/)
  })

  it('strips the prefix and reaches the arena JSON API', async () => {
    const adapter = createArena({ root: makeRoot(), dataDir: makeDataDir() })
    const health = await call(adapter, 'GET', ARENA_PREFIX + '/api/health')
    assert.equal(health.statusCode, 200)
    assert.equal(health.json.name, 'OpenFin Arena')
    const profile = await call(adapter, 'GET', ARENA_PREFIX + '/api/profile')
    assert.equal(profile.statusCode, 200)
    assert.ok(profile.json.profile)
    assert.ok(profile.json.level)
    assert.ok(Array.isArray(profile.json.challenges))
    assert.ok(profile.json.challenges.length >= 1)
  })

  it('answers 404 for paths outside the prefix and never serves files outside the client root', async () => {
    const adapter = createArena({ root: makeRoot(), dataDir: makeDataDir() })
    const outside = await call(adapter, 'GET', '/other/path')
    assert.equal(outside.statusCode, 404)
    assert.equal(outside.json.code, 'not_found')
    assert.deepEqual(outside.json, { error: 'not found', code: 'not_found' })
    // WHATWG URL normalisation already folds `%2e%2e` dot segments away, so
    // this lands outside the prefix and is refused before reaching the arena.
    const dotSegments = await call(adapter, 'GET', ARENA_PREFIX + '/%2e%2e/%2e%2e/package.json')
    assert.equal(dotSegments.statusCode, 404)
    assert.equal(dotSegments.json.code, 'not_found')
    // A backslash-encoded traversal survives URL normalisation on Windows and
    // must be stopped by the arena's static-path containment check.
    const backslash = await call(adapter, 'GET', ARENA_PREFIX + '/%2e%2e%5c%2e%2e%5cpackage.json')
    assert.ok([403, 404].includes(backslash.statusCode))
    assert.doesNotMatch(backslash.text, /dsh-openfin|"name"\s*:/)
  })
})
