// 业务错误：带 HTTP 状态码与稳定 code，服务端统一转为 {error, code}。
export class ArenaError extends Error {
  constructor(message, { status = 400, code = 'bad_request' } = {}) {
    super(message);
    this.name = 'ArenaError';
    this.status = status;
    this.code = code;
  }
}

export function badRequest(message, code = 'bad_request') {
  return new ArenaError(message, { status: 400, code });
}

export function notFound(message, code = 'not_found') {
  return new ArenaError(message, { status: 404, code });
}

export function conflict(message, code = 'conflict') {
  return new ArenaError(message, { status: 409, code });
}

export function upstream(message = '行情服务暂时不可用，请稍后再试', code = 'upstream_unavailable') {
  return new ArenaError(message, { status: 503, code });
}
