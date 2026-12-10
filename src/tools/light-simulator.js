/**
 * ScienceWonder · 光的反射与折射模拟器
 * 用斯涅尔定律计算折射方向：n₁ sinθ₁ = n₂ sinθ₂
 */

import { qs } from '../lib/util.js';
import { mount, range, setOut, segment, toggle, readout, fmt } from './_shared.js';

const O = { x: 400, y: 300 };
const R = 210;
const MEDIUM_NAME = { '1.33': '水', '1.50': '玻璃', '2.42': '钻石' };

function template() {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="光的反射与折射光路示意图">
    <defs>
      <marker id="arrow-white" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#ff9c55"></path>
      </marker>
      <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#32a879"></path>
      </marker>
      <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="#64b9e8"></path>
      </marker>
      <linearGradient id="below" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d8f0fb"></stop>
        <stop offset="100%" stop-color="#bfe6f7"></stop>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="800" height="300" fill="#f7fcff"></rect>
    <rect x="0" y="300" width="800" height="300" fill="url(#below)"></rect>
    <line x1="0" y1="300" x2="800" y2="300" stroke="#8fc9e4" stroke-width="3"></line>
    <line id="normal-line" x1="400" y1="80" x2="400" y2="520" stroke="#8a9bb0" stroke-width="2" stroke-dasharray="8 8"></line>
    <text x="410" y="96" font-size="14" font-weight="700" fill="#7d8ea3">法线</text>
    <text id="medium-top" x="24" y="40" font-size="16" font-weight="800" fill="#3d5468">上方：空气  n₁ ≈ 1.00</text>
    <text id="medium-bottom" x="24" y="578" font-size="16" font-weight="800" fill="#3d5468">下方：水  n₂ = 1.33</text>

    <line id="ray-incident" x1="250" y1="150" x2="400" y2="300" stroke="#ff9c55" stroke-width="5" marker-end="url(#arrow-white)" stroke-linecap="round"></line>
    <line id="ray-reflected" x1="400" y1="300" x2="550" y2="150" stroke="#32a879" stroke-width="4" marker-end="url(#arrow-green)" stroke-linecap="round"></line>
    <line id="ray-refracted" x1="400" y1="300" x2="520" y2="470" stroke="#64b9e8" stroke-width="5" marker-end="url(#arrow-blue)" stroke-linecap="round"></line>
    <circle cx="400" cy="300" r="7" fill="#26364a"></circle>
    <text x="412" y="292" font-size="14" font-weight="800" fill="#26364a">O</text>

    <text id="label-incident" class="ray-label" font-size="15" font-weight="800" fill="#c96a1e">入射光</text>
    <text id="label-reflected" font-size="15" font-weight="800" fill="#1f7a56">反射光</text>
    <text id="label-refracted" font-size="15" font-weight="800" fill="#2b7ea8">折射光</text>
    <text id="label-critical" font-size="15" font-weight="800" fill="#8a5bd0"></text>
  </svg>`;
}

function init() {
  const stage = mount('light-simulator', template());
  if (!stage) return;

  const el = {
    normal: qs('#normal-line', stage),
    incident: qs('#ray-incident', stage),
    reflected: qs('#ray-reflected', stage),
    refracted: qs('#ray-refracted', stage),
    labelIncident: qs('#label-incident', stage),
    labelReflected: qs('#label-reflected', stage),
    labelRefracted: qs('#label-refracted', stage),
    labelCritical: qs('#label-critical', stage),
    top: qs('#medium-top', stage),
    bottom: qs('#medium-bottom', stage),
  };

  const angle = range('angle', () => draw());
  let n = 1.33;
  let mode = 'in';
  let showNormal = true;
  let showLabels = true;

  const setLine = (line, p1, p2) => {
    line.setAttribute('x1', p1.x.toFixed(1));
    line.setAttribute('y1', p1.y.toFixed(1));
    line.setAttribute('x2', p2.x.toFixed(1));
    line.setAttribute('y2', p2.y.toFixed(1));
  };

  const place = (textEl, point, dx, dy) => {
    textEl.setAttribute('x', (point.x + dx).toFixed(1));
    textEl.setAttribute('y', (point.y + dy).toFixed(1));
  };

  function draw() {
    const theta1 = (angle ? angle.value() : 45) * (Math.PI / 180);
    setOut(angle && angle.out, `${(theta1 * 180 / Math.PI).toFixed(0)}°`);
    el.top.textContent = mode === 'in' ? '上方：空气  n₁ ≈ 1.00' : '上方：空气  n₂ ≈ 1.00';
    el.bottom.textContent = `${mode === 'in' ? '下方' : '下方（入射侧）'}：${MEDIUM_NAME[String(n)] || '介质'}  n = ${n.toFixed(2)}`;
    el.normal.style.display = showNormal ? '' : 'none';

    const sinTheta2 = mode === 'in' ? Math.sin(theta1) / n : Math.sin(theta1) * n;
    const tir = sinTheta2 > 1;
    const theta2 = tir ? NaN : Math.asin(Math.min(1, sinTheta2));
    const critical = Math.asin(1 / n);

    const cos = Math.cos(theta1);
    const sin = Math.sin(theta1);

    if (mode === 'in') {
      const start = { x: O.x - R * sin, y: O.y - R * cos };
      const refl = { x: O.x + R * sin, y: O.y - R * cos };
      setLine(el.incident, start, O);
      setLine(el.reflected, O, refl);
      place(el.labelIncident, start, -52, -12);
      place(el.labelReflected, refl, 8, -8);

      if (tir) {
        el.refracted.setAttribute('visibility', 'hidden');
        place(el.labelRefracted, O, 30, 40);
        el.labelRefracted.textContent = '没有折射光';
      } else {
        el.refracted.setAttribute('visibility', 'visible');
        const end = { x: O.x + R * Math.sin(theta2), y: O.y + R * Math.cos(theta2) };
        setLine(el.refracted, O, end);
        place(el.labelRefracted, end, 8, 14);
        el.labelRefracted.textContent = '折射光';
        readout('in3', `${fmt((theta2 * 180) / Math.PI)}°`);
      }
      el.labelRefracted.style.display = showLabels ? '' : 'none';
    } else {
      const start = { x: O.x - R * sin, y: O.y + R * cos };
      const refl = { x: O.x + R * sin, y: O.y + R * cos };
      setLine(el.incident, start, O);
      setLine(el.reflected, O, refl);
      place(el.labelIncident, start, -52, 24);
      el.labelIncident.textContent = '入射光（在介质中）';
      place(el.labelReflected, refl, 8, 20);

      if (tir) {
        el.refracted.setAttribute('visibility', 'hidden');
        el.labelRefracted.setAttribute('display', 'none');
        el.labelCritical.setAttribute('display', showLabels ? '' : 'none');
        el.labelCritical.textContent = `发生全反射：入射角 > 临界角 ${fmt((critical * 180) / Math.PI)}°`;
        place(el.labelCritical, { x: 60, y: 520 }, 0, 0);
        readout('in3', '全反射');
      } else {
        el.refracted.setAttribute('visibility', 'visible');
        const end = { x: O.x + R * Math.sin(theta2), y: O.y - R * Math.cos(theta2) };
        setLine(el.refracted, O, end);
        place(el.labelRefracted, end, 8, -12);
        el.labelRefracted.textContent = '折射光（进入空气）';
        el.labelRefracted.style.display = showLabels ? '' : 'none';
        el.labelCritical.setAttribute('display', 'none');
        readout('in3', `${fmt((theta2 * 180) / Math.PI)}°`);
      }
    }

    if (mode === 'in') el.labelCritical.setAttribute('display', 'none');

    readout('in1', `${fmt((theta1 * 180) / Math.PI, 0)}°`);
    readout('in2', `${fmt((theta1 * 180) / Math.PI, 0)}°`);
    readout('critical', `${fmt((critical * 180) / Math.PI)}°`);

    if (angle && angle.out) angle.out.textContent = `${(theta1 * 180 / Math.PI).toFixed(0)}°`;
  }

  const medSeg = segment('medium', (v) => {
    n = Number(v);
    draw();
  });

  const dirSeg = segment('direction', (v) => {
    mode = v;
    draw();
  });

  toggle('normal', (v) => {
    showNormal = v;
    draw();
  });

  toggle('labels', (v) => {
    showLabels = v;
    [el.labelIncident, el.labelReflected].forEach((t) => { t.style.display = v ? '' : 'none'; });
    draw();
  });

  draw();
  return { n, medSeg, dirSeg };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();