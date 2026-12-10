/**
 * ScienceWonder · 磁场探索模拟器
 * 用「磁偶极子」的教学模型画出磁场线：r = L·sin²θ。
 * 这是示意模型，不是精确的磁场仿真。
 */

import { qs, on } from '../lib/util.js';
import { mount, segment, toggle, readout, status } from './_shared.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function template() {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="条形磁铁周围的磁场线示意图">
    <defs>
      <marker id="field-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="#64b9e8"></path>
      </marker>
      <linearGradient id="magnet-n" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ff7a7a"></stop>
        <stop offset="100%" stop-color="#e04747"></stop>
      </linearGradient>
      <linearGradient id="magnet-s" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#5aa9e6"></stop>
        <stop offset="100%" stop-color="#3d7fc4"></stop>
      </linearGradient>
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#26364a" flood-opacity="0.18"></feDropShadow>
      </filter>
    </defs>
    <rect x="0" y="0" width="800" height="600" fill="#f7fbff"></rect>
    <g id="field-lines"></g>
    <g id="magnet" style="cursor:grab" filter="url(#soft-shadow)">
      <rect id="magnet-body" x="300" y="272" width="200" height="56" rx="12" fill="#e04747"></rect>
      <rect id="magnet-half-n" x="300" y="272" width="100" height="56" rx="12" fill="url(#magnet-n)"></rect>
      <rect id="magnet-half-s" x="400" y="272" width="100" height="56" rx="12" fill="url(#magnet-s)"></rect>
      <text id="pole-left" x="350" y="308" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">N</text>
      <text id="pole-right" x="450" y="308" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">S</text>
    </g>
    <g id="needle" transform="translate(662, 486)">
      <circle r="46" fill="#ffffff" stroke="#c9d8e4" stroke-width="3"></circle>
      <circle r="4" fill="#26364a"></circle>
      <g id="needle-rot">
        <path d="M0 -34 L9 4 L0 -2 L-9 4 Z" fill="#e04747"></path>
        <path d="M0 34 L9 -4 L0 2 L-9 -4 Z" fill="#5a6b80"></path>
      </g>
      <text y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#5a6b80">小磁针</text>
    </g>
    <text x="24" y="38" font-size="14" font-weight="700" fill="#7d8ea3">拖动磁铁试试看：磁场线会跟着移动</text>
    <text x="24" y="576" font-size="13" font-weight="600" fill="#94a3b3">教学示意模型 · 磁场线形状做了简化</text>
  </svg>`;
}

function init() {
  const stage = mount('magnet-simulator', template());
  if (!stage) return;

  const svg = qs('svg', stage);
  const magnet = qs('#magnet', stage);
  const linesGroup = qs('#field-lines', stage);
  const needleGroup = qs('#needle', stage);
  const needleRot = qs('#needle-rot', stage);
  const body = qs('#magnet-body', stage);
  const halfN = qs('#magnet-half-n', stage);
  const halfS = qs('#magnet-half-s', stage);
  const poleLeftPos = qs('#pole-left', stage);
  const poleRightPos = qs('#pole-right', stage);

  const state = { x: 400, y: 300, orient: 'h', flip: 1, showLines: true, showNeedle: true };
  const LOOPS = [58, 104, 158, 218, 280];

  const vector = (theta, L) => {
    const r = L * Math.sin(theta) ** 2;
    let dx = r * Math.cos(theta) * state.flip;
    let dy = r * Math.sin(theta);
    if (state.orient === 'v') {
      const t = dx;
      dx = dy;
      dy = t;
    }
    return { x: state.x + dx, y: state.y + dy };
  };

  const drawLines = () => {
    linesGroup.textContent = '';
    if (!state.showLines) return;
    LOOPS.forEach((L) => {
      const pts = [];
      for (let i = 0; i <= 48; i += 1) {
        const theta = (Math.PI * i) / 48;
        const p = vector(theta, L);
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      }
      const poly = document.createElementNS(SVG_NS, 'polyline');
      poly.setAttribute('points', pts.join(' '));
      poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', '#64b9e8');
      poly.setAttribute('stroke-width', '1.8');
      poly.setAttribute('stroke-opacity', '0.78');
      poly.setAttribute('marker-mid', 'url(#field-arrow)');
      linesGroup.appendChild(poly);
    });
  };

  const fieldAt = (px, py) => {
    const dx = px - state.x;
    const dy = py - state.y;
    const r2 = dx * dx + dy * dy;
    if (r2 < 400) return { x: 1, y: 0 };
    const inv = 1 / Math.sqrt(r2);
    const ux = dx * inv;
    const uy = dy * inv;
    // 磁矩方向：水平时沿 x 轴（flip 决定 N 极朝向），竖直时沿 y 轴
    let mx = state.flip;
    let my = 0;
    if (state.orient === 'v') {
      mx = 0;
      my = state.flip;
    }
    const dot = mx * ux + my * uy;
    const scale = 1 / (r2 * Math.sqrt(r2));
    return { x: (3 * dot * ux - mx) * scale, y: (3 * dot * uy - my) * scale };
  };

  const drawNeedle = () => {
    needleGroup.style.display = state.showNeedle ? '' : 'none';
    if (!state.showNeedle) return;
    const b = fieldAt(662, 486);
    const deg = (Math.atan2(b.y, b.x) * 180) / Math.PI;
    needleRot.setAttribute('transform', `rotate(${deg.toFixed(1)})`);
  };

  const paintMagnet = () => {
    magnet.setAttribute('transform', `translate(${state.x - 400}, ${state.y - 300})`);
    const horizontal = state.orient === 'h';
    body.setAttribute('width', horizontal ? 200 : 56);
    body.setAttribute('height', horizontal ? 56 : 200);
    body.setAttribute('x', horizontal ? 300 : 372);
    body.setAttribute('y', horizontal ? 272 : 200);

    if (horizontal) {
      halfN.setAttribute('x', 300);
      halfN.setAttribute('y', 272);
      halfN.setAttribute('width', 100);
      halfN.setAttribute('height', 56);
      halfS.setAttribute('x', 400);
      halfS.setAttribute('y', 272);
      halfS.setAttribute('width', 100);
      halfS.setAttribute('height', 56);
    } else {
      halfN.setAttribute('x', 372);
      halfN.setAttribute('y', 200);
      halfN.setAttribute('width', 56);
      halfN.setAttribute('height', 100);
      halfS.setAttribute('x', 372);
      halfS.setAttribute('y', 300);
      halfS.setAttribute('width', 56);
      halfS.setAttribute('height', 100);
    }

    const nLeft = state.flip === 1;
    const RED = '#e04747';
    const BLUE = '#3d7fc4';
    halfN.setAttribute('fill', nLeft ? RED : BLUE);
    halfS.setAttribute('fill', nLeft ? BLUE : RED);

    poleLeftPos.textContent = nLeft ? 'N' : 'S';
    poleRightPos.textContent = nLeft ? 'S' : 'N';
    poleLeftPos.setAttribute('x', horizontal ? 350 : 400);
    poleLeftPos.setAttribute('y', horizontal ? 308 : 261);
    poleRightPos.setAttribute('x', horizontal ? 450 : 400);
    poleRightPos.setAttribute('y', horizontal ? 308 : 351);
    poleLeftPos.setAttribute('fill', '#ffffff');
    poleRightPos.setAttribute('fill', '#ffffff');
  };

  const paintReadouts = () => {
    const zone = state.x < 320 ? '偏左' : state.x > 480 ? '偏右' : '中间';
    const vertical = state.y < 240 ? '偏上' : state.y > 360 ? '偏下' : '居中';
    readout('pos', `${zone}·${vertical}（${Math.round(state.x)}, ${Math.round(state.y)}）`);
    const nLeft = state.flip === 1;
    const left = state.orient === 'h' ? (nLeft ? 'N' : 'S') : (nLeft ? 'N' : 'S');
    const right = state.orient === 'h' ? (nLeft ? 'S' : 'N') : (nLeft ? 'S' : 'N');
    readout('poleL', left);
    readout('poleR', right);
    readout('count', String(state.showLines ? LOOPS.length : 0));
    status({
      tone: 'balanced',
      title: state.showLines ? '磁场线从 N 极出发，回到 S 极' : '磁场线已隐藏',
      text: '磁铁外部，磁场线从 N 极出发绕回 S 极；磁铁内部，磁场方向从 S 极指向 N 极，形成闭合曲线。',
    });
  };

  const draw = () => {
    paintMagnet();
    drawLines();
    drawNeedle();
    paintReadouts();
  };

  // 拖动
  let dragging = null;
  const toSvgPoint = (event) => {
    const rect = svg.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 800,
      y: ((event.clientY - rect.top) / rect.height) * 600,
    };
  };

  on(magnet, 'pointerdown', (event) => {
    event.preventDefault();
    const p = toSvgPoint(event);
    dragging = { dx: p.x - state.x, dy: p.y - state.y };
    magnet.style.cursor = 'grabbing';
    magnet.setPointerCapture(event.pointerId);
  });

  on(magnet, 'pointermove', (event) => {
    if (!dragging) return;
    const p = toSvgPoint(event);
    state.x = Math.min(680, Math.max(120, p.x - dragging.dx));
    state.y = Math.min(470, Math.max(130, p.y - dragging.dy));
    draw();
  });

  const endDrag = (event) => {
    if (!dragging) return;
    dragging = null;
    magnet.style.cursor = 'grab';
    if (event.pointerId != null && magnet.hasPointerCapture(event.pointerId)) {
      magnet.releasePointerCapture(event.pointerId);
    }
  };
  on(magnet, 'pointerup', endDrag);
  on(magnet, 'pointercancel', endDrag);

  segment('orient', (v) => {
    state.orient = v;
    draw();
  });

  segment('flip', (v) => {
    state.flip = Number(v) === -1 ? -1 : 1;
    draw();
  });

  toggle('lines', (v) => {
    state.showLines = v;
    draw();
  });

  toggle('needle', (v) => {
    state.showNeedle = v;
    draw();
  });

  draw();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();