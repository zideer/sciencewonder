/**
 * ScienceWonder · 实验详情页
 * 分层解释切换、完成标记、观察记录、最近浏览。
 */

import { qs, qsa, on, toast } from '../lib/util.js';
import { isCompleted, toggleCompleted, addRecord, addRecent } from '../lib/store.js';

function initLevelTabs() {
  const tabs = qsa('[data-level-tab]');
  if (!tabs.length) return;

  const panels = {
    basic: qs('#level-basic'),
    advanced: qs('#level-advanced'),
  };

  const select = (key) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.levelTab === key;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });
    Object.entries(panels).forEach(([k, panel]) => {
      if (panel) panel.hidden = k !== key;
    });
  };

  tabs.forEach((tab, i) => {
    on(tab, 'click', () => select(tab.dataset.levelTab));
    on(tab, 'keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[next].focus();
      select(tabs[next].dataset.levelTab);
    });
  });
}

function initCompleteToggle() {
  const btn = qs('[data-complete-toggle]');
  if (!btn) return;
  const slug = btn.dataset.completeToggle;
  const label = qs('[data-complete-label]', btn);

  const paint = () => {
    const done = isCompleted(slug);
    btn.setAttribute('aria-pressed', done ? 'true' : 'false');
    btn.classList.toggle('is-done', done);
    if (label) label.textContent = done ? '已完成，点击取消' : '标记为已完成';
  };

  on(btn, 'click', () => {
    const done = toggleCompleted(slug);
    paint();
    toast(done ? '已记录：这个实验完成了' : '已取消完成标记');
  });

  paint();
}

function initRecordForm() {
  const form = qs('[data-record-form]');
  if (!form) return;
  const slug = form.dataset.recordForm;
  const textarea = qs('[data-record-text]', form);
  const titleEl = qs('h1');
  const title = titleEl ? titleEl.textContent.trim() : slug;

  on(form, 'submit', (event) => {
    event.preventDefault();
    const text = textarea ? textarea.value : '';
    if (!String(text).trim()) {
      toast('先写一点观察到的东西，再保存');
      if (textarea) textarea.focus();
      return;
    }
    addRecord({ slug, title, text });
    if (textarea) textarea.value = '';
    toast('观察记录已保存到「我的实验室」');
  });
}

function initRecent() {
  const slug = window.location.pathname.replace(/\/+$/, '').split('/').pop();
  const h1 = qs('h1');
  const cover = qs('.detail-hero__cover img');
  const topicBadge = qs('.detail-hero .badge');
  if (!slug || !h1) return;
  addRecent({
    slug,
    title: h1.textContent.trim(),
    topic: topicBadge ? topicBadge.textContent.trim() : '',
    cover: cover ? cover.getAttribute('src') : '',
  });
}

function init() {
  initLevelTabs();
  initCompleteToggle();
  initRecordForm();
  initRecent();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();