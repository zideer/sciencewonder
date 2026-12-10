/**
 * ScienceWonder · 互动工具列表页与六个工具页
 */

import {
  SITE, esc, url, layout, breadcrumb, sectionHead, icon, toolCard, topicStyle, tools,
} from './site.mjs';

export function buildToolsIndex() {
  const main = `<section class="page-hero">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学工具' }])}
      <div class="page-hero__grid" style="margin-top:var(--space-4)">
        <div>
          <p class="eyebrow">Simulators</p>
          <h1>六个可以动手「拧」的互动科学工具</h1>
          <p class="page-hero__lead">调一个角度、改一个重量、换一种液体，看看结果会怎么变。所有工具都可以在手机和电脑上直接使用，不需要安装任何软件。</p>
          <div class="page-hero__meta">
            <span class="badge badge--soft">6 个模拟器</span>
            <span class="badge badge--outline">实时计算</span>
            <span class="badge badge--outline">附科学解释</span>
          </div>
        </div>
        <div class="page-hero__art">
          <img src="/assets/images/illustrations/tools-hero.svg" alt="互动工具插画：光路、磁场、杠杆和密度方块" width="800" height="600">
        </div>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      <div class="grid grid--auto-320">
        ${tools.map((t) => toolCard(t)).join('\n        ')}
      </div>
      <div class="callout callout--info" style="margin-top:var(--space-8)">
        <span class="callout__icon" aria-hidden="true">${icon('info', { size: 22 })}</span>
        <div class="callout__body">
          <p class="callout__title">这些是教学示意模型，不是精确的物理仿真</p>
          <p>每个工具都做了合理的简化，例如忽略空气阻力、忽略横杆自重、把物体当作均匀立方体。它们适合帮助理解概念和观察趋势，不能用于真实的工程计算。每个工具页面底部都写明了具体的简化假设。</p>
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: '互动科学工具：光路、磁场、杠杆、密度、彩虹与实验设计 · 奇妙科学探索馆',
    description: '六个可操作的儿童科学模拟器：光的反射与折射、条形磁铁磁场、杠杆平衡、密度与浮沉、彩虹色散，以及实验设计训练器。实时计算，附科学解释与简化假设说明。',
    path: 'tools/',
    section: 'tools',
    bodyClass: 'page--tools',
    main,
  });
}

/* ------------------------------------------------------------------ */
/* 通用工具页骨架                                                      */
/* ------------------------------------------------------------------ */

function controlRow({ id, label, min, max, step, value, unit, hint, output }) {
  return `<div class="control-row">
    <div class="control-row__top">
      <label class="control-row__label" for="${id}">${label}</label>
      <output class="control-row__value" data-out="${output || id}" for="${id}">${value}${unit || ''}</output>
    </div>
    <input class="slider" type="range" id="${id}" min="${min}" max="${max}" step="${step || 1}" value="${value}" data-input="${output || id}" style="--fill:${((value - min) / (max - min)) * 100}%">
    ${hint ? `<p class="control-row__hint">${hint}</p>` : ''}
  </div>`;
}

function segmented({ label, name, options, hint }) {
  return `<div class="control-row">
    <div class="control-row__top"><span class="control-row__label">${label}</span></div>
    <div class="segmented" role="group" aria-label="${label}">
      ${options
        .map(
          (o, i) => `<button type="button" data-seg="${name}" data-value="${o.value}" aria-pressed="${i === 0 ? 'true' : 'false'}">${o.label}</button>`
        )
        .join('')}
    </div>
    ${hint ? `<p class="control-row__hint">${hint}</p>` : ''}
  </div>`;
}

function switchRow({ label, name, checked = false, hint }) {
  return `<div class="switch-row">
    <span class="switch-row__label">${label}${hint ? `<span class="text-muted" style="display:block;font-size:var(--text-xs);font-weight:600">${hint}</span>` : ''}</span>
    <label class="switch"><input type="checkbox" data-toggle="${name}"${checked ? ' checked' : ''}><span class="switch__track"></span><span class="visually-hidden">${label}</span></label>
  </div>`;
}

function readoutItem(label, key, tone, value = '—') {
  return `<div class="readout__item"><span class="readout__label">${label}</span><span class="readout__value${tone ? ` readout__value--${tone}` : ''}" data-readout="${key}">${value}</span></div>`;
}

const TOOL_STAGES = {
  'light-simulator': {
    title: '光路图',
    tag: '实时',
    hint: '拖动「入射角」滑块，或点击介质切换按钮',
    controls: () => `
      ${controlRow({ id: 'angle', label: '入射角 θ₁', min: 0, max: 89, value: 45, unit: '°', output: 'angle', hint: '入射光线与法线的夹角。0° 表示垂直射入界面。' })}
      ${segmented({
        label: '下方介质',
        name: 'medium',
        options: [
          { label: '水 1.33', value: '1.33' },
          { label: '玻璃 1.50', value: '1.50' },
          { label: '钻石 2.42', value: '2.42' },
        ],
        hint: '折射率 n 越大，光线偏折越明显。',
      })}
      ${segmented({
        label: '光的行进方向',
        name: 'direction',
        options: [
          { label: '空气 → 介质', value: 'in' },
          { label: '介质 → 空气', value: 'out' },
        ],
      })}
      ${switchRow({ label: '显示法线', name: 'normal', checked: true })}
      ${switchRow({ label: '显示角度标注', name: 'labels', checked: true })}`,
    readouts: () => `
      ${readoutItem('入射角 θ₁', 'in1', 'blue', '45.0°')}
      ${readoutItem('反射角 θ₂', 'in2', 'green', '45.0°')}
      ${readoutItem('折射角 θ₃', 'in3', 'purple', '32.1°')}
      ${readoutItem('临界角', 'critical', 'orange', '—')}`,
  },
  'magnet-simulator': {
    title: '磁场线示意',
    tag: '可拖动',
    hint: '用鼠标或手指拖动磁铁，改变它的位置',
    controls: () => `
      ${segmented({
        label: '磁铁方向',
        name: 'orient',
        options: [
          { label: '水平', value: 'h' },
          { label: '竖直', value: 'v' },
        ],
      })}
      <div class="control-row">
        <div class="control-row__top"><span class="control-row__label">磁极</span></div>
        <div class="segmented" role="group" aria-label="磁极方向">
          <button type="button" data-seg="flip" data-value="1" aria-pressed="true">N 左 S 右</button>
          <button type="button" data-seg="flip" data-value="-1" aria-pressed="false">S 左 N 右</button>
        </div>
        <p class="control-row__hint">磁体外部，磁场线从 N 极出发，回到 S 极。</p>
      </div>
      ${switchRow({ label: '显示磁场线', name: 'lines', checked: true })}
      ${switchRow({ label: '显示小磁针', name: 'needle', checked: true, hint: '小磁针 N 极的指向就是该点的磁场方向' })}`,
    readouts: () => `
      ${readoutItem('磁铁位置', 'pos', 'blue', '中心')}
      ${readoutItem('左侧磁极', 'poleL', 'orange', 'N')}
      ${readoutItem('右侧磁极', 'poleR', 'green', 'S')}
      ${readoutItem('磁场线条数', 'count', 'purple', '12')}`,
  },
  'lever-lab': {
    title: '杠杆平衡实验台',
    tag: '实时计算',
    hint: '调整两侧的重量与力臂，让横杆保持水平',
    controls: () => `
      ${controlRow({ id: 'pivot', label: '支点位置', min: 20, max: 80, value: 50, unit: '%', output: 'pivot', hint: '支点越靠近一侧，那一侧的力臂就越短。' })}
      ${controlRow({ id: 'w1', label: '左侧重量 F₁', min: 1, max: 20, value: 4, unit: ' N', output: 'w1' })}
      ${controlRow({ id: 'l1', label: '左侧力臂 L₁', min: 0.1, max: 2, step: 0.1, value: 1.0, unit: ' m', output: 'l1' })}
      ${controlRow({ id: 'w2', label: '右侧重量 F₂', min: 1, max: 20, value: 4, unit: ' N', output: 'w2' })}
      ${controlRow({ id: 'l2', label: '右侧力臂 L₂', min: 0.1, max: 2, step: 0.1, value: 1.0, unit: ' m', output: 'l2' })}`,
    readouts: () => `
      ${readoutItem('左侧力矩 M₁', 'm1', 'orange', '4.0 N·m')}
      ${readoutItem('右侧力矩 M₂', 'm2', 'green', '4.0 N·m')}
      ${readoutItem('力矩差', 'diff', 'purple', '0.0 N·m')}
      ${readoutItem('状态', 'state', 'blue', '平衡')}`,
    status: true,
  },
  'density-lab': {
    title: '浮沉实验槽',
    tag: '实时计算',
    hint: '改变物体质量、体积或液体密度，观察方块上浮与下沉',
    controls: () => `
      ${controlRow({ id: 'mass', label: '物体质量 m', min: 10, max: 600, step: 10, value: 100, unit: ' g', output: 'mass' })}
      ${controlRow({ id: 'volume', label: '物体体积 V', min: 20, max: 800, step: 10, value: 200, unit: ' cm³', output: 'volume' })}
      ${segmented({
        label: '液体种类',
        name: 'liquid',
        options: [
          { label: '水 1.00', value: '1.00' },
          { label: '植物油 0.92', value: '0.92' },
          { label: '盐水 1.10', value: '1.10' },
          { label: '酒精 0.79', value: '0.79' },
        ],
      })}
      ${switchRow({ label: '显示受力箭头', name: 'forces', checked: true, hint: '重力向下，浮力向上' })}`,
    readouts: () => `
      ${readoutItem('物体密度 ρ物', 'rho', 'green', '0.50 g/cm³')}
      ${readoutItem('液体密度 ρ液', 'rhoL', 'blue', '1.00 g/cm³')}
      ${readoutItem('浮力 F浮', 'buoy', 'purple', '1.96 N')}
      ${readoutItem('状态', 'state', 'orange', '上浮')}`,
    status: true,
  },
  'rainbow-lab': {
    title: '色散光路',
    tag: '七色光',
    hint: '改变入射角和介质，观察不同颜色的光被「分开」的程度',
    controls: () => `
      ${controlRow({ id: 'angle', label: '入射角', min: 20, max: 75, value: 48, unit: '°', output: 'angle' })}
      ${segmented({
        label: '分光介质',
        name: 'medium',
        options: [
          { label: '水滴', value: 'water' },
          { label: '玻璃棱镜', value: 'prism' },
        ],
      })}
      ${switchRow({ label: '显示波长标注', name: 'labels', checked: true })}
      ${switchRow({ label: '模拟两次折射（彩虹光路）', name: 'twice', checked: true })}`,
    readouts: () => `
      ${readoutItem('红光偏折角', 'red', 'orange', '—')}
      ${readoutItem('紫光偏折角', 'violet', 'purple', '—')}
      ${readoutItem('色散角 Δ', 'spread', 'blue', '—')}
      ${readoutItem('白光入射角', 'incident', 'green', '48.0°')}`,
  },
  'experiment-designer': {
    title: '实验设计工作台',
    tag: '生成报告',
    hint: '按 1—6 步填写，右侧会实时生成你的实验设计报告',
    controls: null,
    readouts: null,
  },
};

function toolBody(tool) {
  const stage = TOOL_STAGES[tool.slug];
  if (!stage) return '';
  if (tool.slug === 'experiment-designer') {
    return designerBody(tool);
  }
  return `<div class="tool-layout">
    <div class="tool-stage ${tool.toneClass}" style="${tool.toneClass === 'tone-green' ? '--tone:var(--green)' : ''}">
      <div class="tool-stage__head">
        <p class="tool-stage__title">${stage.title} <span>${stage.tag}</span></p>
        <p class="tool-stage__hint">${stage.hint}</p>
      </div>
      <div class="tool-stage__canvas" data-tool-canvas="${tool.slug}">
        <p class="text-muted" style="padding:2rem;text-align:center">正在加载模拟器……如果长时间没有显示，请检查浏览器是否启用了 JavaScript。</p>
      </div>
      <div class="tool-stage__foot">
        <span>教学示意模型</span>
        <span>${tool.grade[0]}–${tool.grade[1]} 年级 · 约 ${tool.minutes}&nbsp;分钟</span>
      </div>
    </div>
    <div class="tool-controls">
      <div class="control-panel">
        <h2>参数调节</h2>
        ${stage.controls()}
      </div>
      <div class="control-panel">
        <h2>实时读数</h2>
        <div class="readout">${stage.readouts()}</div>
        <div class="status-banner status-banner--balanced" data-tool-status${stage.status ? '' : ' hidden'}>
          <span class="status-banner__icon" aria-hidden="true">${icon('check', { size: 18 })}</span>
          <div><strong data-status-title>状态提示</strong><p data-status-text></p></div>
        </div>
      </div>
    </div>
  </div>`;
}

function designerBody(tool) {
  return `<div class="designer tool-layout">
    <form class="designer__form" data-designer>
      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">1</span><h3>你想研究什么问题？</h3></div>
        <p class="control-row__hint">好问题要具体，而且能用观察或测量回答。</p>
        <div class="designer__chips" data-chips="question">
          <button type="button" data-chip="光照时间会影响绿豆发芽的速度吗？">光照与发芽</button>
          <button type="button" data-chip="水温会影响白糖溶解的快慢吗？">水温与溶解</button>
          <button type="button" data-chip="纸桥的形状会影响它能承受的硬币数量吗？">纸桥与承重</button>
          <button type="button" data-chip="不同材料的杯子，装热水后降温速度一样吗？">材料与保温</button>
        </div>
        <label class="visually-hidden" for="d-question">实验问题</label>
        <textarea id="d-question" rows="2" data-field="question" placeholder="例如：光照时间会影响绿豆发芽的速度吗？"></textarea>
      </div>

      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">2</span><h3>你的假设是什么？</h3></div>
        <p class="control-row__hint">假设是一个可以被检验的猜测，不是结论。</p>
        <label class="visually-hidden" for="d-hypo">实验假设</label>
        <textarea id="d-hypo" rows="2" data-field="hypothesis" placeholder="例如：光照时间越长，绿豆发芽越快。"></textarea>
      </div>

      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">3</span><h3>你要改变哪个条件？（自变量）</h3></div>
        <div class="designer__chips" data-chips="independent">
          <button type="button" data-chip="光照时间">光照时间</button>
          <button type="button" data-chip="水温">水温</button>
          <button type="button" data-chip="纸桥形状">纸桥形状</button>
          <button type="button" data-chip="杯子材料">杯子材料</button>
        </div>
        <label class="visually-hidden" for="d-ind">自变量</label>
        <input id="d-ind" type="text" data-field="independent" placeholder="只写一个条件">
      </div>

      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">4</span><h3>哪些条件必须保持不变？</h3></div>
        <div class="designer__chips" data-chips="controls" data-multi="true">
          <button type="button" data-chip="水量相同">水量相同</button>
          <button type="button" data-chip="温度相同">温度相同</button>
          <button type="button" data-chip="种子数量相同">种子数量相同</button>
          <button type="button" data-chip="容器大小相同">容器大小相同</button>
          <button type="button" data-chip="放置位置相同">放置位置相同</button>
          <button type="button" data-chip="测量时间相同">测量时间相同</button>
        </div>
        <label class="visually-hidden" for="d-controls">控制变量</label>
        <input id="d-controls" type="text" data-field="controls" placeholder="可以点上面的标签快速填入，也可以自己写">
      </div>

      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">5</span><h3>你准备怎样记录结果？（因变量）</h3></div>
        <div class="designer__chips" data-chips="dependent">
          <button type="button" data-chip="每天测量株高（毫米）">株高</button>
          <button type="button" data-chip="记录完全溶解所需时间（秒）">溶解时间</button>
          <button type="button" data-chip="记录承受的硬币数量（枚）">承重数量</button>
          <button type="button" data-chip="每 5 分钟记录一次水温（℃）">水温变化</button>
        </div>
        <label class="visually-hidden" for="d-dep">因变量</label>
        <input id="d-dep" type="text" data-field="dependent" placeholder="用什么数据来描述结果？">
      </div>

      <div class="designer__step">
        <div class="designer__step-head"><span class="designer__step-num">6</span><h3>你的结论是什么？</h3></div>
        <p class="control-row__hint">结论要基于数据。如果还没做实验，可以先写下「预期结论」，做完再回来修改。</p>
        <label class="visually-hidden" for="d-conclusion">实验结论</label>
        <textarea id="d-conclusion" rows="3" data-field="conclusion" placeholder="例如：在其他条件相同的情况下，光照 8 小时的绿豆比光照 4 小时的发芽更快。"></textarea>
        <div class="hero__actions" style="margin-top:var(--space-4)">
          <button class="btn btn--primary" type="submit">${icon('check-circle', { size: 16 })} 生成实验设计报告</button>
          <button class="btn btn--ghost" type="button" data-designer-reset>${icon('refresh', { size: 16 })} 清空重填</button>
        </div>
        <p class="text-muted" style="font-size:var(--text-xs);margin-top:var(--space-3)">报告只保存在你的浏览器里，不会上传。做实验之前，请先确认安全条件并让成人知晓。</p>
      </div>
    </form>

    <div class="designer__preview">
      <div class="report" data-report>
        <div class="report__head">
          <span class="report__seal" aria-hidden="true">${icon('flask', { size: 20 })}</span>
          <div><h3>我的实验设计报告</h3><span data-report-date>等待填写</span></div>
        </div>
        <ul class="report__rows">
          <li><span class="report__key">实验问题</span><span class="report__val report__val--empty" data-report-field="question">尚未填写</span></li>
          <li><span class="report__key">我的假设</span><span class="report__val report__val--empty" data-report-field="hypothesis">尚未填写</span></li>
          <li><span class="report__key">自变量（改变）</span><span class="report__val report__val--empty" data-report-field="independent">尚未填写</span></li>
          <li><span class="report__key">控制变量（不变）</span><span class="report__val report__val--empty" data-report-field="controls">尚未填写</span></li>
          <li><span class="report__key">因变量（测量）</span><span class="report__val report__val--empty" data-report-field="dependent">尚未填写</span></li>
          <li><span class="report__key">实验结论</span><span class="report__val report__val--empty" data-report-field="conclusion">尚未填写</span></li>
        </ul>
        <div class="report__foot">
          <span data-report-check>填完 6 项后可以生成完整报告</span>
          <button class="btn btn--small btn--sun" type="button" data-report-save>${icon('download', { size: 15 })} 保存到我的实验室</button>
        </div>
      </div>
      <div class="aside-card" style="margin-top:var(--space-4)">
        <h3>一份合格的实验设计，要检查这四点</h3>
        <ul class="topic-outcomes">
          <li>问题具体，可以观察或测量</li>
          <li>只改变一个自变量</li>
          <li>控制变量写得清楚</li>
          <li>结论没有超出数据支持的范围</li>
        </ul>
      </div>
    </div>
  </div>`;
}

export function buildToolPage(tool) {
  const others = tools.filter((t) => t.slug !== tool.slug);
  const stage = TOOL_STAGES[tool.slug];

  const main = `<section class="tool-hero ${tool.toneClass}">
    <div class="container">
      ${breadcrumb([{ label: '首页', href: url('') }, { label: '科学工具', href: url('tools/') }, { label: tool.short }])}
      <p class="eyebrow" style="margin-top:var(--space-4)">互动工具 ${tool.num} · ${esc(tool.tags.join(' / '))}</p>
      <h1>${esc(tool.title)}</h1>
      <p class="tool-hero__lead">${esc(tool.desc)}</p>
      <div class="page-hero__meta">
        <span class="badge badge--soft">${tool.grade[0]}—${tool.grade[1]} 年级</span>
        <span class="badge badge--outline">约 ${tool.minutes} 分钟</span>
        <span class="badge badge--outline">${esc(stage.tag)}</span>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      ${toolBody(tool)}
      <div class="sim-note">
        <strong>简化假设：</strong>${esc(tool.note)}
      </div>
      <div class="grid grid--2" style="margin-top:var(--space-6);align-items:start">
        <div class="aside-card">
          <h3>这个工具能帮你理解</h3>
          <ul class="topic-outcomes">${tool.learn.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        </div>
        <div class="aside-card">
          <h3>关键关系</h3>
          <p class="formula" style="margin-top:0">${esc(tool.formula)}</p>
          <p style="font-size:var(--text-sm);color:var(--ink-3);margin:0">先自己猜一猜：把参数调大，结果会变大还是变小？然后再动手拖动滑块验证。猜错也没关系，那正是学习发生的地方。</p>
          <a class="link-arrow" style="margin-top:var(--space-3)" href="${url('principles/')}">去找相关的原理文章 ${icon('arrow-right', { size: 14 })}</a>
        </div>
      </div>
      <nav class="tool-nav" aria-label="其他互动工具">
        ${others
          .map((t) => `<a href="${url(`tools/${t.slug}/`)}">${tool.num === t.num ? '' : t.num} ${esc(t.short)}</a>`)
          .join('\n        ')}
      </nav>
    </div>
  </section>`;

  return layout({
    title: `${tool.title} · 互动科学工具 · 奇妙科学探索馆`,
    description: `${tool.desc} 适合 ${tool.grade[0]}—${tool.grade[1]} 年级，附科学解释与简化假设说明。`,
    path: `tools/${tool.slug}/`,
    section: 'tools',
    bodyClass: 'page--tool',
    ogImage: tool.art,
    main,
    scripts: [`/src/tools/${tool.slug}.js`],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.title,
      description: tool.desc,
      url: `${SITE.origin}tools/${tool.slug}/`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any modern browser',
      inLanguage: 'zh-CN',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    },
  });
}