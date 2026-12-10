/**
 * ScienceWonder · 全站脚本
 * 负责导航、抽屉、搜索层、收藏状态、进度显示与回到顶部。
 */

import { qs, qsa, on, esc, debounce, base, trapFocus, paintProgressRing, toast } from './lib/util.js';
import { state, counts, toggleFavorite } from './lib/store.js';

/* ---------------- 顶部栏滚动状态 ---------------- */

function initScrollUI() {
  const header = qs('[data-site-header]');
  const toTop = qs('[data-to-top]');
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-stuck', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
    ticking = false;
  };

  on(window, 'scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();

  on(toTop, 'click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------- 导航下拉面板 ---------------- */

function initNavMenus() {
  const items = qsa('[data-menu]');
  if (!items.length) return;

  const closeAll = (except) => {
    items.forEach((item) => {
      if (item === except) return;
      item.dataset.open = 'false';
      const btn = qs('.nav-link', item);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  };

  items.forEach((item) => {
    const btn = qs('.nav-link', item);
    if (!btn) return;

    on(btn, 'click', (event) => {
      event.preventDefault();
      const open = item.dataset.open === 'true';
      closeAll(item);
      item.dataset.open = open ? 'false' : 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    on(item, 'mouseenter', () => {
      if (window.matchMedia('(hover: hover) and (min-width: 1080px)').matches) {
        closeAll(item);
        item.dataset.open = 'true';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    on(item, 'mouseleave', () => {
      if (window.matchMedia('(hover: hover) and (min-width: 1080px)').matches) {
        item.dataset.open = 'false';
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  on(document, 'click', (event) => {
    if (!event.target.closest('[data-menu]')) closeAll();
  });
  on(document, 'keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });
}

/* ---------------- 移动端抽屉 ---------------- */

function initDrawer() {
  const drawer = qs('#site-drawer');
  if (!drawer) return;
  const openBtn = qs('[data-drawer-open]');
  const closeBtn = qs('[data-drawer-close]');
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    const first = qs('[data-drawer-close]', drawer);
    if (first) first.focus();
  };

  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  on(openBtn, 'click', open);
  on(closeBtn, 'click', close);
  on(drawer, 'click', (event) => {
    if (event.target === drawer) close();
  });
  on(drawer, 'keydown', (event) => {
    if (event.key === 'Escape') close();
    trapFocus(drawer, event);
  });
}

/* ---------------- 搜索层 ---------------- */

const TYPE_ICON = { 专题: '🧭', 实验: '🧪', 原理: '💡', 工具: '🛠️', 科学家: '🔬' };

function initSearch() {
  const overlay = qs('#search-overlay');
  if (!overlay) return;
  const openers = qsa('[data-search-open]');
  const input = qs('[data-search-input]', overlay);
  const results = qs('[data-search-results]', overlay);
  const form = qs('[data-search-form]', overlay);
  const closeBtn = qs('[data-search-close]', overlay);
  let index = null;
  let loading = null;
  let lastFocus = null;

  const loadIndex = () => {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = fetch(`${base()}search-index.json`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        index = Array.isArray(data) ? data : [];
        return index;
      })
      .catch((err) => {
        console.warn('[ScienceWonder] 搜索索引加载失败，请确认站点通过本地服务器打开。', err);
        index = [];
        return index;
      });
    return loading;
  };

  const render = (query) => {
    if (!results) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      results.innerHTML =
        '<p class="search-hint">输入关键词，例如「密度」「彩虹」「种子发芽」「磁铁」。</p>';
      return;
    }
    const rows = (index || []).filter((row) => {
      const hay = `${row.title} ${row.sub || ''} ${row.keywords || ''}`.toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });

    if (!rows.length) {
      results.innerHTML = `<div class="search-empty"><p>没有找到与「${esc(q)}」相关的内容。</p><p>试试更短的关键词，或者直接浏览 <a href="${base()}experiments/">全部实验</a>。</p></div>`;
      return;
    }

    const groups = new Map();
    rows.forEach((row) => {
      if (!groups.has(row.type)) groups.set(row.type, []);
      groups.get(row.type).push(row);
    });

    let html = '';
    let shown = 0;
    ['实验', '专题', '原理', '工具', '科学家'].forEach((type) => {
      const list = groups.get(type) || [];
      if (!list.length || shown >= 14) return;
      html += `<p class="search-results__group-title">${type} · ${list.length}</p>`;
      list.slice(0, 6).forEach((row) => {
        if (shown >= 14) return;
        shown += 1;
        html += `<a class="search-result" href="${row.url}">
          <span class="search-result__thumb search-result__thumb--icon" aria-hidden="true">${TYPE_ICON[type] || '🔎'}</span>
          <span class="search-result__body">
            <span class="search-result__title">${esc(row.title)}</span>
            <span class="search-result__meta">${esc(row.sub || '')}</span>
          </span>
        </a>`;
      });
    });
    html += `<p class="search-hint">按回车查看全部 ${rows.length} 条结果</p>`;
    results.innerHTML = html;
  };

  const open = () => {
    lastFocus = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (input) {
      input.focus();
      input.select();
    }
    loadIndex().then(() => render(input ? input.value : ''));
  };

  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  openers.forEach((btn) => on(btn, 'click', open));
  on(closeBtn, 'click', close);
  on(overlay, 'click', (event) => {
    if (event.target === overlay) close();
  });
  on(overlay, 'keydown', (event) => {
    if (event.key === 'Escape') close();
    trapFocus(overlay, event);
  });

  on(input, 'input', debounce(() => {
    loadIndex().then(() => render(input.value));
  }, 160));

  on(form, 'submit', (event) => {
    event.preventDefault();
    const q = input ? input.value.trim() : '';
    if (!q) return;
    window.location.href = `${base()}search/?q=${encodeURIComponent(q)}`;
  });

  on(document, 'keydown', (event) => {
    if (event.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      event.preventDefault();
      open();
    }
  });
}

/* ---------------- 收藏与完成状态 ---------------- */

function paintFavButtons() {
  const data = state();
  qsa('[data-fav]').forEach((btn) => {
    const slug = btn.dataset.fav;
    const active = data.favorites.includes(slug);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (btn.classList.contains('exp-card__fav')) {
      btn.setAttribute('aria-label', `${active ? '取消收藏' : '收藏'}实验：${slug}`);
    }
    const label = qs('[data-fav-label]', btn);
    if (label) label.textContent = active ? '已收藏' : '收藏';
  });
}

function paintCardStates() {
  const data = state();
  qsa('[data-exp-card]').forEach((card) => {
    card.dataset.completed = data.completed.includes(card.dataset.slug) ? 'true' : 'false';
  });
}

function paintFavCount() {
  const n = counts().favorites;
  qsa('[data-count-fav]').forEach((el) => {
    el.textContent = n ? String(n) : '';
    el.dataset.count = String(n);
    el.hidden = n === 0;
  });
}

function initFavorites() {
  on(document, 'click', (event) => {
    const btn = event.target.closest('[data-fav]');
    if (!btn) return;
    event.preventDefault();
    const slug = btn.dataset.fav;
    if (!slug) return;
    const added = toggleFavorite(slug);
    paintFavButtons();
    paintFavCount();
    toast(added ? '已收藏，可以在「我的实验室」里找到' : '已取消收藏');
  });
}

/* ---------------- 进度环 ---------------- */

function paintAllProgress() {
  const completed = counts().completed;
  qsa('[data-progress-ring]').forEach((ring) => {
    const holder = ring.parentElement ? qs('[data-progress-count]', ring.parentElement) : null;
    let total = holder ? Number(holder.dataset.total || 0) : 0;
    if (holder && !total) {
      const m = holder.textContent.match(/\/\s*(\d+)/);
      total = m ? Number(m[1]) : 0;
      holder.dataset.total = String(total);
    }
    const value = total ? (completed / total) * 100 : 0;
    paintProgressRing(ring, value);
    if (holder && total) holder.textContent = `${completed} / ${total} 个实验`;
  });
}

/* ---------------- 滚动入场（渐进增强） ---------------- */

function initReveal() {
  const items = qsa('.reveal');
  if (!items.length) return;

  const show = (el) => el.classList.add('is-visible');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 不支持或用户要求减少动画时，直接全部显示
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(show);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );
  items.forEach((el) => io.observe(el));

  // 兜底：首屏里还没显示的元素，1.5 秒后强制显示（万一观察者没触发）
  window.setTimeout(() => {
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (!el.classList.contains('is-visible') && rect.top < window.innerHeight) show(el);
    });
  }, 1500);
}

/* ---------------- 启动 ---------------- */

function boot() {
  initReveal();
  initScrollUI();
  initNavMenus();
  initDrawer();
  initSearch();
  initFavorites();
  paintFavButtons();
  paintCardStates();
  paintFavCount();
  paintAllProgress();

  document.addEventListener('sw:change', () => {
    paintFavButtons();
    paintCardStates();
    paintFavCount();
    paintAllProgress();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}