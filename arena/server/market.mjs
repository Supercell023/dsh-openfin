// 行情适配层：腾讯实时行情（主）+ 新浪（兜底）；东方财富搜索与历史日K（不复权）。
// 仅使用公开无鉴权接口；失败时向上抛出 UpstreamError，由路由层转为 503 提示。
import { round } from '../core/util.mjs';
import { INDICES, DEFAULT_WATCHLIST, BENCHMARK } from '../content/market-people.mjs';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

export class MarketError extends Error {
  constructor(message, code = 'market_unavailable') {
    super(message);
    this.name = 'MarketError';
    this.code = code;
  }
}

const quoteCache = new Map(); // symbol -> { at, quote }
const barCache = new Map(); // key -> { at, data }
const inflight = new Map();
const QUOTE_TTL = 5_000;
const BAR_TTL = 30 * 60_000;

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function toTencentCode(symbol) {
  const s = String(symbol || '');
  if (/^[01]\.\d{6}$/.test(s)) {
    const [m, code] = s.split('.');
    return (m === '1' ? 'sh' : 'sz') + code;
  }
  if (/^(sh|sz)\d{6}$/.test(s)) return s;
  throw new MarketError(`不支持的标的代码：${symbol}`, 'bad_symbol');
}

export function toSymbolFromTencentCode(tc) {
  const m = /^(sh|sz)(\d{6})$/.exec(tc);
  if (!m) return null;
  return `${m[1] === 'sh' ? 1 : 0}.${m[2]}`;
}

function withTimeout(ms = 12_000) {
  return AbortSignal.timeout(ms);
}

function parseTencentLine(line) {
  const start = line.indexOf('"');
  const end = line.lastIndexOf('"');
  if (start < 0 || end <= start) return null;
  const f = line.slice(start + 1, end).split('~');
  if (f.length < 50) return null;
  const codeName = line.slice(0, start).trim(); // v_sh600519=
  const tc = codeName.replace(/^v_/, '').replace(/=$/, '').trim();
  const symbol = toSymbolFromTencentCode(tc);
  if (!symbol) return null;
  const price = num(f[3]);
  const prevClose = num(f[4]);
  if (price == null || price <= 0) {
    // 停牌等情况：仍返回基本信息，价格用昨收
    if (!prevClose) return null;
    return {
      symbol,
      code: f[2],
      name: f[1],
      price: prevClose,
      prevClose,
      open: num(f[5]) ?? prevClose,
      high: num(f[33]) ?? prevClose,
      low: num(f[34]) ?? prevClose,
      change: 0,
      pct: 0,
      volume: num(f[6]) ?? 0,
      amount: num(f[37]) ?? 0,
      turnover: num(f[38]),
      pe: num(f[39]),
      amplitude: num(f[43]),
      floatMarketCap: num(f[44]),
      totalMarketCap: num(f[45]),
      pb: num(f[46]),
      limitUp: num(f[47]),
      limitDown: num(f[48]),
      volumeRatio: num(f[49]),
      avgPrice: num(f[51]),
      time: f[30] || null,
      quoteAt: new Date().toISOString(),
      source: 'tencent',
      suspended: true,
    };
  }
  return {
    symbol,
    code: f[2],
    name: f[1],
    price,
    prevClose: prevClose ?? price,
    open: num(f[5]) ?? price,
    high: num(f[33]) ?? price,
    low: num(f[34]) ?? price,
    change: num(f[31]) ?? round(price - (prevClose ?? price), 3),
    pct: num(f[32]) ?? 0,
    volume: num(f[6]) ?? 0,
    amount: num(f[37]) ?? 0,
    turnover: num(f[38]),
    pe: num(f[39]),
    amplitude: num(f[43]),
    floatMarketCap: num(f[44]),
    totalMarketCap: num(f[45]),
    pb: num(f[46]),
    limitUp: num(f[47]),
    limitDown: num(f[48]),
    volumeRatio: num(f[49]),
    avgPrice: num(f[51]),
    time: f[30] || null,
    quoteAt: new Date().toISOString(),
    source: 'tencent',
    suspended: false,
  };
}

async function fetchTencent(symbols) {
  const tc = symbols.map(toTencentCode).join(',');
  const res = await fetch(`https://qt.gtimg.cn/q=${tc}`, {
    headers: { 'User-Agent': UA, Referer: 'https://gu.qq.com/' },
    signal: withTimeout(),
  });
  if (!res.ok) throw new MarketError(`腾讯行情返回 HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const text = new TextDecoder('gbk').decode(buf);
  const map = new Map();
  for (const line of text.split(';')) {
    if (!line.trim()) continue;
    const quote = parseTencentLine(line);
    if (quote) map.set(quote.symbol, quote);
  }
  return map;
}

function sinaSymbol(symbol) {
  const tc = toTencentCode(symbol);
  return tc.replace(/^sh/, 'sh').replace(/^sz/, 'sz');
}

async function fetchSina(symbols) {
  const list = symbols.map(sinaSymbol).join(',');
  const res = await fetch(`https://hq.sinajs.cn/list=${list}`, {
    headers: { 'User-Agent': UA, Referer: 'https://finance.sina.com.cn/' },
    signal: withTimeout(),
  });
  if (!res.ok) throw new MarketError(`新浪行情返回 HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const text = new TextDecoder('gbk').decode(buf);
  const map = new Map();
  for (const line of text.split('\n')) {
    const m = /^var hq_str_(sh|sz)(\d{6})="(.*)";?\s*$/.exec(line.trim());
    if (!m) continue;
    const symbol = `${m[1] === 'sh' ? 1 : 0}.${m[2]}`;
    const f = m[3].split(',');
    if (f.length < 32) continue;
    const price = num(f[3]);
    const prevClose = num(f[2]);
    if (!price || !prevClose) continue;
    const change = round(price - prevClose, 3);
    map.set(symbol, {
      symbol,
      code: m[2],
      name: f[0],
      price,
      prevClose,
      open: num(f[1]) ?? price,
      high: num(f[4]) ?? price,
      low: num(f[5]) ?? price,
      change,
      pct: round((change / prevClose) * 100, 2),
      volume: round((num(f[8]) ?? 0) / 100, 0),
      amount: round((num(f[9]) ?? 0) / 10000, 2),
      time: `${f[30]} ${f[31]}`,
      quoteAt: new Date().toISOString(),
      source: 'sina',
      suspended: false,
    });
  }
  return map;
}

/** 批量获取实时行情（最多 40 个），返回 Map<symbol, quote>；缓存 5 秒 */
export async function getQuotes(symbols) {
  const unique = [...new Set((symbols || []).filter((s) => /^[01]\.\d{6}$/.test(String(s))))].slice(0, 40);
  const out = new Map();
  const now = Date.now();
  const missing = [];
  for (const s of unique) {
    const hit = quoteCache.get(s);
    if (hit && now - hit.at < QUOTE_TTL) out.set(s, hit.quote);
    else missing.push(s);
  }
  if (missing.length) {
    const key = `quotes:${missing.join(',')}`;
    if (!inflight.has(key)) {
      const p = (async () => {
        try {
          return await fetchTencent(missing);
        } catch (firstError) {
          try {
            return await fetchSina(missing);
          } catch (secondError) {
            throw new MarketError(
              `实时行情暂时不可用（腾讯：${firstError.message}；新浪：${secondError.message}）`,
              'quote_failed',
            );
          }
        }
      })().finally(() => inflight.delete(key));
      inflight.set(key, p);
    }
    const fetched = await inflight.get(key);
    const at = Date.now();
    for (const s of missing) {
      const q = fetched.get(s);
      if (q) {
        quoteCache.set(s, { at, quote: q });
        out.set(s, q);
      }
    }
  }
  return out;
}

export async function getQuote(symbol) {
  const map = await getQuotes([symbol]);
  return map.get(symbol) || null;
}

/** 搜索 A 股与场内基金（ETF/LOF）；返回 [{id, secid, code, name, market, kind}] */
export async function searchInstruments(query) {
  const q = String(query || '').trim();
  if (!q) return [];
  // 纯代码直接尝试构造
  if (/^\d{6}$/.test(q)) {
    const market = /^[5689]/.test(q) ? 1 : 0;
    const secid = `${market}.${q}`;
    try {
      const quote = await getQuote(secid);
      if (quote) {
        return [
          {
            id: `em:${secid}`,
            secid,
            code: q,
            name: quote.name,
            market: market === 1 ? 'SH' : 'SZ',
            kind: /^(5|1)/.test(q) ? 'fund' : 'stock',
          },
        ];
      }
    } catch {
      /* 继续走搜索 */
    }
  }
  const url = `https://searchapi.eastmoney.com/api/suggest/get?input=${encodeURIComponent(q)}&type=14&token=D43BF722C8E33BDC906FB84D85E326E8&count=20`;
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Referer: 'https://www.eastmoney.com/' },
    signal: withTimeout(),
  });
  if (!res.ok) throw new MarketError(`搜索服务返回 HTTP ${res.status}`, 'search_failed');
  const json = await res.json();
  const rows = json?.QuotationCodeTable?.Data || [];
  const seen = new Set();
  const out = [];
  for (const r of rows) {
    const quoteId = String(r.QuoteID || '');
    const classify = String(r.Classify || '');
    if (classify !== 'AStock' && classify !== 'Fund') continue;
    if (!/^[01]\.\d{6}$/.test(quoteId)) continue;
    if (seen.has(quoteId)) continue;
    seen.add(quoteId);
    const [m, code] = quoteId.split('.');
    out.push({
      id: `em:${quoteId}`,
      secid: quoteId,
      code,
      name: String(r.Name || code),
      market: m === '1' ? 'SH' : 'SZ',
      kind: classify === 'Fund' || /^(5|1)/.test(code) ? 'fund' : 'stock',
    });
    if (out.length >= 10) break;
  }
  return out;
}

function toTencentKlineCode(secid) {
  return toTencentCode(secid);
}

function shiftDay(yyyymmdd, days) {
  const s = String(yyyymmdd);
  const d = new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(4, 6)) - 1, Number(s.slice(6, 8))));
  d.setUTCDate(d.getUTCDate() + days);
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
}

function dashDate(yyyymmdd) {
  const s = String(yyyymmdd);
  return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
}

function rowsToBars(rows) {
  // Tencent 行：[date, open, close, high, low, volume]
  const bars = [];
  let prevClose = null;
  for (const r of rows) {
    if (!Array.isArray(r) || r.length < 6) continue;
    const open = Number(r[1]);
    const close = Number(r[2]);
    const high = Number(r[3]);
    const low = Number(r[4]);
    const volume = Number(r[5]);
    if (![open, close, high, low].every(Number.isFinite)) continue;
    const change = prevClose ? round(close - prevClose, 3) : 0;
    const pct = prevClose ? round((change / prevClose) * 100, 2) : 0;
    bars.push({
      date: r[0],
      open,
      close,
      high,
      low,
      volume: Number.isFinite(volume) ? volume : 0,
      amount: null,
      amplitude: prevClose ? round(((high - low) / prevClose) * 100, 2) : null,
      pct,
      change,
      turnover: null,
    });
    prevClose = close;
  }
  return bars;
}

async function fetchKlineTencent(secid, { beg = '', end = '', lmt = 640 } = {}) {
  const tc = toTencentKlineCode(secid);
  const origBeg = beg ? dashDate(beg) : '';
  const origEnd = end && end !== '20500101' ? dashDate(end) : '';
  const reqBeg = beg ? dashDate(shiftDay(beg, -16)) : '';
  const count = Math.min(640, Math.max(Number(lmt) || 640, 20));
  const url = `https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=${tc},day,${reqBeg},${origEnd},${count},`;
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, Referer: 'https://gu.qq.com/' },
        signal: withTimeout(15_000),
      });
      if (!res.ok) throw new MarketError(`腾讯日K返回 HTTP ${res.status}`);
      const json = await res.json();
      const d = json?.data?.[tc];
      const rows = d?.day || d?.bfqday || d?.qfqday;
      if (!Array.isArray(rows) || !rows.length) throw new MarketError(`没有找到 ${secid} 的历史行情`);
      let bars = rowsToBars(rows);
      if (beg) bars = bars.filter((b) => b.date.replace(/-/g, '') >= beg);
      if (end && end !== '20500101') bars = bars.filter((b) => b.date.replace(/-/g, '') <= end);
      const name = d?.qt?.[tc]?.[1] || secid;
      const code = d?.qt?.[tc]?.[2] || secid.split('.')[1];
      return { symbol: secid, code, name, bars };
    } catch (error) {
      lastError = error;
      await new Promise((r) => setTimeout(r, 300 + attempt * 400));
    }
  }
  throw lastError || new MarketError('历史行情暂时不可用');
}

/** 抓取日K（不复权）：优先腾讯（稳定），失败时回退东方财富。返回 {symbol, code, name, bars:[...]} */
async function fetchKline(secid, opts = {}) {
  try {
    return await fetchKlineTencent(secid, opts);
  } catch (tencentError) {
    try {
      return await fetchKlineEastmoney(secid, opts);
    } catch (eastmoneyError) {
      throw new MarketError(
        `历史行情暂时不可用（${secid}）：${tencentError.message}；${eastmoneyError.message}`,
        'kline_failed',
      );
    }
  }
}

/** 东方财富日K（备用）；返回 {symbol, code, name, bars:[...]} */
async function fetchKlineEastmoney(secid, { beg = '', end = '20500101', lmt = 1000 } = {}) {
  const url =
    `https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=${encodeURIComponent(secid)}` +
    `&klt=101&fqt=0&beg=${beg || '0'}&end=${end}&lmt=${lmt}` +
    '&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61';
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, Referer: 'https://quote.eastmoney.com/' },
        signal: withTimeout(15_000),
      });
      if (!res.ok) throw new MarketError(`日K返回 HTTP ${res.status}`);
      const json = await res.json();
      const data = json?.data;
      if (!data || !Array.isArray(data.klines)) throw new MarketError(`没有找到 ${secid} 的历史行情`);
      const bars = data.klines.map((k) => {
        const p = String(k).split(',');
        return {
          date: p[0],
          open: Number(p[1]),
          close: Number(p[2]),
          high: Number(p[3]),
          low: Number(p[4]),
          volume: Number(p[5]),
          amount: Number(p[6]),
          amplitude: Number(p[7]),
          pct: Number(p[8]),
          change: Number(p[9]),
          turnover: Number(p[10]),
        };
      });
      return { symbol: secid, code: data.code, name: data.name, bars };
    } catch (error) {
      lastError = error;
      await new Promise((r) => setTimeout(r, 350 + attempt * 450));
    }
  }
  throw new MarketError(`历史行情暂时不可用（${secid}）：${lastError?.message || '未知错误'}`, 'kline_failed');
}

function normDate(d) {
  return String(d || '').replace(/-/g, '');
}

/** 带缓存的历史日K；key 为 symbol|beg|end|lmt */
export async function getDailyBars(secid, opts = {}) {
  if (!/^[01]\.\d{6}$/.test(String(secid || ''))) throw new MarketError(`不支持的标的代码：${secid}`, 'bad_symbol');
  const beg = normDate(opts.beg || '');
  const end = normDate(opts.end || '20500101');
  const lmt = Number(opts.lmt || 1000);
  const key = `${secid}|${beg}|${end}|${lmt}`;
  const hit = barCache.get(key);
  const now = Date.now();
  if (hit && now - hit.at < BAR_TTL) return hit.data;
  if (!inflight.has(key)) {
    const p = fetchKline(secid, { beg, end, lmt })
      .then((data) => {
        barCache.set(key, { at: Date.now(), data });
        return data;
      })
      .finally(() => inflight.delete(key));
    inflight.set(key, p);
  }
  return inflight.get(key);
}

/** 市场状态（按上海时间，简化版：仅区分交易日内的开市/休市；不处理法定节假日） */
export function marketStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const date = `${get('year')}-${get('month')}-${get('day')}`;
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const weekday = get('weekday');
  const weekdayNum = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(weekday);
  let label = '已收盘';
  let open = false;
  if (weekdayNum >= 0 && weekdayNum < 5) {
    if (minutes >= 9 * 60 + 15 && minutes < 9 * 60 + 30) label = '集合竞价';
    else if (minutes >= 9 * 60 + 30 && minutes < 11 * 60 + 30) {
      label = '交易中';
      open = true;
    } else if (minutes >= 11 * 60 + 30 && minutes < 13 * 60) label = '午间休市';
    else if (minutes >= 13 * 60 && minutes < 15 * 60) {
      label = '交易中';
      open = true;
    } else label = '已收盘';
  } else {
    label = '周末休市';
  }
  return {
    open,
    label,
    date,
    time: `${get('hour')}:${get('minute')}`,
    // 提示：模拟赛季按真实交易日的收盘价推进；法定节假日由行情时间戳自然体现
    note: '模拟赛季以最新行情的交易日期为准推进，非交易日不产生新的净值记录。',
  };
}

/** 首页/交易页默认行情包 */
export async function getMarketOverview() {
  const symbols = [BENCHMARK.symbol, ...INDICES.map((i) => i.symbol), ...DEFAULT_WATCHLIST.map((w) => w.symbol)];
  const unique = [...new Set(symbols)];
  const quotes = await getQuotes(unique);
  return {
    indices: [BENCHMARK, ...INDICES.filter((i) => i.symbol !== BENCHMARK.symbol)].map((i) => {
      const q = quotes.get(i.symbol) || null;
      return { ...i, quote: q };
    }),
    watchlist: DEFAULT_WATCHLIST.map((w) => ({ ...w, quote: quotes.get(w.symbol) || null })),
    quotes: Object.fromEntries([...quotes.entries()]),
    status: marketStatus(),
  };
}

export { BENCHMARK, DEFAULT_WATCHLIST, INDICES };
