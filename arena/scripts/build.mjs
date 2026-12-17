// 构建前端：esbuild 打包 React -> client/dist/app.js，复制样式与入口 HTML。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SRC = path.join(ROOT, 'client', 'src');
const OUT = path.join(ROOT, 'client', 'dist');

fs.mkdirSync(OUT, { recursive: true });

await build({
  entryPoints: [path.join(SRC, 'main.jsx')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  outfile: path.join(OUT, 'app.js'),
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});

fs.copyFileSync(path.join(SRC, 'styles.css'), path.join(OUT, 'app.css'));
fs.copyFileSync(path.join(ROOT, 'client', 'index.html'), path.join(OUT, 'index.html'));
console.log('构建完成 -> client/dist');
