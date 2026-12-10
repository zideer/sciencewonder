/**
 * ScienceWonder · 实验列表页与实验详情页
 */

import {
  SITE, esc, url, layout, breadcrumb, expCard, sectionHead, difficulty, icon,
  topicStyle, topicOf, topics, experiments, experimentBySlug, experimentsByTopic,
  experimentStats, DIFF_LABEL,
} from './site.mjs';
import { principles } from '../../src/data/principles.js';
import { handsOnChallenges } from '../../src/data/challenges.js';
import { tools } from '../../src/data/tools.js';

/* ------------------------------------------------------------------ */
/* 实验列表                                                            */
/* ------------------------------------------------------------------ */

function buildFilterBar(activeTopic) {
  return `<form class="filter-bar" data-filter-bar role="search" aria-label="筛选实验" onsubmit="return false">
    <div class="filter-bar__group" role="group" aria-label="按专题筛选">
      <span class="filter-bar__label">专题</span>
      <button class="chip${activeTopic ? '' : ' is-active'}" type="button" data-filter-topic="all" aria-pressed="${activeTopic ? 'false' : 'true'}">全部</button>
      ${topics
        .map(
          (t) => `<button class="chip" type="button" data-filter-topic="${t.slug}" aria-pressed="false">${esc(t.shortName)}</button>`
        )
        .join('\n      ')}
    </div>
    <div class="filter-bar__spacer"></div>
    <div class="filter-bar__group">
      <label class="filter-bar__label" for="grade-filter">年级</label>
      <span class="field">
        <select id="grade-filter" data-filter-grade>
          <option value="all">全部年级</option>
          ${[1, 2, 3, 4, 5, 6].map((g) => `<option value="${g}">${g} 年级</option>`).join('')}
        </select>
      </span>
    </div>
    <div class="filter-bar__group">
      <label class="filter-bar__label" for="diff-filter">难度</label>
      <span class="field">
        <select id="diff-filter" data-filter-difficulty>
          <option value="all">全部难度</option>
          <option value="1">入门</option>
          <option value="2">进阶</option>
          <option value="3">挑战</option>
        </select>
      </span>
    </div>
    <div class="filter-bar__group">
      <label class="visually-hidden" for="list-search">搜索实验</label>
      <span class="field">
        <input id="list-search" type="search" placeholder="搜索实验名称或材料…" data-filter-search>
      </span>
    </div>
  </form>`;
}

export function buildExperimentsIndex() {
  const groups = topics
    .map((t) => {
      const list = experimentsByTopic[t.slug] || [];
      if (!list.length) return '';
      return `<section class="section section--tight" id="topic-${t.slug}" data-topic-group="${t.slug}" style="${topicStyle(t)}">
        ${sectionHead({
          eyebrow: `${t.index} · ${t.shortName}`,
          title: t.name,
          desc: esc(t.summary),
          aside: `<a class="link-arrow" href="${url(`topics/${t.slug}/`)}">专题首页 ${icon('arrow-right', { size: 15 })}</a>`,
        })}
        <div class="grid grid--3">${list.map((e) => expCard(e)).join('\n')}</div>
      </section>`;
    })
    .join('\n');

  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '趣味实验' }])}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <p class="eyebrow">All Experiments</p>
          <h1>趣味实验：${experimentStats.total} 个可以动手做的科学小实验</h1>
          <p class="page-hero__lead">按专题、年级和难度筛选，找到今天想做的实验。每个实验都写清楚了材料、步骤、会看到的现象、背后的原理，以及安全提醒。</p>
          <div class="stats" style="margin-top:var(--space-6)">
            <div class="stat"><strong>${experimentStats.total}</strong><span>个实验</span></div>
            <div class="stat"><strong>8</strong><span>个专题</span></div>
            <div class="stat"><strong>1—6</strong><span>年级覆盖</span></div>
            <div class="stat"><strong>${experimentStats.adultCount}</strong><span>个需成人陪同</span></div>
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/illustrations/experiments-hero.svg" alt="实验材料插画：烧杯、试管、磁铁、齿轮与放大镜" width="800" height="600">
        </div>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      ${buildFilterBar(false)}
      <p class="result-count" data-result-count>共 <b>${experimentStats.total}</b> 个实验</p>
      <div class="grid grid--3" style="margin-top:var(--space-5)" data-exp-list>
        ${experiments.map((e) => expCard(e)).join('\n        ')}
      </div>
      <div class="empty-state" data-exp-empty hidden>
        <span class="empty-state__icon" aria-hidden="true">🔍</span>
        <h3>没有找到符合条件的实验</h3>
        <p>试着放宽年级或难度，或者换一个关键词。也可以直接浏览八大专题。</p>
        <p style="margin-top:var(--space-4)"><a class="btn btn--primary" href="${url('experiments/')}">重置筛选</a></p>
      </div>
      <div class="callout callout--warn" style="margin-top:var(--space-8)">
        <span class="callout__icon" aria-hidden="true">${icon('alert', { size: 22 })}</span>
        <div class="callout__body">
          <p class="callout__title">做实验之前，请先读这一句</p>
          <p>本站实验面向小学生设计，但仍需要成人知晓。凡是标注「需成人协助」的实验，请让家长或老师先看一遍步骤；涉及热水、剪刀、玻璃器皿、清洁用品时，必须由成人操作或全程陪同。不要自行尝试网站以外的「升级版」。</p>
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: `全部科学实验（${experimentStats.total} 个）· 奇妙科学探索馆`,
    description: `按专题、年级和难度浏览 ${experimentStats.total} 个儿童科学实验：彩虹牛奶、紫甘蓝指示剂、纸桥承重、种子发芽、月相观察……材料简单，步骤清晰，附安全提醒与科学原理解释。`,
    path: 'experiments/',
    section: 'experiments',
    bodyClass: 'page--experiments',
    main,
    scripts: ['/src/pages/experiments-list.js'],
  });
}

/* ------------------------------------------------------------------ */
/* 实验详情                                                            */
/* ------------------------------------------------------------------ */

const FLAG_LABELS = [
  ['adult', '需成人陪同'],
  ['goggles', '需要护目镜'],
  ['gloves', '建议戴手套'],
  ['heat', '涉及热源'],
  ['glass', '使用玻璃器皿'],
  ['gas', '可能产生气体'],
];

function safetyPanel(exp) {
  const s = exp.safety;
  return `<section class="safety-panel" id="safety" aria-labelledby="safety-title">
    <div class="safety-panel__head">
      ${icon('shield', { size: 20 })}
      <h2 id="safety-title">安全提示</h2>
      <span class="safety-panel__level">${esc(s.level)}</span>
    </div>
    <div class="safety-panel__body">
      <div class="safety-flags">
        ${FLAG_LABELS.map(
          ([key, label]) =>
            `<span class="safety-flag ${s[key] ? 'safety-flag--on' : 'safety-flag--off'}">${s[key] ? icon('check', { size: 12 }) : '—'} ${label}</span>`
        ).join('\n        ')}
      </div>
      <ul class="safety-list">
        ${(s.notes || []).map((n) => `<li>${esc(n)}</li>`).join('\n        ')}
      </ul>
      <p style="margin:var(--space-4) 0 0;font-size:var(--text-sm);color:var(--ink-3)">如果实验过程中出现不适、破损或意外，请立刻停止并告诉成人。<a href="${url('for-parents/')}">查看完整安全指南</a></p>
    </div>
  </section>`;
}

function block(num, title, inner, opts = {}) {
  return `<section class="content-block${opts.tone ? ' content-block--tone' : ''}"${opts.id ? ` id="${opts.id}"` : ''}>
    <div class="content-block__head">
      <span class="content-block__num" aria-hidden="true">${num}</span>
      <h2>${title}</h2>
    </div>
    ${inner}
  </section>`;
}

function levelTabs(exp) {
  return `<div class="level-tabs" role="tablist" aria-label="按年级选择解释深度">
      <button class="level-tab" type="button" role="tab" id="level-tab-basic" aria-selected="true" aria-controls="level-basic" data-level-tab="basic">儿童版解释</button>
      <button class="level-tab" type="button" role="tab" id="level-tab-advanced" aria-selected="false" aria-controls="level-advanced" data-level-tab="advanced">进阶科学解释</button>
    </div>
    <div class="level-panel" id="level-basic" role="tabpanel" aria-labelledby="level-tab-basic">
      <p class="principle-text">${esc(exp.principle.basic)}</p>
    </div>
    <div class="level-panel" id="level-advanced" role="tabpanel" aria-labelledby="level-tab-advanced" hidden>
      <p class="principle-text">${esc(exp.principle.advanced)}</p>
    </div>
    ${exp.principle.formula ? `<p class="formula">${esc(exp.principle.formula)}</p>` : ''}`;
}

function observeBlock(exp) {
  const t = exp.observe.table;
  return `<p class="principle-text">${esc(exp.observe.intro)}</p>
    <h3>观察时可以问自己</h3>
    <ul>${exp.observe.prompts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <h3>观察记录表（可以抄到本子上）</h3>
    <div style="overflow-x:auto">
      <table class="record-table">
        <thead><tr>${t.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
}

function aside(exp) {
  const topic = topicOf(exp.topic);
  const related = exp.related.map((s) => experimentBySlug[s]).filter(Boolean);
  const hasQuiz = tools.length > 0;
  return `<aside class="detail-aside">
    <div class="aside-card">
      <h3>我的实验进度</h3>
      <div class="progress-mini">
        <div class="progress-ring" data-progress-ring style="--value:0"><span data-progress-text>0%</span></div>
        <div>
          <strong data-progress-count style="font-size:.95rem">0 / ${experimentStats.total}</strong>
          <p class="text-muted" style="font-size:var(--text-xs);margin:2px 0 0">已完成实验</p>
        </div>
      </div>
      <div class="hero__actions" style="margin-top:var(--space-4)">
        <button class="btn btn--primary btn--small" type="button" data-complete-toggle="${exp.slug}" aria-pressed="false">${icon('check-circle', { size: 16 })} <span data-complete-label>标记为已完成</span></button>
        <button class="btn btn--ghost btn--small" type="button" data-fav="${exp.slug}" aria-pressed="false">${icon('heart', { size: 16 })} <span data-fav-label>收藏</span></button>
      </div>
    </div>

    <div class="aside-card">
      <h3>安全等级</h3>
      <p class="badge ${exp.safety.level === '低风险' ? 'badge--soft' : 'badge--outline'}">${esc(exp.safety.level)}</p>
      <ul class="safety-list" style="margin-top:var(--space-3)">
        ${FLAG_LABELS.filter(([k]) => exp.safety[k])
          .map(([, label]) => `<li>${label}</li>`)
          .join('')}
        ${FLAG_LABELS.some(([k]) => exp.safety[k]) ? '' : '<li>无特殊防护要求，仍需成人知晓</li>'}
      </ul>
    </div>

    <div class="aside-card">
      <h3>写下我的观察记录</h3>
      <form class="record-form" data-record-form="${exp.slug}">
        <label for="record-text-${exp.slug}">观察到什么？和预测一样吗？</label>
        <textarea id="record-text-${exp.slug}" rows="3" data-record-text placeholder="例如：纸屑先跳起来，碰到气球后又掉下去了……" maxlength="500"></textarea>
        <button class="btn btn--primary btn--small btn--block" type="submit">保存到我的实验室</button>
        <p class="text-muted" style="font-size:var(--text-xs);margin:0">记录只保存在你的浏览器里，不会上传。</p>
      </form>
    </div>

    ${related.length ? `<div class="aside-card">
      <h3>相关实验推荐</h3>
      <ul class="related-list">
        ${related
          .map(
            (r) => `<li><a class="related-item" href="${url(`experiments/${r.slug}/`)}">
            <img src="${r.cover}" alt="" width="56" height="44" loading="lazy">
            <span><strong>${esc(r.title)}</strong><span>${esc(topicOf(r.topic).shortName)} · ${r.time} 分钟</span></span>
          </a></li>`
          )
          .join('')}
      </ul>
    </div>` : ''}

    <div class="aside-card aside-card--cta">
      <h3>做完实验，去闯一关</h3>
      <p>用 5 道题检验一下：你是真的理解了，还是只记住了现象？</p>
      <a class="btn btn--sun btn--small btn--block" href="${url(`challenges/#${topic.slug}-quiz`)}">${icon('trophy', { size: 16 })} 进入${esc(topic.shortName)}闯关</a>
    </div>

    ${hasQuiz ? `<div class="aside-card">
      <h3>把原理讲清楚</h3>
      <p style="font-size:var(--text-sm);color:var(--ink-3)">这个实验背后的概念，在原理文章里有更完整的解释。</p>
      <a class="link-arrow" href="${url('principles/')}">去原理文章库 ${icon('arrow-right', { size: 14 })}</a>
    </div>` : ''}
  </aside>`;
}

export function buildExperimentDetail(exp) {
  const topic = topicOf(exp.topic);
  const parentPrinciples = principles.filter((p) => p.relatedExperiments.includes(exp.slug));
  const challenge = handsOnChallenges.find((c) => c.relatedExperiment === exp.slug);

  const main = `<div class="detail-hero" style="${topicStyle(topic)}">
    <div class="container">
      ${breadcrumb(
        [
          { label: '首页', href: url('') },
          { label: '趣味实验', href: url('experiments/') },
          { label: topic.shortName, href: url(`topics/${topic.slug}/`) },
          { label: exp.title },
        ],
        topicStyle(topic)
      )}
      <div class="detail-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <span class="badge badge--soft">${esc(topic.name)}</span>
          <h1>${esc(exp.title)}</h1>
          <p class="detail-hero__sub">${esc(exp.subtitle)}</p>
          <div class="detail-hero__actions">
            <a class="btn btn--primary" href="#steps">${icon('play', { size: 16 })} 开始做实验</a>
            <a class="btn btn--ghost" href="#principle">${icon('bulb', { size: 16 })} 直接看原理</a>
          </div>
          <div class="meta-grid">
            <div class="meta-box"><span class="meta-box__label">适合年级</span><span class="meta-box__value">${icon('user', { size: 16 })}${esc(exp.gradeLabel)}</span></div>
            <div class="meta-box"><span class="meta-box__label">实验难度</span><span class="meta-box__value">${difficulty(exp.difficulty, false)}${DIFF_LABEL[exp.difficulty]}</span></div>
            <div class="meta-box"><span class="meta-box__label">预计时间</span><span class="meta-box__value">${icon('clock', { size: 16 })}${exp.time} 分钟</span></div>
            <div class="meta-box"><span class="meta-box__label">安全等级</span><span class="meta-box__value">${icon('shield', { size: 16 })}${esc(exp.safety.level)}</span></div>
          </div>
        </div>
        <div class="detail-hero__cover">
          <img src="${exp.cover}" alt="${esc(exp.title)}实验场景插画" width="720" height="540" fetchpriority="high" decoding="async">
        </div>
      </div>
    </div>
  </div>
  <div class="container" style="${topicStyle(topic)}">
    <div class="detail-layout">
      <div class="detail-main">
        ${block(
          '01',
          '实验前，先想一想',
          `<div class="phenomenon"><span class="phenomenon__label">${icon('bulb', { size: 14 })} 带着问题做实验</span><p>${esc(exp.question)}</p></div>
           <p class="principle-text" style="margin-top:var(--space-4)">先别急着看答案。把你的猜测说给同伴或家长听，再动手。实验结束后回头看，你的猜测对了吗？如果不对，是哪一步想错了？</p>`,
          { tone: true }
        )}
        ${safetyPanel(exp)}
        ${block(
          '02',
          '需要准备什么',
          `<ul class="material-grid">
            ${exp.materials
              .map(
                (m, i) => `<li class="material-item"><span class="material-item__icon" aria-hidden="true">${['🧴', '🥄', '🥛', '📏', '🔦', '🧲', '🌱', '💧'][i % 8]}</span>${esc(m)}</li>`
              )
              .join('\n            ')}
          </ul>
          <p class="text-muted" style="margin-top:var(--space-3);font-size:var(--text-sm)">材料都可以在家里或超市找到。如果缺少某样材料，先看「实验拓展」，也许有替代方案。</p>`
        )}
        ${block(
          '03',
          '实验步骤',
          `<ol class="steps" id="steps">
            ${exp.steps
              .map(
                (s) => `<li class="step"><div class="step__body"><span class="step__title">${esc(s.title)}</span>${esc(s.text)}${
                  s.tip ? `<span class="step__tip">${esc(s.tip)}</span>` : ''
                }</div></li>`
              )
              .join('\n            ')}
          </ol>`
        )}
        ${block(
          '04',
          '会观察到什么现象',
          `<div class="phenomenon"><span class="phenomenon__label">${icon('eye', { size: 14 })} 现象描述</span><p>${esc(exp.phenomenon)}</p></div>
          <h3>记录你的观察</h3>
          ${observeBlock(exp)}`
        )}
        ${block(
          '05',
          '背后的科学原理',
          `${levelTabs(exp)}
          <h3>再深入一点</h3>
          <ul>${exp.deeper.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>`,
          { id: 'principle' }
        )}
        ${block(
          '06',
          '生活中的应用',
          `<ul class="topic-outcomes">${exp.application.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`
        )}
        ${block(
          '07',
          '常见误区：这些说法不对',
          `<ul class="misconception-list">
            ${exp.misconceptions
              .map(
                (m) => `<li class="misconception"><p class="misconception__myth">${esc(m.myth)}</p><p class="misconception__fact">${esc(m.fact)}</p></li>`
              )
              .join('\n            ')}
          </ul>`
        )}
        ${block(
          '08',
          '还能怎样继续探索',
          `<ul class="checklist">${exp.extensions.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
          <p class="text-muted" style="margin-top:var(--space-4);font-size:var(--text-sm)">改变条件再试一次，是科学思维训练中最有价值的一步。记得一次只改一个条件。</p>`
        )}
        ${block(
          '09',
          '思考题与参考答案',
          `<div class="thinking-list">
            ${exp.thinking
              .map(
                (t) => `<details class="thinking-item"><summary>${esc(t.q)}</summary><div class="thinking-item__answer">${esc(t.a)}</div></details>`
              )
              .join('\n            ')}
          </div>
          <p class="text-muted" style="margin-top:var(--space-3);font-size:var(--text-sm)">先自己回答，再展开对照。答案不是唯一标准，重要的是你的理由有没有证据支持。</p>`
        )}
        ${
          parentPrinciples.length
            ? block(
                '10',
                '相关原理文章',
                `<div class="grid grid--2">${parentPrinciples
                  .map(
                    (p) => `<a class="related-item" href="${url(`principles/${p.slug}/`)}" style="border:1px solid var(--line)">
                    <span><strong>${esc(p.title)}</strong><span>${p.readingTime} 分钟 · ${esc(topicOf(p.topic).shortName)}</span></span>
                  </a>`
                  )
                  .join('')}</div>`
              )
            : ''
        }
        ${
          challenge
            ? block(
                '11',
                '敢不敢接受挑战',
                `<div class="challenge-card" style="${topicStyle(topic)}">
                  <div class="challenge-card__top"><span class="challenge-card__emoji" aria-hidden="true">${challenge.emoji}</span><span class="done-badge">${challenge.time} 分钟</span></div>
                  <h3>${esc(challenge.title)}</h3>
                  <p>${esc(challenge.mission)}</p>
                  <div class="challenge-card__foot"><span>${esc(challenge.badge)}</span><a class="link-arrow" href="${url(`challenges/#${challenge.slug}`)}">查看规则 ${icon('arrow-right', { size: 14 })}</a></div>
                </div>`
              )
            : ''
        }
      </div>
      ${aside(exp)}
    </div>
  </div>`;

  const related = exp.related.map((s) => experimentBySlug[s]).filter(Boolean);

  return layout({
    title: `${exp.title}：${exp.subtitle} · 奇妙科学探索馆`,
    description: `${exp.subtitle}。适合 ${exp.gradeLabel}，约 ${exp.time} 分钟，安全等级：${exp.safety.level}。包含材料清单、分步操作、现象记录表、儿童版与进阶版原理解释、常见误区和拓展实验。`,
    path: `experiments/${exp.slug}/`,
    section: 'experiments',
    bodyClass: 'page--experiment',
    ogImage: exp.cover,
    main,
    scripts: ['/src/pages/experiment-detail.js'],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: exp.title,
      description: exp.subtitle,
      url: absolutePath(`experiments/${exp.slug}/`),
      inLanguage: 'zh-CN',
      educationalLevel: exp.gradeLabel,
      learningResourceType: '科学实验',
      timeRequired: `PT${exp.time}M`,
      isAccessibleForFree: true,
      about: topic.name,
      image: absolutePath(exp.cover),
      provider: { '@type': 'Organization', name: SITE.cn, url: SITE.origin },
    },
  });
}

function absolutePath(p) {
  return SITE.origin + p.replace(/^\/+/, '');
}