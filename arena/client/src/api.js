// 前端 API 封装：统一处理错误与 JSON。
// 相对路径：独立运行（页面在 /）解析为 /api，嵌入插件（页面在
// /dsh-openfin/arena/）解析为 /dsh-openfin/arena/api，同一份构建两处可用。
const BASE = './api';

export class ApiError extends Error {
  constructor(message, { code = 'error', status = 0 } = {}) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    throw new ApiError('无法连接本地服务，请确认 OpenFin Arena 正在运行', { code: 'network' });
  }
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (!res.ok) {
    throw new ApiError(data?.error || `请求失败（HTTP ${res.status}）`, { code: data?.code || 'http_error', status: res.status });
  }
  return data;
}

export const api = {
  health: () => request('/health'),
  meta: () => request('/meta'),
  overview: () => request('/market/overview'),
  search: (q) => request(`/market/search?q=${encodeURIComponent(q)}`),
  quotes: (symbols) => request(`/market/quotes?symbols=${encodeURIComponent(symbols.join(','))}`),
  bars: (symbol, { beg, end, lmt } = {}) => {
    const p = new URLSearchParams({ symbol });
    if (beg) p.set('beg', beg);
    if (end) p.set('end', end);
    if (lmt) p.set('lmt', String(lmt));
    return request(`/market/bars?${p.toString()}`);
  },
  profile: () => request('/profile'),
  patchProfile: (body) => request('/profile', { method: 'PATCH', body }),
  resetProfile: () => request('/profile/reset', { method: 'POST', body: { confirm: true } }),
  challenges: () => request('/challenges'),
  challenge: (id) => request(`/challenges/${id}`),
  startChallenge: (id) => request(`/challenges/${id}/start`, { method: 'POST', body: {} }),
  order: (id, payload) => request(`/challenges/${id}/order`, { method: 'POST', body: payload }),
  cancelOrder: (id, orderId) => request(`/challenges/${id}/cancel`, { method: 'POST', body: { orderId } }),
  advance: (id) => request(`/challenges/${id}/advance`, { method: 'POST', body: {} }),
  resetChallenge: (id) => request(`/challenges/${id}/reset`, { method: 'POST', body: {} }),
  paper: () => request('/paper'),
  paperOrder: (payload) => request('/paper/order', { method: 'POST', body: payload }),
  paperWatch: (action, symbol) => request('/paper/watch', { method: 'POST', body: { action, symbol } }),
  paperReset: () => request('/paper/reset', { method: 'POST', body: { confirm: true } }),
  quiz: () => request('/quiz'),
  submitQuiz: (answers) => request('/quiz/submit', { method: 'POST', body: { answers } }),
  glossary: () => request('/content/glossary'),
  academy: () => request('/content/academy'),
  article: (id) => request(`/content/academy/${encodeURIComponent(id)}`),
};
