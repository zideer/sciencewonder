/**
 * ScienceWonder · 通用工具函数
 */

/** 从 <meta name="sw-base"> 读取部署子路径，例如 /sciencewonder/ */
export function base() {
  const meta = document.querySelector('meta[name="sw-base"]');
  const value = meta ? meta.getAttribute('content') || '/' : '/';
  return value.endsWith('/') ? value : value + '/';
}

/** 把站内路径拼成带 base 的绝对地址 */
export function siteUrl(path = '') {
  return base() + String(path).replace(/^\/+/, '');
}

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function on(target, type, handler, opts) {
  if (target) target.addEventListener(type, handler, opts);
}

/** 简易防抖 */
export function debounce(fn, wait = 220) {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

/** 转义用户输入，避免把文本当成 HTML 插入 */
export function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

/** 数字保留小数位，去掉多余的 0 */
export function fmt(n, digits = 1) {
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(digits)).toString();
}

export const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 焦点循环，用于对话框与抽屉 */
export function trapFocus(container, event) {
  if (event.key !== 'Tab') return;
  const focusable = qsa(
    'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
    container
  ).filter((el) => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/** 读写页面上的 JSON 数据块 */
export function jsonBlock(id, fallback) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  try {
    return JSON.parse(el.textContent);
  } catch (err) {
    console.warn(`[ScienceWonder] 无法解析 #${id}`, err);
    return fallback;
  }
}

/** 轻提示：全局只复用同一个元素 */
let toastTimer = 0;

export function toast(message) {
  let el = document.querySelector('.sw-toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'sw-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2600);
}

/** 让阅读进度环更新 */
export function paintProgressRing(ring, value) {
  if (!ring) return;
  const safe = clamp(Math.round(value), 0, 100);
  ring.style.setProperty('--value', String(safe));
  const text = ring.querySelector('[data-progress-text]');
  if (text) text.textContent = `${safe}%`;
  ring.setAttribute('role', 'img');
  ring.setAttribute('aria-label', `学习进度 ${safe}%`);
}