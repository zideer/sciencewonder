/**
 * ScienceWonder · 首页
 */

import {
  SITE, esc, url, layout, topicCard, expCard, sectionHead, difficulty, icon,
  topicStyle, topics, experiments, experimentsByTopic, experimentStats, experimentBySlug, topicOf,
} from './site.mjs';
import { principles } from '../../src/data/principles.js';
import { scientists } from '../../src/data/scientists.js';
import { handsOnChallenges } from '../../src/data/challenges.js';
import { dailyDiscoveries, dailyIndex } from '../../src/data/daily.js';

function heroSection(todayExp) {
  return `<section class="hero">
    <div class="container hero__grid">
      <div class="hero__content reveal">
        <span class="hero__badge">
          <span class="hero__badge-icon" aria-hidden="true">🔬</span>
          小学 1—6 年级 · <b>${experimentStats.total} 个可动手实验</b>
        </span>
        <h1>每一个为什么，<br>都是一次<span class="hl"><span class="hl-word">科学探索！</span></span></h1>
        <p class="hero__sub">从一个小小实验开始，发现物理、化学、自然和宇宙的奇妙秘密。先观察，再提问，然后用证据找到答案。</p>
        <div class="hero__actions">
          <a class="btn btn--primary btn--large" href="${url('experiments/')}">开始科学探索 ${icon('arrow-right', { size: 18 })}</a>
          <a class="btn btn--ghost btn--large" href="${url(`experiments/${todayExp.slug}/`)}">${icon('play', { size: 16 })} 发现今日实验</a>
        </div>
        <div class="hero__facts">
          <div class="hero__fact"><strong>${experimentStats.total}</strong><span>动手实验</span></div>
          <div class="hero__fact"><strong>8</strong><span>科学专题</span></div>
          <div class="hero__fact"><strong>6</strong><span>互动模拟器</span></div>
          <div class="hero__fact"><strong>${principles.length}</strong><span>深度原理文章</span></div>
        </div>
      </div>
      <div class="hero__visual reveal">
        <span class="hero__blob hero__blob--1" aria-hidden="true"></span>
        <span class="hero__blob hero__blob--2" aria-hidden="true"></span>
        <div class="hero__scene">
          <img src="/assets/images/hero/hero-lab.svg" alt="3D 卡通风格的科学实验室：小小科学家戴着护目镜，机器人伙伴 Wonder 站在旁边，桌上有试管、烧杯、磁铁、齿轮、彩虹和发光灯泡" width="960" height="816" fetchpriority="high" decoding="async">
        </div>
        <div class="hero__float hero__float--a" style="--tone-soft:var(--blue-soft)"><span aria-hidden="true">🧪</span> 实验怎么做？</div>
        <div class="hero__float hero__float--b" style="--tone-soft:var(--yellow-soft)"><span aria-hidden="true">💡</span> 原理是什么？</div>
        <div class="hero__float hero__float--c" style="--tone-soft:var(--purple-soft)"><span aria-hidden="true">🚀</span> 还能怎么变？</div>
      </div>
    </div>
  </section>`;
}

function dailySection() {
  const start = dailyIndex(new Date());
  const ordered = dailyDiscoveries.map((_, i) => dailyDiscoveries[(start + i) % dailyDiscoveries.length]);
  const feature = ordered[0];
  const rest = ordered.slice(1, 6);
  const hrefOf = (d) =>
    d.link.type === 'principle' ? url(`principles/${d.link.slug}/`) : url(`experiments/${d.link.slug}/`);

  return `<section class="section section--tight" id="daily">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Today',
        title: '今日科学发现',
        desc: '每天一个小问题，攒起来就是观察世界的眼光。',
        aside: `<a class="link-arrow" href="${url('principles/')}">全部原理文章 ${icon('arrow-right', { size: 16 })}</a>`,
      })}
      <div class="daily">
        <article class="daily__feature tone-${feature.tone}">
          <span class="badge">今日推荐 · ${esc(feature.tag)}</span>
          <h3>${esc(feature.question)}</h3>
          <p>${esc(feature.answer)}</p>
          <a class="link-arrow" href="${hrefOf(feature)}">读完整解释 ${icon('arrow-right', { size: 16 })}</a>
        </article>
        <div class="daily__list">
          ${rest
            .map(
              (d, i) => `<a class="daily__item tone-${d.tone}" href="${hrefOf(d)}">
            <span class="daily__num">${String(i + 1).padStart(2, '0')}</span>
            <span class="daily__item-body"><strong>${esc(d.question)}</strong><span>${esc(d.tag)} · 3 分钟读完</span></span>
          </a>`
            )
            .join('\n          ')}
        </div>
      </div>
    </div>
  </section>`;
}

function topicSection() {
  return `<section class="section section--alt" id="topics">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Explore',
        title: '八大科学探索频道',
        desc: '从力与光，到种子与星空。每个频道都有专题介绍、动手实验和进阶阅读。',
        aside: `<a class="link-arrow" href="${url('experiments/')}">浏览全部实验 ${icon('arrow-right', { size: 16 })}</a>`,
      })}
      <div class="grid grid--4">
        ${topics.map((t) => topicCard(t, (experimentsByTopic[t.slug] || []).length)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function hotSection() {
  const picks = [
    'rainbow-milk',
    'baking-soda-vinegar',
    'paper-bridge',
    'seed-germination',
    'moon-phases',
    'homemade-compass',
  ]
    .map((s) => experimentBySlug[s])
    .filter(Boolean);

  return `<section class="section" id="hot">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Popular',
        title: '本周热门实验',
        desc: '材料就在家里，步骤看得懂，现象足够让人「哇」一声。',
        aside: `<a class="btn btn--ghost btn--small" href="${url('experiments/')}">全部 ${experimentStats.total} 个实验</a>`,
      })}
      <div class="grid grid--3">
        ${picks.map((e) => expCard(e)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function principleSection() {
  const picks = ['why-sky-blue', 'density-explained', 'photosynthesis-explained'].map(
    (s) => principles.find((p) => p.slug === s)
  );
  return `<section class="section section--alt" id="principles">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Deep Dive',
        title: '科学原理大揭秘',
        desc: '不做只讲结论的百科。每个问题都从日常现象出发，解释「为什么」，也说明「不能简单这么说」。',
        aside: `<a class="link-arrow" href="${url('principles/')}">全部 ${principles.length} 篇原理文章 ${icon('arrow-right', { size: 16 })}</a>`,
      })}
      <div class="grid grid--3">
        ${picks
          .filter(Boolean)
          .map((p) => {
            const t = topicOf(p.topic);
            return `<a class="card card--hover" href="${url(`principles/${p.slug}/`)}" style="${topicStyle(t)}">
          <div class="card__media"><img src="/assets/images/illustrations/principle-${p.slug}.svg" alt="${esc(p.title)}示意图" width="640" height="400" loading="lazy"></div>
          <div class="card__body">
            <span class="badge badge--soft">${esc(t.shortName)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <span class="link-arrow">${p.readingTime} 分钟读完 ${icon('arrow-right', { size: 14 })}</span>
          </div>
        </a>`;
          })
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function challengeSection() {
  const picks = handsOnChallenges.slice(0, 4);
  return `<section class="section" id="challenges">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Hands-on',
        title: '动手挑战区',
        desc: '不是照着做一遍，而是给你一个任务和规则，自己想办法完成。',
        aside: `<a class="btn btn--ghost btn--small" href="${url('challenges/')}">进入挑战中心</a>`,
      })}
      <div class="grid grid--4">
        ${picks
          .map((c) => {
            const t = topicOf(c.topic);
            return `<a class="challenge-card" href="${url(`challenges/#${c.slug}`)}" style="${topicStyle(t)}">
          <div class="challenge-card__top">
            <span class="challenge-card__emoji" aria-hidden="true">${c.emoji}</span>
            <span class="done-badge">${c.time} 分钟</span>
          </div>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.subtitle)}</p>
          <div class="challenge-card__foot"><span>${esc(t.shortName)} · ${c.grade[0]}—${c.grade[1]} 年级</span><span>查看任务 →</span></div>
        </a>`;
          })
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function scientistSection() {
  const picks = ['zhang-heng', 'newton', 'faraday', 'curie', 'tu-youyou', 'jane-goodall']
    .map((s) => scientists.find((x) => x.slug === s))
    .filter(Boolean);
  return `<section class="section section--alt" id="scientists">
    <div class="container">
      ${sectionHead({
        eyebrow: 'People',
        title: '科学家故事馆',
        desc: '真实的科学家不是「天才符号」。他们会犯错、会争论，也会花几十年只做一件事。',
        aside: `<a class="link-arrow" href="${url('scientists/')}">全部 ${scientists.length} 位科学家 ${icon('arrow-right', { size: 16 })}</a>`,
      })}
      <div class="grid grid--auto-280">
        ${picks
          .map(
            (s) => `<a class="scientist-card" href="${url(`scientists/${s.slug}/`)}">
          <div class="scientist-card__portrait"><img src="${s.portrait}" alt="${esc(s.name)}插画肖像" width="320" height="240" loading="lazy"></div>
          <span class="scientist-card__era">${esc(s.lifespan)}</span>
          <h3>${esc(s.name)}</h3>
          <span class="scientist-card__field">${esc(s.fieldLabel)}</span>
          <p>${esc(s.tagline)}</p>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function progressSection() {
  return `<section class="section" id="my-progress">
    <div class="container">
      ${sectionHead({
        eyebrow: 'My Lab',
        title: '小小科学家成长记录',
        desc: '收藏想做的实验，标记已经完成的实验，写下观察记录。所有数据只保存在你自己的浏览器里。',
      })}
      <div class="grid grid--2">
        <div class="aside-card" style="padding:clamp(1.5rem,3vw,2.25rem)">
          <h3>我的实验进度</h3>
          <div class="progress-mini" style="margin:var(--space-4) 0">
            <div class="progress-ring progress-ring--lg" data-progress-ring style="--value:0">
              <span data-progress-text>0%</span>
            </div>
            <div>
              <strong style="font-size:1.05rem" data-progress-count>0 / ${experimentStats.total} 个实验</strong>
              <p class="text-muted" style="font-size:var(--text-sm);margin:4px 0 0">完成实验后，在实验页面点「标记为已完成」。</p>
            </div>
          </div>
          <p style="font-size:var(--text-sm);color:var(--ink-3)">还没有开始也没关系。先挑一个最感兴趣的主题，做完第一个实验，进度条就会动起来。</p>
          <div class="hero__actions" style="margin-top:var(--space-4)">
            <a class="btn btn--primary" href="${url('my-lab/')}">${icon('bookmark', { size: 16 })} 打开我的实验室</a>
            <a class="btn btn--ghost" href="${url('challenges/')}">${icon('trophy', { size: 16 })} 去闯关</a>
          </div>
        </div>
        <div class="grid" style="gap:var(--space-3);align-content:start">
          <div class="stat" style="--tone-deep:var(--green-deep)"><strong>${experimentStats.adultCount}</strong><span>个实验建议成人陪同</span></div>
          <div class="stat" style="--tone-deep:var(--blue-deep)"><strong>${experimentStats.totalMinutes}</strong><span>分钟实验总时长，可自由拆分</span></div>
          <div class="stat" style="--tone-deep:var(--purple-deep)"><strong>${dailyDiscoveries.length}</strong><span>个「为什么」随时可以读</span></div>
        </div>
      </div>
    </div>
  </section>`;
}

function parentStrip() {
  return `<section class="section section--tight">
    <div class="container">
      <div class="callout callout--safe" style="align-items:flex-start">
        <span class="callout__icon" aria-hidden="true">${icon('shield', { size: 22 })}</span>
        <div class="callout__body">
          <p class="callout__title">给家长和老师：安全永远排在有趣前面</p>
          <p>本站不推荐任何明火、高压、爆炸、强酸强碱或危险激光实验。小苏打加醋这类低风险实验，也明确提醒「不要密闭容器」。每个实验页都标注了成人陪同、护目镜、手套、玻璃器皿等要求，请在做之前一起读一遍。</p>
          <p style="margin-top:12px"><a class="link-arrow" href="${url('for-parents/')}">阅读家长与教师指南 ${icon('arrow-right', { size: 15 })}</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

export function buildHome() {
  const todayExp = experiments[new Date().getDate() % experiments.length];
  const main = [
    heroSection(todayExp),
    dailySection(),
    topicSection(),
    hotSection(),
    principleSection(),
    challengeSection(),
    scientistSection(),
    progressSection(),
    parentStrip(),
  ].join('\n');

  return layout({
    title: '奇妙科学探索馆 ScienceWonder · 每一个为什么，都是一次科学探索',
    description: SITE.desc,
    path: '',
    section: 'home',
    bodyClass: 'page--home',
    main,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.cn,
        alternateName: SITE.name,
        url: SITE.origin,
        inLanguage: 'zh-CN',
        description: SITE.desc,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE.origin}search/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: SITE.cn,
        url: SITE.origin,
        description: '面向中国小学 1—6 年级学生的免费科学探索网站。',
      },
    ],
  });
}