/**
 * ScienceWonder · 彩虹与光线模拟器
 * 白光进入棱镜或水滴后被分成不同颜色：不同波长的光折射率不同。
 * 数值用常见的教学近似值，光路做了可视化夸张。
 */

import { qs } from '../lib/util.js';
import { mount, range, setOut, segment, toggle, readout, status, fmt, svg } from './_shared.js';

const COLORS = [
  { name: '红', hex: '#e04747', prismN: 1.513, waterN: 1.331 },
  { name: '橙', hex: '#f0851f', prismN: 1.517, waterN: 1.333 },
  { name: '黄', hex: '#f2c31b', prismN: 1.521, waterN: 1.335 },
  { name: '绿', hex: '#32a879', prismN: 1.526, waterN: 1.338 },
  { name: '蓝', hex: '#3d7fc4', prismN: 1.531, waterN: 1.341 },
  { name: '靛', hex: '#4b5bb8', prismN: 1.535, waterN: 1.343 },
  { name: '紫', hex: '#8a5bd0', prismN: 1.539, waterN: 1.344 },
];

const A = 60; // 棱镜顶角
const D2R = Math.PI / 180;

function prismDeviation(i, n) {
  const r1 = Math.asin(Math.sin(i * D2R) / n) / D2R;
  const r2 = A - r1;
  const i2 = Math.asin(n * Math.sin(r2 * D2R)) / D2R;
  return i + i2 - A;
}

function rainbowAngle(i, n) {
  const r = Math.asin(Math.sin(i * D2R) / n) / D2R;
  const deviation = 180 + 2 * i - 4 * r; // 一次内反射后的偏向角
  return 180 - deviation;
}

function template() {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="白光色散与彩虹形成示意图">
    <defs>
      <linearGradient id="white-ray" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fff8e1"></stop>
        <stop offset="100%" stop-color="#ffffff"></stop>
      </linearGradient>
      <radialGradient id="drop-grad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#eaf8ff"></stop>
        <stop offset="100%" stop-color="#bfe6f7"></stop>
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="800" height="600" fill="#f7fbff"></rect>

    <g id="prism-scene">
      <line x1="30" y1="250" x2="350" y2="250" stroke="url(#white-ray)" stroke-width="8" stroke-linecap="round"></line>
      <polygon points="400,150 300,390 500,390" fill="#e8f4fb" stroke="#9dc9e0" stroke-width="4" stroke-linejoin="round"></polygon>
      <text x="400" y="352" text-anchor="middle" font-size="14" font-weight="800" fill="#7d9bb0">玻璃棱镜</text>
      <g id="prism-rays"></g>
    </g>

    <g id="drop-scene" visibility="hidden">
      <circle cx="470" cy="300" r="140" fill="url(#drop-grad)" stroke="#9dc9e0" stroke-width="4"></circle>
      <line x1="30" y1="210" x2="377" y2="210" stroke="url(#white-ray)" stroke-width="8" stroke-linecap="round"></line>
      <g id="drop-rays"></g>
      <text x="470" y="560" text-anchor="middle" font-size="14" font-weight="800" fill="#7d9bb0">水滴中的一次内反射</text>
    </g>

    <text id="caption" x="400" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="#3d5468">白光不是「没有颜色」，它藏着所有颜色</text>
    <text x="24" y="576" font-size="13" font-weight="600" fill="#94a3b3">教学示意：为了看清楚，色散角度做了放大处理</text>
  </svg>`;
}

function init() {
  const stage = mount('rainbow-lab', template());
  if (!stage) return;

  const el = {
    prismScene: qs('#prism-scene', stage),
    dropScene: qs('#drop-scene', stage),
    prismRays: qs('#prism-rays', stage),
    dropRays: qs('#drop-rays', stage),
    caption: qs('#caption', stage),
  };

  const state = { angle: 48, medium: 'prism', labels: true, twice: true };

  const makeRay = (x1, y1, x2, y2, color, width = 4, opacity = 1) => {
    const line = svg('line', {
      x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1),
      stroke: color, 'stroke-width': width, 'stroke-linecap': 'round',
      'stroke-opacity': opacity,
    });
    return line;
  };

  const makeLabel = (x, y, text, color) =>
    svg('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 13, 'font-weight': 800, fill: color }, text);

  const drawPrism = () => {
    el.prismRays.textContent = '';
    const i = state.angle;
    const A1 = { x: 350, y: 270 };
    const B1 = { x: 450, y: 270 };

    const rows = COLORS.map((c) => ({
      ...c,
      deviation: prismDeviation(i, c.prismN),
    }));
    const mid = (rows[0].deviation + rows[6].deviation) / 2;

    rows.forEach((c, idx) => {
      const t = idx / 6;
      // 入射白光在棱镜内部的轻微分光
      const inY = A1.y + (t - 0.5) * 10;
      el.prismRays.appendChild(makeRay(A1.x, inY, B1.x, B1.y + (t - 0.5) * 16, c.hex, state.twice ? 4 : 6, 0.95));

      // 出射方向：以水平向下 18° 为基准，按偏向角差放大
      const base = 18 + (c.deviation - mid) * (state.twice ? 9 : 4.5);
      const rad = base * D2R;
      const start = { x: B1.x, y: B1.y + (t - 0.5) * 16 };
      const end = { x: start.x + 280 * Math.cos(rad), y: start.y + 280 * Math.sin(rad) };
      el.prismRays.appendChild(makeRay(start.x, start.y, end.x, end.y, c.hex, 5, 1));

      if (state.labels && (idx === 0 || idx === 6)) {
        el.prismRays.appendChild(makeLabel(end.x - 26, end.y + (idx === 0 ? 16 : 18), c.name, c.hex));
      }
    });

    el.caption.textContent = `入射角 ${i}° 时，红光偏向约 ${fmt(rows[0].deviation)}°，紫光约 ${fmt(rows[6].deviation)}°`;

    readout('red', `${fmt(rows[0].deviation)}°`);
    readout('violet', `${fmt(rows[6].deviation)}°`);
    readout('spread', `${fmt(rows[6].deviation - rows[0].deviation, 2)}°`);
    readout('incident', `${fmt(i, 1)}°`);

    status({
      tone: 'balanced',
      title: '白光被棱镜分成了七色光带',
      text: '玻璃对不同颜色的光折射率不同：紫光折射率较大，偏折得更厉害；红光折射率较小，偏折得少一些。所以白光进去，七色光出来。真实实验里，用棱镜对着阳光就能在墙上看到彩色光带。',
    });
  };

  const drawDrop = () => {
    el.dropRays.textContent = '';
    const i = state.angle;
    const rows = COLORS.map((c) => ({ ...c, angle: rainbowAngle(i, c.waterN) }));

    const entry = { x: 379, y: 205 };
    const back = { x: 560, y: 340 };
    const exit = { x: 402, y: 404 };

    rows.forEach((c, idx) => {
      const t = idx / 6;
      el.dropRays.appendChild(makeRay(entry.x + t * 6, entry.y - t * 4, back.x, back.y + (t - 0.5) * 10, c.hex, 3, 0.9));
      if (state.twice) {
        el.dropRays.appendChild(makeRay(back.x, back.y + (t - 0.5) * 10, exit.x + t * 4, exit.y, c.hex, 3, 0.9));
      }
      const spread = (c.angle - 41.5) * (state.twice ? 6 : 3);
      const dir = (180 - 41.5 + spread) * D2R;
      const len = 250;
      el.dropRays.appendChild(
        makeRay(exit.x + t * 4, exit.y, exit.x + len * Math.cos(dir), exit.y + len * Math.sin(dir), c.hex, 5, 1)
      );
    });

    el.caption.textContent = `阳光进入水滴后，红光以约 ${fmt(rows[0].angle)}°、紫光以约 ${fmt(rows[6].angle)}° 的角度射出`;

    readout('red', `${fmt(rows[0].angle)}°`);
    readout('violet', `${fmt(rows[6].angle)}°`);
    readout('spread', `${fmt(rows[0].angle - rows[6].angle, 2)}°`);
    readout('incident', `${fmt(i, 1)}°`);

    status({
      tone: 'balanced',
      title: '彩虹角：红光约 42°，紫光约 40°',
      text: '阳光射入水滴，折射一次、在水滴背面反射一次、再折射出来，不同颜色被分开了。你站在地面上，只能看到与太阳方向成约 42° 的那一圈光——这就是彩虹总是出现在太阳对面天空的原因。',
    });
  };

  const draw = () => {
    const isPrism = state.medium === 'prism';
    el.prismScene.setAttribute('visibility', isPrism ? 'visible' : 'hidden');
    el.dropScene.setAttribute('visibility', isPrism ? 'hidden' : 'visible');
    if (isPrism) drawPrism();
    else drawDrop();
  };

  const angleRange = range('angle', (v) => {
    state.angle = v;
    draw();
  });

  segment('medium', (v) => {
    state.medium = v;
    draw();
  });

  toggle('labels', (v) => {
    state.labels = v;
    draw();
  });

  toggle('twice', (v) => {
    state.twice = v;
    draw();
  });

  setOut(angleRange && angleRange.out, `${state.angle}°`);
  draw();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();