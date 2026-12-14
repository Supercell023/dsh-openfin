#!/usr/bin/env node
/**
 * Vendor the OpenFinLens terminal into `lens/`.
 *
 * The plugin reproduces the complete OpenFinLens app by serving the original
 * MIT-licensed static build from `/dsh-openfin/lens/` inside the DSH page, so
 * the feature set does not drift from upstream. This script copies only the
 * runtime files, injects `lens/dsh-embed.js` into index.html, writes
 * `lens/SOURCES.json` provenance, and is deterministic: the same upstream
 * commit produces byte-identical output.
 *
 * Usage:
 *   node scripts/sync-lens.mjs [--lens <path-to-openfinlens-checkout>]
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lensOut = join(root, 'lens')
const args = process.argv.slice(2)
const lensFlag = args.indexOf('--lens')
const source = resolve(
  lensFlag >= 0 && args[lensFlag + 1] ? args[lensFlag + 1] : join(root, '..', 'openfin', 'openfinlens'),
)

/** Runtime files only: no docs, tests, screenshots, android app, api snapshots. */
export const RUNTIME_FILES = [
  'index.html',
  'manifest.webmanifest',
  'css/bundle.css',
  'js/bundle.js',
  'js/bundle-lazy.js',
  'lib/d3-array.min.js',
  'lib/d3-geo.min.js',
  'lib/topojson-client.min.js',
  'lib/lightweight-charts.standalone.production.js',
  'lib/THIRD_PARTY.md',
  'assets/globe/countries-110m.json',
]

export const RUNTIME_DIRS = ['assets/icons', 'data/actors', 'data/events']

const EMBED_TAG = '<!-- DSH embed adapter: theme handshake + readiness report (plugin-owned, not upstream) -->\n<script src="dsh-embed.js"></script>'
const CHARSET_TAG = '<meta charset="UTF-8">'

function fail(message) {
  console.error('sync-lens: ' + message)
  process.exit(1)
}

if (!existsSync(join(source, 'index.html'))) {
  fail(`no OpenFinLens checkout at ${source} — pass --lens <path> or clone 5777-wq/openfinlens there`)
}

let commit = null
try {
  commit = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
} catch {
  fail(`${source} is not a git checkout; provenance needs a commit`)
}

let committedAt = null
try {
  committedAt = execFileSync('git', ['-C', source, 'log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim()
} catch {
  /* SOURCES simply omits it */
}

// Validate the source tree first. Previously the script deleted the vendored
// lens/ directory and only then discovered a missing upstream file, leaving
// the plugin with no terminal at all. Staging also means a copy error leaves
// the last good vendored build untouched.
for (const relativePath of RUNTIME_FILES) {
  if (!existsSync(join(source, relativePath))) fail(`missing runtime file: ${relativePath}`)
}
for (const relativeDir of RUNTIME_DIRS) {
  if (!existsSync(join(source, relativeDir))) fail(`missing runtime directory: ${relativeDir}`)
}

const staging = join(root, `.lens-staging-${process.pid}`)
const backup = join(root, `.lens-backup-${process.pid}`)
const authoredAdapter = join(lensOut, 'dsh-embed.js')
if (!existsSync(authoredAdapter)) fail(`authored adapter missing: ${authoredAdapter}`)
rmSync(staging, { recursive: true, force: true })
mkdirSync(staging, { recursive: true })
cpSync(authoredAdapter, join(staging, 'dsh-embed.js'))

const copied = []
for (const relativePath of RUNTIME_FILES) {
  const from = join(source, relativePath)
  const to = join(staging, relativePath)
  mkdirSync(dirname(to), { recursive: true })
  if (relativePath === 'index.html') {
    const html = readFileSync(from, 'utf8')
    if (!html.includes(CHARSET_TAG)) fail('upstream index.html has no <meta charset="UTF-8"> marker to inject after')
    if (html.includes('src="dsh-embed.js"')) fail('upstream index.html already references dsh-embed.js')
    const injected = html.replace(CHARSET_TAG, `${CHARSET_TAG}\n${EMBED_TAG}`)
    writeFileSync(to, injected, 'utf8')
  } else {
    cpSync(from, to)
  }
  copied.push(relativePath)
}

for (const relativeDir of RUNTIME_DIRS) {
  const from = join(source, relativeDir)
  cpSync(from, join(staging, relativeDir), { recursive: true })
  const walk = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const full = join(directory, entry.name)
      if (entry.isDirectory()) walk(full)
      else copied.push(relative(source, full).split('\\').join('/'))
    }
  }
  walk(from)
}

const website = 'https://5777-wq.github.io/openfinlens/'
const sources = {
  app: 'OpenFinLens',
  repo: 'https://github.com/5777-wq/openfinlens',
  website,
  commit,
  committedAt,
  license: 'MIT',
  licenseFile: 'LICENSES/OpenFinLens.txt',
  vendoredAt: 'lens/',
  adapter: 'lens/dsh-embed.js',
  note: 'Runtime files of the complete terminal, served by the plugin at /dsh-openfin/lens/ and embedded in the DSH page; see NOTICE.md.',
  files: copied.sort(),
}
writeFileSync(join(staging, 'SOURCES.json'), JSON.stringify(sources, null, 2) + '\n', 'utf8')

// Atomic-ish swap: keep the previous tree until the new one is in place, and
// restore it if the swap itself fails.
try {
  rmSync(backup, { recursive: true, force: true })
  if (existsSync(lensOut)) renameSync(lensOut, backup)
  renameSync(staging, lensOut)
  rmSync(backup, { recursive: true, force: true })
} catch (error) {
  if (!existsSync(lensOut) && existsSync(backup)) {
    try {
      renameSync(backup, lensOut)
    } catch {
      /* the backup path is reported below */
    }
  }
  rmSync(staging, { recursive: true, force: true })
  fail(`could not replace lens/: ${error instanceof Error ? error.message : String(error)}`)
}

const bytes = copied.reduce((sum, entry) => {
  try {
    return sum + statSync(join(lensOut, entry)).size
  } catch {
    return sum
  }
}, 0)
const digest = createHash('sha256')
  .update(copied.join('\n'))
  .digest('hex')
  .slice(0, 12)

console.log(`sync-lens: vendored ${copied.length} files (${(bytes / 1024 / 1024).toFixed(2)} MiB) from ${source}`)
console.log(`sync-lens: OpenFinLens @ ${commit.slice(0, 12)}${committedAt ? ' (' + committedAt + ')' : ''}, file-list digest ${digest}`)
