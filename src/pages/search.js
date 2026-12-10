/**
 * ScienceWonder · 搜索页
 * 读取 public/search-index.json，按关键词分组展示结果。
 */

import { qs, qsa, on, base, esc, debounce } from '../lib/util.js';

const TYPE_ICON = { 专题: '🧭', 实验: '🧪', 原理: '💡', 工具: '🛠️', 科学家: '🔬' };
const ORDER = ['实验', '专题', '原理', '工具', '科学家'];

function init() {
  const form = qs('[data-search-page-form]');
  const input = qs('[data-search-page-input]');
  const countEl = qs('[data-search-page-count]');
  const box = qs('[data-search-page-results]');
  if (!input || !box) return;

  let index = [];
  let ready = false;

  const load = () =>
    fetch(`${base()}search-index.json`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        index = Array.isArray(data) ? data : [];
        ready = true;
        return index;
      })
      .catch((err) => {
        console.warn('[ScienceWonder] 搜索索引加载失败。', err);
        index = [];
        ready = true;
        return index;
      });

  const run = (query) => {
    const q = String(query || '').trim().toLowerCase();
    const url = new URL(window.location.href);
    if (q) url.searchParams.set('q', query.trim());
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url.toString());

    if (!q) {
      if (countEl) countEl.textContent = '输入关键词开始搜索';
      box.innerHTML = '<p class="search-empty">试试「密度」「彩虹」「种子发芽」「变量」，或者直接浏览全部实验。</p>';
      return;
    }

    const rows = index.filter((row) => {
      const hay = `${row.title} ${row.sub || ''} ${row.keywords || ''}`.toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });

    if (countEl) countEl.textContent = `找到 ${rows.length} 条与「${query.trim()}」相关的内容`;

    if (!rows.length) {
      box.innerHTML = `<div class="search-empty">
        <p>没有找到相关内容。</p>
        <p>换一个更短的关键词，或者去 <a href="${base()}experiments/">全部实验</a> 按专题、年级筛选。</p>
      </div>`;
      return;
    }

    let html = '';
    ORDER.forEach((type) => {
      const list = rows.filter((row) => row.type === type);
      if (!list.length) return;
      html += `<p class="search-results__group-title">${type} · ${list.length}</p>`;
      html += list
        .map(
          (row) => `<a class="search-result" href="${row.url}">
            <span class="search-result__thumb search-result__thumb--icon" aria-hidden="true">${TYPE_ICON[type] || '🔎'}</span>
            <span class="search-result__body">
              <span class="search-result__title">${esc(row.title)}</span>
              <span class="search-result__meta">${esc(row.sub || '')}</span>
            </span>
          </a>`
        )
        .join('');
    });
    box.innerHTML = html;
  };

  const initial = new URLSearchParams(window.location.search).get('q') || '';
  input.value = initial;
  load().then(() => run(initial));

  on(input, 'input', debounce(() => {
    if (ready) run(input.value);
    else load().then(() => run(input.value));
  }, 200));

  on(form, 'submit', (event) => {
    event.preventDefault();
    if (ready) run(input.value);
    else load().then(() => run(input.value));
  });

  qsa('[data-hot-keyword]').forEach((link) =>
    on(link, 'click', () => {
      // 让链接正常跳转，同时立即刷新结果
      window.setTimeout(() => {
        const q = new URLSearchParams(window.location.search).get('q') || '';
        input.value = q;
        run(q);
      }, 60);
    })
  );
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();