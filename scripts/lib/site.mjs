/**
 * ScienceWonder · 站点外壳与通用组件
 * 所有页面共享的 <head>、导航、页脚、搜索层与卡片渲染函数。
 */

import { topics } from '../../src/data/topics.js';
import { experiments, experimentBySlug, experimentsByTopic, experimentStats } from '../../src/data/experiments/index.js';
import { tools } from '../../src/data/tools.js';
import { icon } from './icons.mjs';

export const SITE = {
  name: 'ScienceWonder',
  cn: '奇妙科学探索馆',
  slogan: '每一个为什么，都是一次科学探索。',
  sloganEn: 'Ask Why. Explore How. Discover Wonder.',
  origin: 'https://zideer.github.io/sciencewonder/',
  repo: 'https://github.com/zideer/sciencewonder',
  desc:
    '奇妙科学探索馆是面向中国小学 1—6 年级学生的科学探索网站：68 个家庭可做的科学实验、八大科学专题、六大互动模拟器，还有科学原理文章、科学家故事与闯关挑战。',
  heroImage: '/assets/images/hero/hero-lab.svg',
  year: 2026,
};

let BASE = '/';

export function setBase(v) {
  if (!v) return;
  BASE = v.endsWith('/') ? v : v + '/';
}

export function getBase() {
  return BASE;
}

/** 页面内链接：手动拼接 base（Vite 不会改写 a[href]） */
export function url(path = '') {
  return BASE + String(path).replace(/^\/+/, '');
}

/** 公共资源：保持根绝对路径，交给 Vite 在构建时补 base */
export function asset(p) {
  return p;
}

export function absolute(p = '') {
  return SITE.origin + String(p).replace(/^\/+/, '');
}

/* ---------------- 文本工具 ---------------- */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ESC[c]);
}

export function attrs(obj) {
  return Object.entries(obj)
    .filter(([, v]) => v !== false && v != null)
    .map(([k, v]) => (v === true ? k : `${k}="${esc(v)}"`))
    .join(' ');
}

export function topicStyle(topic) {
  return `--tone:${topic.color};--tone-deep:${topic.colorDeep};--tone-soft:${topic.colorSoft}`;
}

export function topicOf(slug) {
  return topics.find((t) => t.slug === slug) || topics[0];
}

/* ---------------- 站点导航数据 ---------------- */

const MAIN_NAV = [
  { label: '首页', href: '', section: 'home' },
  { label: '趣味实验', href: 'experiments/', section: 'experiments' },
  { label: '科学专题', href: 'topics/physics/', section: 'topics', menu: 'topics' },
  { label: '科学工具', href: 'tools/', section: 'tools', menu: 'tools' },
  { label: '科学原理', href: 'principles/', section: 'principles' },
  { label: '科学挑战', href: 'challenges/', section: 'challenges' },
];

const SECONDARY_NAV = [
  { label: '科学家故事馆', href: 'scientists/', icon: 'users' },
  { label: '我的实验室', href: 'my-lab/', icon: 'bookmark' },
  { label: '关于本站', href: 'about/', icon: 'info' },
  { label: '家长与教师指南', href: 'for-parents/', icon: 'shield' },
];

/* ---------------- 头部 ---------------- */

function navPanelTopics() {
  return `<div class="nav-panel" id="nav-topics">
    <p class="nav-panel__title">八大科学探索频道</p>
    <div class="nav-panel__grid">
      ${topics
        .map(
          (t) => `<a class="nav-panel__link" href="${url(`topics/${t.slug}/`)}" style="${topicStyle(t)}">
        <span class="nav-panel__dot">${icon(t.icon, { size: 18 })}</span>
        <span><span class="nav-panel__label">${esc(t.shortName)}</span><span class="nav-panel__hint">${esc(t.navHint)}</span></span>
      </a>`
        )
        .join('\n      ')}
    </div>
  </div>`;
}

function navPanelTools() {
  const rows = tools
    .map(
      (t) => `<a class="nav-panel__link" href="${url(`tools/${t.slug}/`)}" style="--tone-soft:var(--bg-alt);--tone-deep:var(--ink-2)">
        <span class="nav-panel__dot">${icon(t.icon, { size: 18 })}</span>
        <span><span class="nav-panel__label">${esc(t.short)}</span><span class="nav-panel__hint">${esc(t.tags.slice(0, 2).join(' · '))}</span></span>
      </a>`
    )
    .join('\n      ');
  return `<div class="nav-panel" id="nav-tools">
    <p class="nav-panel__title">动手玩科学</p>
    <div class="nav-panel__grid">
      ${rows}
      <a class="nav-panel__link" href="${url('tools/')}" style="--tone-soft:var(--green-soft);--tone-deep:var(--green-deep)">
        <span class="nav-panel__dot">${icon('grid', { size: 18 })}</span>
        <span><span class="nav-panel__label">全部互动工具</span><span class="nav-panel__hint">6 个可操作的模拟器</span></span>
      </a>
    </div>
  </div>`;
}

export function header(section = '') {
  const nav = MAIN_NAV.map((item) => {
    const active = item.section === section;
    if (!item.menu) {
      return `<li><a class="nav-link" href="${url(item.href)}"${active ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    }
        return `<li class="nav-item--menu" data-menu${active ? ' data-current="true"' : ''}>
        <button class="nav-link" type="button" aria-expanded="false" aria-controls="nav-${item.menu}">
          ${item.label}${icon('chevron-down', { size: 12, cls: 'nav-link__caret' })}
        </button>
        ${item.menu === 'topics' ? navPanelTopics() : navPanelTools()}
      </li>`;
  }).join('\n      ');

  return `<div class="topbar">
    <div class="container topbar__inner">
      <span class="topbar__spark" aria-hidden="true">✨</span>
      <span><strong>${esc(SITE.slogan)}</strong> 全站 ${experimentStats.total} 个实验，都可以在家里动手做。</span>
      <a href="${url('for-parents/')}">家长安全指南</a>
    </div>
  </div>
  <header class="site-header" data-site-header>
    <div class="container site-header__inner">
      <a class="brand" href="${url('')}">
        <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="奇妙科学探索馆标志" width="46" height="46">
        <span class="brand__text">
          <span class="brand__name">${esc(SITE.cn)}</span>
          <span class="brand__tag">SCIENCEWONDER</span>
        </span>
      </a>
      <nav class="primary-nav" aria-label="主导航">
        <ul class="primary-nav__list">
          ${nav}
        </ul>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" data-search-open aria-label="搜索实验与文章" aria-haspopup="dialog">
          ${icon('search')}
        </button>
        <a class="icon-btn" href="${url('my-lab/')}" aria-label="我的实验室">
          ${icon('bookmark')}
          <span class="icon-btn__count" data-count-fav data-count="0" aria-hidden="true"></span>
        </a>
        <button class="icon-btn menu-toggle" type="button" data-drawer-open aria-label="打开导航菜单" aria-expanded="false" aria-controls="site-drawer">
          ${icon('menu')}
        </button>
      </div>
    </div>
  </header>`;
}

/* ---------------- 抽屉导航 ---------------- */

export function drawer() {
  return `<div class="drawer" id="site-drawer" aria-hidden="true">
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="网站导航">
      <div class="drawer__head">
        <a class="brand" href="${url('')}">
          <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="" width="40" height="40">
          <span class="brand__text"><span class="brand__name">${esc(SITE.cn)}</span><span class="brand__tag">SCIENCEWONDER</span></span>
        </a>
        <button class="icon-btn" type="button" data-drawer-close aria-label="关闭菜单">${icon('close')}</button>
      </div>
      <div class="drawer__body">
        <p class="drawer__section-title">开始探索</p>
        <a class="drawer__link" href="${url('experiments/')}">趣味实验<span class="badge badge--soft">${experimentStats.total}</span></a>
        <a class="drawer__link" href="${url('principles/')}">科学原理</a>
        <a class="drawer__link" href="${url('tools/')}">互动科学工具</a>
        <a class="drawer__link" href="${url('challenges/')}">科学挑战</a>
        <p class="drawer__section-title">八大专题</p>
        ${topics
          .map(
            (t) => `<a class="drawer__link" href="${url(`topics/${t.slug}/`)}" style="${topicStyle(t)}">
            <span class="nav-panel__dot">${icon(t.icon, { size: 16 })}</span>${esc(t.name)}
          </a>`
          )
          .join('\n        ')}
        <p class="drawer__section-title">更多</p>
        ${SECONDARY_NAV.map(
          (n) => `<a class="drawer__link" href="${url(n.href)}">${icon(n.icon, { size: 16 })}${n.label}</a>`
        ).join('\n        ')}
        <a class="btn btn--primary btn--block drawer__cta" href="${url('my-lab/')}">${icon('bookmark', { size: 18 })} 打开我的实验室</a>
      </div>
    </div>
  </div>`;
}

/* ---------------- 搜索层 ---------------- */

export function searchOverlay() {
  return `<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-label" aria-hidden="true">
    <div class="search-dialog">
      <form class="search-dialog__field" role="search" data-search-form>
        ${icon('search')}
        <label class="visually-hidden" id="search-label" for="search-input">搜索实验、原理文章和科学工具</label>
        <input class="search-dialog__input" id="search-input" type="search" placeholder="搜索实验、原理、工具，例如「密度」「彩虹」「种子」" autocomplete="off" data-search-input>
        <button class="search-dialog__close" type="button" data-search-close>Esc</button>
      </form>
      <div class="search-results" data-search-results>
        <p class="search-hint">热门搜索：<a href="${url('search/?q=密度')}">密度</a> · <a href="${url('search/?q=彩虹')}">彩虹</a> · <a href="${url('search/?q=种子发芽')}">种子发芽</a> · <a href="${url('search/?q=磁铁')}">磁铁</a></p>
      </div>
    </div>
  </div>`;
}

/* ---------------- 页脚 ---------------- */

export function footer() {
  return `<footer class="site-footer">
    <div class="container footer__inner">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="brand" href="${url('')}">
            <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="" width="44" height="44">
            <span class="brand__text"><span class="brand__name">${esc(SITE.cn)}</span><span class="brand__tag">SCIENCEWONDER</span></span>
          </a>
          <p class="footer__intro">${esc(SITE.slogan)}<br>${esc(SITE.sloganEn)}</p>
          <div class="footer__safety">
            <strong>安全第一</strong>
            所有实验都需要在成人知晓和同意下进行；涉及热水、剪刀、玻璃器皿或清洁用品时，必须由成人陪同。网站内容不能替代教师的现场指导。
          </div>
        </div>
        <div class="footer__col">
          <h3>八大科学专题</h3>
          <ul class="footer__links">
            ${topics.map((t) => `<li><a href="${url(`topics/${t.slug}/`)}">${esc(t.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="footer__col">
          <h3>探索与工具</h3>
          <ul class="footer__links">
            <li><a href="${url('experiments/')}">全部实验（${experimentStats.total}）</a></li>
            <li><a href="${url('tools/')}">互动科学工具</a></li>
            <li><a href="${url('principles/')}">科学原理文章</a></li>
            <li><a href="${url('challenges/')}">科学挑战</a></li>
            <li><a href="${url('scientists/')}">科学家故事馆</a></li>
            <li><a href="${url('my-lab/')}">我的实验室</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h3>关于与帮助</h3>
          <ul class="footer__links">
            <li><a href="${url('about/')}">关于本网站</a></li>
            <li><a href="${url('for-parents/')}">家长与教师指南</a></li>
            <li><a href="${url('about/#safety')}">实验安全声明</a></li>
            <li><a href="${url('about/#accuracy')}">科学准确性说明</a></li>
            <li><a href="${SITE.repo}" rel="noopener">GitHub 仓库</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© ${SITE.year} ${esc(SITE.cn)} ScienceWonder · 面向中国小学生的科学探索网站 · 不收集儿童个人信息</p>
        <p class="footer__motto">Ask Why. Explore How. Discover Wonder.</p>
      </div>
    </div>
  </footer>
  <button class="to-top" type="button" data-to-top aria-label="回到页面顶部">${icon('arrow-up', { size: 18 })}</button>`;
}

/* ---------------- 页面骨架 ---------------- */

/**
 * @param {{title:string, description:string, path:string, section?:string,
 *   bodyClass?:string, main:string, scripts?:string[], ogImage?:string,
 *   jsonLd?:object|object[], noindex?:boolean}} o
 */
export function layout(o) {
  const canonical = absolute(o.path || '');
  const ogImage = absolute(o.ogImage || SITE.heroImage);
  const scripts = (o.scripts || []).map((s) => `<script type="module" src="${s}"></script>`).join('\n  ');
  const jsonLd = o.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(o.jsonLd)}</script>`
    : '';
  const robots = o.noindex ? '<meta name="robots" content="noindex">' : '';

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.description)}">
  <link rel="canonical" href="${canonical}">
  ${robots}
  <meta name="theme-color" content="#32a879">
  <meta name="color-scheme" content="light">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE.cn)}">
  <meta property="og:title" content="${esc(o.title)}">
  <meta property="og:description" content="${esc(o.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/images/brand/logo.svg">
  <meta name="sw-base" content="${BASE}">
    <script>document.documentElement.classList.add('js');if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}</script>
  <link rel="stylesheet" href="/src/styles/main.css">
  ${jsonLd}
</head>
<body class="page ${o.bodyClass || ''}">
  <a class="skip-link" href="#main">跳到主要内容</a>
  ${header(o.section)}
  <main class="site-main" id="main">
${o.main}
  </main>
  ${footer()}
  ${drawer()}
  ${searchOverlay()}
  <script type="module" src="/src/main.js"></script>
  ${scripts}
</body>
</html>
`;
}

/* ---------------- 通用组件 ---------------- */

export function breadcrumb(items, tone) {
  const list = items
    .map((it, i) => {
      if (i === items.length - 1) {
        return `<li><span class="breadcrumb__current" aria-current="page">${esc(it.label)}</span></li>`;
      }
      return `<li><a href="${it.href}">${esc(it.label)}</a><span class="breadcrumb__sep" aria-hidden="true">/</span></li>`;
    })
    .join('');
  return `<nav class="breadcrumb" aria-label="面包屑导航"${tone ? ` style="${tone}"` : ''}>
    <ol class="breadcrumb__list">${list}</ol>
  </nav>`;
}

export function sectionHead({ eyebrow, title, desc, aside, id }) {
  return `<div class="section-head">
    <div class="section-head__text">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h2${id ? ` id="${id}"` : ''}>${title}</h2>
      ${desc ? `<p>${desc}</p>` : ''}
    </div>
    ${aside ? `<div class="section-head__aside">${aside}</div>` : ''}
  </div>`;
}

const DIFF_LABEL = { 1: '入门', 2: '进阶', 3: '挑战' };

export function difficulty(level, withLabel = true) {
  const bars = [1, 2, 3]
    .map((i) => `<i${i <= level ? ' class="is-on"' : ''}></i>`)
    .join('');
  return `<span class="difficulty difficulty--${level}" title="难度：${DIFF_LABEL[level]}" aria-label="难度：${DIFF_LABEL[level]}">${bars}${withLabel ? `<span class="visually-hidden">${DIFF_LABEL[level]}</span>` : ''}</span>`;
}

export function safetyBadgeClass(level) {
  if (level === '低风险') return 'badge badge--soft';
  return 'badge badge--outline';
}

export function topicCard(topic, count) {
  return `<a class="topic-card" href="${url(`topics/${topic.slug}/`)}" style="${topicStyle(topic)}">
    <span class="topic-card__index">${topic.index}</span>
    <span class="topic-card__icon"><img src="/assets/images/topics/${topic.slug}-icon.svg" alt="" width="38" height="38" loading="lazy"></span>
    <h3>${esc(topic.name)}</h3>
    <p>${esc(topic.tagline)}</p>
    <div class="topic-card__tags">${topic.concepts
      .slice(0, 3)
      .map((c) => `<span>${esc(c)}</span>`)
      .join('')}</div>
    <div class="topic-card__foot"><span>${count} 个实验 · ${esc(topic.grades)}</span><span>进入 →</span></div>
  </a>`;
}

/**
 * 实验卡片
 * @param {object} exp 聚合后的实验对象
 */
export function expCard(exp, opts = {}) {
  const topic = topicOf(exp.topic);
  const href = url(`experiments/${exp.slug}/`);
  const cover = exp.cover;
  return `<article class="exp-card" data-exp-card data-slug="${exp.slug}" data-topic="${exp.topic}" data-difficulty="${exp.difficulty}" data-grade-min="${exp.gradeMin}" data-grade-max="${exp.gradeMax}" data-search="${esc(`${exp.title} ${exp.subtitle} ${exp.materials.join(' ')}`) }" data-completed="false" style="${topicStyle(topic)}">
    <div class="exp-card__media">
      <a href="${href}" aria-label="打开实验：${esc(exp.title)}">
        <img src="${cover}" alt="${esc(exp.title)}实验封面插画" width="640" height="400" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async">
      </a>
      <div class="exp-card__flags">
        <span class="${safetyBadgeClass(exp.safety.level)}">${esc(exp.safety.level)}</span>
      </div>
      <button class="exp-card__fav" type="button" data-fav="${exp.slug}" aria-pressed="false" aria-label="收藏实验：${esc(exp.title)}">
        ${icon('heart', { size: 17 })}
      </button>
      <span class="exp-card__done">${icon('check', { size: 12 })} 已完成</span>
    </div>
    <div class="exp-card__body">
      <span class="exp-card__topic">${esc(topic.shortName)}</span>
      <h3><a href="${href}">${esc(exp.title)}</a></h3>
      <p class="exp-card__desc">${esc(exp.subtitle)}</p>
      <div class="exp-card__meta">
        <span>${icon('user', { size: 14 })}${esc(exp.gradeLabel)}</span>
        <span>${difficulty(exp.difficulty, false)}${DIFF_LABEL[exp.difficulty]}</span>
        <span>${icon('clock', { size: 14 })}${exp.time}&nbsp;分钟</span>
      </div>
    </div>
  </article>`;
}

export function toolCard(tool) {
  return `<a class="tool-card ${tool.toneClass}" href="${url(`tools/${tool.slug}/`)}">
    <span class="tool-card__num">${tool.num}</span>
    <span class="tool-card__art"><img src="${tool.art}" alt="${esc(tool.title)}示意图" width="320" height="200" loading="lazy"></span>
    <h3>${esc(tool.title)}</h3>
    <p>${esc(tool.desc)}</p>
    <span class="tool-card__foot">${tool.grade[0]}–${tool.grade[1]} 年级 · ${tool.minutes} 分钟 <span>打开工具 →</span></span>
  </a>`;
}

export function list(items, render, { tag = 'ul', cls = '' } = {}) {
  return `<${tag}${cls ? ` class="${cls}"` : ''}>${items.map(render).join('')}</${tag}>`;
}

/** 供客户端脚本读取的轻量索引 */
export function searchIndex() {
  const rows = [];
  for (const t of topics) {
    rows.push({ type: '专题', title: t.name, sub: t.tagline, url: url(`topics/${t.slug}/`), keywords: [t.name, t.shortName, ...t.concepts].join(' ') });
  }
  for (const e of experiments) {
    rows.push({
      type: '实验',
      title: e.title,
      sub: `${topicOf(e.topic).shortName} · ${e.gradeLabel} · ${e.time} 分钟`,
      url: url(`experiments/${e.slug}/`),
      keywords: `${e.title} ${e.subtitle} ${e.searchText}`,
    });
  }
  for (const t of tools) {
    rows.push({ type: '工具', title: t.title, sub: t.tags.join(' · '), url: url(`tools/${t.slug}/`), keywords: `${t.title} ${t.tags.join(' ')}` });
  }
  return rows;
}

export { icon, topics, tools, experiments, experimentBySlug, experimentsByTopic, experimentStats, DIFF_LABEL };