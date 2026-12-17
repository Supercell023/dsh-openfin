// OpenFin Arena 启动入口：node server/index.mjs
import { startServer } from './server.mjs';

const port = Number(process.env.ARENA_PORT || process.env.PORT) || 4173;
startServer({ port }).then(({ url }) => {
  console.log(`OpenFin Arena 已启动: ${url}`);
  console.log('按 Ctrl+C 结束。数据保存在 arena/data/ 目录。');
}).catch((error) => {
  console.error('启动失败:', error?.message || error);
  process.exit(1);
});
