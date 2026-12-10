/**
 * ScienceWonder · 专题页、原理文章列表与详情
 */

import {
  SITE, esc, url, layout, breadcrumb, sectionHead, expCard, icon,
  topicStyle, topicOf, topics, experimentsByTopic, experimentBySlug, experiments, tools,
} from './site.mjs';
import { principles } from '../../src/data/principles.js';

const TOPIC_TOOLS = {
  physics: ['light-simulator', 'magnet-simulator', 'lever-lab', 'density-lab', 'rainbow-lab'],
  chemistry: ['density-lab', 'experiment-designer'],
  biology: ['experiment-designer'],
  'earth-space': ['experiment-designer'],
  engineering: ['lever-lab', 'experiment-designer'],
  'everyday-science': ['density-lab', 'light-simulator'],
  inventions: ['magnet-simulator', 'light-simulator'],
  'science-thinking': ['experiment-designer'],
};

/* ------------------------------------------------------------------ */
/* 专题首页                                                            */
/* ------------------------------------------------------------------ */

export function buildTopicPage(topic) {
  const list = experimentsByTopic[topic.slug] || [];
  const relatedPrinciples = principles.filter((p) => p.topic === topic.slug);
  const toolSlugs = TOPIC_TOOLS[topic.slug] || ['experiment-designer'];
  const relatedTools = tools.filter((t) => toolSlugs.includes(t.slug));
  const otherTopics = topics.filter((t) => t.slug !== topic.slug);

  const main = `<section class="page-hero" style="${topicStyle(topic)}">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学专题', href: url('experiments/') }, { label: topic.name }], topicStyle(topic))}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <span class="page-hero__icon-badge"><img src="/assets/images/topics/${topic.slug}-icon.svg" alt="" width="42" height="42"></span>
          <p class="eyebrow">专题 ${topic.index} · ${esc(topic.navHint)}</p>
          <h1>${esc(topic.name)}</h1>
          <p class="page-hero__lead">${esc(topic.tagline)}。${esc(topic.summary)}</p>
          <div class="page-hero__meta">
            <span class="badge badge--soft">${esc(topic.grades)}</span>
            <span class="badge badge--outline">${list.length} 个动手实验</span>
            <span class="badge badge--outline">${topic.concepts.length} 个核心概念</span>
            ${relatedPrinciples.length ? `<span class="badge badge--outline">${relatedPrinciples.length} 篇原理文章</span>` : ''}
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/topics/${topic.slug}-cover.svg" alt="${esc(topic.name)}专题插画" width="800" height="600" fetchpriority="high">
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="grid grid--2" style="align-items:start">
        <div class="topic-intro" style="${topicStyle(topic)}">
          <p class="eyebrow">这个专题学什么</p>
          <p>${esc(topic.description)}</p>
        </div>
        <div class="aside-card" style="${topicStyle(topic)}">
          <h3>学完这个专题，你可以……</h3>
          <ul class="topic-outcomes">${topic.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
        </div>
      </div>
      <div style="margin-top:var(--space-6)">
        <h2 style="font-size:var(--text-xl);margin-bottom:var(--space-3)">核心概念地图</h2>
        <div class="concept-cloud">${topic.concepts.map((c) => `<span class="concept-tag">${esc(c)}</span>`).join('')}</div>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Experiments',
        title: `${esc(topic.shortName)}的 ${list.length} 个实验`,
        desc: '按难度从低到高排列。可以先做入门实验，再挑战进阶任务。',
        aside: `<a class="btn btn--ghost btn--small" href="${url('experiments/')}">全部实验</a>`,
      })}
      <div class="grid grid--3">
        ${list.map((e) => expCard(e)).join('\n        ')}
      </div>
    </div>
  </section>

  ${
    relatedPrinciples.length
      ? `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Read',
        title: '读一点更深的原理',
        desc: '实验告诉你「会怎样」，原理文章解释「为什么」。',
        aside: `<a class="link-arrow" href="${url('principles/')}">全部原理文章 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="grid grid--2">
        ${relatedPrinciples
          .map(
            (p) => `<a class="card card--hover" href="${url(`principles/${p.slug}/`)}" style="${topicStyle(topic)}">
          <div class="card__body">
            <span class="badge badge--soft">${p.readingTime} 分钟</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <span class="link-arrow">读这篇文章 ${icon('arrow-right', { size: 14 })}</span>
          </div>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`
      : ''
  }

  ${
    relatedTools.length
      ? `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Play',
        title: '配套互动工具',
        desc: '把实验里的变量「拧一拧」，看看结果会怎么变。',
        aside: `<a class="link-arrow" href="${url('tools/')}">全部工具 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="grid grid--auto-320">
        ${relatedTools
          .map(
            (t) => `<a class="tool-card ${t.toneClass}" href="${url(`tools/${t.slug}/`)}">
          <span class="tool-card__num">${t.num}</span>
          <span class="tool-card__art"><img src="${t.art}" alt="${esc(t.title)}示意图" width="320" height="200" loading="lazy"></span>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.desc)}</p>
          <span class="tool-card__foot">${t.tags.slice(0, 2).join(' · ')}<span>打开工具 →</span></span>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`
      : ''
  }

  <section class="section section--tight">
    <div class="container">
      <h2 style="font-size:var(--text-xl);margin-bottom:var(--space-4)">继续探索其他专题</h2>
      <div class="grid grid--auto-240">
        ${otherTopics
          .map(
            (t) => `<a class="chip" href="${url(`topics/${t.slug}/`)}" style="${topicStyle(t)}">
          ${icon(t.icon, { size: 15 })} ${esc(t.shortName)}
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`;

  return layout({
    title: `${topic.name}：${topic.tagline} · 奇妙科学探索馆`,
    description: `${topic.name}专题，${topic.grades}。${topic.summary} 包含 ${list.length} 个动手实验、${topic.concepts.length} 个核心概念${relatedPrinciples.length ? `与 ${relatedPrinciples.length} 篇深度原理文章` : ''}。`,
    path: `topics/${topic.slug}/`,
    section: 'topics',
    bodyClass: 'page--topic',
    ogImage: `/assets/images/topics/${topic.slug}-cover.svg`,
    main,
    scripts: [],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: topic.name,
      description: topic.summary,
      url: `${SITE.origin}topics/${topic.slug}/`,
      inLanguage: 'zh-CN',
      hasPart: list.map((e) => ({
        '@type': 'LearningResource',
        name: e.title,
        url: `${SITE.origin}experiments/${e.slug}/`,
      })),
    },
  });
}

/* ------------------------------------------------------------------ */
/* 原理文章列表                                                        */
/* ------------------------------------------------------------------ */

export function buildPrinciplesIndex() {
  const groups = topics
    .map((t) => {
      const list = principles.filter((p) => p.topic === t.slug);
      if (!list.length) return '';
      return `<section class="section section--tight" style="${topicStyle(t)}">
        ${sectionHead({
          eyebrow: `${t.index} · ${t.shortName}`,
          title: '原理文章',
          desc: `和${esc(t.name)}有关的深度阅读。`,
          aside: `<a class="link-arrow" href="${url(`topics/${t.slug}/`)}">去专题页 ${icon('arrow-right', { size: 15 })}</a>`,
        })}
        <div class="grid grid--2">
          ${list
            .map(
              (p) => `<a class="card card--hover" href="${url(`principles/${p.slug}/`)}">
            <div class="card__media"><img src="/assets/images/illustrations/principle-${p.slug}.svg" alt="${esc(p.title)}示意图" width="640" height="400" loading="lazy"></div>
            <div class="card__body">
              <span class="badge badge--soft">${esc(t.shortName)}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary)}</p>
              <span class="link-arrow">${p.readingTime} 分钟读完 ${icon('arrow-right', { size: 14 })}</span>
            </div>
          </a>`
            )
            .join('\n          ')}
        </div>
      </section>`;
    })
    .join('\n');

  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学原理' }])}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <p class="eyebrow">Big Ideas</p>
          <h1>科学原理大揭秘</h1>
          <p class="page-hero__lead">为什么天空是蓝的？为什么冰会浮起来？为什么会有四季？这里不满足于「记住答案」，而是把现象背后的机制一层层拆开，也告诉你哪些说法其实是误解。</p>
          <div class="page-hero__meta">
            <span class="badge badge--soft">${principles.length} 篇深度文章</span>
            <span class="badge badge--outline">儿童版 + 进阶版解释</span>
            <span class="badge badge--outline">附常见误区</span>
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/illustrations/principles-hero.svg" alt="原理文章插画：光的三棱镜、行星轨道与叶绿体" width="800" height="600">
        </div>
      </div>
    </div>
  </section>
  <div class="container">
    ${groups}
  </div>`;

  return layout({
    title: `科学原理大揭秘（${principles.length} 篇）· 奇妙科学探索馆`,
    description: '用小学生能懂的语言解释天空为什么是蓝的、冰为什么会浮、四季怎样形成、光合作用如何工作、酸碱如何变化……每篇文章都有儿童版与进阶版解释、常见误区与延伸思考。',
    path: 'principles/',
    section: 'principles',
    bodyClass: 'page--principles',
    main,
  });
}

/* ------------------------------------------------------------------ */
/* 原理文章详情                                                        */
/* ------------------------------------------------------------------ */

export function buildPrinciplePage(p) {
  const topic = topicOf(p.topic);
  const related = (p.relatedExperiments || []).map((s) => experimentBySlug[s]).filter(Boolean);

  const sections = p.sections
    .map(
      (s, i) => `<h2 id="sec-${i + 1}">${esc(s.heading)}</h2>
      ${s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('\n      ')}
      ${s.formula ? `<p class="formula">${esc(s.formula)}</p>` : ''}`
    )
    .join('\n    ');

  const main = `<article style="${topicStyle(topic)}">
    <header class="article-hero">
      <div class="container container-narrow">
        ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学原理', href: url('principles/') }, { label: p.title }], topicStyle(topic))}
        <p class="eyebrow" style="margin-top:var(--space-4)">${esc(topic.shortName)} · 深度阅读</p>
        <h1>${esc(p.title)}</h1>
        <p class="lead">${esc(p.subtitle)}</p>
        <div class="article-hero__meta">
          <span class="badge badge--soft">${icon('clock', { size: 13 })} ${p.readingTime} 分钟</span>
          <span class="badge badge--outline">${esc(topic.name)}</span>
          <span class="badge badge--outline">适读：4—6 年级（低年级可亲子共读）</span>
        </div>
      </div>
    </header>
    <div class="container">
      <div class="detail-layout">
        <div class="detail-main">
          <div class="article-body">
            <p class="lead">${esc(p.summary)}</p>
            ${sections}
            <h2 id="misconceptions">常见误解：这些说法哪里不对</h2>
            <ul class="misconception-list">
              ${p.misconceptions
                .map(
                  (m) => `<li class="misconception"><p class="misconception__myth">${esc(m.myth)}</p><p class="misconception__fact">${esc(m.fact)}</p></li>`
                )
                .join('\n              ')}
            </ul>
            <h2 id="questions">想一想，再去找答案</h2>
            <div class="thinking-list">
              ${p.questions
                .map(
                  (q) => `<details class="thinking-item"><summary>${esc(q)}</summary><div class="thinking-item__answer">先自己写下想法，再去查资料或做实验验证。好的问题往往没有现成的标准答案，重要的是你能找到什么证据。</div></details>`
                )
                .join('\n              ')}
            </div>
          </div>
        </div>
        <aside class="detail-aside">
          <div class="article-toc">
            <h2>本文目录</h2>
            <ol>
              ${p.sections.map((s, i) => `<li><a href="#sec-${i + 1}">${esc(s.heading)}</a></li>`).join('')}
              <li><a href="#misconceptions">常见误解</a></li>
              <li><a href="#questions">想一想</a></li>
            </ol>
          </div>
          ${
            related.length
              ? `<div class="aside-card">
            <h3>动手验证一下</h3>
            <ul class="related-list">
              ${related
                .map(
                  (r) => `<li><a class="related-item" href="${url(`experiments/${r.slug}/`)}">
                <img src="${r.cover}" alt="" width="56" height="44" loading="lazy">
                <span><strong>${esc(r.title)}</strong><span>${r.time} 分钟 · ${esc(r.gradeLabel)}</span></span>
              </a></li>`
                )
                .join('')}
            </ul>
          </div>`
              : ''
          }
          <div class="aside-card aside-card--cta">
            <h3>还有别的问题？</h3>
            <p>把好奇的问题写进实验设计器，试着把它变成一个能验证的实验。</p>
            <a class="btn btn--sun btn--small btn--block" href="${url('tools/experiment-designer/')}">${icon('pencil', { size: 15 })} 设计我的实验</a>
          </div>
        </aside>
      </div>
    </div>
  </article>`;

  return layout({
    title: `${p.title} · 科学原理 · 奇妙科学探索馆`,
    description: `${p.summary}（${p.readingTime} 分钟深度阅读，含常见误区与延伸思考）`,
    path: `principles/${p.slug}/`,
    section: 'principles',
    bodyClass: 'page--article',
    ogImage: `/assets/images/illustrations/principle-${p.slug}.svg`,
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: p.title,
      description: p.summary,
      url: `${SITE.origin}principles/${p.slug}/`,
      inLanguage: 'zh-CN',
      articleSection: topic.name,
      keywords: p.keywords.join(','),
      author: { '@type': 'Organization', name: SITE.cn },
      publisher: { '@type': 'Organization', name: SITE.cn },
    },
  });
}