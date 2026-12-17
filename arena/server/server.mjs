// OpenFin Arena 本地服务端：HTTP API + 静态前端。
// 默认只监听 127.0.0.1，无账号体系，数据保存在 data/ 目录下。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHALLENGES, findChallenge } from '../content/challenges.mjs';
import { QUIZ, QUIZ_CATEGORIES } from '../content/quiz.mjs';
import glossary from '../content/glossary.json' with { type: 'json' };
import academyIndex from '../content/academy/index.json' with { type: 'json' };
import {
  challengeView,
  startRun,
  primeLastPrices,
  queueOrder,
  cancelQueuedOrder,
  advanceRun,
  challengeDates,
} from '../core/challenges.mjs';
import {
  getQuotes,
  getQuote,
  searchInstruments,
  getDailyBars,
  getMarketOverview,
  marketStatus,
  DEFAULT_WATCHLIST,
  BENCHMARK,
  MarketError,
} from './market.mjs';
import { BADGES, levelInfo, applyRunResult, badgeList } from '../core/gamification.mjs';
import { paperBuy, paperSell, paperMetrics } from '../core/paper.mjs';
import {
  readProfile,
  writeProfile,
  readRun,
  writeRun,
  removeRun,
  defaultProfile,
} from './store.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_DATA_DIR = path.resolve(HERE, '..', 'data');
const DEFAULT_CLIENT_DIR = path.resolve(HERE, '..', 'client', 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function shanghaiToday(now = Date.now()) {
  return new Date(now + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(text);
}

function readBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error('请求体过大'), { status: 413, code: 'body_too_large' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('请求体不是合法 JSON'), { status: 400, code: 'bad_json' }));
      }
    });
    req.on('error', reject);
  });
}

function metaOf(challenge) {
  return {
    id: challenge.id,
    title: challenge.title,
    subtitle: challenge.subtitle,
    era: challenge.era,
    difficulty: challenge.difficulty,
    days: challenge.days,
    startDate: challenge.startDate,
    endDate: challenge.endDate,
    initialCash: challenge.initialCash,
    xpReward: challenge.xpReward,
    tags: challenge.tags,
    symbols: challenge.symbols,
    benchmark: challenge.benchmark,
    intro: challenge.intro,
    prompt: challenge.prompt,
    lesson: challenge.lesson,
    outcome: challenge.outcome,
    targets: challenge.targets,
    twoStarLabel: challenge.twoStarLabel,
    threeStarLabel: challenge.threeStarLabel,
  };
}

function benchmarkSymbolOf(challenge) {
  return challenge.benchmark?.symbol || BENCHMARK.symbol;
}

export function createApp({ dataDir = DEFAULT_DATA_DIR, clientDir = DEFAULT_CLIENT_DIR, now = () => Date.now() } = {}) {
  const profileFile = path.join(dataDir, 'state.json');
  const runsDir = path.join(dataDir, 'runs');
  const runFile = (id) => path.join(runsDir, `${id}.json`);
  const klineCache = new Map();
  const KLINE_TTL = 30 * 60 * 1000;

  let profile = readProfile(profileFile);
  function saveProfile() {
    writeProfile(profileFile, profile);
  }

  async function barsForChallenge(challenge) {
    const syms = [...challenge.symbols.map((s) => s.symbol), benchmarkSymbolOf(challenge)];
    const out = new Map();
    await Promise.all(
      syms.map(async (symbol) => {
        const key = `${symbol}|${challenge.startDate}|${challenge.endDate}`;
        const hit = klineCache.get(key);
        if (hit && now() - hit.at < KLINE_TTL) {
          out.set(symbol, hit.bars);
          return;
        }
        const data = await getDailyBars(symbol, { beg: challenge.startDate, end: challenge.endDate, lmt: 640 });
        klineCache.set(key, { at: now(), bars: data.bars });
        out.set(symbol, data.bars);
      }),
    );
    return out;
  }

  async function loadView(challenge, run) {
    const bars = await barsForChallenge(challenge);
    const benchmark = bars.get(benchmarkSymbolOf(challenge)) || [];
    return challengeView(challenge, run, { bars, benchmark, career: profile });
  }

  function settleRun(challenge, run) {
    if (!run || run.status !== 'finished' || run.rewarded || !run.summary) return null;
    const firstClear = !profile.runs?.[challenge.id]?.best;
    const result = applyRunResult(profile, challenge, run.summary, { firstClear, today: shanghaiToday(now()) });
    profile.stats.trades = (profile.stats.trades || 0) + (run.summary.trades || 0);
    run.rewarded = true;
    writeRun(runFile(challenge.id), run);
    saveProfile();
    return result;
  }

  function challengeList() {
    return CHALLENGES.map((ch) => {
      const run = readRun(runFile(ch.id), ch.id);
      const rec = profile.runs?.[ch.id] || null;
      let active = null;
      if (run && run.status === 'active') {
        const lastEq = run.equityHistory[run.equityHistory.length - 1];
        active = {
          step: run.step,
          totalDays: ch.days,
          startedAt: run.startedAt,
          returnPct: round2(((lastEq?.equity ?? run.initialCash) - run.initialCash) / run.initialCash * 100),
          currentDate: lastEq?.date || ch.startDate,
        };
      }
      return { ...metaOf(ch), best: rec?.best || null, plays: rec?.plays || 0, last: rec?.last || null, active };
    });
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function publicQuiz() {
    return {
      categories: QUIZ_CATEGORIES,
      total: QUIZ.length,
      best: profile.quiz?.best || 0,
      questions: QUIZ.map((q) => ({ id: q.id, cat: q.cat, difficulty: q.difficulty, q: q.q, options: q.options })),
    };
  }

  async function paperView() {
    const watchSymbols = profile.paper?.watch?.length ? profile.paper.watch : DEFAULT_WATCHLIST.map((w) => w.symbol);
    const symbols = [...new Set([...watchSymbols, ...profile.paper.positions.map((p) => p.symbol)])];
    let quotes = {};
    try {
      const map = await getQuotes(symbols);
      quotes = Object.fromEntries(map);
    } catch { /* 行情失败时仍返回持仓（按成本价） */ }
    const names = Object.fromEntries(watchSymbols.map((s) => [s, quotes[s]?.name || s]));
    return {
      metrics: paperMetrics(profile.paper, quotes),
      quotes,
      watch: watchSymbols.map((s) => s).filter(Boolean),
      watchNames: names,
      trades: (profile.paper.trades || []).slice(-40).reverse(),
      status: marketStatus(now()),
      initialCash: profile.paper.initialCash,
    };
  }

  async function handle(req, res) {
    const url = new URL(req.url, 'http://127.0.0.1');
    const pathname = url.pathname;
    const method = req.method || 'GET';

    if (pathname.startsWith('/api/')) {
      try {
        // ---------- 基础 ----------
        if (method === 'GET' && pathname === '/api/health') {
          return sendJson(res, 200, { ok: true, name: 'OpenFin Arena', version: '1.0.0', time: new Date(now()).toISOString() });
        }
        if (method === 'GET' && pathname === '/api/meta') {
          return sendJson(res, 200, { status: marketStatus(now()), badges: BADGES, benchmark: BENCHMARK });
        }
        if (method === 'GET' && pathname === '/api/market/overview') {
          return sendJson(res, 200, await getMarketOverview());
        }
        if (method === 'GET' && pathname === '/api/market/search') {
          const q = (url.searchParams.get('q') || '').trim();
          if (!q) return sendJson(res, 200, { items: [] });
          return sendJson(res, 200, { items: await searchInstruments(q) });
        }
        if (method === 'GET' && pathname === '/api/market/quotes') {
          const symbols = (url.searchParams.get('symbols') || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 40);
          const map = symbols.length ? await getQuotes(symbols) : new Map();
          return sendJson(res, 200, { quotes: Object.fromEntries(map) });
        }
        if (method === 'GET' && pathname === '/api/market/bars') {
          const symbol = url.searchParams.get('symbol') || '';
          const beg = url.searchParams.get('beg') || '';
          const end = url.searchParams.get('end') || '';
          const lmt = Number(url.searchParams.get('lmt')) || 120;
          if (!/^[01]\.\d{6}$/.test(symbol)) return sendJson(res, 400, { error: '无效的标的代码', code: 'bad_symbol' });
          const data = await getDailyBars(symbol, { beg, end, lmt });
          return sendJson(res, 200, data);
        }
        if (method === 'GET' && pathname === '/api/content/glossary') {
          return sendJson(res, 200, glossary);
        }
        if (method === 'GET' && pathname === '/api/content/academy') {
          return sendJson(res, 200, academyIndex);
        }
        if (method === 'GET' && pathname.startsWith('/api/content/academy/')) {
          const id = decodeURIComponent(pathname.slice('/api/content/academy/'.length));
          if (!/^[a-z0-9-]+$/i.test(id)) return sendJson(res, 400, { error: '无效的文章 id', code: 'bad_id' });
          const file = path.join(HERE, '..', 'content', 'academy', `${id}.json`);
          if (!fs.existsSync(file)) return sendJson(res, 404, { error: '文章不存在', code: 'not_found' });
          return sendJson(res, 200, JSON.parse(fs.readFileSync(file, 'utf8')));
        }

        // ---------- 档案 ----------
        if (method === 'GET' && pathname === '/api/profile') {
          return sendJson(res, 200, {
            profile,
            level: levelInfo(profile.xp),
            badges: badgeList(profile),
            challenges: challengeList(),
            mistakes: profile.mistakes,
            settings: profile.settings,
            quiz: profile.quiz,
            paperSummary: paperMetrics(profile.paper, {}),
          });
        }
        if (method === 'PATCH' && pathname === '/api/profile') {
          const body = await readBody(req);
          if (typeof body.name === 'string' && body.name.trim()) profile.name = body.name.trim().slice(0, 24);
          if (body.settings && typeof body.settings === 'object') {
            for (const k of ['stopLossPct', 'takeProfitPct', 'maxSinglePositionPct']) {
              const v = Number(body.settings[k]);
              if (Number.isFinite(v) && v > 0 && v <= 100) profile.settings[k] = v;
            }
          }
          saveProfile();
          return sendJson(res, 200, { profile, level: levelInfo(profile.xp), badges: badgeList(profile) });
        }
        if (method === 'POST' && pathname === '/api/profile/reset') {
          const body = await readBody(req);
          if (body.confirm !== true) return sendJson(res, 400, { error: '需要 confirm: true 才能重置', code: 'confirm_required' });
          profile = defaultProfile();
          for (const ch of CHALLENGES) removeRun(runFile(ch.id));
          saveProfile();
          return sendJson(res, 200, { ok: true, profile, level: levelInfo(profile.xp), badges: badgeList(profile) });
        }

        // ---------- 挑战 ----------
        if (method === 'GET' && pathname === '/api/challenges') {
          return sendJson(res, 200, { challenges: challengeList() });
        }
        const chMatch = pathname.match(/^\/api\/challenges\/([a-z0-9]+)(?:\/(start|order|cancel|advance|reset))?$/);
        if (chMatch) {
          const challenge = findChallenge(chMatch[1]);
          if (!challenge) return sendJson(res, 404, { error: '挑战不存在', code: 'not_found' });
          const action = chMatch[2] || null;

          if (method === 'GET' && !action) {
            const run = readRun(runFile(challenge.id), challenge.id);
            const view = await loadView(challenge, run);
            if (run?.status === 'finished' && !run.rewarded) {
              const reward = settleRun(challenge, run);
              return sendJson(res, 200, { ...view, reward });
            }
            return sendJson(res, 200, view);
          }

          if (method === 'POST' && action === 'start') {
            const bars = await barsForChallenge(challenge);
            const benchmark = bars.get(benchmarkSymbolOf(challenge)) || [];
            const run = startRun(challenge, { benchmark, now: now() });
            primeLastPrices(run, challenge, bars, benchmark);
            writeRun(runFile(challenge.id), run);
            return sendJson(res, 200, await loadView(challenge, run));
          }

          if (method === 'POST' && action === 'order') {
            const run = readRun(runFile(challenge.id), challenge.id);
            if (!run) return sendJson(res, 404, { error: '还没有开始挑战', code: 'no_run' });
            const body = await readBody(req);
            queueOrder(run, challenge, { symbol: body.symbol, side: body.side, type: body.type, qty: body.qty, price: body.price }, now());
            writeRun(runFile(challenge.id), run);
            return sendJson(res, 200, await loadView(challenge, run));
          }

          if (method === 'POST' && action === 'cancel') {
            const run = readRun(runFile(challenge.id), challenge.id);
            if (!run) return sendJson(res, 404, { error: '还没有开始挑战', code: 'no_run' });
            const body = await readBody(req);
            cancelQueuedOrder(run, body.orderId);
            writeRun(runFile(challenge.id), run);
            return sendJson(res, 200, await loadView(challenge, run));
          }

          if (method === 'POST' && action === 'advance') {
            const run = readRun(runFile(challenge.id), challenge.id);
            if (!run) return sendJson(res, 404, { error: '还没有开始挑战', code: 'no_run' });
            const bars = await barsForChallenge(challenge);
            const benchmark = bars.get(benchmarkSymbolOf(challenge)) || [];
            const result = advanceRun(challenge, run, { bars, benchmark, now: now() });
            writeRun(runFile(challenge.id), run);
            let reward = null;
            if (run.status === 'finished' && !run.rewarded) {
              reward = settleRun(challenge, run);
            }
            const view = await loadView(challenge, run);
            return sendJson(res, 200, { ...view, events: result.events, reveal: result.reveal, finished: result.finished, reward });
          }

          if (method === 'POST' && action === 'reset') {
            removeRun(runFile(challenge.id));
            const view = await loadView(challenge, null);
            return sendJson(res, 200, view);
          }
        }

        // ---------- 自由模拟盘 ----------
        if (method === 'GET' && pathname === '/api/paper') {
          return sendJson(res, 200, await paperView());
        }
        if (method === 'POST' && pathname === '/api/paper/order') {
          const body = await readBody(req);
          const symbol = String(body.symbol || '');
          if (!/^[01]\.\d{6}$/.test(symbol)) return sendJson(res, 400, { error: '无效的标的代码', code: 'bad_symbol' });
          const quote = await getQuote(symbol);
          if (!quote) return sendJson(res, 404, { error: '找不到该标的的实时行情', code: 'no_quote' });
          const side = body.side === 'sell' ? 'sell' : 'buy';
          const qty = Number(body.qty);
          if (side === 'sell' && body.reason !== 'stop' && body.reason !== 'take_profit') {
            // 自由卖出：继续使用市价，reason 仅用于徽章/统计
          }
          const trade = side === 'buy'
            ? paperBuy(profile.paper, { quote, qty, now: now() })
            : paperSell(profile.paper, { quote, qty, now: now() });
          if (side === 'buy' && quote.pct >= 5) profile.mistakes.chased = (profile.mistakes.chased || 0) + 1;
          if (side === 'sell' && body.reason === 'stop') profile.stats.stopLossUsed = true;
          profile.stats.paperTrades = profile.paper.trades.length;
          if (side === 'buy') profile.stats.noLossRun = profile.stats.noLossRun || false;
          const newly = [];
          for (const b of BADGES) {
            if (profile.badges?.[b.id]) continue;
            const ok =
              (b.id === 'paper_first' && profile.stats.paperTrades >= 1) ||
              (b.id === 'stop_loss' && profile.stats.stopLossUsed) ||
              (b.id === 'first_trade' && profile.stats.paperTrades >= 1);
            if (ok) {
              profile.badges = profile.badges || {};
              profile.badges[b.id] = new Date(now()).toISOString();
              newly.push(b);
            }
          }
          saveProfile();
          return sendJson(res, 200, { trade, newlyUnlocked: newly, ...(await paperView()) });
        }
        if (method === 'POST' && pathname === '/api/paper/watch') {
          const body = await readBody(req);
          const list = Array.isArray(profile.paper.watch) && profile.paper.watch.length ? [...profile.paper.watch] : DEFAULT_WATCHLIST.map((w) => w.symbol);
          const symbol = String(body.symbol || '');
          if (body.action === 'add' && /^[01]\.\d{6}$/.test(symbol) && !list.includes(symbol) && list.length < 12) {
            list.push(symbol);
          } else if (body.action === 'remove') {
            const idx = list.indexOf(symbol);
            if (idx >= 0) list.splice(idx, 1);
          }
          profile.paper.watch = list;
          saveProfile();
          return sendJson(res, 200, await paperView());
        }
        if (method === 'POST' && pathname === '/api/paper/reset') {
          const body = await readBody(req);
          if (body.confirm !== true) return sendJson(res, 400, { error: '需要 confirm: true 才能重置模拟盘', code: 'confirm_required' });
          profile.paper = { initialCash: 1_000_000, cash: 1_000_000, positions: [], trades: [], realizedPnl: 0, feePaid: 0 };
          profile.stats.paperTrades = 0;
          saveProfile();
          return sendJson(res, 200, await paperView());
        }

        // ---------- 投资人测验 ----------
        if (method === 'GET' && pathname === '/api/quiz') {
          return sendJson(res, 200, publicQuiz());
        }
        if (method === 'POST' && pathname === '/api/quiz/submit') {
          const body = await readBody(req);
          const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};
          let score = 0;
          const details = QUIZ.map((q) => {
            const given = Number(answers[q.id]);
            const correct = given === q.answer;
            if (correct) score += 1;
            return { id: q.id, given: Number.isFinite(given) ? given : null, correct, answer: q.answer, explain: q.explain };
          });
          profile.quiz.attempts = (profile.quiz.attempts || 0) + 1;
          profile.quiz.best = Math.max(profile.quiz.best || 0, score);
          profile.quiz.total = QUIZ.length;
          const xpGained = score * 5;
          profile.xp = (profile.xp || 0) + xpGained;
          profile.level = levelInfo(profile.xp).level;
          const newly = [];
          if (score >= 8 && !profile.stats.quizMaster) {
            profile.stats.quizMaster = true;
            profile.badges = profile.badges || {};
            if (!profile.badges.quiz_master) {
              profile.badges.quiz_master = new Date(now()).toISOString();
              const badge = BADGES.find((b) => b.id === 'quiz_master');
              if (badge) newly.push(badge);
            }
          }
          saveProfile();
          return sendJson(res, 200, {
            score,
            total: QUIZ.length,
            xpGained,
            best: profile.quiz.best,
            details,
            newlyUnlocked: newly,
            level: levelInfo(profile.xp),
          });
        }

        return sendJson(res, 404, { error: '接口不存在', code: 'not_found' });
      } catch (error) {
        const status = error?.statusCode || error?.status || (error instanceof MarketError ? 502 : 500);
        const code = error?.code || 'internal_error';
        if (!error?.status && !(error instanceof MarketError)) console.error('[arena]', method, pathname, error);
        return sendJson(res, status, { error: error?.message || '服务器内部错误', code });
      }
    }

    // ---------- 静态文件 ----------
    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Method Not Allowed');
    }
    const clientRoot = path.resolve(clientDir);
    const indexFile = path.join(clientRoot, 'index.html');
    if (!fs.existsSync(indexFile)) {
      res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end('<h1>OpenFin Arena</h1><p>前端尚未构建，请运行 <code>npm run build</code>。</p>');
    }
    let rel;
    try {
      rel = decodeURIComponent(pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Bad Request');
    }
    if (rel.includes('\0')) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    if (rel === '/') rel = '/index.html';
    const file = path.resolve(clientRoot, '.' + (rel.startsWith('/') ? rel : '/' + rel));
    if (file !== clientRoot && !file.startsWith(clientRoot + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Forbidden');
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff',
    });
    // Read synchronously and end the response here: both the standalone server
    // and the plugin's prefix adapter then return with the full body written
    // (no dangling stream that a test or a host-level await could outlive).
    res.end(fs.readFileSync(file));
    return undefined;
  }

  return { handle, profileFile, runFile, getProfile: () => profile };
}

export function startServer({ port = Number(process.env.PORT) || 4173, host = process.env.HOST || '127.0.0.1', dataDir, clientDir } = {}) {
  const app = createApp({ dataDir, clientDir });
  const server = http.createServer((req, res) => {
    app.handle(req, res).catch((error) => {
      console.error('[arena] unhandled', error);
      if (!res.headersSent) sendJson(res, 500, { error: '服务器内部错误', code: 'internal_error' });
      else res.end();
    });
  });
  return new Promise((resolve) => {
    server.listen(port, host, () => {
      const address = server.address();
      const actualPort = typeof address === 'object' && address ? address.port : port;
      resolve({ server, port: actualPort, url: `http://${host === '0.0.0.0' ? '127.0.0.1' : host}:${actualPort}` });
    });
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.ARENA_PORT || process.env.PORT) || 4173;
  startServer({ port }).then(({ url }) => {
    console.log(`OpenFin Arena 已启动: ${url}`);
    console.log(`数据目录: ${process.env.ARENA_DATA_DIR || DEFAULT_DATA_DIR}`);
  }).catch((error) => {
    console.error('启动失败:', error.message);
    process.exit(1);
  });
}

export { challengeDates, metaOf };
