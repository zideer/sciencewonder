#!/usr/bin/env node
/**
 * ScienceWonder · 静态页面生成器
 * 用法：node scripts/generate-pages.mjs --base=/sciencewonder/
 * 说明：先由数据生成全部 HTML，再由 Vite 处理资源与打包。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, setBase, getBase, topics, experiments, experimentBySlug, experimentsByTopic, experimentStats } from './lib/site.mjs';
import { buildHome } from './lib/pages-home.mjs';
import { buildExperimentsIndex, buildExperimentDetail } from './lib/pages-experiments.mjs';
import { buildTopicPage, buildPrinciplesIndex, buildPrinciplePage } from './lib/pages-topics.mjs';
import { buildToolsIndex, buildToolPage } from './lib/pages-tools.mjs';
import {
  buildChallenges, buildScientistsIndex, buildScientistPage, buildMyLab,
  buildAbout, buildForParents, buildSearchPage, build404,
} from './lib/pages-misc.mjs';
import { principles } from '../src/data/principles.js';
import { scientists } from '../src/data/scientists.js';
import { tools } from '../src/data/tools.js';
import { dailyDiscoveries } from '../src/data/daily.js';
import { topicQuizzes, handsOnChallenges } from '../src/data/challenges.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const baseArg = args.find((a) => a.startsWith('--base='));
const BASE = baseArg ? baseArg.split('=')[1] : '/';

setBase(BASE);

const written = [];
const warnings = [];

function writePage(rel, html) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
  written.push(rel);
}

function writePublic(rel, content) {
  const file = path.join(ROOT, 'public', rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
  written.push(`public/${rel}`);
}

/* ---------------- 1. 主页面 ---------------- */

writePage('index.html', buildHome());
writePage('experiments/index.html', buildExperimentsIndex());
for (const t of topics) writePage(`topics/${t.slug}/index.html`, buildTopicPage(t));
for (const e of experiments) writePage(`experiments/${e.slug}/index.html`, buildExperimentDetail(e));

writePage('principles/index.html', buildPrinciplesIndex());
for (const p of principles) writePage(`principles/${p.slug}/index.html`, buildPrinciplePage(p));

writePage('tools/index.html', buildToolsIndex());
for (const t of tools) writePage(`tools/${t.slug}/index.html`, buildToolPage(t));

writePage('challenges/index.html', buildChallenges());
writePage('scientists/index.html', buildScientistsIndex());
for (const s of scientists) writePage(`scientists/${s.slug}/index.html`, buildScientistPage(s));

writePage('my-lab/index.html', buildMyLab());
writePage('about/index.html', buildAbout());
writePage('for-parents/index.html', buildForParents());
writePage('search/index.html', buildSearchPage());
writePage('404.html', build404());

/* ---------------- 2. 搜索索引 ---------------- */

const index = [];
for (const t of topics) {
  index.push({
    type: '专题',
    title: t.name,
    sub: t.tagline,
    url: `${BASE}topics/${t.slug}/`,
    keywords: [t.name, t.shortName, ...t.concepts].join(' '),
  });
}
for (const e of experiments) {
  index.push({
    type: '实验',
    title: e.title,
    sub: `${e.gradeLabel} · ${e.time} 分钟 · 难度 ${e.difficulty}`,
    url: `${BASE}experiments/${e.slug}/`,
    keywords: `${e.title} ${e.subtitle} ${e.keywords.join(' ')} ${e.materials.join(' ')}`,
  });
}
for (const p of principles) {
  index.push({
    type: '原理',
    title: p.title,
    sub: `${p.readingTime} 分钟深度阅读`,
    url: `${BASE}principles/${p.slug}/`,
    keywords: `${p.title} ${p.keywords.join(' ')}`,
  });
}
for (const t of tools) {
  index.push({
    type: '工具',
    title: t.title,
    sub: t.tags.join(' · '),
    url: `${BASE}tools/${t.slug}/`,
    keywords: `${t.title} ${t.tags.join(' ')}`,
  });
}
for (const s of scientists) {
  index.push({
    type: '科学家',
    title: s.name,
    sub: `${s.fieldLabel} · ${s.lifespan}`,
    url: `${BASE}scientists/${s.slug}/`,
    keywords: `${s.name} ${s.enName} ${s.fieldLabel} ${s.keywords.join(' ')}`,
  });
}
writePublic('search-index.json', JSON.stringify(index));

/* ---------------- 3. robots / sitemap / .nojekyll ---------------- */

writePublic(
  'robots.txt',
  `# ScienceWonder · 奇妙科学探索馆\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}sitemap.xml\n`
);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  '',
  'experiments/',
  'principles/',
  'tools/',
  'challenges/',
  'scientists/',
  'my-lab/',
  'about/',
  'for-parents/',
  ...topics.map((t) => `topics/${t.slug}/`),
  ...experiments.map((e) => `experiments/${e.slug}/`),
  ...principles.map((p) => `principles/${p.slug}/`),
  ...tools.map((t) => `tools/${t.slug}/`),
  ...scientists.map((s) => `scientists/${s.slug}/`),
];
const priority = (u) => {
  if (u === '') return '1.0';
  if (u === 'experiments/') return '0.9';
  if (u.startsWith('experiments/') || u.startsWith('topics/')) return '0.8';
  if (u.startsWith('principles/') || u.startsWith('tools/')) return '0.7';
  return '0.6';
};
writePublic(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url><loc>${SITE.origin}${u}</loc><lastmod>${today}</lastmod><changefreq>${u === '' ? 'weekly' : 'monthly'}</changefreq><priority>${priority(u)}</priority></url>`
  )
  .join('\n')}
</urlset>
`
);
writePublic('.nojekyll', '');

/* ---------------- 4. 数据自检 ---------------- */

const slugs = new Set(experiments.map((e) => e.slug));
for (const e of experiments) {
  for (const r of e.related) if (!slugs.has(r)) warnings.push(`${e.slug} 的 related 指向不存在的实验：${r}`);
  for (const [k, v] of Object.entries(e.safety || {})) {
    if (['adult', 'goggles', 'gloves', 'heat', 'glass', 'gas'].includes(k) && typeof v !== 'boolean') {
      warnings.push(`${e.slug} 的 safety.${k} 不是布尔值`);
    }
  }
  if (!e.thinking?.length) warnings.push(`${e.slug} 缺少思考题`);
  if (!e.misconceptions?.length) warnings.push(`${e.slug} 缺少常见误区`);
}
for (const t of topics) {
  for (const f of t.featured) if (!slugs.has(f)) warnings.push(`专题 ${t.slug} 的 featured 指向不存在的实验：${f}`);
}
for (const p of principles) {
  for (const r of p.relatedExperiments) if (!slugs.has(r)) warnings.push(`原理 ${p.slug} 的 relatedExperiments 指向不存在的实验：${r}`);
}
for (const q of topicQuizzes) {
  q.questions.forEach((item, i) => {
    if (item.options.length !== 4) warnings.push(`${q.slug} 第 ${i + 1} 题选项不是 4 个`);
    if (typeof item.answer !== 'number' || item.answer < 0 || item.answer > 3) warnings.push(`${q.slug} 第 ${i + 1} 题答案下标无效`);
  });
}
for (const c of handsOnChallenges) if (!slugs.has(c.relatedExperiment)) warnings.push(`挑战 ${c.slug} 关联的实验不存在：${c.relatedExperiment}`);
if (experiments.length < 60) warnings.push(`实验数量不足 60：当前 ${experiments.length}`);

/* ---------------- 5. 汇报 ---------------- */

const byTopic = topics.map((t) => `${t.shortName} ${experimentsByTopic[t.slug]?.length || 0}`).join(' · ');
console.log(`[ScienceWonder] base = ${BASE}`);
console.log(`[ScienceWonder] 生成页面 ${written.filter((w) => w.endsWith('.html')).length} 个（含 ${experiments.length} 个实验页、${topics.length} 个专题页、${principles.length} 篇原理、${tools.length} 个工具、${scientists.length} 位科学家）`);
console.log(`[ScienceWonder] 实验分布：${byTopic}`);
console.log(`[ScienceWonder] 实验总数 ${experimentStats.total}，需成人陪同 ${experimentStats.adultCount}，每日发现 ${dailyDiscoveries.length} 条，题库 ${topicQuizzes.reduce((n, q) => n + q.questions.length, 0)} 题`);
console.log(`[ScienceWonder] 额外写出：public/search-index.json、robots.txt、sitemap.xml（${urls.length} 条 URL）`);
if (warnings.length) {
  console.warn(`[ScienceWonder] 数据警告 ${warnings.length} 条：`);
  for (const w of warnings) console.warn('  - ' + w);
} else {
  console.log('[ScienceWonder] 数据自检通过。');
}