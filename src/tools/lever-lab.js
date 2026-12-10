/**
 * ScienceWonder · 杠杆平衡实验室
 * 力矩 = 力 × 力臂，比较左右两侧力矩判断平衡。
 */

import { qs } from '../lib/util.js';
import { mount, range, setOut, readout, status, fmt } from './_shared.js';

const PX_PER_M = 150;

function template() {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="杠杆平衡实验示意图">
    <defs>
      <linearGradient id="beam-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f0b27a"></stop>
        <stop offset="100%" stop-color="#c98a4b"></stop>
      </linearGradient>
      <linearGradient id="ground-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e8efe9"></stop>
        <stop offset="100%" stop-color="#f7faf7"></stop>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="800" height="600" fill="#fbfaf4"></rect>
    <rect x="0" y="470" width="800" height="130" fill="url(#ground-grad)"></rect>
    <line x1="0" y1="470" x2="800" y2="470" stroke="#d4e0d7" stroke-width="3"></line>

    <g id="beam-group">
      <rect id="beam" x="80" y="293" width="640" height="14" rx="7" fill="url(#beam-grad)"></rect>
      <g id="left-weight">
        <line id="left-hook" x1="200" y1="300" x2="200" y2="330" stroke="#7d8ea3" stroke-width="3"></line>
        <rect id="left-box" x="176" y="330" width="48" height="48" rx="10" fill="#ff9c55"></rect>
        <text id="left-lab" x="200" y="360" text-anchor="middle" font-size="15" font-weight="900" fill="#7a3c00">4N</text>
      </g>
      <g id="right-weight">
        <line id="right-hook" x1="600" y1="300" x2="600" y2="330" stroke="#7d8ea3" stroke-width="3"></line>
        <rect id="right-box" x="576" y="330" width="48" height="48" rx="10" fill="#64b9e8"></rect>
        <text id="right-lab" x="600" y="360" text-anchor="middle" font-size="15" font-weight="900" fill="#0d4b6e">4N</text>
      </g>
      <g id="pivot-marker">
        <circle id="pivot-dot" cx="400" cy="300" r="9" fill="#26364a"></circle>
      </g>
    </g>

    <g id="stand">
      <polygon id="stand-tri" points="400,300 356,470 444,470" fill="#d8e4dc" stroke="#bcccbf" stroke-width="2"></polygon>
    </g>

    <text id="hint-text" x="400" y="540" text-anchor="middle" font-size="15" font-weight="700" fill="#7d8ea3">力矩 = 力 × 力臂：把两边的「力 × 力臂」调成相等，横杆就会水平</text>
    <text x="24" y="40" font-size="14" font-weight="700" fill="#94a3b3">教学模型：忽略横杆自重与支点摩擦</text>
  </svg>`;
}

function init() {
  const stage = mount('lever-lab', template());
  if (!stage) return;

  const el = {
    beam: qs('#beam', stage),
    beamGroup: qs('#beam-group', stage),
    leftBox: qs('#left-box', stage),
    rightBox: qs('#right-box', stage),
    leftHook: qs('#left-hook', stage),
    rightHook: qs('#right-hook', stage),
    leftLab: qs('#left-lab', stage),
    rightLab: qs('#right-lab', stage),
    standTri: qs('#stand-tri', stage),
    pivotDot: qs('#pivot-dot', stage),
    hint: qs('#hint-text', stage),
  };

  const state = { pivot: 50, w1: 4, l1: 1, w2: 4, l2: 1 };

  const pivotX = () => 80 + (640 * state.pivot) / 100;

  const draw = () => {
    const px = pivotX();
    const tilt = Math.max(-9, Math.min(9, (state.w1 * state.l1 - state.w2 * state.l2) * 1.4));
    el.beamGroup.setAttribute('transform', `rotate(${tilt.toFixed(2)} ${px.toFixed(1)} 300)`);
    el.pivotDot.setAttribute('cx', px.toFixed(1));
    el.standTri.setAttribute('points', `${px.toFixed(1)},300 ${(px - 44).toFixed(1)},470 ${(px + 44).toFixed(1)},470`);

    const leftX = Math.max(46, px - state.l1 * PX_PER_M);
    const rightX = Math.min(754, px + state.l2 * PX_PER_M);

    const leftSize = 32 + state.w1 * 2;
    const rightSize = 32 + state.w2 * 2;

    el.leftHook.setAttribute('x1', leftX);
    el.leftHook.setAttribute('x2', leftX);
    el.leftBox.setAttribute('x', leftX - leftSize / 2);
    el.leftBox.setAttribute('y', 330);
    el.leftBox.setAttribute('width', leftSize);
    el.leftBox.setAttribute('height', leftSize);
    el.leftLab.setAttribute('x', leftX);
    el.leftLab.setAttribute('y', 330 + leftSize / 2 + 5);
    el.leftLab.textContent = `${fmt(state.w1, 1)}N`;

    el.rightHook.setAttribute('x1', rightX);
    el.rightHook.setAttribute('x2', rightX);
    el.rightBox.setAttribute('x', rightX - rightSize / 2);
    el.rightBox.setAttribute('y', 330);
    el.rightBox.setAttribute('width', rightSize);
    el.rightBox.setAttribute('height', rightSize);
    el.rightLab.setAttribute('x', rightX);
    el.rightLab.setAttribute('y', 330 + rightSize / 2 + 5);
    el.rightLab.textContent = `${fmt(state.w2, 1)}N`;

    el.hint.textContent =
      Math.abs(leftX - (px - state.l1 * PX_PER_M)) > 1 || Math.abs(rightX - (px + state.l2 * PX_PER_M)) > 1
        ? '力臂超出横杆长度，已把重物移到横杆末端。试试减小力臂或调整支点。'
        : '力矩 = 力 × 力臂：把两边的「力 × 力臂」调成相等，横杆就会水平';

    const m1 = state.w1 * state.l1;
    const m2 = state.w2 * state.l2;
    const diff = m1 - m2;
    const balanced = Math.abs(diff) < 0.05;

    readout('m1', `${fmt(m1)} N·m`);
    readout('m2', `${fmt(m2)} N·m`);
    readout('diff', `${diff > 0 ? '+' : ''}${fmt(diff)} N·m`);
    readout('state', balanced ? '平衡' : diff > 0 ? '左侧下沉' : '右侧下沉');

    status({
      tone: balanced ? 'balanced' : 'unbalanced',
      title: balanced ? '横杆平衡了！' : diff > 0 ? '左侧力矩更大，左边下沉' : '右侧力矩更大，右边下沉',
      text: `左侧 ${fmt(state.w1, 1)} N × ${fmt(state.l1, 1)} m = ${fmt(m1)} N·m；右侧 ${fmt(state.w2, 1)} N × ${fmt(state.l2, 1)} m = ${fmt(m2)} N·m。力矩相等时杠杆平衡；力臂越长，同样的力产生的力矩越大。`,
    });

    setOut(pivotRange && pivotRange.out, `${state.pivot}%`);
    setOut(w1Range && w1Range.out, `${fmt(state.w1, 1)} N`);
    setOut(l1Range && l1Range.out, `${fmt(state.l1, 1)} m`);
    setOut(w2Range && w2Range.out, `${fmt(state.w2, 1)} N`);
    setOut(l2Range && l2Range.out, `${fmt(state.l2, 1)} m`);
  };

  const pivotRange = range('pivot', (v) => {
    state.pivot = v;
    draw();
  });
  const w1Range = range('w1', (v) => {
    state.w1 = v;
    draw();
  });
  const l1Range = range('l1', (v) => {
    state.l1 = v;
    draw();
  });
  const w2Range = range('w2', (v) => {
    state.w2 = v;
    draw();
  });
  const l2Range = range('l2', (v) => {
    state.l2 = v;
    draw();
  });

  draw();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();