/**
 * ScienceWonder · 挑战、科学家、我的实验室与说明页
 */

import {
  SITE, esc, url, layout, breadcrumb, sectionHead, icon, expCard, topicStyle, topicOf,
  topics, experiments, experimentBySlug, experimentStats, tools,
} from './site.mjs';
import { topicQuizzes, handsOnChallenges, challengeStats } from '../../src/data/challenges.js';
import { scientists } from '../../src/data/scientists.js';

/* ------------------------------------------------------------------ */
/* 科学挑战                                                            */
/* ------------------------------------------------------------------ */

export function buildChallenges() {
  const quizCards = topicQuizzes
    .map((q) => {
      const t = topicOf(q.topic);
      return `<button class="challenge-card" type="button" data-quiz-start="${q.slug}" style="${topicStyle(t)}">
        <div class="challenge-card__top">
          <span class="challenge-card__emoji" aria-hidden="true">${q.emoji}</span>
          <span class="done-badge">${q.questions.length} 题</span>
        </div>
        <h3>${esc(q.title)}</h3>
        <p>${esc(q.subtitle)}</p>
        <div class="challenge-card__foot"><span>${q.grade[0]}—${q.grade[1]} 年级 · 约 ${q.minutes}&nbsp;分钟</span><span>开始闯关 →</span></div>
      </button>`;
    })
    .join('\n      ');

  const hands = handsOnChallenges
    .map((c) => {
      const t = topicOf(c.topic);
      return `<article class="content-block" id="${c.slug}" style="${topicStyle(t)}">
        <div class="content-block__head">
          <span class="content-block__num" aria-hidden="true">${c.emoji}</span>
          <div>
            <h2 style="margin:0">${esc(c.title)}</h2>
            <p class="text-muted" style="margin:2px 0 0;font-size:var(--text-sm)">${esc(t.shortName)} · ${c.grade[0]}—${c.grade[1]} 年级 · 约 ${c.time} 分钟 · 难度 ${'●'.repeat(c.difficulty)}${'○'.repeat(3 - c.difficulty)}</p>
          </div>
          <span class="badge badge--soft" style="margin-left:auto">${esc(c.badge)}</span>
        </div>
        <p class="lead" style="font-size:var(--text-base);color:var(--ink-2)">${esc(c.mission)}</p>
        <h3>需要准备</h3>
        <ul class="material-grid">
          ${c.materials.map((m, i) => `<li class="material-item"><span class="material-item__icon" aria-hidden="true">${['🧴', '📏', '🪙', '🥄', '🧵', '💧'][i % 6]}</span>${esc(m)}</li>`).join('')}
        </ul>
        <h3>挑战规则</h3>
        <ol class="steps">${c.rules.map((r) => `<li class="step"><div class="step__body">${esc(r)}</div></li>`).join('')}</ol>
        <div class="grid grid--2" style="margin-top:var(--space-5)">
          <div>
            <h3 style="margin-top:0">要记录的证据</h3>
            <ul class="checklist">${c.evidence.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
          </div>
          <div>
            <h3 style="margin-top:0">怎么判断做得好</h3>
            <p class="principle-text" style="margin:0">${esc(c.judge)}</p>
            <div class="callout callout--info" style="margin-top:var(--space-4)">
              <span class="callout__icon" aria-hidden="true">${icon('bulb', { size: 20 })}</span>
              <div class="callout__body"><p class="callout__title">提示</p><p>${esc(c.hint)}</p></div>
            </div>
          </div>
        </div>
        <div class="hero__actions" style="margin-top:var(--space-5)">
          <a class="btn btn--primary btn--small" href="${url(`experiments/${c.relatedExperiment}/`)}">${icon('flask', { size: 15 })} 先做基础实验</a>
          <button class="btn btn--ghost btn--small" type="button" data-challenge-done="${c.slug}" aria-pressed="false">${icon('check-circle', { size: 15 })} <span data-challenge-label>标记挑战完成</span></button>
        </div>
      </article>`;
    })
    .join('\n      ');

  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学挑战' }])}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <p class="eyebrow">Challenge</p>
          <h1>科学挑战：检验你是「记住了」还是「理解了」</h1>
          <p class="page-hero__lead">先做 ${challengeStats.quizCount} 组闯关题（共 ${challengeStats.quizQuestions} 道选择题），再来 ${challengeStats.handsOnCount} 个动手任务。答题不是目的，发现自己哪里没想清楚才是。</p>
          <div class="stats" style="margin-top:var(--space-6)">
            <div class="stat"><strong>${challengeStats.quizQuestions}</strong><span>道科学选择题</span></div>
            <div class="stat"><strong>${challengeStats.handsOnCount}</strong><span>个动手挑战</span></div>
            <div class="stat"><strong>8</strong><span>个专题覆盖</span></div>
            <div class="stat"><strong>0</strong><span>个人数据上传</span></div>
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/illustrations/challenges-hero.svg" alt="科学挑战插画：奖杯、放大镜与实验器材" width="800" height="600">
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight" id="quiz">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Quiz',
        title: '专题闯关',
        desc: '选择一组，开始 5 道题。每道题都会给出解释，答错也能学到东西。',
        aside: `<span class="result-count" data-quiz-best>还没有答题记录</span>`,
      })}
      <div class="grid grid--4">
        ${quizCards}
      </div>

      <div class="quiz-shell" data-quiz hidden aria-live="polite">
        <div class="quiz-card">
          <div class="quiz-topline">
            <span class="quiz-count" data-quiz-count>第 1 / 5 题</span>
            <div class="quiz-progress"><div class="quiz-progress__bar" data-quiz-bar style="width:0%"></div></div>
            <button class="mini-btn" type="button" data-quiz-exit>退出</button>
          </div>
          <h2 class="quiz-question" data-quiz-question></h2>
          <div class="quiz-options" data-quiz-options></div>
          <div class="quiz-feedback" data-quiz-feedback hidden>
            <strong data-quiz-verdict></strong>
            <p data-quiz-explain></p>
          </div>
          <div class="quiz-footer">
            <span class="text-muted" data-quiz-hint style="font-size:var(--text-sm)">选择一个你认为正确的答案</span>
            <button class="btn btn--primary" type="button" data-quiz-next disabled>下一题</button>
          </div>
        </div>
      </div>

      <div class="quiz-result" data-quiz-result hidden>
        <div class="quiz-result__score"><strong data-quiz-score>0</strong> / <span data-quiz-total>5</span> <small>答对题数</small></div>
        <h2 data-quiz-result-title>完成挑战！</h2>
        <p data-quiz-result-text></p>
        <div class="hero__actions" style="justify-content:center">
          <button class="btn btn--primary" type="button" data-quiz-restart>再试一次</button>
          <a class="btn btn--ghost" href="${url('challenges/#hands-on')}">去做动手挑战</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--alt" id="hands-on">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Hands-on',
        title: '动手挑战任务',
        desc: '给你任务和规则，不给你标准答案。做完之后，用数据说明你的方案为什么有效。',
      })}
      <div class="grid" style="gap:var(--space-5)">
        ${hands}
      </div>
    </div>
  </section>
  <script type="application/json" id="quiz-data">${JSON.stringify(
    topicQuizzes.map((q) => ({
      slug: q.slug,
      title: q.title,
      topic: q.topic,
      emoji: q.emoji,
      questions: q.questions.map((item) => ({ q: item.q, options: item.options, answer: item.answer, explain: item.explain })),
    }))
  )}</script>`;

  return layout({
    title: `科学挑战：${challengeStats.quizQuestions} 道科学题 + ${challengeStats.handsOnCount} 个动手任务 · 奇妙科学探索馆`,
    description: `用闯关题检验物理、化学、生物、地球与宇宙、工程、生活科学、发明和科学思维的理解，再完成纸桥承重、纸塔高度、纸飞机飞行等 8 个动手挑战。每题都有解释。`,
    path: 'challenges/',
    section: 'challenges',
    bodyClass: 'page--challenges',
    main,
    scripts: ['/src/pages/challenges.js'],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      name: 'ScienceWonder 科学挑战',
      educationalLevel: '小学 1—6 年级',
      inLanguage: 'zh-CN',
      numberOfQuestions: challengeStats.quizQuestions,
    },
  });
}

/* ------------------------------------------------------------------ */
/* 科学家故事馆                                                        */
/* ------------------------------------------------------------------ */

export function buildScientistsIndex() {
  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学家故事馆' }])}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <p class="eyebrow">People</p>
          <h1>科学家故事馆：真实的人，真实的研究</h1>
          <p class="page-hero__lead">这里没有「天才从小就完美」的神话。你会看到他们怎样发现问题、怎样被质疑、怎样用证据说服别人，也会看到传说与史实的差别。</p>
          <div class="page-hero__meta">
            <span class="badge badge--soft">${scientists.length} 位科学家</span>
            <span class="badge badge--outline">中国与世界</span>
            <span class="badge badge--outline">附科学方法启示</span>
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/illustrations/scientists-hero.svg" alt="科学家故事插画：望远镜、显微镜与手稿" width="800" height="600">
        </div>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      <div class="grid grid--auto-280">
        ${scientists
          .map(
            (s) => `<a class="scientist-card" href="${url(`scientists/${s.slug}/`)}" style="${topicStyle(topicOf(s.field))}">
          <div class="scientist-card__portrait"><img src="${s.portrait}" alt="${esc(s.name)}插画肖像" width="320" height="240" loading="lazy"></div>
          <span class="scientist-card__era">${esc(s.lifespan)} · ${esc(s.country)}</span>
          <h3>${esc(s.name)}</h3>
          <span class="scientist-card__field">${esc(s.fieldLabel)}</span>
          <p>${esc(s.tagline)}</p>
        </a>`
          )
          .join('\n        ')}
      </div>
      <div class="callout callout--info" style="margin-top:var(--space-8)">
        <span class="callout__icon" aria-hidden="true">${icon('info', { size: 22 })}</span>
        <div class="callout__body">
          <p class="callout__title">关于「科学家的故事」，我们坚持两条原则</p>
          <p>第一，不编造。流传很广但没有可靠史料的故事（例如伽利略在比萨斜塔上扔球），我们会明确标注为传说。第二，不神化。科学家会犯错、会争执，科学正是在不断修正中前进的。</p>
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: `科学家故事馆（${scientists.length} 位）· 奇妙科学探索馆`,
    description: '张衡、沈括、伽利略、牛顿、法拉第、居里夫人、达尔文、屠呦呦、袁隆平、珍·古道尔——真实的科学家故事，附科学方法启示与相关实验。',
    path: 'scientists/',
    section: 'scientists',
    bodyClass: 'page--scientists',
    main,
  });
}

export function buildScientistPage(s) {
  const topic = topicOf(s.field);
  const related = s.relatedExperiments.map((x) => experimentBySlug[x]).filter(Boolean);

  const main = `<article style="${topicStyle(topic)}" class="scientist-detail">
    <section class="page-hero">
      <div class="container">
        ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学家故事馆', href: url('scientists/') }, { label: s.name }], topicStyle(topic))}
        <div class="page-hero__grid" style="margin-top:var(--space-4)">
          <div>
            <p class="eyebrow">${esc(s.lifespan)} · ${esc(s.country)}</p>
            <h1>${esc(s.name)}</h1>
            <p class="page-hero__lead">${esc(s.tagline)}。${esc(s.summary)}</p>
            <div class="page-hero__meta">
              <span class="badge badge--soft">${esc(s.fieldLabel)}</span>
              <span class="badge badge--outline">${esc(s.enName)}</span>
            </div>
          </div>
          <div class="page-hero__art">
            <img src="${s.portrait}" alt="${esc(s.name)}插画肖像" width="800" height="600">
          </div>
        </div>
      </div>
    </section>
    <div class="container">
      <div class="detail-layout">
        <div class="detail-main">
          <section class="content-block">
            <div class="content-block__head"><span class="content-block__num" aria-hidden="true">📖</span><h2>他的故事</h2></div>
            ${s.story.map((p) => `<p class="principle-text">${esc(p)}</p>`).join('\n            ')}
          </section>
          <section class="content-block content-block--tone">
            <div class="content-block__head"><span class="content-block__num" aria-hidden="true">★</span><h2>最重要的贡献</h2></div>
            <h3 style="margin-top:0">${esc(s.contribution.title)}</h3>
            <p class="principle-text">${esc(s.contribution.text)}</p>
          </section>
          <section class="content-block">
            <div class="content-block__head"><span class="content-block__num" aria-hidden="true">💡</span><h2>我们能从中学到什么</h2></div>
            <ul class="topic-outcomes">${s.lessons.map((l) => `<li><strong>${esc(l.title)}</strong>：${esc(l.text)}</li>`).join('')}</ul>
          </section>
          <section class="content-block">
            <div class="content-block__head"><span class="content-block__num" aria-hidden="true">❝</span><h2>一句话</h2></div>
            <blockquote style="margin:0;padding:var(--space-4) var(--space-5);border-left:4px solid var(--tone);background:var(--bg-alt);border-radius:0 var(--radius-md) var(--radius-md) 0">
              <p style="font-size:1.05rem;line-height:1.7;margin:0 0 8px">${esc(s.quote.text)}</p>
              <p class="text-muted" style="margin:0;font-size:var(--text-sm)">—— ${esc(s.quote.source)}</p>
            </blockquote>
          </section>
        </div>
        <aside class="detail-aside">
          <div class="aside-card">
            <h3>相关实验</h3>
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
          </div>
          <div class="aside-card">
            <h3>所属专题</h3>
            <a class="link-arrow" href="${url(`topics/${topic.slug}/`)}">${esc(topic.name)} ${icon('arrow-right', { size: 14 })}</a>
          </div>
          <div class="aside-card aside-card--cta">
            <h3>换一位科学家</h3>
            <p>看看同一领域或不同时代的科学家，是怎么提出问题的。</p>
            <a class="btn btn--sun btn--small btn--block" href="${url('scientists/')}">回到故事馆</a>
          </div>
        </aside>
      </div>
    </div>
  </article>`;

  return layout({
    title: `${s.name}（${s.lifespan}）· 科学家故事馆 · 奇妙科学探索馆`,
    description: `${s.summary} 了解${s.name}的故事、最重要的贡献与科学方法启示。`,
    path: `scientists/${s.slug}/`,
    section: 'scientists',
    bodyClass: 'page--scientist',
    ogImage: s.portrait,
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: s.name,
      alternateName: s.enName,
      description: s.summary,
      birthDate: s.lifespan.split('—')[0].replace(/[^\d]/g, ''),
      jobTitle: s.fieldLabel,
      nationality: s.country,
      url: `${SITE.origin}scientists/${s.slug}/`,
      knowsAbout: s.keywords,
    },
  });
}

/* ------------------------------------------------------------------ */
/* 我的实验室                                                          */
/* ------------------------------------------------------------------ */

export function buildMyLab() {
  const catalog = experiments.map((e) => ({
    slug: e.slug,
    title: e.title,
    subtitle: e.subtitle,
    cover: e.cover,
    topic: topicOf(e.topic).shortName,
    grade: e.gradeLabel,
    time: e.time,
  }));

  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '我的实验室' }])}
      <p class="eyebrow" style="margin-top:var(--space-4)">My Lab</p>
      <h1>我的实验室</h1>
      <p class="page-hero__lead">收藏的实验、完成的实验、写下的观察记录和答题成绩，都保存在这台设备的浏览器里。换一台设备就看不到，也不会有人收集你的数据。</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="lab-grid">
        <div class="lab-summary">
          <div class="progress-mini">
            <div class="progress-ring progress-ring--lg" data-progress-ring style="--value:0"><span data-progress-text>0%</span></div>
            <div>
              <strong style="font-size:1.1rem" data-progress-count>0 / ${experimentStats.total} 个实验</strong>
              <p class="text-muted" style="margin:4px 0 0;font-size:var(--text-sm)">已完成实验</p>
            </div>
          </div>
          <div class="stats" style="margin-top:var(--space-5)">
            <div class="stat"><strong data-lab-count="fav">0</strong><span>收藏实验</span></div>
            <div class="stat"><strong data-lab-count="done">0</strong><span>已完成</span></div>
            <div class="stat"><strong data-lab-count="record">0</strong><span>观察记录</span></div>
            <div class="stat"><strong data-lab-count="quiz">0</strong><span>完成闯关</span></div>
          </div>
          <div class="hero__actions" style="margin-top:var(--space-5)">
            <a class="btn btn--primary" href="${url('experiments/')}">去找一个实验</a>
            <button class="btn btn--ghost" type="button" data-lab-clear>${icon('trash', { size: 15 })} 清空我的数据</button>
          </div>
          <p class="text-muted" style="font-size:var(--text-xs);margin-top:var(--space-3)">清空后无法恢复。建议先确认真的不需要这些记录了。</p>
        </div>
        <div class="aside-card">
          <h3>给小小科学家的建议</h3>
          <ul class="topic-outcomes">
            <li>先做「低风险」实验，熟悉记录方法</li>
            <li>一次只改变一个条件，才能找到原因</li>
            <li>观察记录写得越具体，回顾时越有用</li>
            <li>答错题不要紧，看解释比得分重要</li>
          </ul>
          <a class="link-arrow" href="${url('tools/experiment-designer/')}">用实验设计器规划下一步 ${icon('arrow-right', { size: 14 })}</a>
        </div>
      </div>

      <section class="section section--tight" style="padding-bottom:0">
        ${sectionHead({ eyebrow: 'Favorites', title: '我收藏的实验', desc: '想做的实验先存起来，周末再挑一个完成。' })}
        <div class="grid grid--3" data-lab-favorites>
          <div class="empty-state" style="grid-column:1/-1">
            <span class="empty-state__icon" aria-hidden="true">${icon('heart', { size: 24 })}</span>
            <h3>还没有收藏任何实验</h3>
            <p>在实验卡片或实验页面点一下爱心，就会出现在这里。</p>
            <p style="margin-top:var(--space-4)"><a class="btn btn--primary btn--small" href="${url('experiments/')}">去挑一个实验</a></p>
          </div>
        </div>
      </section>

      <section class="section section--tight" style="padding-bottom:0">
        ${sectionHead({ eyebrow: 'Completed', title: '我已经完成的实验', desc: '完成的实验可以再回顾一次，看看当时有没有漏掉什么。' })}
        <div class="grid grid--3" data-lab-completed>
          <div class="empty-state" style="grid-column:1/-1">
            <span class="empty-state__icon" aria-hidden="true">${icon('check-circle', { size: 24 })}</span>
            <h3>还没有完成记录</h3>
            <p>在实验页面点「标记为已完成」，进度就会保存在这里。</p>
          </div>
        </div>
      </section>

      <section class="section section--tight" style="padding-bottom:0">
        ${sectionHead({ eyebrow: 'Notes', title: '我的观察记录', desc: '记录只保存在你自己的浏览器里。' })}
        <div class="aside-card">
          <div class="record-list" data-lab-records>
            <p class="text-muted" style="margin:0;font-size:var(--text-sm)">还没有记录。写下的内容会按时间倒序显示。</p>
          </div>
        </div>
      </section>

      <section class="section section--tight">
        ${sectionHead({ eyebrow: 'Nearby', title: '最近浏览', desc: '回到上次看到一半的页面。' })}
        <div class="record-list" data-lab-recent>
          <p class="text-muted" style="font-size:var(--text-sm)">最近还没有浏览记录。</p>
        </div>
      </section>

      <section class="section section--tight" style="padding-bottom:0">
        ${sectionHead({ eyebrow: 'Quiz', title: '闯关成绩', desc: '每组题的最好成绩会记录下来。' })}
        <div class="record-list" data-lab-quiz>
          <p class="text-muted" style="font-size:var(--text-sm)">还没有答题记录。</p>
        </div>
      </section>
    </div>
  </section>
  <script type="application/json" id="lab-catalog">${JSON.stringify(catalog)}</script>
  <script type="application/json" id="lab-quiz-meta">${JSON.stringify(
    topicQuizzes.map((q) => ({ slug: q.slug, title: q.title, total: q.questions.length }))
  )}</script>`;

  return layout({
    title: '我的实验室：收藏、进度与观察记录 · 奇妙科学探索馆',
    description: '查看收藏的实验、已完成的实验、自己写下的观察记录和闯关成绩。所有学习记录只保存在本地浏览器的 localStorage 中，不上传、不收集。',
    path: 'my-lab/',
    section: 'my-lab',
    bodyClass: 'page--my-lab',
    main,
    scripts: ['/src/pages/my-lab.js'],
    noindex: false,
  });
}

/* ------------------------------------------------------------------ */
/* 关于本站                                                            */
/* ------------------------------------------------------------------ */

export function buildAbout() {
  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '关于本站' }])}
      <p class="eyebrow" style="margin-top:var(--space-4)">About</p>
      <h1>关于奇妙科学探索馆</h1>
      <p class="page-hero__lead">${esc(SITE.slogan)} 我们相信，科学不是一堆要背的结论，而是一套「观察—提问—验证—修正」的思考方式。</p>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container container-narrow prose">
      <h2>为什么做这个网站</h2>
      <p>孩子天生爱问「为什么」。但很多时候，回答停留在「因为是这样」，或者被一句「长大你就懂了」挡了回去。我们想做的，是把这些问题接住：用一个能在家完成的小实验，让现象先发生；再用孩子听得懂的语言，把背后的机制讲清楚。</p>
      <p>网站面向中国小学 1—6 年级学生，也适合家长和科学老师使用。它不替代课堂，而是课堂之外可以反复翻看、反复动手的补充。</p>

      <h2>我们怎样组织内容</h2>
      <p>每个实验都回答八个问题：这是什么？需要准备什么？怎样安全完成？会看到什么？为什么会出现？原理是什么？生活中用在哪里？还能怎样改变条件继续探索？</p>
      <p>每个重要概念都有两层解释：<strong>儿童版</strong>用生活语言和比喻建立直觉，<strong>进阶版</strong>引入变量、数据、公式和更完整的机制。低年级可以先读儿童版，高年级可以两版对照着读。</p>

      <h2 id="accuracy">科学准确性说明</h2>
      <p>我们尽量做到以下几点：</p>
      <ul>
        <li>区分「观察到的现象」和「对现象的解释」。例如「纸屑跳起来」是观察，「静电吸引」是解释。</li>
        <li>不把相关当因果。两个现象同时出现，不代表其中一个导致了另一个。</li>
        <li>不把复杂现象归结为单一原因。例如牛奶彩虹实验，表面张力梯度、马兰戈尼流动、脂肪与洗洁精的相互作用都参与其中。</li>
        <li>公式和数值示例经过核对，并标明单位与适用条件。</li>
        <li>不编造科学家故事。流传但不确凿的轶事会明确标注「传说」。</li>
        <li>模拟器页面明确写出简化假设，说明它只是教学示意模型。</li>
      </ul>
      <p>如果你发现内容有错误，欢迎在 <a href="${SITE.repo}" rel="noopener">GitHub 仓库</a> 提出 issue。科学内容需要不断修正，我们欢迎指正。</p>

      <h2 id="safety">实验安全声明</h2>
      <p>这是面向儿童的网站，安全优先级高于一切。</p>
      <ul>
        <li>本站<strong>不推荐</strong>任何明火、高压、爆炸、危险气体、强酸强碱、危险激光或电网实验。</li>
        <li>即使是小苏打加醋这样的低风险实验，也明确提醒<strong>不要密闭反应容器</strong>，避免气体积聚导致容器破裂。</li>
        <li>每个实验都标注了是否需要成人陪同、护目镜、手套，是否涉及热源、玻璃器皿或可能产生的气体。</li>
        <li>涉及热水、剪刀、玻璃、植物材料或清洁用品时，都给出了具体的成人陪同和操作提醒。</li>
        <li>自制净水器的出水<strong>绝对不能饮用</strong>，实验后必须倒掉。</li>
      </ul>
      <p>请记住：一个实验被称为「儿童实验」，并不意味着它自动安全。做之前请和家长或老师一起读一遍步骤和安全提示。</p>

      <h2>关于隐私</h2>
      <p>本站没有服务器后端，不收集姓名、学校、地址、联系方式等任何个人信息，也没有广告和追踪代码。收藏、进度、观察记录和答题成绩只保存在你自己浏览器的 localStorage 里，清除浏览器数据就会消失。</p>

      <h2>技术说明</h2>
      <p>本站使用 Vite 构建的多页面静态网站，交互全部用原生 HTML、CSS、JavaScript 与 SVG 实现，没有使用前端框架。所有插画均为本地文件，不依赖第三方图片服务器。源码托管在 <a href="${SITE.repo}" rel="noopener">GitHub</a>。</p>

      <h2>认识你的科学伙伴</h2>
      <p>在实验步骤、原理文章和挑战里，你会遇到这几位伙伴：小小科学家负责动手，机器人 Wonder 负责追问「你怎么知道」，实验器材们负责提醒安全。</p>
      <div class="partners">
        <div class="partner"><img src="/assets/images/characters/kid.svg" alt="小小科学家：戴护目镜、穿实验服的儿童科学探索者" width="140" height="140" loading="lazy"><strong>小小科学家</strong><span>负责动手，也负责把看到的现象记下来。</span></div>
        <div class="partner"><img src="/assets/images/characters/wonder.svg" alt="科学机器人 Wonder：白色机身与屏幕脸" width="140" height="140" loading="lazy"><strong>机器人 Wonder</strong><span>负责解释原理，也负责多问一句「证据呢」。</span></div>
        <div class="partner"><img src="/assets/images/characters/tube.svg" alt="拟人化试管小博：装着红色液体的试管角色" width="140" height="140" loading="lazy"><strong>试管小博</strong><span>提醒你：不要把不同的化学品混在一起。</span></div>
        <div class="partner"><img src="/assets/images/characters/bulb.svg" alt="拟人化灯泡亮亮：发光的黄色灯泡角色" width="140" height="140" loading="lazy"><strong>灯泡亮亮</strong><span>负责点亮「原来如此」的那一刻。</span></div>
        <div class="partner"><img src="/assets/images/characters/magnet.svg" alt="拟人化磁铁：红色 N 极与蓝色 S 极的马蹄形磁铁" width="140" height="140" loading="lazy"><strong>磁铁 N 与 S</strong><span>提醒你：同名磁极相斥，异名磁极相吸。</span></div>
        <div class="partner"><img src="/assets/images/characters/gear.svg" alt="拟人化齿轮咔嗒：带表情的绿色齿轮" width="140" height="140" loading="lazy"><strong>齿轮咔嗒</strong><span>负责把转动传下去，也负责提醒你数齿数。</span></div>
      </div>

      <h2>内容规模</h2>
      <div class="stats" style="margin-top:var(--space-4)">
        <div class="stat"><strong>${experimentStats.total}</strong><span>个实验</span></div>
        <div class="stat"><strong>${topics.length}</strong><span>个专题</span></div>
        <div class="stat"><strong>${tools.length}</strong><span>个互动工具</span></div>
        <div class="stat"><strong>${scientists.length}</strong><span>位科学家</span></div>
      </div>
      <p style="margin-top:var(--space-6)"><a class="btn btn--primary" href="${url('experiments/')}">开始探索实验</a></p>
    </div>
  </section>`;

  return layout({
    title: '关于本站：教育理念、科学准确性与安全声明 · 奇妙科学探索馆',
    description: '奇妙科学探索馆的教育理念、内容组织方式、科学准确性原则、儿童实验安全声明与隐私说明。',
    path: 'about/',
    bodyClass: 'page--about',
    main,
  });
}

/* ------------------------------------------------------------------ */
/* 家长与教师指南                                                      */
/* ------------------------------------------------------------------ */

export function buildForParents() {
  const adultList = experiments.filter((e) => e.safety.adult).slice(0, 8);

  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '家长与教师指南' }])}
      <p class="eyebrow" style="margin-top:var(--space-4)">For Parents & Teachers</p>
      <h1>家长与教师指南</h1>
      <p class="page-hero__lead">怎样陪孩子做实验，既不包办，也不放任？这一页写给大人：安全边界、陪伴方式、常见问题的处理，以及怎样把「做完」变成「想明白」。</p>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container container-narrow prose">
      <h2>一、做之前的三个确认</h2>
      <ol>
        <li><strong>确认安全等级。</strong>先看实验页面顶部的「安全等级」和六个安全标识：成人陪同、护目镜、手套、热源、玻璃器皿、可能产生气体。</li>
        <li><strong>确认材料真实可得。</strong>不要用「看起来差不多」的化学品替代。厨房里的食盐和小苏打可以互换使用场景很有限，洁厕灵、管道疏通剂等绝不能拿来玩。</li>
        <li><strong>确认孩子知道「停止信号」。</strong>约定一句话，比如「停一下」，出现异味、破损、液体溅出或身体不适时立刻停止。</li>
      </ol>

      <h2>二、绝对不做的实验</h2>
      <p>本站不会推荐以下内容：明火加热、密闭容器反应、高压装置、爆炸物、自制危险气体、强酸强碱、危险激光、直接接触市电的实验。即使网络上流传「看起来很酷」的版本，也请不要让孩子尝试。</p>
      <p>小苏打与白醋是安全的经典实验，但必须遵守一条：<strong>不要盖紧瓶盖或塞住瓶口</strong>。产生的二氧化碳在密闭容器中会积聚压力，可能把容器顶开甚至撑裂。</p>

      <h2>三、怎样陪，而不是替他做</h2>
      <p>建议把一次实验分成四段，每段都让孩子自己先说：</p>
      <ol>
        <li><strong>预测：</strong>「你觉得会发生什么？为什么这样想？」</li>
        <li><strong>操作：</strong>危险步骤由成人完成，其余尽量让孩子动手，包括量取、搅拌、记录。</li>
        <li><strong>观察：</strong>「你看到了什么？和你猜的一样吗？」提醒孩子区分「看到的」和「想到的」。</li>
        <li><strong>解释：</strong>一起读原理部分。低年级读儿童版，高年级可以读进阶版，再回到实验现象对照。</li>
      </ol>
      <p>如果孩子的预测错了，不要急着纠正。先问：「你觉得哪里和你想的不一样？」错误预测是最好的学习起点。</p>

      <h2>四、关于学习记录</h2>
      <p>网站用浏览器本地存储保存收藏、完成标记、观察记录和答题成绩。它不需要注册，也不会上传数据。如果多人共用一台设备，记录会混在一起；可以在浏览器里为不同孩子使用不同的浏览器配置文件，或定期一起清理。</p>

      <h2>五、给科学老师的建议</h2>
      <ul>
        <li>实验页的「实验前的问题」可以直接作为课堂导入。</li>
        <li>「观察记录表」可以打印或抄写，作为学生的实验记录单。</li>
        <li>「常见误区」适合作课堂辨析，「实验拓展」可以作为分层作业。</li>
        <li>「实验设计挑战」工具适合用来讲变量控制与对照实验，但需要教师检查学生填写的控制变量是否合理。</li>
        <li>模拟器是示意模型，请勿用于定量实验数据处理。</li>
      </ul>

      <h2>六、这些实验需要成人陪同</h2>
      <p>以下是部分标注了「需成人协助」的实验。完整列表可以在实验页筛选查看。</p>
      <ul>
        ${adultList.map((e) => `<li><a href="${url(`experiments/${e.slug}/`)}">${esc(e.title)}</a> · ${esc(e.safety.level)} · ${e.time} 分钟</li>`).join('')}
      </ul>

      <h2>七、屏幕时间与延伸</h2>
      <p>我们更希望孩子「看完就去动手」，而不是一直滑动页面。建议一次只做一个实验，做完在纸上画一张图或写三句话，再回到网站记录。阅读原理文章时，可以一次读一节，读完用自己的话讲给家人听。</p>

      <div class="callout callout--safe" style="margin-top:var(--space-6)">
        <span class="callout__icon" aria-hidden="true">${icon('shield', { size: 22 })}</span>
        <div class="callout__body">
          <p class="callout__title">如果发生意外</p>
          <p>立即停止实验，远离现场。皮肤接触不明液体用大量清水冲洗；眼睛溅入异物或液体，用清水持续冲洗并尽快就医；误食任何实验材料，立刻联系当地急救并带上材料包装。不要自行催吐。</p>
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: '家长与教师指南：安全边界与陪伴方式 · 奇妙科学探索馆',
    description: '给家长和小学科学老师的使用指南：实验前的安全确认、绝不做的高危实验、怎样陪孩子观察与解释、学习记录说明、课堂使用建议与意外处理。',
    path: 'for-parents/',
    bodyClass: 'page--parents',
    main,
  });
}

/* ------------------------------------------------------------------ */
/* 搜索页                                                              */
/* ------------------------------------------------------------------ */

export function buildSearchPage() {
  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '搜索' }])}
      <p class="eyebrow" style="margin-top:var(--space-4)">Search</p>
      <h1>搜索实验、原理与工具</h1>
      <p class="page-hero__lead">输入关键词，例如「密度」「彩虹」「种子」「磁铁」「变量」，会同时搜索实验、专题、原理文章和互动工具。</p>
      <form class="filter-bar" style="margin-top:var(--space-5);max-width:680px" role="search" data-search-page-form onsubmit="return false">
        <div class="filter-bar__group" style="flex:1">
          <label class="visually-hidden" for="page-search">搜索关键词</label>
          <span class="field" style="width:100%">
            <input id="page-search" type="search" placeholder="输入关键词…" style="width:100%;min-width:0" data-search-page-input autofocus>
          </span>
        </div>
        <button class="btn btn--primary" type="submit">${icon('search', { size: 16 })} 搜索</button>
      </form>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container container-narrow">
      <p class="result-count" data-search-page-count>输入关键词开始搜索</p>
      <div class="search-results" data-search-page-results style="padding:0;background:transparent"></div>
      <div class="aside-card" style="margin-top:var(--space-6)">
        <h3>热门关键词</h3>
        <div class="concept-cloud">
          ${['密度', '彩虹', '磁铁', '种子发芽', '二氧化碳', '表面张力', '杠杆', '月相', '变量', '光合作用']
            .map((k) => `<a class="concept-tag" href="${url(`search/?q=${encodeURIComponent(k)}`)}" data-hot-keyword="${esc(k)}">${esc(k)}</a>`)
            .join('')}
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: '搜索 · 奇妙科学探索馆',
    description: '搜索 ScienceWonder 的实验、科学专题、原理文章与互动工具。',
    path: 'search/',
    bodyClass: 'page--search',
    main,
    scripts: ['/src/pages/search.js'],
    noindex: true,
  });
}

/* ------------------------------------------------------------------ */
/* 404                                                                 */
/* ------------------------------------------------------------------ */

export function build404() {
  const picks = ['rainbow-milk', 'moon-phases', 'paper-bridge', 'seed-germination']
    .map((s) => experimentBySlug[s])
    .filter(Boolean);

  const main = `<section class="section">
    <div class="container container-narrow" style="text-align:center">
      <p class="eyebrow" style="justify-content:center">404</p>
      <h1 style="font-size:var(--text-4xl);margin:var(--space-4) 0">这个页面好像藏起来了</h1>
      <p class="lead">你要找的页面可能已经移动，或者链接里有一个小错误。不如从下面这些地方继续探索？</p>
      <div class="hero__actions" style="justify-content:center;margin-top:var(--space-6)">
        <a class="btn btn--primary" href="${url('')}">回到首页</a>
        <a class="btn btn--ghost" href="${url('experiments/')}">浏览全部实验</a>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      ${sectionHead({ eyebrow: 'Try these', title: '也许你想找的是这些实验' })}
      <div class="grid grid--4">
        ${picks.map((e) => expCard(e)).join('')}
      </div>
    </div>
  </section>`;

  return layout({
    title: '页面没有找到（404）· 奇妙科学探索馆',
    description: '这个页面不存在或已经移动。可以回到首页，或浏览 68 个科学实验。',
    path: '404.html',
    bodyClass: 'page--404',
    main,
    noindex: true,
  });
}