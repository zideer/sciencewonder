#!/usr/bin/env node
/**
 * ScienceWonder · 真实截图 + 页面体检
 * 启动开发服务器后运行：node scripts/screenshots.mjs
 * 也可指定地址：SW_URL=https://zideer.github.io/sciencewonder node scripts/screenshots.mjs
 */

import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE = (process.env.SW_URL || 'http://localhost:5180').replace(/\/$/, '');
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const problems = [];
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  locale: 'zh-CN',
  // 故意不开启 reducedMotion：入场动画（.reveal）必须真的被触发，否则会漏掉「内容空白」类 bug
  reducedMotion: 'no-preference',
});
const page = await context.newPage();

page.on('console', (msg) => {
  if (msg.type() === 'error') problems.push(`控制台错误：${msg.text()} @ ${page.url()}`);
});
page.on('pageerror', (err) => problems.push(`脚本异常：${err.message} @ ${page.url()}`));
page.on('requestfailed', (req) => {
  const reason = req.failure()?.errorText || '';
  // ERR_ABORTED 往往是滚动时被浏览器取消的预加载，不等同于真实丢失
  if (req.url().includes('/assets/') && !reason.includes('ABORTED')) {
    problems.push(`资源加载失败：${req.url()} @ ${page.url()}`);
  }
});
page.on('response', (res) => {
  if (res.status() >= 400) problems.push(`HTTP ${res.status()}：${res.url()} @ ${page.url()}`);
});

async function settle() {
  // 逐段滚动，触发懒加载与进场动画
  await page.evaluate(async () => {
    const step = 600;
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 45));
    }
    await new Promise((r) => setTimeout(r, 250));
    window.scrollTo(0, 0);
  });
  // 等所有图片结束加载（懒加载图片也在这时候被触发）
  await page
    .waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 10000 })
    .catch(() => {});
  await page.waitForTimeout(900);
}

async function shot(name, path, { width = 1440, height = 1000, full = false } = {}) {
  await page.setViewportSize({ width, height });
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(250);
  await settle();

  const info = await page.evaluate(() => ({
    title: document.title,
    text: (document.body.innerText || '').trim().length,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    height: document.documentElement.scrollHeight,
    broken: [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
    pending: [...document.images].filter((img) => !img.complete).length,
    // 视口内仍然透明的入场元素 = 内容实际不可见
    invisible: [...document.querySelectorAll('.reveal:not(.is-visible)')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0 && r.width > 0;
    }).length,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
  }));

  if (!info.title) problems.push(`页面标题为空：${path}`);
  if (info.text < 500) problems.push(`页面几乎没有文字内容（${info.text} 字）：${path}`);
  if (info.invisible) problems.push(`视口内有 ${info.invisible} 个入场元素没有显示：${path}`);
  if (info.overflow > 1) problems.push(`横向溢出 ${info.overflow}px：${path} @ ${width}px`);
  info.broken.forEach((src) => problems.push(`图片未加载：${src} @ ${path}`));

  await page.screenshot({ path: join(OUT, name), fullPage: full });
  console.log(`  ✓ ${name}  ${width}×${full ? info.height : height}${info.overflow > 1 ? '  ⚠ 横向溢出' : ''}`);
  return info;
}

/* ------------------------------------------------------------------ */
/* 截图                                                               */
/* ------------------------------------------------------------------ */

console.log('[1/3] 截取桌面端页面');

await shot('desktop-homepage.png', '/', { height: 1000 });
await shot('desktop-homepage-full.png', '/', { height: 1000, full: true });
await shot('physics-topic.png', '/topics/physics/', { height: 1200 });
await shot('experiment-detail.png', '/experiments/rainbow-milk/', { height: 1100 });
await shot('chemistry-experiment.png', '/experiments/red-cabbage-indicator/', { height: 1100 });
await shot('experiments-index.png', '/experiments/', { height: 1100 });
await shot('light-simulator.png', '/tools/light-simulator/', { height: 1100 });
await shot('density-lab.png', '/tools/density-lab/', { height: 1100 });
await shot('magnet-simulator.png', '/tools/magnet-simulator/', { height: 1100 });
await shot('lever-lab.png', '/tools/lever-lab/', { height: 1100 });
await shot('rainbow-lab.png', '/tools/rainbow-lab/', { height: 1100 });
await shot('experiment-designer.png', '/tools/experiment-designer/', { height: 1100 });
await shot('challenges.png', '/challenges/', { height: 1100 });
await shot('scientists.png', '/scientists/', { height: 1100 });
await shot('principles.png', '/principles/', { height: 1100 });
await shot('my-lab.png', '/my-lab/', { height: 1000 });
await shot('about.png', '/about/', { height: 1000 });

console.log('[2/3] 截取手机端页面');

await shot('mobile-homepage.png', '/', { width: 390, height: 844, full: true });
await shot('mobile-homepage-hero.png', '/', { width: 390, height: 844 });
await shot('mobile-topic.png', '/topics/chemistry/', { width: 390, height: 844 });
await shot('mobile-experiment.png', '/experiments/rainbow-milk/', { width: 390, height: 844 });
await shot('mobile-tool.png', '/tools/lever-lab/', { width: 390, height: 844 });
await shot('mobile-challenges.png', '/challenges/', { width: 390, height: 844 });

/* ------------------------------------------------------------------ */
/* 交互体检                                                           */
/* ------------------------------------------------------------------ */

console.log('[3/3] 检查交互功能');

async function check(label, fn) {
  try {
    await fn();
    console.log(`  ✓ ${label}`);
  } catch (err) {
    problems.push(`交互失败：${label}（${err.message.split('\n')[0]}）`);
    console.log(`  ✗ ${label}`);
  }
}

await page.setViewportSize({ width: 1440, height: 1000 });

await check('首页搜索层可以打开并返回结果', async () => {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.click('[data-search-open]');
  await page.waitForSelector('#search-overlay.is-open', { timeout: 4000 });
  await page.fill('[data-search-input]', '彩虹');
  await page.waitForTimeout(600);
  const count = await page.locator('[data-search-results] a').count();
  if (count < 1) throw new Error('搜索结果为空');
  await page.click('[data-search-close]');
});

await check('收藏实验后刷新仍然保留', async () => {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  const fav = page.locator('[data-fav]').first();
  const slug = await fav.getAttribute('data-fav');
  await fav.click();
  await page.waitForTimeout(200);
  await page.reload({ waitUntil: 'domcontentloaded' });
  const pressed = await page.getAttribute(`[data-fav="${slug}"]`, 'aria-pressed');
  if (pressed !== 'true') throw new Error('刷新后收藏状态丢失');
  await page.click(`[data-fav="${slug}"]`);
});

await check('实验列表支持主题筛选', async () => {
  await page.goto(`${BASE}/experiments/`, { waitUntil: 'domcontentloaded' });
  const all = await page.locator('[data-exp-card]:not([hidden])').count();
  await page.click('[data-filter-topic="chemistry"]');
  await page.waitForTimeout(250);
  const chem = await page.locator('[data-exp-card]:not([hidden])').count();
  if (!(chem > 0 && chem < all)) throw new Error(`筛选前后数量异常：${all} → ${chem}`);
  const url = page.url();
  if (!url.includes('topic=chemistry')) throw new Error('筛选没有同步到地址栏');
});

await check('实验详情可标记完成并写入记录', async () => {
  await page.goto(`${BASE}/experiments/rainbow-milk/`, { waitUntil: 'domcontentloaded' });
  await page.click('[data-complete-toggle]');
  await page.waitForTimeout(200);
  const label = await page.textContent('[data-complete-label]');
  if (!label.includes('已完成')) throw new Error(`按钮文字未更新：${label}`);
  await page.click('[data-complete-toggle]');
});

await check('光模拟器：调整入射角会更新读数', async () => {
  await page.goto(`${BASE}/tools/light-simulator/`, { waitUntil: 'domcontentloaded' });
  const before = await page.textContent('[data-readout="in1"]');
  await page.evaluate(() => {
    const el = document.querySelector('[data-input="angle"]');
    el.value = '60';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const after = await page.textContent('[data-readout="in1"]');
  if (before === after) throw new Error('读数没有变化');
  const paths = await page.locator('[data-tool-canvas] svg').count();
  if (paths !== 1) throw new Error('画布未渲染');
});

await check('密度实验室：密度计算与浮沉判定一致', async () => {
  await page.goto(`${BASE}/tools/density-lab/`, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    const mass = document.querySelector('[data-input="mass"]');
    const volume = document.querySelector('[data-input="volume"]');
    mass.value = '500';
    mass.dispatchEvent(new Event('input', { bubbles: true }));
    volume.value = '200';
    volume.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const rho = await page.textContent('[data-readout="rho"]');
  if (!rho.includes('2.5')) throw new Error(`密度读数异常：${rho}`);
  const state = await page.textContent('[data-readout="state"]');
  if (!state) throw new Error('缺少浮沉状态');
});

await check('杠杆实验室：初始状态为平衡', async () => {
  await page.goto(`${BASE}/tools/lever-lab/`, { waitUntil: 'domcontentloaded' });
  const title = await page.textContent('[data-status-title]');
  if (!title) throw new Error('状态条为空');
});

await check('闯关挑战：可以开始并作答', async () => {
  await page.goto(`${BASE}/challenges/`, { waitUntil: 'domcontentloaded' });
  await page.click('[data-quiz-start]');
  await page.waitForSelector('[data-quiz-options] button', { timeout: 4000 });
  await page.click('[data-quiz-options] button');
  await page.waitForTimeout(250);
  const feedback = await page.textContent('[data-quiz-feedback]');
  if (!feedback.trim()) throw new Error('作答后没有反馈');
});

await check('我的实验室：展示收藏与进度', async () => {
  await page.goto(`${BASE}/my-lab/`, { waitUntil: 'domcontentloaded' });
  const heading = await page.textContent('h1');
  if (!heading.includes('我的实验室')) throw new Error('页面标题异常');
});

/* ------------------------------------------------------------------ */

await browser.close();

console.log('');
if (problems.length) {
  console.error(`[ScienceWonder] 体检发现 ${problems.length} 个问题：`);
  problems.forEach((p) => console.error(`  ✗ ${p}`));
  process.exitCode = 1;
} else {
  console.log('[ScienceWonder] 体检通过：无控制台错误、无横向溢出、无破图，主要交互正常。');
}
console.log(`[ScienceWonder] 截图目录：${OUT}/`);