/**
 * ScienceWonder · 我的实验室
 * 展示收藏、已完成实验、观察记录、最近浏览与闯关成绩。
 */

import { qs, qsa, on, siteUrl, esc, jsonBlock, toast } from '../lib/util.js';
import { state, counts, clearAll, removeRecord, formatDate } from '../lib/store.js';

const catalog = jsonBlock('lab-catalog', []);
const quizMeta = jsonBlock('lab-quiz-meta', []);

const bySlug = new Map(catalog.map((item) => [item.slug, item]));

function cardHtml(item, { removable = false } = {}) {
  if (!item) return '';
  const href = siteUrl(`experiments/${item.slug}/`);
  return `<article class="exp-card">
    <div class="exp-card__media">
      <a href="${href}" aria-label="打开实验：${esc(item.title)}">
        <img src="${esc(item.cover)}" alt="${esc(item.title)}实验封面插画" width="640" height="400" loading="lazy" decoding="async">
      </a>
      <div class="exp-card__flags"><span class="badge badge--soft">${esc(item.topic)}</span></div>
      ${removable ? `<button class="exp-card__fav" type="button" data-fav="${item.slug}" aria-pressed="true" aria-label="取消收藏：${esc(item.title)}">♥</button>` : ''}
    </div>
    <div class="exp-card__body">
      <span class="exp-card__topic">${esc(item.grade)}</span>
      <h3><a href="${href}">${esc(item.title)}</a></h3>
      <p class="exp-card__desc">${esc(item.subtitle)}</p>
      <div class="exp-card__meta"><span>约 ${item.time} 分钟</span></div>
    </div>
  </article>`;
}

function emptyHtml(icon, title, text, cta) {
  return `<div class="empty-state" style="grid-column:1/-1">
    <span class="empty-state__icon" aria-hidden="true">${icon}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    ${cta ? `<p style="margin-top:var(--space-4)"><a class="btn btn--primary btn--small" href="${siteUrl('experiments/')}">去挑一个实验</a></p>` : ''}
  </div>`;
}

function paintFavorites() {
  const box = qs('[data-lab-favorites]');
  if (!box) return;
  const items = state().favorites.map((slug) => bySlug.get(slug)).filter(Boolean);
  box.innerHTML = items.length
    ? items.map((item) => cardHtml(item, { removable: true })).join('')
    : emptyHtml('❤️', '还没有收藏任何实验', '在实验卡片或实验页面点一下爱心，就会出现在这里。', true);
}

function paintCompleted() {
  const box = qs('[data-lab-completed]');
  if (!box) return;
  const items = state().completed.map((slug) => bySlug.get(slug)).filter(Boolean);
  box.innerHTML = items.length
    ? items.map((item) => cardHtml(item)).join('')
    : emptyHtml('✅', '还没有完成记录', '在实验页面点「标记为已完成」，进度就会保存在这里。', true);
}

function paintRecords() {
  const box = qs('[data-lab-records]');
  if (!box) return;
  const records = state().records;
  if (!records.length) {
    box.innerHTML = '<p class="text-muted" style="margin:0;font-size:var(--text-sm)">还没有记录。写下的内容会按时间倒序显示。</p>';
    return;
  }
  box.innerHTML = records
    .map(
      (r) => `<div class="record-item">
        <div>
          <strong>${esc(r.title || r.slug)}</strong>
          <span>${formatDate(r.at)}</span>
          <p style="margin:6px 0 0;font-size:var(--text-sm);color:var(--ink-2);white-space:pre-wrap">${esc(r.text)}</p>
        </div>
        <div class="record-item__actions">
          <a class="mini-btn" href="${siteUrl(`experiments/${r.slug}/`)}">打开实验</a>
          <button class="mini-btn" type="button" data-record-del="${r.id}">删除</button>
        </div>
      </div>`
    )
    .join('');
}

function paintRecent() {
  const box = qs('[data-lab-recent]');
  if (!box) return;
  const recent = state().recent;
  if (!recent.length) {
    box.innerHTML = '<p class="text-muted" style="font-size:var(--text-sm)">最近还没有浏览记录。</p>';
    return;
  }
  box.innerHTML = recent
    .map(
      (r) => `<div class="record-item">
        <div>
          <strong>${esc(r.title || r.slug)}</strong>
          <span>${esc(r.topic || '实验')} · ${formatDate(r.at)}</span>
        </div>
        <div class="record-item__actions">
          <a class="mini-btn" href="${siteUrl(`experiments/${r.slug}/`)}">继续查看</a>
        </div>
      </div>`
    )
    .join('');
}

function paintQuiz() {
  const box = qs('[data-lab-quiz]');
  if (!box) return;
  const results = state().quiz;
  const rows = quizMeta.filter((q) => results[q.slug]);
  if (!rows.length) {
    box.innerHTML = '<p class="text-muted" style="font-size:var(--text-sm)">还没有答题记录。<a href="' + siteUrl('challenges/') + '">去闯一关</a>。</p>';
    return;
  }
  box.innerHTML = rows
    .map((q) => {
      const r = results[q.slug];
      return `<div class="record-item">
        <div>
          <strong>${esc(q.title)}</strong>
          <span>最好 ${r.best} / ${r.total} 题 · 共 ${r.attempts || 1} 次尝试 · ${formatDate(r.at)}</span>
        </div>
        <div class="record-item__actions">
          <a class="mini-btn" href="${siteUrl(`challenges/#quiz`)}">再闯一次</a>
        </div>
      </div>`;
    })
    .join('');
}

function paintCounts() {
  const c = counts();
  qsa('[data-lab-count]').forEach((el) => {
    const key = el.dataset.labCount;
    el.textContent = String(c[key] ?? 0);
  });
}

function paintAll() {
  paintCounts();
  paintFavorites();
  paintCompleted();
  paintRecords();
  paintRecent();
  paintQuiz();
}

function init() {
  paintAll();

  on(document, 'click', (event) => {
    const del = event.target.closest('[data-record-del]');
    if (del) {
      removeRecord(del.dataset.recordDel);
      paintAll();
      toast('记录已删除');
    }
  });

  on(qs('[data-lab-clear]'), 'click', () => {
    const ok = window.confirm('确定要清空所有收藏、完成记录、观察记录和闯关成绩吗？清空后无法恢复。');
    if (!ok) return;
    clearAll();
    paintAll();
    toast('本地学习数据已清空');
  });

  document.addEventListener('sw:change', paintAll);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();