/**
 * Host-side tests for the floating HUD manager (lib/hud.js).
 *
 * Everything is injected: no real Electron process, no network, no writes
 * outside a temp directory. The real helper is exercised manually with
 * `--openfin-capture <png>` (see docs/SPEC.md).
 */
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, it } from 'node:test'

import {
  HUD_DEFAULTS,
  HUD_BODY_LIMIT_BYTES,
  SYMBOL_IDS,
  createHud,
  findElectron,
  normalizeConfig,
} from '../../lib/hud.js'

const homes = []

function makeHome() {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-openfin-hud-'))
  homes.push(dir)
  return dir
}

afterEach(() => {
  while (homes.length > 0) {
    const dir = homes.pop()
    try {
      rmSync(dir, { recursive: true, force: true })
    } catch {
      /* best effort */
    }
  }
})

/** A ChildProcess lookalike: records args, emits when told. */
function fakeSpawnFactory(options = {}) {
  const calls = []
  const spawn = (command, args, spawnOptions) => {
    const child = new EventEmitter()
    child.command = command
    child.args = args
    child.spawnOptions = spawnOptions
    child.pid = 4242
    child.exitCode = null
    child.stderr = new EventEmitter()
    child.killed = false
    child.kill = (signal) => {
      child.killed = true
      child.killedWith = signal
      child.exitCode = 0
      return true
    }
    calls.push(child)
    if (options.emitSpawn !== false) {
      queueMicrotask(() => child.emit('spawn'))
    }
    return child
  }
  return { spawn, calls }
}

function fakeExists(map) {
  return (path) => Boolean(map[path])
}

function postRequest(body) {
  return new Request('http://127.0.0.1:1/dsh-openfin/api/hud', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('normalizeConfig', () => {
  it('returns the documented defaults from an empty patch', () => {
    const config = normalizeConfig(HUD_DEFAULTS, {})
    assert.equal(config.version, 1)
    assert.equal(config.inline, false)
    assert.equal(config.desktop, false)
    assert.deepEqual(config.symbols, ['sh000001', 'sz399001', 'hkHSI', 'usIXIC', 'btc'])
    assert.equal(config.opacity, 85)
    assert.equal(config.idleAfterMs, 30000)
    assert.equal(config.size, 'm')
    assert.equal(config.title, 'OpenFin')
  })

  it('clamps numbers and drops unknown symbols', () => {
    const config = normalizeConfig(HUD_DEFAULTS, {
      opacity: 5,
      idleOpacity: 400,
      idleAfterMs: 1000,
      size: 'xl',
      symbols: ['nope', 'sh000001', 'sh000001', 'sz399001'],
    })
    assert.equal(config.opacity, 20)
    assert.equal(config.idleOpacity, 100)
    assert.equal(config.idleAfterMs, 5000)
    assert.equal(config.size, 'm')
    assert.deepEqual(config.symbols, ['sh000001', 'sz399001'])
  })

  it('keeps idle fade explicitly off and caps symbols at six', () => {
    const config = normalizeConfig(HUD_DEFAULTS, {
      idleAfterMs: 0,
      symbols: SYMBOL_IDS,
    })
    assert.equal(config.idleAfterMs, 0)
    assert.equal(config.symbols.length, 6)
  })

  it('truncates the title and rejects a blank one', () => {
    assert.equal(normalizeConfig(HUD_DEFAULTS, { title: 'x'.repeat(40) }).title.length, 18)
    assert.equal(normalizeConfig(HUD_DEFAULTS, { title: '   ' }).title, 'OpenFin')
  })

  it('ignores a malformed position', () => {
    assert.deepEqual(normalizeConfig(HUD_DEFAULTS, { position: { x: 'a', y: 3 } }).position, { x: 0, y: 0 })
    assert.deepEqual(normalizeConfig(HUD_DEFAULTS, { position: { x: 12.4, y: -8.6 } }).position, { x: 12, y: -9 })
  })
})

describe('findElectron', () => {
  it('prefers an explicit environment override', () => {
    const explicit = join('C:', 'custom', 'electron.exe')
    const shared = join('C:', 'home', 'electron', 'electron.exe')
    const found = findElectron({
      platform: 'win32',
      env: { DSH_OPENFIN_ELECTRON: explicit },
      home: join('C:', 'home'),
      exists: fakeExists({ [explicit]: true, [shared]: true }),
    })
    assert.deepEqual(found, { path: explicit, source: 'env' })
  })

  it('falls back to the shared DSH_HOME runtime', () => {
    const shared = join('C:', 'home', 'electron', 'electron.exe')
    const found = findElectron({
      platform: 'win32',
      env: {},
      home: join('C:', 'home'),
      exists: fakeExists({ [shared]: true }),
    })
    assert.deepEqual(found, { path: shared, source: 'dsh-home' })
  })

  it('falls back to PATH', () => {
    const expected = join('/usr/bin', 'electron')
    const found = findElectron({
      platform: 'linux',
      env: { PATH: join('/usr', 'bin') },
      home: join('/home', 'u', '.dsh'),
      exists: fakeExists({ [expected]: true }),
    })
    assert.deepEqual(found, { path: expected, source: 'path' })
  })

  it('reports no runtime instead of throwing', () => {
    assert.deepEqual(
      findElectron({ platform: 'win32', env: { PATH: '' }, home: 'C:/none', exists: () => false }),
      { path: null, source: null },
    )
  })
})

describe('createHud', () => {
  it('starts from defaults and reports the documented status shape', () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const status = hud.status()
    assert.equal(status.available, false)
    assert.equal(status.running, false)
    assert.equal(status.electron.path, null)
    assert.match(status.reason, /Electron/)
    assert.deepEqual(status.config.symbols, HUD_DEFAULTS.symbols)
    assert.equal(status.window, null)
  })

  it('loads a persisted config and merges a POST patch', async () => {
    const home = makeHome()
    mkdirSync(join(home, 'dsh-openfin'), { recursive: true })
    writeFileSync(
      join(home, 'dsh-openfin', 'hud.json'),
      JSON.stringify({ opacity: 42, symbols: ['btc'], desktop: false }),
      'utf8',
    )
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    assert.equal(hud.status().config.opacity, 42)
    assert.deepEqual(hud.status().config.symbols, ['btc'])

    const response = await hud.handle(postRequest({ config: { opacity: 70, title: '摸鱼' } }))
    assert.equal(response.status, 200)
    const body = await response.json()
    assert.equal(body.config.opacity, 70)
    assert.equal(body.config.title, '摸鱼')
    const persisted = JSON.parse(readFileSync(join(home, 'dsh-openfin', 'hud.json'), 'utf8'))
    assert.equal(persisted.opacity, 70)
    hud.dispose()
  })

  it('answers 400 for malformed bodies and 405 for unsupported methods', async () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const badJson = await hud.handle(
      new Request('http://x/dsh-openfin/api/hud', { method: 'POST', body: '{nope' }),
    )
    assert.equal(badJson.status, 400)
    const badConfig = await hud.handle(postRequest({ config: 'nope' }))
    assert.equal(badConfig.status, 400)
    const badDesktop = await hud.handle(postRequest({ desktop: 'yes' }))
    assert.equal(badDesktop.status, 400)
    const put = await hud.handle(new Request('http://x/dsh-openfin/api/hud', { method: 'PUT' }))
    assert.equal(put.status, 405)
    hud.dispose()
  })

  it('refuses to open the desktop window without an Electron runtime', async () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const response = await hud.handle(postRequest({ desktop: true }))
    assert.equal(response.status, 409)
    assert.equal((await response.json()).running, false)
    hud.dispose()
  })

  it('spawns once with namespaced equals-form args and a clean env', async () => {
    const home = makeHome()
    const electronPath = join(home, 'electron', 'electron.exe')
    mkdirSync(join(home, 'electron'), { recursive: true })
    writeFileSync(electronPath, '')
    const { spawn, calls } = fakeSpawnFactory()
    const env = { DSH_HOME: home, PATH: '', ELECTRON_RUN_AS_NODE: '1', KEEP_ME: 'yes' }
    const hud = createHud({
      home,
      platform: 'win32',
      env,
      exists: fakeExists({ [electronPath]: true }),
      spawn,
      origin: 'http://127.0.0.1:64027',
    })

    const response = await hud.handle(postRequest({ desktop: true }))
    assert.equal(response.status, 200)
    assert.equal(calls.length, 1)
    const [command, args, options] = [calls[0].command, calls[0].args, calls[0].spawnOptions]
    assert.equal(command, electronPath)
    assert.ok(args.includes('--openfin-host=http://127.0.0.1:64027'))
    assert.ok(args.some((arg) => arg.startsWith('--openfin-config=')))
    assert.ok(args.some((arg) => arg.startsWith('--openfin-parent-pid=')))
    assert.ok(args.includes('--openfin-size=m'))
    assert.ok(args[0].endsWith('electron-helper'), 'the first argument is the helper app path')
    assert.ok(args.slice(1).every((arg) => arg.startsWith('--')), 'every flag after the app path is a --key=value token')
    assert.equal(options.env.ELECTRON_RUN_AS_NODE, undefined)
    assert.equal(options.env.KEEP_ME, 'yes')
    assert.equal(hud.status().running, true)

    // A second request while running does not spawn again.
    const again = await hud.handle(postRequest({ desktop: true }))
    assert.equal(again.status, 200)
    assert.equal(calls.length, 1)

    await hud.handle(postRequest({ desktop: false }))
    assert.equal(calls[0].killed, true)
    assert.equal(hud.status().running, false)
    hud.dispose()
  })

  it('marks the helper as stopped when the child exits by itself', async () => {
    const home = makeHome()
    const electronPath = join(home, 'electron', 'electron.exe')
    mkdirSync(join(home, 'electron'), { recursive: true })
    writeFileSync(electronPath, '')
    const { spawn, calls } = fakeSpawnFactory()
    const hud = createHud({
      home,
      platform: 'win32',
      env: { DSH_HOME: home, PATH: '' },
      exists: fakeExists({ [electronPath]: true }),
      spawn,
      origin: 'http://127.0.0.1:1',
    })
    await hud.handle(postRequest({ desktop: true }))
    assert.equal(hud.status().running, true)
    calls[0].emit('exit', 1, null)
    assert.equal(hud.status().running, false)
    assert.match(hud.status().reason, /exited|code/)
    hud.dispose()
  })

  it('reports a spawn deadline instead of hanging', async () => {
    const home = makeHome()
    const electronPath = join(home, 'electron', 'electron.exe')
    mkdirSync(join(home, 'electron'), { recursive: true })
    writeFileSync(electronPath, '')
    const { spawn } = fakeSpawnFactory({ emitSpawn: false })
    const hud = createHud({
      home,
      platform: 'win32',
      env: { DSH_HOME: home, PATH: '' },
      exists: fakeExists({ [electronPath]: true }),
      spawn,
      origin: 'http://127.0.0.1:1',
      spawnDeadlineMs: 30,
    })
    await hud.handle(postRequest({ desktop: true }))
    await new Promise((resolve) => setTimeout(resolve, 60))
    assert.equal(hud.status().running, false)
    assert.match(hud.status().reason, /did not start/i)
    hud.dispose()
  })

  it('writes a recenter request the helper can observe', async () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const response = await hud.handle(postRequest({ action: 'recenter' }))
    assert.equal(response.status, 200)
    const state = JSON.parse(readFileSync(join(home, 'dsh-openfin', 'hud-window.json'), 'utf8'))
    assert.equal(state.bounds, null)
    assert.equal(typeof state.recenterAt, 'number')
    hud.dispose()
  })

  it('exposes no config file until the user changes something', () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    assert.equal(existsSync(join(home, 'dsh-openfin', 'hud.json')), false)
    hud.dispose()
  })
})

describe('v0.3 custom instruments and boss key', () => {
  it('accepts em: symbols and keeps only relevant catalog entries', () => {
    const config = normalizeConfig(HUD_DEFAULTS, {
      symbols: ['em:1.600519', 'nope', 'sh000001', 'em:1.600519', 'em:bad'],
      catalog: {
        'em:1.600519': { name: '贵州茅台', secid: '1.600519', code: '600519', market: '沪A', kind: 'stock' },
        'em:9.999999': { name: '不该留下' },
        'sh000001': { name: '内置不该被覆盖' },
      },
    })
    assert.deepEqual(config.symbols, ['em:1.600519', 'sh000001'])
    assert.deepEqual(Object.keys(config.catalog), ['em:1.600519'])
    assert.equal(config.catalog['em:1.600519'].name, '贵州茅台')
    assert.equal(config.catalog['em:1.600519'].secid, '1.600519')
  })

  it('validates the panic shortcut against the presets', () => {
    assert.equal(normalizeConfig(HUD_DEFAULTS, { panicShortcut: 'Alt+X' }).panicShortcut, 'Alt+X')
    assert.equal(normalizeConfig(HUD_DEFAULTS, { panicShortcut: 'Ctrl+Q' }).panicShortcut, HUD_DEFAULTS.panicShortcut)
    assert.equal(normalizeConfig(HUD_DEFAULTS, { panicEnabled: false }).panicEnabled, false)
    assert.equal(normalizeConfig(HUD_DEFAULTS, { panicEnabled: 'no' }).panicEnabled, true)
  })

  it('serves search and quotes through the instrument service', async () => {
    const home = makeHome()
    const calls = []
    const instruments = {
      async search(query, { limit }) {
        calls.push(['search', query, limit])
        return { query, results: [{ id: 'em:1.600519', secid: '1.600519', code: '600519', name: '贵州茅台', market: '沪A', kind: 'stock' }] }
      },
      async quotes(ids) {
        calls.push(['quotes', ids])
        return { updatedAt: 7, stale: false, quotes: ids.map((id) => ({ id, name: id, price: 1, pct: 0, digits: 2, spark: null })) }
      },
    }
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1', instruments })

    const search = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/search?q=茅台&limit=5'))
    assert.equal(search.status, 200)
    const searchBody = await search.json()
    assert.equal(searchBody.results[0].id, 'em:1.600519')
    assert.deepEqual(calls[0], ['search', '茅台', 5])

    const quotes = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/quotes?ids=sh000001,em:1.600519'))
    assert.equal(quotes.status, 200)
    const quotesBody = await quotes.json()
    assert.deepEqual(quotesBody.quotes.map((quote) => quote.id), ['sh000001', 'em:1.600519'])
    assert.deepEqual(calls[1], ['quotes', ['sh000001', 'em:1.600519']])

    const wrongMethod = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/search', { method: 'POST' }))
    assert.equal(wrongMethod.status, 405)
    const unknown = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/nope'))
    assert.equal(unknown.status, 404)
    hud.dispose()
  })

  it('answers 503 for instrument routes when the service is absent', async () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const search = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/search?q=茅台'))
    assert.equal(search.status, 503)
    const quotes = await hud.handle(new Request('http://127.0.0.1/dsh-openfin/api/hud/quotes?ids=sh000001'))
    assert.equal(quotes.status, 503)
    hud.dispose()
  })

  it('records a panic request for the helper to pick up', async () => {
    const home = makeHome()
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    const response = await hud.handle(postRequest({ action: 'panic', hidden: true }))
    assert.equal(response.status, 200)
    const state = JSON.parse(readFileSync(join(home, 'dsh-openfin', 'hud-window.json'), 'utf8'))
    assert.equal(state.hidden, true)
    assert.equal(typeof state.panicAt, 'number')
    const bad = await hud.handle(postRequest({ action: 'panic', hidden: 'yes' }))
    assert.equal(bad.status, 400)
    hud.dispose()
  })

  it('reports panic visibility together with bounds', async () => {
    const home = makeHome()
    mkdirSync(join(home, 'dsh-openfin'), { recursive: true })
    writeFileSync(
      join(home, 'dsh-openfin', 'hud-window.json'),
      JSON.stringify({ bounds: { x: 10, y: 20, width: 340, height: 235 }, hidden: true, panicAt: 5 }),
      'utf8',
    )
    const hud = createHud({ home, platform: 'win32', env: {}, exists: () => false, origin: 'http://127.0.0.1:1' })
    assert.deepEqual(hud.status().window, { x: 10, y: 20, width: 340, height: 235, hidden: true })
    hud.dispose()
  })
})

/**
 * Drive `hud.handleNode` with a Node-like request and response.
 * @param {ReturnType<typeof createHud>} hud
 */
async function callHudNode(hud, { method = 'GET', url = '/dsh-openfin/api/hud', headers = {}, body, chunkSize } = {}) {
  const payload = body === undefined ? null : Buffer.from(body)
  const req = {
    method,
    url,
    headers,
    async *[Symbol.asyncIterator]() {
      if (payload === null) return
      if (!chunkSize) {
        yield payload
        return
      }
      for (let offset = 0; offset < payload.length; offset += chunkSize) {
        yield payload.subarray(offset, offset + chunkSize)
      }
    },
  }
  let status = 0
  let responseHeaders = {}
  const chunks = []
  const res = {
    writeHead(code, values) {
      status = code
      responseHeaders = values ?? {}
    },
    end(chunk) {
      if (chunk !== undefined) chunks.push(Buffer.from(chunk))
    },
  }
  await hud.handleNode(req, res)
  const text = Buffer.concat(chunks).toString('utf8')
  return { status, headers: responseHeaders, text, json: text === '' ? undefined : JSON.parse(text) }
}

describe('HUD node route browser safety', () => {
  const ORIGIN = 'http://127.0.0.1:58123'
  const sameOrigin = {
    host: '127.0.0.1:58123',
    origin: ORIGIN,
    'sec-fetch-site': 'same-origin',
    'content-type': 'application/json',
  }
  function makeHud() {
    return createHud({ home: makeHome(), platform: 'win32', env: {}, exists: () => false, origin: ORIGIN })
  }

  it('accepts a same-origin JSON POST and changes config', async () => {
    const hud = makeHud()
    const response = await callHudNode(hud, {
      method: 'POST',
      headers: sameOrigin,
      body: JSON.stringify({ config: { title: '测试' } }),
    })
    assert.equal(response.status, 200)
    assert.equal(hud.config.title, '测试')
    assert.equal(response.headers['content-type'], 'application/json; charset=utf-8')
    hud.dispose()
  })

  it('accepts a non-browser client that omits Origin/Sec-Fetch but has the right Host', async () => {
    const hud = makeHud()
    const response = await callHudNode(hud, {
      method: 'POST',
      headers: { host: '127.0.0.1:58123', 'content-type': 'application/json' },
      body: JSON.stringify({ config: { title: 'curl' } }),
    })
    assert.equal(response.status, 200)
    assert.equal(hud.config.title, 'curl')
    hud.dispose()
  })

  it('accepts loopback host aliases such as localhost for the same port', async () => {
    const hud = makeHud()
    const response = await callHudNode(hud, {
      method: 'POST',
      headers: {
        host: 'localhost:58123',
        origin: 'http://localhost:58123',
        'sec-fetch-site': 'same-origin',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ config: { title: 'alias' } }),
    })
    assert.equal(response.status, 200)
    assert.equal(hud.config.title, 'alias')
    hud.dispose()
  })

  it('rejects cross-origin POSTs, null origins and cross-site fetches without changing config', async () => {
    const hud = makeHud()
    const before = hud.config.title
    const body = JSON.stringify({ config: { title: 'pwned' } })
    const cases = [
      [{ ...sameOrigin, origin: 'http://evil.example' }, 403],
      [{ ...sameOrigin, origin: 'null' }, 403],
      [{ ...sameOrigin, 'sec-fetch-site': 'cross-site' }, 403],
      [{ ...sameOrigin, 'sec-fetch-site': 'same-site' }, 403],
    ]
    for (const [headers, expected] of cases) {
      const response = await callHudNode(hud, { method: 'POST', headers, body })
      assert.equal(response.status, expected, JSON.stringify(headers))
      assert.equal(typeof response.json.error, 'string')
    }
    assert.equal(hud.config.title, before)
    assert.deepEqual(hud.status().config.title, before)
    hud.dispose()
  })

  it('rejects a mismatched or rebinding Host even when Origin agrees with it', async () => {
    const hud = makeHud()
    const before = hud.config.title
    const body = JSON.stringify({ config: { title: 'rebind' } })
    const response = await callHudNode(hud, {
      method: 'POST',
      headers: {
        host: 'evil.example:58123',
        origin: 'http://evil.example:58123',
        'sec-fetch-site': 'same-origin',
        'content-type': 'application/json',
      },
      body,
    })
    assert.equal(response.status, 403)
    assert.equal(response.json.error, 'host not allowed')
    assert.equal(hud.config.title, before)

    const get = await callHudNode(hud, { headers: { host: 'evil.example:58123' } })
    assert.equal(get.status, 403)
    hud.dispose()
  })

  it('requires application/json for POST bodies', async () => {
    const hud = makeHud()
    for (const contentType of [undefined, 'text/plain', 'application/x-www-form-urlencoded']) {
      const headers = { ...sameOrigin }
      if (contentType === undefined) delete headers['content-type']
      else headers['content-type'] = contentType
      const response = await callHudNode(hud, {
        method: 'POST',
        headers,
        body: JSON.stringify({ config: { title: 'nope' } }),
      })
      assert.equal(response.status, 415)
    }
    hud.dispose()
  })

  it('accepts a JSON content type with a charset parameter', async () => {
    const hud = makeHud()
    const response = await callHudNode(hud, {
      method: 'POST',
      headers: { ...sameOrigin, 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ config: { title: 'charset' } }),
    })
    assert.equal(response.status, 200)
    hud.dispose()
  })

  it('enforces the body limit for declared and streamed bodies', async () => {
    const hud = makeHud()
    const big = 'x'.repeat(HUD_BODY_LIMIT_BYTES + 1)
    const declared = await callHudNode(hud, {
      method: 'POST',
      headers: { ...sameOrigin, 'content-length': String(HUD_BODY_LIMIT_BYTES + 1) },
      body: '{}',
    })
    assert.equal(declared.status, 413)

    const streamed = await callHudNode(hud, {
      method: 'POST',
      headers: sameOrigin,
      body: big,
      chunkSize: 1024,
    })
    assert.equal(streamed.status, 413)
    assert.equal(hud.config.title, 'OpenFin')
    hud.dispose()
  })

  it('serves same-origin GET/HEAD and rejects missing/wrong Host when an origin is known', async () => {
    const hud = makeHud()
    const ok = await callHudNode(hud, { headers: { host: '127.0.0.1:58123', 'sec-fetch-site': 'none' } })
    assert.equal(ok.status, 200)
    assert.equal(typeof ok.json.config, 'object')

    const wrongPort = await callHudNode(hud, { headers: { host: '127.0.0.1:9999' } })
    assert.equal(wrongPort.status, 403)

    const getOrigin = await callHudNode(hud, {
      headers: { host: '127.0.0.1:58123', origin: 'http://127.0.0.1:58123', 'sec-fetch-site': 'same-origin' },
    })
    assert.equal(getOrigin.status, 200)

    const foreignGet = await callHudNode(hud, {
      headers: { host: '127.0.0.1:58123', origin: 'http://evil.example', 'sec-fetch-site': 'cross-site' },
    })
    assert.equal(foreignGet.status, 403)
    hud.dispose()
  })
})
