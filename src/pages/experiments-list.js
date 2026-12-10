/**
 * ScienceWonder · 实验列表筛选
 * 专题 / 年级 / 难度 / 关键词四个条件同时生效。
 */

import { qs, qsa, on, debounce } from '../lib/util.js';

function init() {
  const bar = qs('[data-filter-bar]');
  const list = qs('[data-exp-list]');
  if (!bar || !list) return;

  const cards = qsa('[data-exp-card]', list);
  const countEl = qs('[data-result-count]');
  const emptyEl = qs('[data-exp-empty]');
  const chips = qsa('[data-filter-topic]', bar);
  const gradeSel = qs('[data-filter-grade]', bar);
  const diffSel = qs('[data-filter-difficulty]', bar);
  const searchInput = qs('[data-filter-search]', bar);

  const filters = { topic: 'all', grade: 'all', difficulty: 'all', q: '' };

  // 支持从专题页带参数进入：experiments/?topic=physics
  const params = new URLSearchParams(window.location.search);
  if (params.get('topic')) filters.topic = params.get('topic');
  if (params.get('grade')) filters.grade = params.get('grade');
  if (params.get('difficulty')) filters.difficulty = params.get('difficulty');
  if (params.get('q')) {
    filters.q = params.get('q').toLowerCase();
    if (searchInput) searchInput.value = params.get('q');
  }

  const syncChips = () => {
    chips.forEach((chip) => {
      const active = chip.dataset.filterTopic === filters.topic;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (gradeSel) gradeSel.value = filters.grade;
    if (diffSel) diffSel.value = filters.difficulty;
  };

  const apply = () => {
    let shown = 0;
    cards.forEach((card) => {
      const grade = Number(card.dataset.gradeMin || 0);
      const gradeMax = Number(card.dataset.gradeMax || 6);
      const okTopic = filters.topic === 'all' || card.dataset.topic === filters.topic;
      const okGrade =
        filters.grade === 'all' ||
        (Number(filters.grade) >= grade && Number(filters.grade) <= gradeMax);
      const okDiff = filters.difficulty === 'all' || card.dataset.difficulty === filters.difficulty;
      const hay = (card.dataset.search || '').toLowerCase();
      const okQuery = !filters.q || filters.q.split(/\s+/).every((w) => hay.includes(w));
      const ok = okTopic && okGrade && okDiff && okQuery;
      card.hidden = !ok;
      if (ok) shown += 1;
    });

    if (countEl) {
      countEl.textContent = shown
        ? `共 ${shown} 个实验${shown === cards.length ? '' : `（全部 ${cards.length} 个）`}`
        : `没有符合条件的实验（全部 ${cards.length} 个）`;
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;

    const url = new URL(window.location.href);
    const setOrDelete = (key, value, fallback) => {
      if (value && value !== fallback) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    };
    setOrDelete('topic', filters.topic, 'all');
    setOrDelete('grade', filters.grade, 'all');
    setOrDelete('difficulty', filters.difficulty, 'all');
    setOrDelete('q', filters.q, '');
    window.history.replaceState(null, '', url.toString());
  };

  chips.forEach((chip) =>
    on(chip, 'click', () => {
      filters.topic = chip.dataset.filterTopic;
      syncChips();
      apply();
    })
  );

  on(gradeSel, 'change', () => {
    filters.grade = gradeSel.value;
    apply();
  });
  on(diffSel, 'change', () => {
    filters.difficulty = diffSel.value;
    apply();
  });
  on(searchInput, 'input', debounce(() => {
    filters.q = searchInput.value.trim().toLowerCase();
    apply();
  }, 180));

  // 从页面内的专题分组标题跳转过来时，重置筛选
  on(window, 'popstate', () => window.location.reload());

  syncChips();
  apply();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();