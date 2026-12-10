/**
 * ScienceWonder · 密度与浮沉实验室
 * 密度 ρ = m ÷ V；比较物体密度与液体密度判断上浮、悬浮或下沉。
 */

import { qs } from '../lib/util.js';
import { mount, range, setOut, segment, toggle, readout, status, fmt } from './_shared.js';

const LIQUIDS = {
  '1.00': { name: '水', color: '#bfe6f7', deep: '#8fd0ea' },
  '0.92': { name: '植物油', color: '#f7e6a8', deep: '#e6cf74' },
  '1.10': { name: '盐水', color: '#a9d8e8', deep: '#7cbdd3' },
  '0.79': { name: '酒精', color: '#e2d7f6', deep: '#c6b4e8' },
};

const G = 9.8;

function template() {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="密度与浮沉实验示意图">
    <defs>
      <linearGradient id="tank-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.65"></stop>
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.1"></stop>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.55"></stop>
      </linearGradient>
      <marker id="arrow-down" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 0 L5 10 z" fill="#e04747"></path>
      </marker>
      <marker id="arrow-up" viewBox="0 0 10 10" refX="5" refY="1" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 10 L10 10 L5 0 z" fill="#32a879"></path>
      </marker>
    </defs>
    <rect x="0" y="0" width="800" height="600" fill="#fbfdff"></rect>

    <rect id="liquid" x="160" y="230" width="480" height="290" fill="#bfe6f7" opacity="0.85"></rect>
    <line id="surface" x1="160" y1="230" x2="640" y2="230" stroke="#8fd0ea" stroke-width="4"></line>
    <rect x="160" y="230" width="480" height="290" fill="url(#tank-glass)"></rect>
    <rect x="152" y="150" width="8" height="380" rx="4" fill="#dfeaf2"></rect>
    <rect x="640" y="150" width="8" height="380" rx="4" fill="#dfeaf2"></rect>
    <rect x="152" y="520" width="496" height="10" rx="5" fill="#cfdfe9"></rect>

    <g id="object">
      <rect id="block" x="360" y="220" width="80" height="80" rx="10" fill="#ff9c55"></rect>
      <text id="block-lab" x="400" y="265" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">ρ物</text>
    </g>

    <g id="forces" stroke-linecap="round">
      <line id="force-weight" x1="400" y1="360" x2="400" y2="430" stroke="#e04747" stroke-width="5" marker-end="url(#arrow-down)"></line>
      <line id="force-buoy" x1="430" y1="380" x2="430" y2="310" stroke="#32a879" stroke-width="5" marker-end="url(#arrow-up)"></line>
      <text id="force-weight-lab" x="386" y="446" text-anchor="end" font-size="13" font-weight="800" fill="#b33a3a" stroke="#ffffff" stroke-width="4" paint-order="stroke">重力 G</text>
      <text id="force-buoy-lab" x="444" y="306" font-size="13" font-weight="800" fill="#1f7a56" stroke="#ffffff" stroke-width="4" paint-order="stroke">浮力 F浮</text>
    </g>

    <text x="24" y="40" font-size="14" font-weight="700" fill="#94a3b3">教学模型：方块当作均匀实心立方体，忽略液体阻力与波动</text>
    <text id="liquid-label" x="24" y="574" font-size="15" font-weight="800" fill="#3d5468">液体：水　ρ液 = 1.00 g/cm³</text>
  </svg>`;
}

function init() {
  const stage = mount('density-lab', template());
  if (!stage) return;

  const el = {
    liquid: qs('#liquid', stage),
    surface: qs('#surface', stage),
    block: qs('#block', stage),
    blockLab: qs('#block-lab', stage),
    weight: qs('#force-weight', stage),
    buoy: qs('#force-buoy', stage),
    weightLab: qs('#force-weight-lab', stage),
    buoyLab: qs('#force-buoy-lab', stage),
    liquidLabel: qs('#liquid-label', stage),
  };

  const state = { mass: 100, volume: 200, liquid: '1.00', showForces: true };
  const SURFACE_Y = 230;
  const BOTTOM_Y = 520;

  const draw = () => {
    const rho = state.mass / state.volume;
    const rhoL = Number(state.liquid);
    const liquid = LIQUIDS[state.liquid] || LIQUIDS['1.00'];
    const size = Math.max(46, Math.min(120, 30 + Math.cbrt(state.volume) * 10));

    el.liquid.setAttribute('fill', liquid.color);
    el.liquid.setAttribute('opacity', '0.9');
    el.surface.setAttribute('stroke', liquid.deep);
    el.liquidLabel.textContent = `液体：${liquid.name}　ρ液 = ${rhoL.toFixed(2)} g/cm³`;

    const delta = rho - rhoL;
    let top;
    let stateText;
    let fill;
    if (Math.abs(delta) < 0.005) {
      stateText = '悬浮';
      top = (SURFACE_Y + BOTTOM_Y) / 2 - size / 2;
      fill = '#ffd65a';
    } else if (delta < 0) {
      stateText = '上浮';
      const f = Math.max(0.05, Math.min(0.95, rho / rhoL));
      top = SURFACE_Y - size * (1 - f);
      fill = '#32a879';
    } else {
      stateText = '下沉';
      top = BOTTOM_Y - size;
      fill = '#ff9c55';
    }

    const left = 400 - size / 2;
    el.block.setAttribute('x', left.toFixed(1));
    el.block.setAttribute('y', top.toFixed(1));
    el.block.setAttribute('width', size);
    el.block.setAttribute('height', size);
    el.block.setAttribute('fill', fill);
    el.blockLab.setAttribute('x', 400);
    el.blockLab.setAttribute('y', (top + size / 2 + 5).toFixed(1));
    el.blockLab.textContent = `ρ ${fmt(rho, 2)}`;
    el.blockLab.setAttribute('fill', stateText === '悬浮' ? '#7a5200' : '#ffffff');

    const volumeSub = state.mass / rhoL; // 漂浮时排开液体的体积
    const submerged = delta < 0 ? Math.min(state.volume, volumeSub) : state.volume;
    const buoyancy = (rhoL * G * submerged) / 1000;
    const weightN = (state.mass * G) / 1000;

    // 受力箭头
    const showForces = state.showForces;
    [el.weight, el.buoy, el.weightLab, el.buoyLab].forEach((node) => {
      node.setAttribute('visibility', showForces ? 'visible' : 'hidden');
    });
    if (showForces) {
      const cy = top + size / 2;
      const wLen = Math.max(28, Math.min(90, weightN * 26));
      const bLen = Math.max(24, Math.min(90, buoyancy * 26));
      el.weight.setAttribute('x1', left + size * 0.32);
      el.weight.setAttribute('x2', left + size * 0.32);
      el.weight.setAttribute('y1', cy - 6);
      el.weight.setAttribute('y2', cy - 6 + wLen);
      el.buoy.setAttribute('x1', left + size * 0.68);
      el.buoy.setAttribute('x2', left + size * 0.68);
      el.buoy.setAttribute('y1', cy + 8);
      el.buoy.setAttribute('y2', cy + 8 - bLen);
      el.weightLab.setAttribute('x', left + size * 0.32);
      el.weightLab.setAttribute('y', cy + wLen + 16);
      el.weightLab.setAttribute('text-anchor', 'middle');
      el.buoyLab.setAttribute('x', left + size * 0.68);
      el.buoyLab.setAttribute('y', Math.max(58, cy - bLen - 10));
      el.buoyLab.setAttribute('text-anchor', 'middle');
    }

    readout('rho', `${fmt(rho, 2)} g/cm³`);
    readout('rhoL', `${rhoL.toFixed(2)} g/cm³`);
    readout('buoy', `${fmt(buoyancy, 2)} N`);
    readout('state', stateText);

    const compare =
      stateText === '上浮'
        ? 'ρ物 < ρ液，方块浮在液面上，只有一部分浸入液体。'
        : stateText === '下沉'
          ? 'ρ物 > ρ液，方块沉到底部。'
          : 'ρ物 ≈ ρ液，方块可以停在液体中任何深度（理想情况下）。';

    status({
      tone: stateText === '悬浮' ? 'balanced' : 'unbalanced',
      title: `${stateText}：${compare}`,
      text: `物体密度 ${fmt(rho, 2)} g/cm³，液体密度 ${rhoL.toFixed(2)} g/cm³。浮力 F浮 = ρ液 × g × V排，漂浮时浮力等于重力（${fmt(weightN, 2)} N），所以方块不会继续下沉。空心船能浮起来，是因为它的「平均密度」小于水。`,
    });

    setOut(massRange && massRange.out, `${state.mass} g`);
    setOut(volumeRange && volumeRange.out, `${state.volume} cm³`);
  };

  const massRange = range('mass', (v) => {
    state.mass = v;
    draw();
  });
  const volumeRange = range('volume', (v) => {
    state.volume = v;
    draw();
  });

  segment('liquid', (v) => {
    state.liquid = v;
    draw();
  });

  toggle('forces', (v) => {
    state.showForces = v;
    draw();
  });

  draw();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();