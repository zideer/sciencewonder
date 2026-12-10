#!/usr/bin/env node
/**
 * ScienceWonder · 站内链接与资源检查
 * 用法：npm run build 之后执行 node scripts/check-links.mjs
 * 检查 dist/ 下每个 HTML 页面的内部链接、图片、脚本与样式能否落到真实文件。
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const BASE = (process.env.BASE_PATH || '/sciencewonder/').replace(/\/$/, '') + '/';

if (!existsSync(DIST)) {
  console.error('[check-links] 找不到 dist/，请先运行 npm run build');
  process.exit(1);
}

/** 递归收集 HTML 文件 */
function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) walk(join(dir, entry.name), acc);
    else if (entry.name.endsWith('.html')) acc.push(join(dir, entry.name));
  }
  return acc;
}

const pages = walk(DIST);
const broken = [];
const external = new Set();
const checked = new Set();

/** 把 URL 变成 dist 内的文件系统路径；返回 null 表示外部链接 */
function toFile(url, fromFile) {
  const clean = url.split('#')[0].split('?')[0];
  if (!clean) return null;
  if (/^(https?:|mailto:|tel:|javascript:|data:)/i.test(clean)) {
    external.add(clean);
    return null;
  }
  if (clean.startsWith('//')) return null;

  let abs;
  if (clean.startsWith('/')) {
    if (!clean.startsWith(BASE)) {
      // 站内绝对路径必须带 base，否则 GitHub Pages 子路径下会 404
      broken.push(`${rel(fromFile)} → ${clean}（缺少 ${BASE} 前缀，构建后应被 Vite 补全）`);
      return null;
    }
    abs = join(DIST, clean.slice(BASE.length));
  } else {
    abs = resolve(dirname(fromFile), clean);
  }

  if (existsSync(abs) && statSync(abs).isDirectory()) abs = join(abs, 'index.html');
  return abs;
}

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const attrs = [...html.matchAll(/\s(?:href|src|poster)\s*=\s*"([^"]*)"/gi)].map((m) => m[1]);
  attrs.push(...[...html.matchAll(/srcset\s*=\s*"([^"]*)"/gi)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0])));
  for (const url of attrs) {
    if (!url || url === '#' || url.startsWith('#')) continue;
    const target = toFile(url, file);
    if (!target) continue;
    checked.add(url);
    if (!existsSync(target)) broken.push(`${rel(file)} → ${url}`);
  }
}

/* 常见静态文件（搜索引擎与浏览器会直接请求） */
for (const f of ['robots.txt', 'sitemap.xml', 'favicon.svg', '404.html', 'search-index.json']) {
  if (!existsSync(join(DIST, f))) broken.push(`缺失顶层文件：/${f}`);
}

const pageCount = pages.length;
console.log(`[check-links] 检查了 ${pageCount} 个页面、${checked.size} 个站内链接与资源。`);

if (broken.length) {
  console.error(`[check-links] 发现 ${broken.length} 个问题：`);
  broken.slice(0, 60).forEach((b) => console.error(`  ✗ ${b}`));
  if (broken.length > 60) console.error(`  ……还有 ${broken.length - 60} 个`);
  process.exitCode = 1;
} else {
  console.log('[check-links] 通过：所有站内链接与本地资源都存在。');
}
console.log(`[check-links] 外部链接 ${external.size} 个（仅统计，不校验可达性）。`);

/* 顺带检查图片资产是否都是本地文件 */
const imgDir = join(DIST, 'assets', 'images');
if (existsSync(imgDir)) {
  let n = 0;
  let bytes = 0;
  const walk2 = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk2(p);
      else {
        n += 1;
        bytes += statSync(p).size;
      }
    }
  };
  walk2(imgDir);
  console.log(`[check-links] 本地图片 ${n} 个，共 ${(bytes / 1024).toFixed(1)} KB。`);
}