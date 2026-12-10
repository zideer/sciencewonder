#!/usr/bin/env node
/**
 * ScienceWonder · 本地图片生成器
 * 把数据里的每一个图标/封面/肖像渲染成本地 SVG 文件，保证零远程图片依赖。
 * 运行：node scripts/generate-images.mjs
 */

import { mkdirSync, writeFileSync, readFileSync, statSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { topics } from '../src/data/topics.js';
import { experiments } from '../src/data/experiments/index.js';
import { tools } from '../src/data/tools.js';
import { scientists } from '../src/data/scientists.js';
import { principles } from '../src/data/principles.js';
import {
  coverSVG,
  topicCover,
  topicIcon,
  toolArt,
  scientistPortrait,
  illustration,
  character,
  heroArt,
  logoSVG,
} from './lib/art.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public');

const written = [];

function write(rel, content) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
  written.push(rel.split('\\').join('/'));
}

/* ---------------- 品牌与站点图标 ---------------- */

write('assets/images/brand/logo.svg', logoSVG());
write('favicon.svg', logoSVG());
write('assets/images/hero/hero-lab.svg', heroArt());

/* ---------------- 八大专题 ---------------- */

for (const topic of topics) {
  write(`assets/images/topics/${topic.slug}-cover.svg`, topicCover(topic));
  write(`assets/images/topics/${topic.slug}-icon.svg`, topicIcon(topic));
}

/* ---------------- 68 个实验封面 ---------------- */

for (const exp of experiments) {
  write(`assets/images/experiments/${exp.slug}.svg`, coverSVG(exp));
}

/* ---------------- 六大互动工具 ---------------- */

for (const tool of tools) {
  write(`assets/images/tools/${tool.slug}.svg`, toolArt(tool.slug));
}

/* ---------------- 十位科学家肖像 ---------------- */

for (const scientist of scientists) {
  write(`assets/images/scientists/${scientist.slug}.svg`, scientistPortrait(scientist));
}

/* ---------------- 页面插画与原理配图 ---------------- */

const heroIllustrations = [
  'experiments-hero',
  'tools-hero',
  'principles-hero',
  'scientists-hero',
  'challenges-hero',
];

for (const name of heroIllustrations) {
  write(`assets/images/illustrations/${name}.svg`, illustration(name));
}

for (const principle of principles) {
  write(`assets/images/illustrations/principle-${principle.slug}.svg`, illustration(`principle-${principle.slug}`));
}

/* ---------------- 科学伙伴角色 ---------------- */

for (const name of ['kid', 'wonder', 'tube', 'bulb', 'magnet', 'gear']) {
  write(`assets/images/characters/${name}.svg`, character(name));
}

/* ---------------- 自检 ---------------- */

let bytes = 0;
const problems = [];

for (const rel of written) {
  const file = join(OUT, rel);
  const text = readFileSync(file, 'utf8');
  bytes += statSync(file).size;

  const issues = [];
  if (!text.startsWith('<svg')) issues.push('缺少 svg 根元素');
  if (text.includes('undefined')) issues.push('包含 undefined');
  if (text.includes('NaN')) issues.push('包含 NaN');
  if (text.includes('Infinity')) issues.push('包含 Infinity');
  if ((text.match(/<svg\b/g) || []).length !== 1) issues.push('svg 根标签数量异常');
  if ((text.match(/<\/svg>/g) || []).length !== 1) issues.push('svg 结束标签数量异常');
  if (issues.length) problems.push(`${rel}：${issues.join('、')}`);
}

const referenced = [];
for (const exp of experiments) referenced.push([exp.slug, exp.cover]);
for (const topic of topics) {
  referenced.push([topic.slug, `/assets/images/topics/${topic.slug}-cover.svg`]);
  referenced.push([`${topic.slug} 图标`, `/assets/images/topics/${topic.slug}-icon.svg`]);
}
for (const tool of tools) referenced.push([tool.slug, tool.art]);
for (const scientist of scientists) referenced.push([scientist.slug, scientist.portrait]);
for (const principle of principles) {
  referenced.push([principle.slug, `/assets/images/illustrations/principle-${principle.slug}.svg`]);
}

for (const [name, path] of referenced) {
  if (!path.startsWith('/assets/images/')) {
    problems.push(`${name} 的图片路径不是本地路径：${path}`);
    continue;
  }
  if (!existsSync(join(OUT, path))) problems.push(`${name} 引用的图片不存在：${path}`);
}

console.log(`[ScienceWonder] 已生成 ${written.length} 个图片文件，共 ${(bytes / 1024).toFixed(1)} KB`);
console.log(`[ScienceWonder] 覆盖：品牌 1、Hero 1、专题 ${topics.length * 2}、实验 ${experiments.length}、工具 ${tools.length}、科学家 ${scientists.length}、插画 ${heroIllustrations.length + principles.length}、角色 6`);
console.log('[ScienceWonder] 图片目录：public/assets/images/');

if (problems.length) {
  console.error(`[ScienceWonder] 图片自检发现 ${problems.length} 个问题：`);
  problems.forEach((p) => console.error(`  ✗ ${p}`));
  process.exitCode = 1;
} else {
  console.log('[ScienceWonder] 图片自检通过：所有文件为本地 SVG，数据引用的图片全部存在。');
}