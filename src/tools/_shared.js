/**
 * ScienceWonder · 模拟器公共工具
 * 只做 DOM 绑定与读数更新，具体物理计算在各工具脚本里。
 */

import { qs, qsa, on } from '../lib/util.js';

/** 把 SVG 字符串挂到工具画布上 */
export function mount(slug, svg) {
  const stage = qs(`[data-tool-canvas="${slug}"]`);
  if (!stage) return null;
  stage.innerHTML = svg;
  return stage;
}

/** 绑定一个滑块，返回 { input, value(), out } */
export function range(name, onInput) {
  const input = qs(`[data-input="${name}"]`);
  if (!input) return null;
  const out = qs(`[data-out="${name}"]`);
  const paintFill = () => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const v = Number(input.value);
    const pct = max === min ? 0 : ((v - min) / (max - min)) * 100;
    input.style.setProperty('--fill', `${pct}%`);
  };
  const read = () => Number(input.value);
  const handler = () => {
    paintFill();
    if (onInput) onInput(read());
  };
  on(input, 'input', handler);
  paintFill();
  return { input, out, value: read, handler };
}

/** 设置滑块读数文字 */
export function setOut(out, text) {
  if (out) out.textContent = text;
}

/** 分段按钮：返回 { value() }，点击后回调 */
export function segment(name, onChange, initial) {
  const buttons = qsa(`[data-seg="${name}"]`);
  if (!buttons.length) return { value: () => initial };
  let current = initial != null ? String(initial) : buttons[0].dataset.value;

  const paint = () => {
    buttons.forEach((btn) => {
      const active = btn.dataset.value === current;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  };

  buttons.forEach((btn) =>
    on(btn, 'click', () => {
      current = btn.dataset.value;
      paint();
      if (onChange) onChange(current);
    })
  );
  paint();
  return { value: () => current };
}

/** 开关：返回 { checked() } */
export function toggle(name, onChange) {
  const input = qs(`[data-toggle="${name}"]`);
  if (!input) return { checked: () => false };
  on(input, 'change', () => {
    if (onChange) onChange(input.checked);
  });
  return { checked: () => input.checked };
}

/** 更新一个读数 */
export function readout(key, value) {
  const el = qs(`[data-readout="${key}"]`);
  if (el) el.textContent = value;
}

/** 更新状态条：tone = 'balanced' | 'unbalanced' */
export function status({ tone = 'balanced', title, text } = {}) {
  const box = qs('[data-tool-status]');
  if (!box) return;
  box.hidden = false;
  box.classList.toggle('status-banner--balanced', tone === 'balanced');
  box.classList.toggle('status-banner--unbalanced', tone !== 'balanced');
  const t = qs('[data-status-title]', box);
  const p = qs('[data-status-text]', box);
  if (t && title) t.textContent = title;
  if (p && text) p.textContent = text;
}

/** 创建 SVG 元素并设置属性 */
export function svg(tag, attrs = {}, text) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (text != null) el.textContent = text;
  return el;
}

export const DEG = Math.PI / 180;

export function fmt(n, digits = 1) {
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(digits)).toString();
}