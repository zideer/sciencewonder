/**
 * ScienceWonder · 程序化 SVG 插画库
 * 全部为本地生成，不依赖任何第三方图片服务。
 * 风格：圆润造型 + 柔和渐变 + 明亮配色。
 */

export const INK = '#26364A';
const WHITE = '#ffffff';

export function shade(hex, amt) {
  const n = parseInt(hex.replace('#', ''), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp(((n >> 16) & 255) + amt);
  const g = clamp(((n >> 8) & 255) + amt);
  const b = clamp((n & 255) + amt);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function rgba(hex, alpha) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function wrap(w, h, inner, label = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${inner}</svg>\n`;
}

/* ---------------- 通用装饰 ---------------- */

export function star(cx, cy, r, fill, opacity = 1) {
  return `<path d="M${cx} ${cy - r} L${cx + r * 0.28} ${cy - r * 0.28} L${cx + r} ${cy} L${cx + r * 0.28} ${cy + r * 0.28} L${cx} ${cy + r} L${cx - r * 0.28} ${cy + r * 0.28} L${cx - r} ${cy} L${cx - r * 0.28} ${cy - r * 0.28} Z" fill="${fill}" opacity="${opacity}"/>`;
}

export function sparkles(h, c1, c2) {
  const spots = [
    [90 + (h % 70), 90 + (h % 40)],
    [690 - (h % 60), 120 + (h % 50)],
    [120 + (h % 30), 390 - (h % 40)],
    [720 - (h % 40), 360 + (h % 30)],
  ];
  return spots
    .map(([x, y], i) => star(x, y, 10 + ((h >> (i * 2)) % 8), i % 2 ? c2 : c1, 0.55))
    .join('');
}

export function bubbles(list, color = WHITE, opacity = 0.75) {
  return list
    .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`)
    .join('');
}

/* ---------------- 基础物件 ---------------- */

export function jar(x, y, w, h, liquid, opts = {}) {
  const rx = opts.rx || 20;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#ffffff" opacity=".5"/>
    <rect x="${x + 7}" y="${y + h * 0.34}" width="${w - 14}" height="${h * 0.66 - 7}" rx="${rx - 6}" fill="${liquid}" opacity=".82"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${WHITE}" stroke-width="6"/>
    <rect x="${x + 16}" y="${y + 14}" width="9" height="${h * 0.46}" rx="4.5" fill="${WHITE}" opacity=".75"/>
  </g>`;
}

export function flask(cx, cy, liquid, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-16 -110 h32 v58 l64 108 q10 22 -14 22 h-132 q-24 0 -14 -22 l64 -108 z" fill="#ffffff" opacity=".55"/>
    <path d="M-42 20 l-26 44 q-8 14 10 14 h116 q18 0 10 -14 l-26 -44 z" fill="${liquid}" opacity=".9"/>
    <path d="M-16 -110 h32 v58 l64 108 q10 22 -14 22 h-132 q-24 0 -14 -22 l64 -108 z" fill="none" stroke="${WHITE}" stroke-width="7" stroke-linejoin="round"/>
    <line x1="-20" y1="-110" x2="20" y2="-110" stroke="${WHITE}" stroke-width="9" stroke-linecap="round"/>
    ${bubbles([[-22, 46, 9], [2, 32, 6], [24, 50, 7], [-4, 62, 5]], WHITE, 0.8)}
  </g>`;
}

export function cup(x, y, w, liquid, color = WHITE) {
  const h = w * 0.95;
  return `<g>
    <path d="M${x} ${y} h${w} l${-w * 0.12} ${h} q-2 14 -16 14 h-${w * 0.6} q-14 0 -16 -14 z" fill="${color}" opacity=".85" stroke="${color}" stroke-width="4"/>
    <path d="M${x + 6} ${y + 10} h${w - 12} l${-w * 0.07} ${h * 0.52} h-${w * 0.86} z" fill="${liquid}" opacity=".85"/>
  </g>`;
}

export function gear(cx, cy, r, teeth, fill, holeFill = '#ffffff') {
  let path = '';
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const a1 = a - step * 0.22;
    const a2 = a + step * 0.22;
    const rIn = r * 0.78;
    const x1 = cx + Math.cos(a1) * rIn;
    const y1 = cy + Math.sin(a1) * rIn;
    const x2 = cx + Math.cos(a) * r;
    const y2 = cy + Math.sin(a) * r;
    const x3 = cx + Math.cos(a2) * r * 0.92;
    const y3 = cy + Math.sin(a2) * r * 0.92;
    const x4 = cx + Math.cos(a2 + step * 0.28) * rIn;
    const y4 = cy + Math.sin(a2 + step * 0.28) * rIn;
    path += `${i === 0 ? 'M' : 'L'}${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} L${x4.toFixed(1)} ${y4.toFixed(1)} `;
  }
  return `<path d="${path}Z" fill="${fill}" stroke="${shade(fill, -24)}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="${holeFill}"/>`;
}

export function leaf(cx, cy, size, fill, rotate = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rotate})">
    <path d="M0 0 C${size * 0.6} ${-size * 0.9} ${size * 1.5} ${-size * 0.4} ${size * 1.6} 0 C${size * 1.2} ${size * 0.6} ${size * 0.4} ${size * 0.5} 0 0 Z" fill="${fill}"/>
    <path d="M6 0 C${size * 0.6} ${-size * 0.2} ${size * 1.1} ${-size * 0.1} ${size * 1.45} -2" stroke="${shade(fill, 40)}" stroke-width="3" fill="none" opacity=".7"/>
  </g>`;
}

export function arrowRay(x1, y1, x2, y2, color, width = 6) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

export function cloud(cx, cy, scale, fill = WHITE) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})" fill="${fill}">
    <circle cx="-44" cy="6" r="34"/>
    <circle cx="0" cy="-14" r="46"/>
    <circle cx="48" cy="8" r="32"/>
    <rect x="-72" y="8" width="144" height="34" rx="17"/>
  </g>`;
}

export function planet(cx, cy, r, fill, ringColor) {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>
    <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.28}" fill="${WHITE}" opacity=".28"/>
    ${ringColor ? `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.65}" ry="${r * 0.44}" fill="none" stroke="${ringColor}" stroke-width="7" transform="rotate(-18 ${cx} ${cy})" opacity=".9"/>` : ''}
  </g>`;
}

/* ---------------- 68 个实验图案 ---------------- */

const M = {
  balloon: (c1, c2) => `<ellipse cx="400" cy="210" rx="112" ry="130" fill="${c1}"/>
    <ellipse cx="362" cy="160" rx="30" ry="42" fill="#ffffff" opacity=".42"/>
    <path d="M400 340 q-26 40 0 74 q26 -34 0 -74" fill="${shade(c1, -18)}"/>
    <path d="M400 414 q46 42 90 22" stroke="${INK}" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
    ${star(470, 140, 18, c2)}${star(300, 120, 12, c2)}${star(520, 250, 10, c1, 0.7)}`,

  magnet: (c1, c2) => `<path d="M290 170 v110 a110 110 0 0 0 220 0 v-110 h-70 v110 a40 40 0 0 1 -80 0 v-110 z" fill="${c1}"/>
    <rect x="290" y="170" width="70" height="52" fill="${c2}"/>
    <rect x="440" y="170" width="70" height="52" fill="${c2}"/>
    <text x="325" y="205" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">N</text>
    <text x="475" y="205" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">S</text>
    ${[70, 110, 150].map((r) => `<path d="M400 400 m${-r} 0 a${r} ${r * 0.4} 0 0 1 ${r * 2} 0" fill="none" stroke="${c1}" stroke-width="4" opacity=".35"/>`).join('')}`,

  compass: (c1, c2) => `<circle cx="400" cy="250" r="150" fill="#ffffff" stroke="${shade(c1, 30)}" stroke-width="12"/>
    <circle cx="400" cy="250" r="120" fill="#f6fbff"/>
    <path d="M400 140 L432 250 L400 360 L368 250 Z" fill="${c1}"/>
    <path d="M400 360 L368 250 L400 250 Z" fill="${c2}"/>
    <circle cx="400" cy="250" r="14" fill="${INK}"/>
    <text x="400" y="126" text-anchor="middle" font-size="22" font-weight="900" fill="${INK}">N</text>`,

  prism: (c1, c2) => `<polygon points="360,110 250,340 470,340" fill="#ffffff" opacity=".65" stroke="${WHITE}" stroke-width="7" stroke-linejoin="round"/>
    ${arrowRay(80, 200, 355, 200, '#ffe9a8', 9)}
    ${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4', '#4b5bb8', '#8a5bd0']
      .map((col, i) => `<line x1="452" y1="${232 + i * 6}" x2="740" y2="${252 + i * 26}" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`)
      .join('')}`,

  rainbow: (c1, c2) => `${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4', '#8a5bd0']
      .map((col, i) => `<path d="M${220 - i * 8} 380 a${180 + i * 8} ${180 + i * 8} 0 0 1 ${360 + i * 16} 0" fill="none" stroke="${col}" stroke-width="14" opacity=".9"/>`)
      .join('')}
    ${cloud(190, 400, 0.8, '#ffffff')}${cloud(610, 400, 0.8, '#ffffff')}
    <circle cx="660" cy="130" r="46" fill="${c2}"/>`,

  mirror: (c1, c2) => `<rect x="300" y="120" width="200" height="280" rx="24" fill="${c1}" opacity=".25"/>
    <rect x="300" y="120" width="200" height="280" rx="24" fill="none" stroke="${c1}" stroke-width="10"/>
    <path d="M360 340 L470 180" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
    <path d="M470 180 l-34 4 l16 30 z" fill="${c2}"/>
    <path d="M440 340 L330 180" stroke="${c1}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="M330 180 l34 4 l-16 30 z" fill="${c1}" opacity=".7"/>`,

  phone: (c1, c2) => `${cup(150, 190, 110, c1)}${cup(540, 190, 110, c2)}
    <path d="M205 300 q195 120 390 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M205 300 q195 150 390 0" stroke="${INK}" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/>
    ${[0, 1, 2].map((i) => `<path d="M${560 + i * 18} ${180 - i * 18} a${60 + i * 20} ${60 + i * 20} 0 0 1 0 ${120 + i * 40}" fill="none" stroke="${c2}" stroke-width="5" opacity="${0.6 - i * 0.12}"/>`).join('')}`,

  sound: (c1, c2) => `<path d="M400 120 v160 q0 40 -46 40 q-30 0 -30 -26 q0 -26 30 -26 h46 z" fill="${c1}"/>
    <rect x="330" y="300" width="140" height="26" rx="13" fill="${shade(c1, -20)}"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M470 ${180 + i * 16} q${60 + i * 22} 40 0 ${80 + i * 26}" fill="none" stroke="${c2}" stroke-width="6" opacity="${0.85 - i * 0.16}"/>`).join('')}
    ${[0, 1].map((i) => `<path d="M310 ${190 + i * 26} q-${46 + i * 20} 34 0 ${68 + i * 26}" fill="none" stroke="${c2}" stroke-width="6" opacity="${0.6 - i * 0.2}"/>`).join('')}`,

  layers: (c1, c2) => `${jar(300, 120, 200, 300, c1)}${jar(300, 120, 200, 300, c2)}
    <rect x="307" y="160" width="186" height="60" fill="${shade(c1, 30)}" opacity=".85"/>
    <rect x="307" y="250" width="186" height="70" fill="${c2}" opacity=".85"/>
    <rect x="307" y="350" width="186" height="63" rx="14" fill="${shade(c2, -30)}" opacity=".9"/>
    ${bubbles([[360, 300, 8], [430, 320, 6], [470, 290, 5]])}`,

  egg: (c1, c2) => `${jar(290, 130, 220, 290, c1)}
    <ellipse cx="400" cy="300" rx="66" ry="84" fill="#fff7ea" stroke="#f0dcc0" stroke-width="5"/>
    <circle cx="380" cy="280" r="10" fill="#f0dcc0"/>
    ${bubbles([[350, 380, 8], [450, 370, 6], [470, 400, 5]])}`,

  cup: (c1, c2) => `${cup(300, 150, 200, c1, '#ffffff')}
    <ellipse cx="400" cy="168" rx="94" ry="18" fill="${c2}" opacity=".55"/>
    ${bubbles([[350, 220, 8], [420, 240, 6], [450, 300, 5]])}
    <circle cx="520" cy="330" r="26" fill="${c2}" opacity=".5"/>`,

  wind: (c1, c2) => `${[0, 1, 2].map((i) => `<path d="M90 ${180 + i * 58} h${240 + i * 90} q40 0 40 -26 q0 -24 -26 -24" fill="none" stroke="${c1}" stroke-width="9" stroke-linecap="round" opacity="${0.85 - i * 0.2}"/>`).join('')}
    ${leaf(520, 190, 52, c2, -18)}${leaf(590, 280, 40, c1, 24)}
    <circle cx="640" cy="150" r="16" fill="${c2}"/>`,

  spiral: (c1, c2) => `<circle cx="400" cy="330" r="52" fill="${c2}"/>
    <path d="M400 278 a52 52 0 0 1 0 104" fill="none" stroke="${shade(c2, -30)}" stroke-width="6"/>
    <path d="M400 120 m0 0 q-70 60 -30 110 q30 40 90 20 q50 -18 30 -60 q-16 -32 -56 -22 q-30 8 -22 34" fill="none" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>
    ${[0, 1, 2].map((i) => `<path d="M${330 + i * 30} ${330 - 40 - i * 14} v-40" stroke="${c1}" stroke-width="4" opacity=".4"/>`).join('')}`,

  lever: (c1, c2) => `<polygon points="400,320 340,430 460,430" fill="${shade(c2, 40)}" stroke="${shade(c2, -20)}" stroke-width="5"/>
    <rect x="140" y="296" width="520" height="24" rx="12" fill="${c1}" transform="rotate(-4 400 308)"/>
    <rect x="190" y="190" width="70" height="70" rx="12" fill="${c2}"/>
    <rect x="560" y="220" width="54" height="54" rx="12" fill="${shade(c2, 30)}"/>
    ${bubbles([[250, 150, 6]], c2, 0.5)}`,

  pulley: (c1, c2) => `<circle cx="470" cy="130" r="58" fill="${c1}"/><circle cx="470" cy="130" r="16" fill="#fff"/>
    <path d="M470 72 v40 M470 148 v40" stroke="${INK}" stroke-width="6" opacity=".4"/>
    <path d="M412 130 h-140 v150" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M528 130 h60 v190" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="230" y="280" width="84" height="84" rx="14" fill="${c1}"/>
    <rect x="548" y="320" width="80" height="80" rx="14" fill="${shade(c1, 30)}"/>`,

  tumbler: (c1, c2) => `<path d="M400 150 q110 0 110 150 q0 110 -110 110 q-110 0 -110 -110 q0 -150 110 -150 z" fill="${c1}"/>
    <circle cx="360" cy="270" r="12" fill="${INK}"/><circle cx="440" cy="270" r="12" fill="${INK}"/>
    <path d="M370 320 q30 22 60 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="330" cy="300" r="14" fill="${c2}" opacity=".6"/><circle cx="470" cy="300" r="14" fill="${c2}" opacity=".6"/>
    <ellipse cx="400" cy="430" rx="120" ry="20" fill="${INK}" opacity=".1"/>`,

  sun: (c1, c2) => `<circle cx="400" cy="230" r="92" fill="${c2}"/>
    ${Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${400 + Math.cos(a) * 112}" y1="${230 + Math.sin(a) * 112}" x2="${400 + Math.cos(a) * 150}" y2="${230 + Math.sin(a) * 150}" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>`; }).join('')}
    ${cloud(600, 350, 0.7, '#ffffff')}`,

  wheel: (c1, c2) => `<circle cx="400" cy="250" r="130" fill="none" stroke="${c1}" stroke-width="14"/>
    ${Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return `<line x1="400" y1="250" x2="${400 + Math.cos(a) * 122}" y2="${250 + Math.sin(a) * 122}" stroke="${c1}" stroke-width="8"/>`; }).join('')}
    ${Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return `<rect x="${400 + Math.cos(a) * 128 - 16}" y="${250 + Math.sin(a) * 128 - 26}" width="32" height="52" rx="6" fill="${c2}" transform="rotate(${(a * 180) / Math.PI + 90} ${400 + Math.cos(a) * 128} ${250 + Math.sin(a) * 128})"/>`; }).join('')}
    <circle cx="400" cy="250" r="22" fill="${INK}"/>`,

  milk: (c1, c2) => `<ellipse cx="400" cy="330" rx="200" ry="60" fill="#ffffff"/>
    <ellipse cx="400" cy="330" rx="200" ry="60" fill="none" stroke="${shade(c1, 40)}" stroke-width="8"/>
    <ellipse cx="400" cy="322" rx="160" ry="40" fill="#fdfbf5"/>
    <path d="M280 320 q60 -40 120 0 q60 40 120 0" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
    <path d="M300 336 q50 26 100 0 q50 -26 100 0" fill="none" stroke="${c2}" stroke-width="10" stroke-linecap="round" opacity=".85"/>
    ${bubbles([[360, 300, 8], [430, 310, 6], [470, 296, 5]])}`,

  grape: (c1, c2) => `${jar(300, 120, 200, 300, c1)}
    ${[[380, 320, 20], [420, 320, 20], [400, 360, 20], [370, 380, 18], [430, 380, 18], [400, 400, 18]]
      .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? c2 : shade(c2, -20)}"/>`).join('')}
    ${bubbles([[350, 220, 9], [430, 200, 7], [460, 250, 6], [340, 270, 5]])}`,

  cabbage: (c1, c2) => `<circle cx="400" cy="270" r="120" fill="${c2}"/>
    <path d="M400 150 q-70 60 0 120 q70 -60 0 -120" fill="${shade(c2, 40)}"/>
    <path d="M290 300 q60 -50 110 0 q50 50 -110 60 z" fill="${shade(c2, 20)}" opacity=".8"/>
    ${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4', '#8a5bd0'].map((col, i) => `<rect x="${300 + i * 36}" y="400" width="28" height="66" rx="8" fill="${col}"/>`).join('')}`,

  flask: (c1, c2) => `<g>${flask(400, 250, c1, 1.25)}${bubbles([[330, 120, 12], [470, 100, 9], [500, 160, 7]], c2, 0.7)}</g>`,

  crystal: (c1, c2) => `<polygon points="330,380 330,220 400,160 470,220 470,380" fill="${c1}" opacity=".9"/>
    <polygon points="400,160 470,220 400,380 330,220" fill="${shade(c1, 26)}" opacity=".8"/>
    <polygon points="470,380 480,270 550,230 560,380" fill="${c2}"/>
    <polygon points="240,380 250,290 310,260 320,380" fill="${shade(c2, 20)}"/>
    <rect x="220" y="380" width="360" height="24" rx="12" fill="${shade(c1, 60)}"/>`,

  rust: (c1, c2) => `<g transform="rotate(-24 400 260)">
    <rect x="330" y="120" width="140" height="34" rx="17" fill="#b8c3cd"/>
    <rect x="380" y="150" width="40" height="220" fill="#c8d2da"/>
    <path d="M380 330 l40 0 l-20 50 z" fill="#9aa8b4"/>
    <circle cx="400" cy="240" r="26" fill="${c2}" opacity=".8"/>
    <circle cx="382" cy="300" r="16" fill="${c2}" opacity=".7"/>
    <circle cx="418" cy="190" r="12" fill="${c2}" opacity=".6"/>
  </g>
  ${bubbles([[300, 380, 8], [500, 360, 6]], c1, 0.4)}`,

  dissolve: (c1, c2) => `${jar(290, 120, 220, 300, c1)}
    ${[[350, 300, 30], [430, 280, 26], [390, 370, 24], [450, 360, 22]].map(([x, y, s]) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="7" fill="#ffffff" opacity=".9"/>`).join('')}
    ${bubbles([[330, 230, 6], [470, 220, 5], [420, 320, 4]])}`,

  oil: (c1, c2) => `${jar(300, 120, 200, 300, c1)}
    <rect x="307" y="160" width="186" height="110" fill="${c2}" opacity=".85"/>
    <rect x="307" y="270" width="186" height="143" rx="14" fill="${shade(c1, 20)}" opacity=".8"/>
    <circle cx="400" cy="214" r="26" fill="${shade(c2, 30)}" opacity=".9"/>`,

  filter: (c1, c2) => `<path d="M280 130 h240 l-88 110 v150 l-64 40 v-190 z" fill="#ffffff" opacity=".85" stroke="${WHITE}" stroke-width="7"/>
    <path d="M300 150 h200 l-64 82 h-72 z" fill="${c1}" opacity=".55"/>
    ${bubbles([[400, 420, 10], [420, 456, 7], [384, 470, 5]], c2, 0.75)}
    <rect x="500" y="150" width="80" height="250" rx="40" fill="${c2}" opacity=".35"/>`,

  seed: (c1, c2) => `<path d="M220 420 h360 v-70 q-90 30 -180 0 q-90 -30 -180 0 z" fill="${shade(c2, -40)}" opacity=".35"/>
    <ellipse cx="400" cy="330" rx="46" ry="56" fill="${c1}"/>
    <path d="M400 290 v-110" stroke="${shade(c2, -20)}" stroke-width="10" stroke-linecap="round"/>
    ${leaf(400, 220, 50, c2, -30)}${leaf(400, 250, 42, c2, 200)}
    <path d="M260 400 q60 -40 120 0" stroke="${shade(c2, -20)}" stroke-width="8" fill="none" opacity=".5"/>`,

  sprout: (c1, c2) => `<path d="M400 420 v-170" stroke="${shade(c1, -20)}" stroke-width="14" stroke-linecap="round"/>
    ${leaf(400, 280, 84, c2, -32)}${leaf(400, 320, 72, c1, 208)}
    <path d="M250 420 h300" stroke="${shade(c2, -30)}" stroke-width="10" stroke-linecap="round" opacity=".4"/>
    <circle cx="540" cy="180" r="46" fill="${c2}" opacity=".5"/>`,

  celery: (c1, c2) => `${jar(290, 150, 220, 280, c1)}
    ${[360, 400, 440].map((x, i) => `<path d="M${x} 400 v-260 q0 -20 16 -20 q16 0 16 20 v260 z" fill="${i % 2 ? c2 : shade(c2, 30)}" opacity=".9"/>`).join('')}
    ${leaf(376, 150, 36, c2, -40)}${leaf(456, 140, 32, c2, 30)}`,

  leaf: (c1, c2) => `<path d="M400 420 v-180" stroke="${shade(c1, -20)}" stroke-width="12" stroke-linecap="round"/>
    <path d="M400 260 C470 160 620 170 640 260 C560 340 460 330 400 260 Z" fill="${c1}"/>
    <path d="M410 262 C480 240 560 230 620 254" stroke="${shade(c1, 40)}" stroke-width="5" fill="none" opacity=".7"/>
    ${[[300, 360, 26], [290, 310, 16]].map(([x, y, r], i) => `<path d="M${x} ${y} q${r} -${r * 2} ${r * 2} -${r * 1.2} q-${r * 0.4} ${r * 1.8} -${r * 2} ${r * 1.2} z" fill="${c2}" opacity="${0.8 - i * 0.2}"/>`).join('')}
    ${bubbles([[220, 300, 10], [250, 260, 7]], c2, 0.5)}`,

  bubbleplant: (c1, c2) => `${jar(280, 130, 240, 300, c1)}
    ${leaf(400, 360, 74, c2, -50)}${leaf(400, 330, 64, c2, 210)}
    ${bubbles([[340, 200, 12], [370, 170, 8], [450, 210, 10], [420, 160, 6], [480, 250, 7]], WHITE, 0.85)}`,

  yeast: (c1, c2) => `<path d="M340 220 q0 -60 60 -60 q60 0 60 60 v150 q0 30 -30 30 h-60 q-30 0 -30 -30 z" fill="${c1}" opacity=".85"/>
    <rect x="352" y="196" width="96" height="70" rx="14" fill="${shade(c1, 30)}" opacity=".8"/>
    <path d="M400 160 v-40" stroke="${INK}" stroke-width="5" opacity=".4"/>
    <ellipse cx="400" cy="82" rx="58" ry="52" fill="${c2}"/>
    ${bubbles([[310, 300, 8], [500, 300, 6], [480, 340, 5]], c1, 0.5)}`,

  flower: (c1, c2) => `<path d="M400 420 v-170" stroke="#4f9c6d" stroke-width="12" stroke-linecap="round"/>
    ${leaf(400, 330, 52, '#7cc79a', -30)}
    ${Array.from({ length: 6 }).map((_, i) => { const a = (i * Math.PI) / 3; return `<ellipse cx="${400 + Math.cos(a) * 56}" cy="${250 + Math.sin(a) * 56}" rx="34" ry="24" fill="${c1}" transform="rotate(${(a * 180) / Math.PI} ${400 + Math.cos(a) * 56} ${250 + Math.sin(a) * 56})"/>`; }).join('')}
    <circle cx="400" cy="250" r="34" fill="${c2}"/>
    <circle cx="560" cy="180" r="14" fill="${INK}"/><ellipse cx="580" cy="186" rx="18" ry="12" fill="${c2}"/>`,

  bug: (c1, c2) => `<ellipse cx="400" cy="290" rx="110" ry="90" fill="${c1}"/>
    <circle cx="400" cy="180" r="52" fill="${shade(c1, -16)}"/>
    <path d="M400 200 v170" stroke="${shade(c1, -50)}" stroke-width="5" opacity=".5"/>
    ${[-1, 1].map((s) => `<path d="M400 230 q${s * 80} -30 ${s * 120} -70" stroke="${INK}" stroke-width="5" fill="none" opacity=".6"/>`).join('')}
    ${[0, 1, 2].map((i) => `<circle cx="${355 + i * 45}" cy="${270 + i * 40}" r="9" fill="${c2}"/>`).join('')}
    <circle cx="380" cy="170" r="8" fill="${INK}"/><circle cx="420" cy="170" r="8" fill="${INK}"/>`,

  ecosystem: (c1, c2) => `<rect x="280" y="90" width="240" height="340" rx="60" fill="#ffffff" opacity=".45" stroke="${WHITE}" stroke-width="8"/>
    <rect x="288" y="280" width="224" height="142" rx="50" fill="${c1}" opacity=".5"/>
    ${leaf(400, 350, 60, c2, -40)}${leaf(400, 320, 48, c2, 210)}
    ${bubbles([[340, 180, 9], [450, 200, 7]], '#ffffff', 0.7)}
    <rect x="330" y="90" width="140" height="18" rx="9" fill="${shade(c1, 30)}"/>`,

  moon: (c1, c2) => `${[0, 1, 2, 3].map((i) => {
      const x = 180 + i * 156;
      const phase = [1, 0.5, 0, 0.5][i];
      return `<circle cx="${x}" cy="260" r="54" fill="${inkFor(c2)}" opacity=".18"/>
        <path d="M${x} 206 a54 54 0 0 1 0 108 z" fill="${c1}" opacity="${i === 0 ? 0.3 : 1}"/>
        <circle cx="${x}" cy="260" r="54" fill="none" stroke="${c2}" stroke-width="4" opacity=".5"/>`;
    }).join('')}
    ${star(120, 140, 12, c2)}${star(680, 160, 10, c1)}`,

  watercycle: (c1, c2) => `${cloud(300, 150, 1, '#ffffff')}
    ${[0, 1, 2].map((i) => `<line x1="${270 + i * 40}" y1="220" x2="${258 + i * 40}" y2="270" stroke="${c1}" stroke-width="7" stroke-linecap="round"/>`).join('')}
    <path d="M180 360 q110 -60 220 0 q110 60 220 0 v90 h-440 z" fill="${c2}" opacity=".6"/>
    <path d="M620 300 q80 40 0 80" fill="none" stroke="${c1}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`,

  cloud: (c1, c2) => `${cloud(380, 220, 1.4, '#ffffff')}
    <circle cx="620" cy="160" r="52" fill="${c2}"/>
    ${[0, 1, 2].map((i) => `<line x1="${320 + i * 60}" y1="330" x2="${306 + i * 60}" y2="392" stroke="${c1}" stroke-width="8" stroke-linecap="round"/>`).join('')}`,

  solarsystem: (c1, c2) => `<circle cx="400" cy="250" r="60" fill="${c2}"/>
    ${[110, 160, 210].map((r, i) => `<circle cx="400" cy="250" r="${r}" fill="none" stroke="${c1}" stroke-width="3" opacity=".45"/>`).join('')}
    ${[[510, 250, 18, c1], [400, 90, 14, '#ffd65a'], [250, 350, 22, c1]].map(([x, y, r, col]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('')}
    ${star(660, 120, 12, c1)}${star(150, 120, 10, c2)}`,

  rock: (c1, c2) => `<path d="M220 380 q10 -110 100 -140 q90 -30 140 40 q50 70 0 100 z" fill="${c1}"/>
    <path d="M350 380 q0 -80 70 -100 q70 -20 110 40 q40 60 -10 60 z" fill="${c2}" opacity=".9"/>
    <circle cx="300" cy="330" r="14" fill="#ffffff" opacity=".4"/>
    <circle cx="470" cy="330" r="10" fill="#ffffff" opacity=".3"/>
    <circle cx="560" cy="250" r="46" fill="none" stroke="${INK}" stroke-width="8" opacity=".5"/>
    <line x1="596" y1="288" x2="630" y2="326" stroke="${INK}" stroke-width="12" stroke-linecap="round" opacity=".5"/>`,

  volcano: (c1, c2) => `<path d="M180 400 L340 180 h120 L620 400 z" fill="${c1}"/>
    <path d="M340 180 h120 l24 50 q-84 40 -168 0 z" fill="${shade(c1, -30)}"/>
    <path d="M400 180 q-30 -60 -60 -80 q60 10 80 66" fill="${c2}" opacity=".7"/>
    ${bubbles([[380, 130, 14], [430, 100, 10], [460, 70, 7]], '#ffffff', 0.5)}
    <path d="M120 400 h560" stroke="${shade(c1, 40)}" stroke-width="10" stroke-linecap="round"/>`,

  windvane: (c1, c2) => `<rect x="392" y="180" width="16" height="240" rx="8" fill="${INK}" opacity=".35"/>
    <path d="M400 180 l-120 40 l120 14 z" fill="${c1}"/>
    <path d="M400 180 l120 40 l-120 14 z" fill="${c2}"/>
    <circle cx="400" cy="212" r="16" fill="${INK}"/>
    ${star(400, 140, 14, c2)}
    <path d="M220 420 h360" stroke="${INK}" stroke-width="10" stroke-linecap="round" opacity=".3"/>`,

  star: (c1, c2) => `${[[200, 320, 16], [320, 180, 12], [430, 260, 18], [560, 150, 14], [640, 330, 20], [470, 400, 12]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? c2 : c1}"/>`).join('')}
    <path d="M200 320 L320 180 L430 260 L560 150 L640 330" fill="none" stroke="${c1}" stroke-width="3" opacity=".4" stroke-dasharray="8 8"/>
    ${star(640, 330, 34, c2, 0.35)}`,

  bridge: (c1, c2) => `<rect x="140" y="300" width="520" height="26" rx="13" fill="${c1}"/>
    <path d="M180 300 l60 -70 l60 70 M300 300 l60 -70 l60 70 M420 300 l60 -70 l60 70 M540 300 l60 -70" fill="none" stroke="${c2}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="160" y="326" width="480" height="16" rx="8" fill="${shade(c1, 30)}"/>
    ${[0, 1, 2].map((i) => `<circle cx="${360 + i * 44}" cy="284" r="16" fill="${c2}"/>`).join('')}
    <path d="M120 420 h560" stroke="${INK}" stroke-width="8" opacity=".18"/>`,

  tower: (c1, c2) => `${[0, 1, 2, 3].map((i) => `<rect x="${300 - i * 12}" y="${380 - i * 66}" width="${200 + i * 24}" height="18" rx="9" fill="${i % 2 ? c2 : c1}"/>`).join('')}
    <rect x="386" y="120" width="28" height="40" rx="8" fill="${c2}"/>
    <circle cx="400" cy="110" r="14" fill="${c1}"/>`,

  plane: (c1, c2) => `<path d="M180 340 L620 160 L460 360 L390 300 Z" fill="#ffffff" stroke="${c1}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M460 360 L390 300 L380 390 Z" fill="${shade(c1, 30)}"/>
    <path d="M150 400 q120 -40 240 -20 q120 20 220 -40" fill="none" stroke="${c2}" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
    ${star(640, 120, 14, c2)}`,

  car: (c1, c2) => `<rect x="250" y="250" width="300" height="90" rx="26" fill="${c1}"/>
    <rect x="320" y="200" width="150" height="70" rx="22" fill="${shade(c1, 26)}"/>
    <circle cx="310" cy="350" r="40" fill="${INK}"/><circle cx="310" cy="350" r="16" fill="#ffffff"/>
    <circle cx="490" cy="350" r="40" fill="${INK}"/><circle cx="490" cy="350" r="16" fill="#ffffff"/>
    <ellipse cx="170" cy="270" rx="46" ry="40" fill="${c2}"/>
    <path d="M212 270 h40" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>`,

  rubbercar: (c1, c2) => `<rect x="250" y="240" width="280" height="86" rx="24" fill="${c1}"/>
    <circle cx="306" cy="336" r="36" fill="${INK}"/><circle cx="474" cy="336" r="36" fill="${INK}"/>
    <path d="M270 320 q120 -40 240 0" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="390" cy="300" r="14" fill="${c2}"/>
    ${[0, 1, 2].map((i) => `<path d="M${200 + i * 12} ${150 + i * 24} q-40 20 -20 48" fill="none" stroke="${c2}" stroke-width="5" opacity=".5"/>`).join('')}`,

  gear: (c1, c2) => `${gear(330, 260, 100, 12, c1)}${gear(500, 320, 72, 10, c2)}
    <circle cx="330" cy="260" r="18" fill="${shade(c1, 40)}"/>
    <circle cx="500" cy="320" r="14" fill="${shade(c2, 40)}"/>`,

  waterwheel: (c1, c2) => `${M.wheel(c1, c2)}
    <path d="M140 380 q80 -20 160 0" stroke="${c2}" stroke-width="8" fill="none" opacity=".6"/>
    ${bubbles([[620, 330, 12], [660, 300, 8], [600, 280, 6]], c2, 0.5)}`,

  windmill: (c1, c2) => `<rect x="392" y="240" width="16" height="180" rx="8" fill="${INK}" opacity=".3"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M400 240 l${i % 2 ? 90 : -90} ${i % 2 ? -40 : -40}" stroke="none"/>`).join('')}
    ${[0, 90, 180, 270].map((deg) => `<g transform="rotate(${deg} 400 220)"><path d="M400 220 L400 80 Q430 80 430 110 L430 220 Z" fill="${deg % 180 ? c2 : c1}"/></g>`).join('')}
    <circle cx="400" cy="220" r="18" fill="${INK}"/>`,

  droplet: (c1, c2) => `<path d="M400 120 q90 120 90 190 a90 90 0 0 1 -180 0 q0 -70 90 -190 z" fill="${c1}" opacity=".85"/>
    <circle cx="366" cy="300" r="18" fill="#ffffff" opacity=".55"/>
    ${[0, 1, 2].map((i) => `<circle cx="${400 + (i - 1) * 44}" cy="${430 + (i % 2) * 22}" r="${16 - i * 3}" fill="${c2}" opacity=".7"/>`).join('')}`,

  pepper: (c1, c2) => `<ellipse cx="400" cy="300" rx="220" ry="80" fill="#ffffff"/>
    <ellipse cx="400" cy="300" rx="200" ry="64" fill="${c1}" opacity=".55"/>
    ${[[330, 290], [360, 310], [400, 286], [430, 312], [470, 294], [500, 314], [280, 306]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${INK}" opacity=".55"/>`).join('')}
    <path d="M400 120 q-20 60 0 120" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="400" cy="250" r="14" fill="${c2}"/>`,

  bubble: (c1, c2) => `<circle cx="400" cy="260" r="140" fill="${rgba(c1, 0.25)}" stroke="${c1}" stroke-width="6"/>
    <path d="M300 200 a120 120 0 0 1 80 -50" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity=".8"/>
    <circle cx="470" cy="310" r="30" fill="${rgba(c2, 0.4)}"/>
    <circle cx="330" cy="330" r="20" fill="${rgba(c2, 0.35)}"/>`,

  ice: (c1, c2) => `<rect x="300" y="160" width="200" height="240" rx="28" fill="${rgba(c1, 0.35)}" stroke="${c1}" stroke-width="6"/>
    <rect x="330" y="210" width="60" height="60" rx="12" fill="#ffffff" opacity=".7"/>
    <rect x="410" y="280" width="55" height="55" rx="12" fill="#ffffff" opacity=".55"/>
    ${bubbles([[350, 350, 8], [440, 220, 6]], c2, 0.6)}`,

  icecube: (c1, c2) => `<ellipse cx="400" cy="380" rx="200" ry="54" fill="${c1}" opacity=".25"/>
    <rect x="300" y="230" width="150" height="130" rx="24" fill="${rgba(c1, 0.5)}" stroke="${c1}" stroke-width="5"/>
    <rect x="330" y="255" width="50" height="46" rx="10" fill="#ffffff" opacity=".7"/>
    ${bubbles([[470, 340, 8], [500, 370, 6], [440, 390, 5]], c2, 0.7)}`,

  insulation: (c1, c2) => `${cup(250, 180, 140, c1)}${cup(430, 180, 140, c2)}
    <rect x="264" y="150" width="116" height="26" rx="13" fill="${shade(c1, 40)}"/>
    <rect x="444" y="150" width="116" height="26" rx="13" fill="${shade(c2, 40)}"/>
    <path d="M320 330 h20 M500 330 h20" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".4"/>`,

  sponge: (c1, c2) => `<rect x="250" y="220" width="300" height="170" rx="26" fill="${c1}"/>
    ${Array.from({ length: 12 }).map((_, i) => `<circle cx="${285 + (i % 4) * 74}" cy="${255 + Math.floor(i / 4) * 46}" r="${6 + (i % 3) * 3}" fill="${shade(c1, -30)}" opacity=".5"/>`).join('')}
    ${bubbles([[600, 250, 12], [640, 300, 8], [590, 180, 6]], c2, 0.7)}`,

  kaleidoscope: (c1, c2) => `<rect x="360" y="120" width="80" height="260" rx="26" fill="${c1}"/>
    <circle cx="400" cy="400" r="60" fill="${c2}"/>
    ${Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return `<path d="M400 400 L${400 + Math.cos(a - 0.2) * 54} ${400 + Math.sin(a - 0.2) * 54} L${400 + Math.cos(a + 0.2) * 54} ${400 + Math.sin(a + 0.2) * 54} Z" fill="${i % 2 ? '#ffffff' : c1}" opacity=".8"/>`; }).join('')}
    ${star(400, 220, 22, c2)}`,

  periscope: (c1, c2) => `<path d="M300 140 h160 v60 h-60 v160 h60 v60 h-160 v-60 h60 v-160 h-60 z" fill="${c1}"/>
    <rect x="300" y="140" width="70" height="60" fill="${c2}" opacity=".7"/>
    <rect x="390" y="360" width="70" height="60" fill="${c2}" opacity=".7"/>
    <path d="M220 170 h80 M500 390 h80" stroke="${c2}" stroke-width="6" stroke-dasharray="8 6"/>`,

  electromagnet: (c1, c2) => `<rect x="320" y="150" width="40" height="230" rx="20" fill="#b8c3cd"/>
    <path d="M330 200 q60 20 0 40 q-60 20 0 40 q60 20 0 40" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
    <rect x="380" y="300" width="120" height="60" rx="14" fill="${c2}"/>
    ${bubbles([[500, 200, 10], [540, 240, 7], [520, 160, 5]], c1, 0.5)}`,

  boat: (c1, c2) => `<path d="M240 330 h320 l-50 90 h-220 z" fill="${c1}"/>
    <path d="M400 330 v-130 l90 130 z" fill="#ffffff" opacity=".9"/>
    <path d="M400 200 l-30 -30" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
    <path d="M160 430 q60 -18 120 0 q60 18 120 0 q60 -18 120 0" fill="none" stroke="${c2}" stroke-width="6" opacity=".6"/>`,

  solar: (c1, c2) => `<rect x="280" y="220" width="280" height="170" rx="14" fill="${c1}" transform="skewX(-12)"/>
    ${[0, 1, 2].map((i) => `<line x1="${300 + i * 68}" y1="230" x2="${280 + i * 68}" y2="380" stroke="#ffffff" stroke-width="4" opacity=".7"/>`).join('')}
    ${[0, 1].map((i) => `<line x1="290" y1="${280 + i * 56}" x2="550" y2="${280 + i * 56}" stroke="#ffffff" stroke-width="4" opacity=".7"/>`).join('')}
    <circle cx="640" cy="140" r="42" fill="${c2}"/>`,

  music: (c1, c2) => `${[0, 1, 2, 3].map((i) => {
      const h = 100 + i * 46;
      return `<rect x="${250 + i * 76}" y="${400 - h}" width="52" height="${h}" rx="18" fill="${i % 2 ? c2 : c1}"/>
        <circle cx="${276 + i * 76}" cy="${400 - h + 8}" r="26" fill="#ffffff" opacity=".35"/>`;
    }).join('')}
    <path d="M180 140 q40 -30 80 0 q40 30 80 0" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>`,

  record: (c1, c2) => `<rect x="270" y="120" width="260" height="320" rx="22" fill="#ffffff" stroke="${c1}" stroke-width="8"/>
    <rect x="310" y="90" width="180" height="56" rx="16" fill="${c1}"/>
    ${[0, 1, 2, 3].map((i) => `<line x1="310" y1="${200 + i * 54}" x2="${490 - (i % 2) * 60}" y2="${200 + i * 54}" stroke="${c2}" stroke-width="7" stroke-linecap="round" opacity=".65"/>`).join('')}
    <path d="M470 330 l60 -120 l22 12 l-60 120 z" fill="${c2}"/>`,

  control: (c1, c2) => `${jar(220, 190, 150, 230, c1)}${jar(430, 190, 150, 230, c2)}
    <path d="M270 420 l30 30 l60 -80" fill="none" stroke="${c1}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M480 420 l30 30 l60 -80" fill="none" stroke="${c2}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`,

  measure: (c1, c2) => `<rect x="150" y="250" width="500" height="90" rx="16" fill="${c1}"/>
    ${Array.from({ length: 11 }).map((_, i) => `<line x1="${180 + i * 44}" y1="250" x2="${180 + i * 44}" y2="${i % 5 === 0 ? 310 : 285}" stroke="#ffffff" stroke-width="5"/>`).join('')}
    <rect x="330" y="150" width="60" height="80" rx="10" fill="${c2}"/>
    ${star(600, 180, 16, c2)}`,
};

function inkFor(color) {
  return color;
}

const FALLBACK = (c1, c2) => `<circle cx="400" cy="250" r="130" fill="${c1}"/>${star(400, 250, 46, c2)}`;

export function coverSVG(exp) {
  const [c1, c2] = exp.palette;
  const h = hash(exp.slug);
  const motif = M[exp.icon] || FALLBACK;
  const rot = (h % 7) - 3;
  const dx = ((h >> 3) % 9) - 4;
  return wrap(
    800,
    500,
    `<defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${rgba(c1, 0.2)}"/><stop offset="1" stop-color="${rgba(c2, 0.26)}"/>
      </linearGradient>
      <radialGradient id="glow" cx="28%" cy="18%" r="85%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#26364a" flood-opacity=".16"/>
      </filter>
    </defs>
    <rect width="800" height="500" fill="#fffdf7"/>
    <rect width="800" height="500" fill="url(#bg)"/>
    <rect width="800" height="500" fill="url(#glow)"/>
    <circle cx="${110 + (h % 70)}" cy="${80 + (h % 60)}" r="120" fill="${c1}" opacity=".14"/>
    <circle cx="${710 - (h % 60)}" cy="${420 - (h % 40)}" r="150" fill="${c2}" opacity=".16"/>
    <ellipse cx="400" cy="440" rx="240" ry="30" fill="#26364a" opacity=".07"/>
    <g transform="translate(${dx} 6) rotate(${rot} 400 260)" filter="url(#soft)">${motif(c1, c2)}</g>
    ${sparkles(h, c1, c2)}`,
    `${exp.title}实验封面插画`
  );
}

/* ---------------- 专题 ---------------- */

const TOPIC_SCENES = {
  physics: (c1, c2) => `${M.prism(c1, c2)}${star(180, 380, 14, c2)}`,
  chemistry: (c1, c2) => `${flask(400, 250, c1, 1.35)}${bubbles([[330, 130, 14], [470, 110, 10], [500, 170, 8]], c2, 0.7)}`,
  biology: (c1, c2) => `${leaf(380, 330, 90, c1, -20)}${leaf(430, 300, 70, c2, 40)}<path d="M300 420 q100 -60 200 0" stroke="${shade(c1, -30)}" stroke-width="10" fill="none"/>`,
  'earth-space': (c1, c2) => `${planet(400, 250, 120, c1, c2)}${star(640, 140, 16, c2)}${star(180, 160, 12, c1)}${star(660, 360, 10, c2)}`,
  engineering: (c1, c2) => `${gear(330, 250, 110, 12, c1)}${gear(520, 320, 78, 10, c2)}<rect x="180" y="400" width="440" height="22" rx="11" fill="${shade(c1, 40)}"/>`,
  'everyday-science': (c1, c2) => `${cup(300, 180, 180, c1)}${M.bubble(c1, c2)}`,
  inventions: (c1, c2) => `<circle cx="400" cy="220" r="96" fill="${c2}"/><rect x="370" y="300" width="60" height="90" rx="14" fill="${c1}"/>${star(540, 150, 18, c1)}${star(280, 330, 14, c2)}`,
  'science-thinking': (c1, c2) => `<circle cx="380" cy="230" r="100" fill="none" stroke="${c1}" stroke-width="16"/><line x1="452" y1="306" x2="560" y2="414" stroke="${c1}" stroke-width="22" stroke-linecap="round"/><text x="380" y="270" text-anchor="middle" font-size="96" font-weight="900" fill="${c2}">?</text>`,
};

export function topicCover(topic) {
  const c1 = topic.color;
  const c2 = topic.colorDeep;
  const h = hash(topic.slug);
  const scene = TOPIC_SCENES[topic.slug] || FALLBACK;
  return wrap(
    1200,
    675,
    `<defs>
      <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${rgba(c1, 0.22)}"/><stop offset="1" stop-color="${rgba(c2, 0.3)}"/>
      </linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#26364a" flood-opacity=".18"/>
      </filter>
    </defs>
    <rect width="1200" height="675" fill="#fffdf7"/>
    <rect width="1200" height="675" fill="url(#tbg)"/>
    <circle cx="${160 + (h % 80)}" cy="120" r="190" fill="${c1}" opacity=".18"/>
    <circle cx="${1040 - (h % 70)}" cy="560" r="230" fill="${c2}" opacity=".16"/>
    <ellipse cx="600" cy="604" rx="340" ry="40" fill="#26364a" opacity=".08"/>
    <g transform="translate(200 60) scale(1)" filter="url(#soft)">${scene(c1, c2)}</g>
    ${sparkles(h, c1, c2)}`,
    `${topic.name}封面插画`
  );
}

const TOPIC_GLYPHS = {
  physics: (c) => `<path d="M14 34 h36 M32 34 v-20" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="20" r="10" fill="${c}"/>`,
  chemistry: (c) => `<path d="M24 12 h16 v14 l10 20 q4 8 -6 8 h-24 q-10 0 -6 -8 l10 -20 z" fill="${c}" opacity=".85"/>`,
  biology: (c) => `<path d="M18 46 C18 24 30 14 48 14 C48 34 36 46 18 46 Z" fill="${c}"/><path d="M22 42 C28 32 36 24 44 20" stroke="#fff" stroke-width="3" fill="none"/>`,
  'earth-space': (c) => `<circle cx="32" cy="32" r="16" fill="${c}"/><ellipse cx="32" cy="32" rx="24" ry="8" fill="none" stroke="${c}" stroke-width="3" transform="rotate(-20 32 32)"/>`,
  engineering: (c) => `<circle cx="32" cy="32" r="12" fill="none" stroke="${c}" stroke-width="6"/><path d="M32 12 v6 M32 46 v6 M12 32 h6 M46 32 h6 M18 18 l4 4 M42 42 l4 4 M46 18 l-4 4 M22 42 l-4 4" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  'everyday-science': (c) => `<path d="M20 20 h24 l-3 26 q-1 6 -7 6 h-4 q-6 0 -7 -6 z" fill="${c}"/><path d="M22 30 h20" stroke="#fff" stroke-width="4"/>`,
  inventions: (c) => `<circle cx="32" cy="26" r="12" fill="${c}"/><rect x="27" y="38" width="10" height="10" rx="3" fill="${c}"/><path d="M32 6 v4 M16 26 h-4 M52 26 h-4" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  'science-thinking': (c) => `<circle cx="28" cy="28" r="12" fill="none" stroke="${c}" stroke-width="5"/><path d="M37 37 l9 9" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
};

export function topicIcon(topic) {
  const c = topic.colorDeep;
  const glyph = TOPIC_GLYPHS[topic.slug] || TOPIC_GLYPHS.physics;
  return wrap(
    64,
    64,
    `<circle cx="32" cy="32" r="32" fill="${rgba(topic.color, 0.22)}"/>${glyph(c)}`,
    `${topic.shortName}图标`
  );
}

export { M as motifs };

/* ---------------- 互动工具插画 ---------------- */

const FONT = "'Nunito','PingFang SC','Microsoft YaHei',sans-serif";

function frame(w, h, c1, c2, inner, label) {
  return wrap(
    w,
    h,
    `<defs>
      <linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${rgba(c1, 0.14)}"/><stop offset="1" stop-color="${rgba(c2, 0.2)}"/>
      </linearGradient>
      <filter id="fsoft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#26364a" flood-opacity=".15"/>
      </filter>
    </defs>
    <rect width="${w}" height="${h}" fill="#fffdf7"/>
    <rect width="${w}" height="${h}" fill="url(#fbg)"/>
    <circle cx="${(w * 0.12).toFixed(0)}" cy="${(h * 0.18).toFixed(0)}" r="${(h * 0.24).toFixed(0)}" fill="${c1}" opacity=".14"/>
    <circle cx="${(w * 0.9).toFixed(0)}" cy="${(h * 0.84).toFixed(0)}" r="${(h * 0.3).toFixed(0)}" fill="${c2}" opacity=".13"/>
    ${inner}`,
    label
  );
}

function angleArc(cx, cy, r, a1, a2) {
  const rad = (a) => (a * Math.PI) / 180;
  const x1 = (cx + Math.cos(rad(a1)) * r).toFixed(1);
  const y1 = (cy + Math.sin(rad(a1)) * r).toFixed(1);
  const x2 = (cx + Math.cos(rad(a2)) * r).toFixed(1);
  const y2 = (cy + Math.sin(rad(a2)) * r).toFixed(1);
  return `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/>`;
}

const TOOL_COLORS = {
  'light-simulator': ['#64b9e8', '#ffd65a'],
  'magnet-simulator': ['#ff8a8a', '#3a8fd1'],
  'lever-lab': ['#ffd65a', '#32a879'],
  'density-lab': ['#32a879', '#64b9e8'],
  'rainbow-lab': ['#a68ae8', '#ffd65a'],
  'experiment-designer': ['#ff9c55', '#3a8fd1'],
};

const TOOL_SCENES = {
  'light-simulator': (c1, c2) => {
    const Y = 300;
    return `<rect x="0" y="${Y}" width="800" height="${500 - Y}" fill="#64b9e8" opacity=".18"/>
    <line x1="0" y1="${Y}" x2="800" y2="${Y}" stroke="#64b9e8" stroke-width="5" opacity=".65"/>
    <line x1="400" y1="60" x2="400" y2="466" stroke="${INK}" stroke-width="3" stroke-dasharray="9 9" opacity=".35"/>
    <path d="M150 78 L400 ${Y}" stroke="#f2c31b" stroke-width="11" stroke-linecap="round"/>
    <path d="M400 ${Y} L652 78" stroke="#f2c31b" stroke-width="9" stroke-linecap="round" opacity=".7"/>
    <path d="M400 ${Y} L518 468" stroke="#f0851f" stroke-width="10" stroke-linecap="round"/>
    ${angleArc(400, Y, 76, -138.6, -90)}
    ${angleArc(400, Y, 66, 55.5, 90)}
    <circle cx="400" cy="${Y}" r="9" fill="${INK}"/>
    <text x="418" y="218" font-size="24" font-style="italic" fill="${INK}" opacity=".68" font-family="${FONT}">θ1</text>
    <text x="424" y="384" font-size="24" font-style="italic" fill="${INK}" opacity=".68" font-family="${FONT}">θ2</text>
    <text x="42" y="268" font-size="22" fill="${INK}" opacity=".55" font-family="${FONT}">空气</text>
    <text x="42" y="344" font-size="22" fill="#2b83b5" opacity=".8" font-family="${FONT}">水</text>
    ${star(700, 118, 14, c2)}${star(120, 404, 12, c2, 0.8)}`;
  },

  'magnet-simulator': (c1, c2) => `<g transform="rotate(-14 400 250)">
    ${[0, 1, 2]
      .map(
        (i) => `<path d="M${300 - i * 20} 210 C${300 - i * 20} ${96 - i * 54} ${500 + i * 20} ${96 - i * 54} ${500 + i * 20} 210" fill="none" stroke="${c1}" stroke-width="5" opacity="${0.55 - i * 0.13}"/>`
      )
      .join('')}
    ${[0, 1, 2]
      .map(
        (i) => `<path d="M${300 - i * 20} 294 C${300 - i * 20} ${408 + i * 54} ${500 + i * 20} ${408 + i * 54} ${500 + i * 20} 294" fill="none" stroke="${c2}" stroke-width="5" opacity="${0.5 - i * 0.13}"/>`
      )
      .join('')}
    <rect x="238" y="206" width="326" height="92" rx="22" fill="${c1}"/>
    <rect x="404" y="206" width="160" height="92" rx="22" fill="${c2}"/>
    <rect x="404" y="206" width="64" height="92" fill="${c2}"/>
    <text x="306" y="266" text-anchor="middle" font-size="40" font-weight="900" fill="#ffffff" font-family="${FONT}">N</text>
    <text x="494" y="266" text-anchor="middle" font-size="40" font-weight="900" fill="#ffffff" font-family="${FONT}">S</text>
    <rect x="238" y="206" width="326" height="92" rx="22" fill="none" stroke="#ffffff" stroke-width="4" opacity=".45"/>
  </g>
  <g transform="translate(654 384)">
    <circle r="48" fill="#ffffff" stroke="${c2}" stroke-width="6"/>
    <circle r="40" fill="#f6fbff"/>
    <path d="M0 -30 L12 0 L0 30 L-12 0 Z" fill="${c1}"/>
    <circle r="7" fill="${INK}"/>
    <text x="0" y="-32" text-anchor="middle" font-size="16" font-weight="900" fill="${INK}" font-family="${FONT}">N</text>
  </g>
  ${star(688, 118, 16, c2)}${star(128, 382, 12, c1)}`,

  'lever-lab': (c1, c2) => `<polygon points="400,296 330,400 470,400" fill="${c2}"/>
    <rect x="130" y="276" width="540" height="28" rx="14" fill="${c1}" transform="rotate(-5 400 290)"/>
    <rect x="238" y="182" width="82" height="82" rx="14" fill="${c2}"/>
    <rect x="530" y="208" width="98" height="98" rx="16" fill="${shade(c2, 32)}"/>
    <circle cx="400" cy="290" r="12" fill="${INK}"/>
    <line x1="280" y1="356" x2="400" y2="356" stroke="${INK}" stroke-width="3" stroke-dasharray="8 8" opacity=".38"/>
    <line x1="400" y1="388" x2="578" y2="388" stroke="${INK}" stroke-width="3" stroke-dasharray="8 8" opacity=".38"/>
    <text x="322" y="348" font-size="22" font-style="italic" fill="${INK}" opacity=".6" font-family="${FONT}">L1</text>
    <text x="474" y="380" font-size="22" font-style="italic" fill="${INK}" opacity=".6" font-family="${FONT}">L2</text>
    <text x="400" y="462" text-anchor="middle" font-size="23" fill="${INK}" opacity=".55" font-family="${FONT}">M = F × L</text>
    ${star(160, 148, 14, c2)}`,

  'density-lab': (c1, c2) => `${jar(230, 120, 330, 320, '#64b9e8')}
    <rect x="250" y="240" width="290" height="180" fill="#64b9e8" opacity=".12"/>
    <g transform="rotate(7 398 232)">
      <rect x="343" y="176" width="110" height="112" rx="16" fill="#ff9c55"/>
      <rect x="356" y="190" width="34" height="22" rx="10" fill="#ffffff" opacity=".5"/>
    </g>
    <rect x="296" y="378" width="66" height="56" rx="10" fill="#7c8b9c"/>
    <line x1="512" y1="266" x2="512" y2="200" stroke="#32a879" stroke-width="8" stroke-linecap="round"/>
    <polygon points="512,180 497,208 527,208" fill="#32a879"/>
    <text x="528" y="198" font-size="22" font-style="italic" fill="#1f7d59" font-family="${FONT}">F</text>
    <line x1="286" y1="250" x2="286" y2="322" stroke="${INK}" stroke-width="8" stroke-linecap="round" opacity=".6"/>
    <polygon points="286,340 271,312 301,312" fill="${INK}" opacity=".6"/>
    <text x="252" y="300" font-size="22" font-style="italic" fill="${INK}" opacity=".65" font-family="${FONT}">G</text>
    <text x="624" y="196" font-size="24" fill="${INK}" opacity=".5" font-family="${FONT}">ρ</text>
    ${star(650, 340, 14, c2)}`,

  'rainbow-lab': (c1, c2) => `<circle cx="118" cy="126" r="44" fill="#ffd65a"/>
    ${Array.from({ length: 8 })
      .map((_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${(118 + Math.cos(a) * 58).toFixed(1)}" y1="${(126 + Math.sin(a) * 58).toFixed(1)}" x2="${(118 + Math.cos(a) * 76).toFixed(1)}" y2="${(126 + Math.sin(a) * 76).toFixed(1)}" stroke="#ffd65a" stroke-width="7" stroke-linecap="round"/>`;
      })
      .join('')}
    <path d="M176 152 L330 250" stroke="#fff3c4" stroke-width="12" stroke-linecap="round"/>
    <polygon points="330,138 240,330 420,330" fill="#ffffff" opacity=".68" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/>
    ${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4', '#4b5bb8', '#8a5bd0']
      .map((col, i) => `<path d="M368 232 L${700 + i * 8} ${126 + i * 36}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`)
      .join('')}
    ${star(704, 404, 14, c1)}${star(600, 100, 10, c1)}`,

  'experiment-designer': (c1, c2) => `<rect x="250" y="110" width="300" height="342" rx="26" fill="#ffffff" stroke="${c1}" stroke-width="8"/>
    <rect x="340" y="88" width="120" height="48" rx="16" fill="${c1}"/>
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => `<rect x="282" y="${170 + i * 44}" width="26" height="26" rx="8" fill="none" stroke="${c1}" stroke-width="4"/>`)
      .join('')}
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => `<line x1="324" y1="${183 + i * 44}" x2="${482 - (i % 3) * 44}" y2="${183 + i * 44}" stroke="${INK}" stroke-width="6" opacity=".18" stroke-linecap="round"/>`)
      .join('')}
    <path d="M287 183 l8 9 l15 -19" stroke="#32a879" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M287 271 l8 9 l15 -19" stroke="#32a879" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="rotate(38 600 300)">
      <rect x="584" y="168" width="30" height="192" rx="10" fill="${c2}"/>
      <polygon points="584,358 614,358 599,400" fill="${shade(c2, -44)}"/>
    </g>
    ${star(650, 128, 18, c2)}${star(160, 380, 12, c1)}`,
};

const TOOL_LABELS = {
  'light-simulator': '光的反射与折射模拟器插画：光线在空气和水的分界面上改变方向',
  'magnet-simulator': '磁场探索模拟器插画：条形磁铁周围的磁场线与小磁针',
  'lever-lab': '杠杆平衡实验室插画：支点、力臂与两侧重物',
  'density-lab': '密度与浮沉实验室插画：水中的橙色方块与浮力、重力箭头',
  'rainbow-lab': '彩虹与光线模拟器插画：白光穿过棱镜分成七种颜色',
  'experiment-designer': '实验设计挑战插画：写满计划的记录板与铅笔',
};

export function toolArt(slug) {
  const [c1, c2] = TOOL_COLORS[slug] || ['#64b9e8', '#ffd65a'];
  const scene = TOOL_SCENES[slug] || FALLBACK;
  return frame(800, 500, c1, c2, `<g filter="url(#fsoft)">${scene(c1, c2)}</g>`, TOOL_LABELS[slug] || '科学工具插画');
}

/* ---------------- 页面插画与原理配图 ---------------- */

const ILLUSTRATION_COLORS = {
  'experiments-hero': ['#32a879', '#ff9c55'],
  'tools-hero': ['#3a8fd1', '#ffd65a'],
  'principles-hero': ['#8b6cd9', '#32a879'],
  'scientists-hero': ['#e8894a', '#3a8fd1'],
  'challenges-hero': ['#ff9c55', '#a68ae8'],
  'principle-why-sky-blue': ['#3a8fd1', '#ff9c55'],
  'principle-why-ice-floats': ['#64b9e8', '#32a879'],
  'principle-density-explained': ['#32a879', '#e8894a'],
  'principle-photosynthesis-explained': ['#32a879', '#ffd65a'],
  'principle-acid-base-kitchen': ['#8b6cd9', '#e4706f'],
  'principle-why-seasons': ['#e8894a', '#3a8fd1'],
  'principle-simple-machines': ['#2e9ca6', '#ff9c55'],
  'principle-scientific-method': ['#5b73c9', '#32a879'],
};

const ILLUSTRATIONS = {
  'experiments-hero': (c1, c2) => `<path d="M180 470 a250 250 0 0 1 440 0" fill="none" stroke="#e04747" stroke-width="14" opacity=".22"/>
    <path d="M196 470 a234 234 0 0 1 408 0" fill="none" stroke="#f2c31b" stroke-width="14" opacity=".22"/>
    <path d="M212 470 a218 218 0 0 1 376 0" fill="none" stroke="#32a879" stroke-width="14" opacity=".2"/>
    <rect x="70" y="480" width="660" height="18" rx="9" fill="#d8d0c0"/>
    <ellipse cx="400" cy="512" rx="300" ry="16" fill="#26364a" opacity=".06"/>
    ${flask(212, 396, c1, 0.95)}
    ${jar(322, 296, 116, 184, '#bfe6f7')}
    <g>
      <rect x="596" y="292" width="34" height="164" rx="17" fill="#ffffff" opacity=".6" stroke="#ffffff" stroke-width="5"/>
      <rect x="602" y="380" width="22" height="70" rx="11" fill="#ff9c55"/>
      <rect x="642" y="268" width="34" height="188" rx="17" fill="#ffffff" opacity=".6" stroke="#ffffff" stroke-width="5"/>
      <rect x="648" y="336" width="22" height="114" rx="11" fill="#a68ae8"/>
      <rect x="688" y="308" width="34" height="148" rx="17" fill="#ffffff" opacity=".6" stroke="#ffffff" stroke-width="5"/>
      <rect x="694" y="398" width="22" height="52" rx="11" fill="#32a879"/>
      <rect x="582" y="452" width="152" height="20" rx="10" fill="#c9bda6"/>
    </g>
    ${gear(112, 380, 46, 10, '#ffd65a')}
    <g transform="translate(150 172)">
      <circle r="62" fill="#ffffff" opacity=".55"/>
      <circle r="62" fill="none" stroke="#ff9c55" stroke-width="13"/>
      <circle r="48" fill="#e4f3fb"/>
      ${star(0, 0, 22, '#ffd65a')}
      <line x1="44" y1="44" x2="92" y2="92" stroke="#ff9c55" stroke-width="18" stroke-linecap="round"/>
    </g>
    <g transform="translate(690 118)">
      <circle r="40" fill="#ffd65a"/>
      <circle r="40" fill="none" stroke="#f2c31b" stroke-width="6" opacity=".6"/>
      ${Array.from({ length: 8 })
        .map((_, i) => {
          const a = (i * Math.PI) / 4;
          return `<line x1="${(Math.cos(a) * 52).toFixed(1)}" y1="${(Math.sin(a) * 52).toFixed(1)}" x2="${(Math.cos(a) * 70).toFixed(1)}" y2="${(Math.sin(a) * 70).toFixed(1)}" stroke="#f2c31b" stroke-width="7" stroke-linecap="round" opacity=".65"/>`;
        })
        .join('')}
      <rect x="-14" y="40" width="28" height="20" rx="6" fill="#9aa8b4"/>
    </g>
    ${planet(620, 194, 34, '#a68ae8', '#ffd65a')}
    ${star(280, 132, 16, c2)}${star(528, 118, 12, c1)}${star(744, 260, 10, c2)}`,

  'tools-hero': (c1, c2) => `<g>
      <polygon points="212,120 132,286 292,286" fill="#ffffff" opacity=".72" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/>
      <path d="M46 202 L196 232" stroke="#fff3c4" stroke-width="11" stroke-linecap="round"/>
      ${['#e04747', '#f2c31b', '#32a879', '#3d7fc4', '#8a5bd0']
        .map((col, i) => `<path d="M244 244 L${386 + i * 6} ${176 + i * 44}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`)
        .join('')}
    </g>
    <g transform="rotate(-10 566 168)">
      <rect x="456" y="138" width="220" height="60" rx="16" fill="#ff8a8a"/>
      <rect x="566" y="138" width="110" height="60" rx="16" fill="#3a8fd1"/>
      <rect x="566" y="138" width="40" height="60" fill="#3a8fd1"/>
      <text x="500" y="180" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff" font-family="${FONT}">N</text>
      <text x="626" y="180" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff" font-family="${FONT}">S</text>
    </g>
    <g>
      <polygon points="244,506 196,566 292,566" fill="#32a879"/>
      <rect x="110" y="478" width="280" height="18" rx="9" fill="#ffd65a" transform="rotate(-4 250 487)"/>
      <rect x="140" y="420" width="56" height="56" rx="10" fill="#32a879"/>
      <rect x="296" y="440" width="66" height="66" rx="12" fill="#1f7d59"/>
    </g>
    ${jar(482, 344, 210, 176, '#bfe6f7')}
    <g transform="rotate(6 588 400)">
      <rect x="542" y="352" width="86" height="88" rx="14" fill="#ff9c55"/>
    </g>
    <path d="M482 512 q54 -18 108 0" fill="none" stroke="#3a8fd1" stroke-width="5" opacity=".35"/>
    ${star(714, 296, 14, c2)}${star(96, 128, 12, c1)}`,

  'principles-hero': (c1, c2) => `<g>
      <polygon points="344,150 244,352 444,352" fill="#ffffff" opacity=".7" stroke="#ffffff" stroke-width="7" stroke-linejoin="round"/>
      <path d="M140 240 L322 268" stroke="#fff3c4" stroke-width="12" stroke-linecap="round"/>
      ${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4', '#8a5bd0']
        .map((col, i) => `<path d="M400 300 L${610 + i * 8} ${218 + i * 34}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`)
        .join('')}
    </g>
    ${planet(664, 114, 52, '#a68ae8', '#ffd65a')}
    <g transform="translate(150 452)">
      <circle r="16" fill="#32a879"/>
      ${[0, 60, 120]
        .map((deg) => `<ellipse rx="62" ry="26" fill="none" stroke="#32a879" stroke-width="4" opacity=".5" transform="rotate(${deg})"/><circle cx="62" cy="0" r="7" fill="#1f7d59" transform="rotate(${deg})"/>`)
        .join('')}
    </g>
    ${leaf(560, 420, 84, c2, -28)}${leaf(600, 470, 60, c1, 200)}
    <g transform="translate(700 402)" opacity=".9">
      <circle r="12" fill="#3d7fc4"/><circle cx="-28" cy="18" r="9" fill="#64b9e8"/><circle cx="28" cy="18" r="9" fill="#64b9e8"/>
      <line x1="0" y1="0" x2="-28" y2="18" stroke="#26364a" stroke-width="3" opacity=".35"/>
      <line x1="0" y1="0" x2="28" y2="18" stroke="#26364a" stroke-width="3" opacity=".35"/>
    </g>
    ${star(238, 96, 16, c2)}${star(720, 306, 12, c1)}`,

  'scientists-hero': (c1, c2) => `<g transform="rotate(-32 268 250)">
      <rect x="118" y="214" width="300" height="72" rx="36" fill="#e8894a"/>
      <rect x="118" y="214" width="66" height="72" rx="33" fill="#bd6224"/>
      <rect x="372" y="214" width="42" height="72" rx="21" fill="#fff3c4"/>
      <circle cx="170" cy="250" r="10" fill="#ffffff" opacity=".5"/>
    </g>
    <path d="M262 356 L204 486 M262 356 L322 486 M262 356 L262 486" stroke="#9c7312" stroke-width="9" stroke-linecap="round"/>
    <g transform="translate(586 306)">
      <rect x="-70" y="142" width="140" height="26" rx="13" fill="#43566e"/>
      <rect x="-14" y="18" width="28" height="124" rx="12" fill="#43566e"/>
      <path d="M-14 60 q-52 12 -58 74" fill="none" stroke="#43566e" stroke-width="22" stroke-linecap="round"/>
      <rect x="-30" y="-6" width="60" height="34" rx="14" fill="#26364a"/>
      <rect x="-34" y="92" width="68" height="16" rx="8" fill="#64b9e8"/>
      <circle cx="-60" cy="150" r="12" fill="#ffd65a"/>
    </g>
    <g transform="translate(340 420) rotate(-5)">
      <rect x="0" y="0" width="210" height="140" rx="16" fill="#ffffff" stroke="#d8d0c0" stroke-width="4"/>
      <rect x="0" y="0" width="24" height="140" rx="12" fill="#ffd65a"/>
      ${[0, 1, 2, 3].map((i) => `<line x1="44" y1="${34 + i * 28}" x2="${164 - (i % 2) * 36}" y2="${34 + i * 28}" stroke="#6b7f96" stroke-width="4" opacity=".35" stroke-linecap="round"/>`).join('')}
    </g>
    <g transform="translate(120 150)">
      <circle r="62" fill="none" stroke="#3a8fd1" stroke-width="6" opacity=".8"/>
      <ellipse rx="62" ry="24" fill="none" stroke="#3a8fd1" stroke-width="5" opacity=".6" transform="rotate(-24)"/>
      <ellipse rx="62" ry="24" fill="none" stroke="#3a8fd1" stroke-width="5" opacity=".6" transform="rotate(38)"/>
      <circle r="9" fill="#e8894a"/>
    </g>
    <path d="M566 214 l14 -34 l14 34 z" fill="#ffd65a"/>
    ${star(688, 468, 12, c2)}${star(712, 96, 14, c1)}${star(456, 120, 10, c2)}`,

  'challenges-hero': (c1, c2) => `<g transform="translate(400 226)">
      <circle r="168" fill="#ffffff" opacity=".45"/>
      <circle r="132" fill="none" stroke="#e4706f" stroke-width="16" opacity=".55"/>
      <circle r="94" fill="none" stroke="#ffd65a" stroke-width="16" opacity=".65"/>
      <circle r="56" fill="none" stroke="#32a879" stroke-width="16" opacity=".6"/>
    </g>
    <g transform="translate(400 300)">
      <path d="M-88 -44 h176 v40 q0 62 -88 76 q-88 -14 -88 -76 z" fill="#ffd65a" stroke="#f2c31b" stroke-width="6"/>
      <path d="M-88 -32 q-58 4 -50 52 q8 40 62 34" fill="none" stroke="#f2c31b" stroke-width="12"/>
      <path d="M88 -32 q58 4 50 52 q-8 40 -62 34" fill="none" stroke="#f2c31b" stroke-width="12"/>
      <rect x="-12" y="70" width="24" height="44" rx="8" fill="#d3a02a"/>
      <rect x="-46" y="112" width="92" height="20" rx="10" fill="#d3a02a"/>
      ${star(0, 10, 26, '#ffffff')}
    </g>
    <g transform="translate(148 386)">
      <circle r="48" fill="#ffffff" stroke="#3a8fd1" stroke-width="10"/>
      <path d="M0 0 v-28 M0 0 l20 16" stroke="#3a8fd1" stroke-width="6" stroke-linecap="round"/>
      <rect x="-12" y="-56" width="24" height="12" rx="6" fill="#3a8fd1"/>
    </g>
    <g transform="translate(672 372)">
      <circle r="36" fill="#e4f3fb" stroke="#a68ae8" stroke-width="10"/>
      <line x1="26" y1="26" x2="58" y2="58" stroke="#a68ae8" stroke-width="14" stroke-linecap="round"/>
    </g>
    ${[0, 1, 2].map((i) => `<rect x="${300 + i * 52}" y="${470 - i * 26}" width="48" height="${26 + i * 26}" rx="8" fill="${[c1, c2, '#ffd65a'][i]}" opacity=".9"/>`).join('')}
    ${star(220, 150, 14, c2)}${star(600, 136, 12, c1)}${star(700, 240, 10, c2)}`,

  'principle-why-sky-blue': (c1, c2) => `<defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8cc8ee"/><stop offset="1" stop-color="#d6ecfb"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#sky)"/>
    <path d="M0 372 q130 -74 250 -8 q120 66 240 -18 q120 -84 310 26 v128 H0 z" fill="#a9d8bb"/>
    <path d="M0 420 q150 -40 300 6 q150 46 300 -6 q100 -34 200 10 v70 H0 z" fill="#7cc79a"/>
    <circle cx="648" cy="96" r="48" fill="#ffd65a"/>
    ${Array.from({ length: 8 })
      .map((_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${(648 + Math.cos(a) * 60).toFixed(1)}" y1="${(96 + Math.sin(a) * 60).toFixed(1)}" x2="${(648 + Math.cos(a) * 80).toFixed(1)}" y2="${(96 + Math.sin(a) * 80).toFixed(1)}" stroke="#ffd65a" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
      })
      .join('')}
    ${[[240, 118], [400, 176], [520, 96], [330, 246]]
      .map(
        ([x, y]) => `<g opacity=".85"><circle cx="${x}" cy="${y}" r="12" fill="#5aa6d6"/><circle cx="${x + 18}" cy="${y + 12}" r="8" fill="#5aa6d6"/>
        ${[0, 1, 2, 3, 4, 5]
          .map((k) => {
            const a = (k * Math.PI) / 3;
            return `<line x1="${(x + Math.cos(a) * 20).toFixed(1)}" y1="${(y + Math.sin(a) * 20).toFixed(1)}" x2="${(x + Math.cos(a) * 36).toFixed(1)}" y2="${(y + Math.sin(a) * 36).toFixed(1)}" stroke="#3d7fc4" stroke-width="3" opacity=".55"/>`;
          })
          .join('')}</g>`
      )
      .join('')}
    <line x1="600" y1="140" x2="300" y2="392" stroke="#ff9c55" stroke-width="10" opacity=".55" stroke-linecap="round"/>
    <line x1="596" y1="148" x2="316" y2="378" stroke="#ffd65a" stroke-width="4" opacity=".7"/>
    <g transform="translate(236 402)">
      <path d="M-74 0 q74 -64 148 0 q-74 64 -148 0 z" fill="#ffffff" stroke="#26364a" stroke-width="5"/>
      <circle r="26" fill="#3d7fc4"/><circle r="12" fill="#26364a"/>
    </g>
    ${star(120, 70, 12, '#ffffff', 0.8)}`,

  'principle-why-ice-floats': (c1, c2) => `<circle cx="640" cy="150" r="104" fill="#ffffff" opacity=".6"/>
    <g transform="translate(640 150)">
      ${[46, 30, 16].map((r) => `<polygon points="${Array.from({ length: 6 }).map((_, i) => { const a = (i * Math.PI) / 3; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ')}" fill="none" stroke="#3a8fd1" stroke-width="4" opacity=".55"/>`).join('')}
      <circle r="4" fill="#3a8fd1"/>
    </g>
    ${jar(260, 130, 300, 310, '#bfe6f7')}
    <line x1="270" y1="268" x2="550" y2="268" stroke="#3a8fd1" stroke-width="4" stroke-dasharray="8 8" opacity=".55"/>
    <g transform="rotate(-6 400 250)">
      <rect x="330" y="186" width="140" height="132" rx="22" fill="#d9f0fb" stroke="#64b9e8" stroke-width="5"/>
      <rect x="350" y="206" width="46" height="34" rx="10" fill="#ffffff" opacity=".8"/>
      <rect x="408" y="252" width="38" height="30" rx="8" fill="#ffffff" opacity=".6"/>
    </g>
    <path d="M400 130 v-44" stroke="#3a8fd1" stroke-width="4" opacity=".4" stroke-dasharray="6 6"/>
    ${bubbles([[316, 356, 8], [478, 372, 6], [500, 330, 5], [300, 320, 5]], '#ffffff', 0.8)}
    <path d="M240 462 h340" stroke="#26364a" stroke-width="8" opacity=".1" stroke-linecap="round"/>`,

  'principle-density-explained': (c1, c2) => `<g transform="translate(560 128) rotate(-4)">
      <rect x="0" y="0" width="120" height="120" rx="18" fill="#7c8b9c"/>
      ${Array.from({ length: 16 }).map((_, i) => `<circle cx="${18 + (i % 4) * 28}" cy="${18 + Math.floor(i / 4) * 28}" r="6" fill="#43566e" opacity=".6"/>`).join('')}
      <text x="60" y="154" text-anchor="middle" font-size="20" fill="#43566e" font-family="${FONT}">铁</text>
    </g>
    <g transform="translate(560 300) rotate(4)">
      <rect x="0" y="0" width="120" height="120" rx="18" fill="#c99b62"/>
      ${Array.from({ length: 4 }).map((_, i) => `<circle cx="${18 + (i % 2) * 28}" cy="${18 + Math.floor(i / 2) * 28}" r="6" fill="#8a6234" opacity=".6"/>`).join('')}
      <text x="60" y="154" text-anchor="middle" font-size="20" fill="#8a6234" font-family="${FONT}">木</text>
    </g>
    <g>
      <rect x="56" y="132" width="260" height="308" rx="28" fill="#ffffff" opacity=".55"/>
      <rect x="70" y="196" width="232" height="230" rx="20" fill="#bfe6f7" opacity=".9"/>
      <rect x="56" y="132" width="260" height="308" rx="28" fill="none" stroke="#ffffff" stroke-width="7"/>
      <line x1="64" y1="200" x2="308" y2="200" stroke="#3a8fd1" stroke-width="4" stroke-dasharray="8 8" opacity=".5"/>
      <g transform="rotate(6 186 246)">
        <rect x="136" y="196" width="100" height="100" rx="14" fill="#c99b62"/>
      </g>
      <g transform="rotate(-5 186 372)">
        <rect x="142" y="330" width="88" height="88" rx="12" fill="#7c8b9c"/>
      </g>
      ${bubbles([[104, 364, 7], [264, 324, 6], [118, 260, 5]], '#ffffff', 0.75)}
    </g>
    <path d="M336 240 q60 -40 150 -60" fill="none" stroke="#32a879" stroke-width="6" stroke-dasharray="10 10" opacity=".5"/>
    <path d="M336 380 q60 20 150 20" fill="none" stroke="#e8894a" stroke-width="6" stroke-dasharray="10 10" opacity=".5"/>
    <text x="352" y="454" font-size="22" fill="#26364a" opacity=".55" font-family="${FONT}">ρ = m ÷ V</text>
    ${star(700, 96, 14, c2)}`,

  'principle-photosynthesis-explained': (c1, c2) => `<circle cx="118" cy="98" r="46" fill="#ffd65a"/>
    ${Array.from({ length: 8 })
      .map((_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${(118 + Math.cos(a) * 58).toFixed(1)}" y1="${(98 + Math.sin(a) * 58).toFixed(1)}" x2="${(118 + Math.cos(a) * 78).toFixed(1)}" y2="${(98 + Math.sin(a) * 78).toFixed(1)}" stroke="#ffd65a" stroke-width="8" stroke-linecap="round" opacity=".85"/>`;
      })
      .join('')}
    ${leaf(330, 300, 120, '#4fae7c', -24)}
    ${leaf(300, 250, 86, '#7cc79a', 190)}
    <path d="M300 406 q-20 -70 10 -130" fill="none" stroke="#2f7d55" stroke-width="10" stroke-linecap="round"/>
    ${[0, 1, 2].map((i) => `<line x1="${196 + i * 26}" y1="${150 + i * 10}" x2="${286 + i * 18}" y2="${210 + i * 16}" stroke="#ffd65a" stroke-width="7" stroke-linecap="round" opacity="${0.8 - i * 0.18}"/>`).join('')}
    <g transform="translate(560 132)">
      <path d="M0 40 h110" stroke="#32a879" stroke-width="9" stroke-linecap="round"/>
      <polygon points="110,40 88,28 88,52" fill="#32a879"/>
      <text x="0" y="16" font-size="24" fill="#1f7d59" font-family="${FONT}">O2</text>
    </g>
    <g transform="translate(560 300)">
      <path d="M110 0 h-96" stroke="#6b7f96" stroke-width="9" stroke-linecap="round"/>
      <polygon points="14,0 36,-12 36,12" fill="#6b7f96"/>
      <text x="46" y="-14" font-size="24" fill="#6b7f96" font-family="${FONT}">CO2</text>
    </g>
    <g transform="translate(560 404)">
      <path d="M0 -18 q30 18 0 36 M-26 -18 q30 18 0 36" fill="none" stroke="#3a8fd1" stroke-width="7" stroke-linecap="round"/>
      <text x="20" y="8" font-size="22" fill="#2b83b5" font-family="${FONT}">H2O</text>
    </g>
    <g transform="translate(404 420)">
      <circle r="66" fill="#ffffff" opacity=".75"/>
      <circle r="66" fill="none" stroke="#32a879" stroke-width="6" opacity=".6"/>
      ${[0, 1, 2].map((i) => `<rect x="${-34 + i * 24}" y="-30" width="12" height="60" rx="6" fill="#32a879" opacity=".75"/>`).join('')}
      <circle cx="-40" cy="30" r="10" fill="#7cc79a"/>
      <circle cx="40" cy="30" r="10" fill="#7cc79a"/>
    </g>`,

  'principle-acid-base-kitchen': (c1, c2) => `${jar(96, 132, 130, 200, '#e04747')}
    ${jar(246, 132, 130, 200, '#8a5bd0')}
    ${jar(396, 132, 130, 200, '#32a879')}
    <g transform="translate(161 352)">
      <circle r="30" fill="#ffd65a"/>
      <path d="M-30 0 a30 30 0 0 0 60 0 z" fill="#f2c31b" opacity=".5"/>
      <path d="M8 -26 q18 -18 34 -10 q-10 20 -34 10 z" fill="#4fae7c"/>
    </g>
    <g transform="translate(311 352)">
      <path d="M0 -30 q26 34 26 52 a26 26 0 0 1 -52 0 q0 -18 26 -52 z" fill="#64b9e8"/>
    </g>
    <g transform="translate(461 352)">
      <circle r="26" fill="#e4f3fb" stroke="#a68ae8" stroke-width="6"/>
      <circle cx="-8" cy="-8" r="6" fill="#a68ae8" opacity=".6"/>
    </g>
    <rect x="96" y="404" width="608" height="42" rx="21" fill="#ffffff" opacity=".85"/>
    <defs>
      <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e04747"/><stop offset=".28" stop-color="#f0851f"/><stop offset=".5" stop-color="#f2c31b"/><stop offset=".68" stop-color="#32a879"/><stop offset=".86" stop-color="#3d7fc4"/><stop offset="1" stop-color="#8a5bd0"/>
      </linearGradient>
    </defs>
    <rect x="108" y="414" width="584" height="22" rx="11" fill="url(#ph)" opacity=".9"/>
    ${Array.from({ length: 15 }).map((_, i) => `<line x1="${108 + i * 41.7}" y1="440" x2="${108 + i * 41.7}" y2="${i % 7 === 0 ? 456 : 450}" stroke="#6b7f96" stroke-width="3" opacity=".5"/><text x="${108 + i * 41.7}" y="474" text-anchor="middle" font-size="14" fill="#6b7f96" font-family="${FONT}">${i}</text>`).join('')}
    <text x="140" y="300" font-size="22" fill="#ffffff" opacity=".85" font-family="${FONT}">酸</text>
    <text x="300" y="300" font-size="22" fill="#ffffff" opacity=".85" font-family="${FONT}">中</text>
    <text x="450" y="300" font-size="22" fill="#ffffff" opacity=".85" font-family="${FONT}">碱</text>
    ${star(660, 132, 14, c2)}`,

  'principle-why-seasons': (c1, c2) => `<circle cx="400" cy="250" r="74" fill="#ffd65a"/>
    <circle cx="400" cy="250" r="100" fill="#ffd65a" opacity=".18"/>
    <ellipse cx="400" cy="250" rx="300" ry="146" fill="none" stroke="#3a8fd1" stroke-width="4" stroke-dasharray="12 10" opacity=".55"/>
    ${[[100, 250], [400, 104], [700, 250], [400, 396]]
      .map(
        ([x, y], i) => `<g>
          <circle cx="${x}" cy="${y}" r="36" fill="#64b9e8"/>
          <path d="M${x - 30} ${y - 12} q18 -14 34 2 q14 14 28 0" fill="none" stroke="#4fae7c" stroke-width="10" stroke-linecap="round" opacity=".85"/>
          <line x1="${x - 22}" y1="${y - 30}" x2="${x + 22}" y2="${y + 30}" stroke="#26364a" stroke-width="4" opacity=".65"/>
          <text x="${x}" y="${y + 62}" text-anchor="middle" font-size="16" fill="#26364a" opacity=".6" font-family="${FONT}">${['春', '夏', '秋', '冬'][i]}</text>
        </g>`
      )
      .join('')}
    <path d="M470 220 L600 200 M470 280 L600 300" stroke="#ffd65a" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <text x="400" y="470" text-anchor="middle" font-size="20" fill="#26364a" opacity=".5" font-family="${FONT}">地轴倾斜约 23.5°</text>`,

  'principle-simple-machines': (c1, c2) => {
    const tile = (x, y) => `<rect x="${x}" y="${y}" width="300" height="170" rx="26" fill="#ffffff" opacity=".62"/>`;
    return `${tile(60, 40)}${tile(440, 40)}${tile(60, 250)}${tile(440, 250)}
    <g transform="translate(210 190)">
      <polygon points="0,-8 -34,44 34,44" fill="#2e9ca6"/>
      <rect x="-96" y="-22" width="192" height="16" rx="8" fill="#ff9c55" transform="rotate(-6)"/>
      <rect x="-86" y="-70" width="44" height="44" rx="8" fill="#e4706f"/>
      <rect x="60" y="-58" width="36" height="36" rx="8" fill="#a68ae8"/>
    </g>
    <g transform="translate(590 130)">
      <circle r="36" fill="#2e9ca6"/><circle r="12" fill="#ffffff"/>
      <path d="M-56 0 h-46 v86" fill="none" stroke="#ff9c55" stroke-width="7" stroke-linecap="round"/>
      <rect x="-138" y="86" width="72" height="52" rx="10" fill="#ff9c55"/>
      <path d="M36 0 h50 v56" fill="none" stroke="#ff9c55" stroke-width="7" stroke-linecap="round"/>
    </g>
    <g transform="translate(210 420)">
      <polygon points="-100,40 90,40 90,-40" fill="#ff9c55"/>
      <circle cx="30" cy="-8" r="22" fill="#e4706f"/>
      <line x1="-70" y1="-64" x2="-10" y2="4" stroke="#2e9ca6" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
    </g>
    <g transform="translate(590 358)">
      <circle r="54" fill="none" stroke="#2e9ca6" stroke-width="10"/>
      ${Array.from({ length: 6 }).map((_, i) => { const a = (i * Math.PI) / 3; return `<line x1="0" y1="0" x2="${(Math.cos(a) * 48).toFixed(1)}" y2="${(Math.sin(a) * 48).toFixed(1)}" stroke="#2e9ca6" stroke-width="5"/>`; }).join('')}
      <circle r="16" fill="#ff9c55"/>
      <line x1="-72" y1="34" x2="-124" y2="34" stroke="#26364a" stroke-width="4" stroke-dasharray="6 6" opacity=".4"/>
    </g>
    ${star(700, 300, 10, c2)}${star(96, 226, 10, c1)}`;
  },

  'principle-scientific-method': (c1, c2) => `<path d="M120 320 Q200 160 300 230 T480 300 Q580 340 640 200" fill="none" stroke="#5b73c9" stroke-width="5" stroke-dasharray="12 10" opacity=".5"/>
    <g transform="translate(120 320)">
      <circle r="56" fill="#ffffff"/><circle r="56" fill="none" stroke="#5b73c9" stroke-width="6"/>
      <path d="M-34 0 q34 -28 68 0 q-34 28 -68 0 z" fill="#e4f3fb" stroke="#26364a" stroke-width="4"/>
      <circle r="11" fill="#3d7fc4"/>
      <text x="0" y="84" text-anchor="middle" font-size="17" fill="#26364a" opacity=".55" font-family="${FONT}">观察</text>
    </g>
    <g transform="translate(300 226)">
      <circle r="56" fill="#ffffff"/><circle r="56" fill="none" stroke="#5b73c9" stroke-width="6"/>
      <text x="0" y="20" text-anchor="middle" font-size="52" font-weight="900" fill="#5b73c9" font-family="${FONT}">?</text>
      <text x="0" y="84" text-anchor="middle" font-size="17" fill="#26364a" opacity=".55" font-family="${FONT}">提问</text>
    </g>
    <g transform="translate(478 300)">
      <circle r="56" fill="#ffffff"/><circle r="56" fill="none" stroke="#5b73c9" stroke-width="6"/>
      ${flask(0, 0, '#ffd65a', 0.34)}
      <text x="0" y="84" text-anchor="middle" font-size="17" fill="#26364a" opacity=".55" font-family="${FONT}">实验</text>
    </g>
    <g transform="translate(646 196)">
      <circle r="56" fill="#ffffff"/><circle r="56" fill="none" stroke="#32a879" stroke-width="6"/>
      <path d="M-24 2 l16 18 l34 -40" fill="none" stroke="#32a879" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="84" text-anchor="middle" font-size="17" fill="#26364a" opacity=".55" font-family="${FONT}">结论</text>
    </g>
    <g transform="translate(400 430)">
      <rect x="-190" y="-28" width="380" height="56" rx="16" fill="#ffffff" opacity=".7"/>
      <text x="0" y="6" text-anchor="middle" font-size="19" fill="#26364a" opacity=".6" font-family="${FONT}">证据不足时，回到观察与提问</text>
    </g>
    ${star(700, 108, 13, c2)}${star(80, 120, 10, c1)}`,
};

export function illustration(name) {
  const [c1, c2] = ILLUSTRATION_COLORS[name] || ['#64b9e8', '#ffd65a'];
  const isHero = !name.startsWith('principle-');
  const scene = ILLUSTRATIONS[name] || FALLBACK;
  return frame(800, isHero ? 600 : 500, c1, c2, `<g filter="url(#fsoft)">${scene(c1, c2)}</g>`, ILLUSTRATION_LABELS[name] || '科学原理插画');
}

const ILLUSTRATION_LABELS = {
  'experiments-hero': '实验材料插画：烧杯、试管、磁铁、齿轮与放大镜',
  'tools-hero': '互动工具插画：光路、磁场、杠杆和密度方块',
  'principles-hero': '原理文章插画：光的三棱镜、行星轨道与叶绿体',
  'scientists-hero': '科学家故事插画：望远镜、显微镜与手稿',
  'challenges-hero': '科学挑战插画：奖杯、放大镜与实验器材',
  'principle-why-sky-blue': '为什么天空是蓝色的插画：阳光穿过大气，蓝光被空气分子散射',
  'principle-why-ice-floats': '冰为什么会浮在水面上插画：冰块浮在水面与六角晶体结构',
  'principle-density-explained': '密度原理插画：同体积的铁块与木块，以及水中的浮沉',
  'principle-photosynthesis-explained': '光合作用插画：阳光、二氧化碳、水和叶绿体',
  'principle-acid-base-kitchen': '厨房里的酸碱插画：紫甘蓝指示剂与 pH 色阶',
  'principle-why-seasons': '四季形成插画：地球绕太阳公转与地轴倾斜',
  'principle-simple-machines': '简单机械插画：杠杆、滑轮、斜面与轮轴',
  'principle-scientific-method': '科学方法插画：观察、提问、实验、结论',
};

/* ---------------- 科学家插画肖像 ---------------- */

const FIELD_COLORS = {
  physics: ['#3a8fd1', '#226b9e'],
  chemistry: ['#8b6cd9', '#6247b0'],
  biology: ['#32a879', '#1f7d59'],
  'earth-space': ['#e8894a', '#bd6224'],
};

function hairOf(style, color) {
  const cap = `<path d="M232 246 q-6 -108 88 -108 q94 0 88 108 q-16 -58 -88 -58 q-72 0 -88 58 z" fill="${color}"/>`;
  switch (style) {
    case 'bald':
      return `<path d="M240 250 q-4 -92 80 -92 q84 0 80 92 q-24 -46 -80 -46 q-56 0 -80 46 z" fill="${color}" opacity=".8"/><path d="M236 254 q-10 40 4 60 l22 -8 q-12 -26 -6 -52 z" fill="${color}"/><path d="M404 254 q10 40 -4 60 l-22 -8 q12 -26 6 -52 z" fill="${color}"/>`;
    case 'long':
      return `${cap}<path d="M236 240 q-22 128 4 202 l32 -10 q-24 -92 -10 -190 z" fill="${color}"/><path d="M404 240 q22 128 -4 202 l-32 -10 q24 -92 10 -190 z" fill="${color}"/>`;
    case 'bun':
      return `${cap}<circle cx="320" cy="140" r="34" fill="${color}"/><circle cx="320" cy="140" r="15" fill="${shade(color, 26)}"/>`;
    case 'curly':
      return `${cap}${[[236, 230], [230, 278], [248, 320], [404, 230], [410, 278], [392, 320]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="${color}"/>`).join('')}`;
    case 'ponytail':
      return `${cap}<path d="M398 168 q56 20 46 86 q-8 50 -42 62 q26 -66 4 -112 z" fill="${color}"/><circle cx="410" cy="176" r="14" fill="${shade(color, 22)}"/>`;
    case 'bob':
      return `${cap}<path d="M234 240 q-14 84 16 116 l26 -12 q-24 -46 -14 -104 z" fill="${color}"/><path d="M406 240 q14 84 -16 116 l-26 -12 q24 -46 14 -104 z" fill="${color}"/>`;
    default:
      return cap;
  }
}

function personBase(o) {
  const skin = o.skin || '#f6d2b2';
  const hair = o.hair || '#3b312a';
  const coat = o.coat === false ? '' : `<path d="M252 480 l40 -128 l30 122 z" fill="#ffffff"/><path d="M388 480 l-40 -128 l-30 122 z" fill="#ffffff"/>`;
  return `<g filter="url(#psoft)">
    <path d="M164 480 q0 -134 156 -134 q156 0 156 134 z" fill="${o.cloth || '#ffffff'}"/>
    <path d="M280 356 l40 58 l40 -58 q-40 -18 -80 0 z" fill="${o.shirt || '#e4f3fb'}"/>
    ${coat}
    <rect x="296" y="330" width="48" height="56" rx="20" fill="${shade(skin, -14)}"/>
    <ellipse cx="320" cy="252" rx="86" ry="94" fill="${skin}"/>
    <circle cx="232" cy="262" r="15" fill="${shade(skin, -6)}"/>
    <circle cx="408" cy="262" r="15" fill="${shade(skin, -6)}"/>
    ${hairOf(o.hairStyle || 'short', hair)}
    <path d="M280 230 q14 -9 28 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M332 230 q14 -9 28 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="292" cy="258" r="8" fill="${INK}"/>
    <circle cx="348" cy="258" r="8" fill="${INK}"/>
    <path d="M320 262 q-8 18 2 28" stroke="${shade(skin, -44)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>
    <path d="M298 306 q22 18 44 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${o.face || ''}
    ${o.glasses ? `<g fill="none" stroke="${INK}" stroke-width="5" opacity=".85"><circle cx="292" cy="258" r="25"/><circle cx="348" cy="258" r="25"/><path d="M317 258 h6"/></g>` : ''}
    ${o.beard || ''}
    ${o.hat || ''}
    ${o.prop || ''}
  </g>`;
}

const HAN_HAT = `<g><rect x="250" y="112" width="140" height="44" rx="12" fill="#2f2d2a"/><rect x="272" y="80" width="96" height="38" rx="10" fill="#3a3835"/><rect x="242" y="148" width="156" height="18" rx="9" fill="#242322"/></g>`;
const SONG_HAT = `<g><rect x="128" y="128" width="384" height="12" rx="6" fill="#2c2b2a"/><rect x="256" y="104" width="128" height="50" rx="20" fill="#2c2b2a"/><rect x="238" y="148" width="164" height="16" rx="8" fill="#1f1e1d"/></g>`;
const BERET = `<g><path d="M228 156 q6 -74 92 -74 q86 0 92 74 z" fill="#a1453d"/><ellipse cx="320" cy="152" rx="106" ry="26" fill="#8f3b34"/><circle cx="320" cy="82" r="10" fill="#8f3b34"/></g>`;
const STRAW_HAT = `<g><ellipse cx="320" cy="152" rx="130" ry="30" fill="#e6c98a"/><path d="M238 152 q6 -78 82 -78 q76 0 82 78 z" fill="#f2dca8"/><rect x="238" y="138" width="164" height="16" rx="8" fill="#c9a86a"/></g>`;

const SCIENTIST_STYLE = {
  'zhang-heng': {
    cloth: '#8a5a3c',
    shirt: '#f3e6cb',
    coat: false,
    hair: '#2f2a25',
    hat: HAN_HAT,
    prop: `<g transform="translate(516 352)" opacity=".95"><circle r="52" fill="none" stroke="#bd6224" stroke-width="6"/><ellipse rx="52" ry="20" fill="none" stroke="#bd6224" stroke-width="5" opacity=".75" transform="rotate(-18)"/><ellipse rx="52" ry="20" fill="none" stroke="#bd6224" stroke-width="5" opacity=".75" transform="rotate(52)"/><circle r="8" fill="#bd6224"/></g>`,
  },
  'shen-kuo': {
    cloth: '#8f4a4a',
    shirt: '#f0e2c8',
    coat: false,
    hair: '#2f2a25',
    hat: SONG_HAT,
    prop: `<g transform="translate(520 356)" opacity=".95"><circle r="48" fill="#ffffff" stroke="#6247b0" stroke-width="6"/><path d="M0 -38 L10 0 L0 38 L-10 0 Z" fill="#8b6cd9"/><path d="M-38 0 L0 -9 L38 0 L0 9 Z" fill="#c9b6f5"/><circle r="7" fill="#26364a"/></g>`,
  },
  galileo: {
    cloth: '#5a3b4a',
    shirt: '#e8dcc8',
    coat: false,
    hair: '#6b5544',
    hat: BERET,
    beard: `<path d="M266 300 q6 84 54 84 q48 0 54 -84 q-54 26 -108 0 z" fill="#cbc0ac"/><path d="M292 298 q28 -16 56 0" stroke="#b3a793" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    prop: `<g transform="translate(520 342) rotate(-24)"><rect x="-70" y="-18" width="140" height="36" rx="18" fill="#4a5568"/><rect x="-80" y="-22" width="26" height="44" rx="10" fill="#ffd65a"/><circle cx="76" cy="0" r="12" fill="#64b9e8"/></g>`,
  },
  newton: {
    cloth: '#39435a',
    shirt: '#ffffff',
    hairStyle: 'curly',
    hair: '#d9d0bd',
    prop: `<g transform="translate(516 366)" opacity=".95"><circle r="30" fill="#e04747"/><path d="M0 -30 q-2 -16 12 -22" stroke="#4fae7c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 -40 q22 -12 30 6 q-20 16 -30 -6 z" fill="#4fae7c"/><circle cx="-10" cy="-6" r="7" fill="#ffffff" opacity=".4"/></g>`,
  },
  faraday: {
    cloth: '#3f4a3f',
    shirt: '#ffffff',
    hair: '#5a4a3a',
    face: `<path d="M236 246 q-6 62 20 76 q10 -44 4 -76 z" fill="#5a4a3a"/><path d="M404 246 q6 62 -20 76 q-10 -44 -4 -76 z" fill="#5a4a3a"/>`,
    prop: `<g transform="translate(518 356)" opacity=".95"><rect x="-10" y="-52" width="20" height="104" rx="8" fill="#9aa8b4"/><path d="M-32 -34 q42 14 0 28 q-42 14 0 28 q42 14 0 28" fill="none" stroke="#d9702a" stroke-width="9" stroke-linecap="round"/><rect x="22" y="22" width="44" height="28" rx="6" fill="#3a8fd1"/></g>`,
  },
  curie: {
    cloth: '#2f3440',
    shirt: '#ffffff',
    coat: false,
    hairStyle: 'bun',
    hair: '#3a3029',
    prop: `<g transform="translate(514 356)"><g transform="rotate(-6)"><rect x="-42" y="-60" width="28" height="110" rx="14" fill="#ffffff" opacity=".72" stroke="#ffffff" stroke-width="4"/><rect x="-37" y="-4" width="18" height="48" rx="9" fill="#7ce8b0"/></g><g transform="translate(22 0) rotate(8)"><rect x="-16" y="-60" width="28" height="110" rx="14" fill="#ffffff" opacity=".72" stroke="#ffffff" stroke-width="4"/><rect x="-11" y="-14" width="18" height="58" rx="9" fill="#7ce8b0"/></g><circle cx="-22" cy="-74" r="9" fill="#7ce8b0" opacity=".5"/><circle cx="-4" cy="-86" r="6" fill="#7ce8b0" opacity=".45"/></g>`,
  },
  darwin: {
    cloth: '#3a3f33',
    shirt: '#e8e2d6',
    coat: false,
    hairStyle: 'bald',
    hair: '#9a907c',
    beard: `<path d="M262 294 q4 108 58 108 q54 0 58 -108 q-58 34 -116 0 z" fill="#d9d2c2"/><path d="M286 292 q34 -18 68 0" stroke="#bfb8a6" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    prop: `<g transform="translate(514 364)" opacity=".95"><ellipse rx="32" ry="24" fill="#8a6a4a"/><circle cx="-24" cy="-18" r="16" fill="#a07a54"/><polygon points="-38,-20 -52,-14 -38,-8" fill="#d9a441"/><path d="M8 -6 q26 -10 34 10 q-22 12 -34 -10 z" fill="#6b5238"/><circle cx="-28" cy="-22" r="3" fill="#26364a"/><line x1="-16" y1="22" x2="-16" y2="40" stroke="#8a6a4a" stroke-width="4"/><line x1="8" y1="22" x2="8" y2="40" stroke="#8a6a4a" stroke-width="4"/></g>`,
  },
  'tu-youyou': {
    cloth: '#ffffff',
    shirt: '#a9c9e8',
    hairStyle: 'bob',
    hair: '#2f2a26',
    glasses: true,
    prop: `<g transform="translate(514 356)"><path d="M0 44 q-10 -62 0 -94" stroke="#4fae7c" stroke-width="5" fill="none"/><path d="M0 -50 l-26 -14 M0 -30 l26 -16 M0 -10 l-28 -12 M0 10 l26 -14" stroke="#4fae7c" stroke-width="5" stroke-linecap="round"/>${[[-32, -66], [28, -46], [-30, -22], [28, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7cc79a"/>`).join('')}</g>`,
  },
  'yuan-longping': {
    cloth: '#ffffff',
    shirt: '#e4f3fb',
    hair: '#b8b2a6',
    hat: STRAW_HAT,
    prop: `<g transform="translate(514 360)" opacity=".95"><path d="M-30 44 q6 -60 12 -92" stroke="#6b8f3a" stroke-width="5" fill="none"/><path d="M0 44 q0 -60 10 -96" stroke="#6b8f3a" stroke-width="5" fill="none"/><path d="M30 44 q-4 -54 -16 -84" stroke="#6b8f3a" stroke-width="5" fill="none"/>${[[-18, -28], [-8, -42], [2, -30], [14, -46], [24, -32], [34, -24]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="10" fill="#ffd65a" transform="rotate(24 ${x} ${y})"/>`).join('')}</g>`,
  },
  'jane-goodall': {
    cloth: '#b9a97f',
    shirt: '#d8c9a4',
    coat: false,
    hairStyle: 'ponytail',
    hair: '#7a5c3a',
    prop: `<g transform="translate(516 366)" opacity=".95"><circle r="34" fill="#4a3b32"/><circle cx="-34" cy="-6" r="14" fill="#5a4a3f"/><circle cx="34" cy="-6" r="14" fill="#5a4a3f"/><ellipse cy="6" rx="22" ry="26" fill="#c99b7a"/><circle cx="-11" cy="0" r="4" fill="#26364a"/><circle cx="11" cy="0" r="4" fill="#26364a"/><path d="M-10 14 q10 10 20 0" stroke="#26364a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-34 40 q34 24 68 0" fill="#4a3b32"/></g><g transform="translate(118 392) rotate(-12)"><rect x="-34" y="-16" width="30" height="56" rx="10" fill="#3f4a3f"/><rect x="6" y="-16" width="30" height="56" rx="10" fill="#3f4a3f"/><rect x="-4" y="-8" width="10" height="18" fill="#2f3a33"/><circle cx="-19" cy="-18" r="12" fill="#64b9e8"/><circle cx="21" cy="-18" r="12" fill="#64b9e8"/></g>`,
  },
};

function portraitFrame(c1, c2, inner, label) {
  return wrap(
    640,
    480,
    `<defs>
      <linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${rgba(c1, 0.16)}"/><stop offset="1" stop-color="${rgba(c2, 0.26)}"/>
      </linearGradient>
      <filter id="psoft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#26364a" flood-opacity=".14"/>
      </filter>
    </defs>
    <rect width="640" height="480" fill="#fffdf7"/>
    <rect width="640" height="480" fill="url(#pbg)"/>
    <circle cx="320" cy="252" r="200" fill="#ffffff" opacity=".55"/>
    <circle cx="320" cy="252" r="200" fill="none" stroke="${rgba(c1, 0.32)}" stroke-width="3" stroke-dasharray="10 12"/>
    ${inner}
    ${star(96, 96, 14, c2, 0.7)}${star(548, 116, 10, c1, 0.6)}${star(556, 404, 12, c2, 0.55)}`,
    label
  );
}

export function scientistPortrait(scientist) {
  const [c1, c2] = FIELD_COLORS[scientist.field] || FIELD_COLORS.physics;
  const style = SCIENTIST_STYLE[scientist.slug] || { cloth: '#ffffff', shirt: '#e4f3fb' };
  return portraitFrame(c1, c2, personBase(style), `${scientist.name}插画肖像`);
}

/* ---------------- 角色插画 ---------------- */

const CHARACTER_COLORS = {
  kid: ['#64b9e8', '#ffd65a'],
  wonder: ['#64b9e8', '#32a879'],
  tube: ['#ff8a8a', '#ffd65a'],
  bulb: ['#ffd65a', '#ff9c55'],
  magnet: ['#e0574f', '#3a8fd1'],
  gear: ['#32a879', '#a68ae8'],
};

const CHARACTERS = {
  kid: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.2)}"/>
    <path d="M92 400 q0 -122 108 -122 q108 0 108 122 z" fill="#ffffff"/>
    <path d="M164 400 v-64 h72 v64 z" fill="${rgba(c1, 0.28)}"/>
    <path d="M156 306 l26 22 M244 306 l-26 22" stroke="#d8d0c0" stroke-width="6" stroke-linecap="round"/>
    <rect x="176" y="306" width="48" height="26" rx="8" fill="${c2}"/>
    <ellipse cx="200" cy="186" rx="82" ry="88" fill="#f6d2b2"/>
    <path d="M120 176 q0 -84 80 -84 q80 0 80 84 q-20 -40 -80 -40 q-60 0 -80 40 z" fill="#3b312a"/>
    <g>
      <circle cx="168" cy="190" r="27" fill="#e4f3fb" stroke="${c1}" stroke-width="7"/>
      <circle cx="232" cy="190" r="27" fill="#e4f3fb" stroke="${c1}" stroke-width="7"/>
      <path d="M195 190 h10" stroke="${c1}" stroke-width="7"/>
      <path d="M141 186 h-22 M259 186 h22" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>
      <circle cx="168" cy="192" r="7" fill="#26364a"/>
      <circle cx="232" cy="192" r="7" fill="#26364a"/>
    </g>
    <path d="M180 240 q20 18 40 0" stroke="#26364a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="232" r="9" fill="#ffb3a7" opacity=".7"/>
    <circle cx="250" cy="232" r="9" fill="#ffb3a7" opacity=".7"/>
    <g transform="translate(320 300) rotate(8)">
      <path d="M-12 -30 h24 v22 l18 32 q4 8 -6 8 h-48 q-10 0 -6 -8 l18 -32 z" fill="#ffffff" opacity=".8" stroke="#ffffff" stroke-width="4"/>
      <path d="M-10 12 h20 l12 12 h-44 z" fill="${c2}"/>
    </g>
    ${star(300, 130, 14, c2)}`,

  wonder: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.18)}"/>
    <line x1="200" y1="96" x2="200" y2="62" stroke="#9aa8b4" stroke-width="8" stroke-linecap="round"/>
    <circle cx="200" cy="54" r="14" fill="${c2}"/>
    <rect x="96" y="142" width="22" height="52" rx="11" fill="#9aa8b4"/>
    <rect x="282" y="142" width="22" height="52" rx="11" fill="#9aa8b4"/>
    <rect x="112" y="90" width="176" height="140" rx="38" fill="#ffffff" stroke="${c1}" stroke-width="8"/>
    <rect x="134" y="112" width="132" height="86" rx="24" fill="#26364a"/>
    <circle cx="176" cy="148" r="12" fill="#7ce8e8"/>
    <circle cx="224" cy="148" r="12" fill="#7ce8e8"/>
    <path d="M172 172 q28 18 56 0" stroke="#7ce8e8" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="130" y="244" width="140" height="120" rx="34" fill="${c1}"/>
    <circle cx="200" cy="292" r="34" fill="#ffffff" opacity=".92"/>
    ${star(200, 292, 18, c2)}
    <circle cx="168" cy="338" r="9" fill="#ffffff" opacity=".7"/>
    <circle cx="200" cy="338" r="9" fill="#ffd65a"/>
    <circle cx="232" cy="338" r="9" fill="#ffffff" opacity=".7"/>
    <path d="M130 264 q-42 18 -30 58" fill="none" stroke="${c1}" stroke-width="16" stroke-linecap="round"/>
    <path d="M270 264 q42 18 30 58" fill="none" stroke="${c1}" stroke-width="16" stroke-linecap="round"/>
    <circle cx="96" cy="330" r="14" fill="#ffffff" stroke="${c1}" stroke-width="6"/>
    <circle cx="304" cy="330" r="14" fill="#ffffff" stroke="${c1}" stroke-width="6"/>
    ${star(60, 110, 12, c2)}`,

  tube: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.18)}"/>
    <rect x="150" y="92" width="100" height="238" rx="50" fill="#ffffff" opacity=".55" stroke="#ffffff" stroke-width="6"/>
    <rect x="158" y="238" width="84" height="84" rx="42" fill="${c1}"/>
    <rect x="150" y="92" width="100" height="238" rx="50" fill="none" stroke="#ffffff" stroke-width="6"/>
    <rect x="154" y="78" width="92" height="30" rx="13" fill="#c99b62"/>
    <circle cx="180" cy="182" r="8" fill="#26364a"/>
    <circle cx="220" cy="182" r="8" fill="#26364a"/>
    <path d="M182 208 q18 16 36 0" stroke="#26364a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="164" cy="204" r="8" fill="#ffb3a7" opacity=".75"/>
    <circle cx="236" cy="204" r="8" fill="#ffb3a7" opacity=".75"/>
    <path d="M150 268 q-40 10 -34 46" fill="none" stroke="${c1}" stroke-width="14" stroke-linecap="round"/>
    <path d="M250 268 q40 10 34 46" fill="none" stroke="${c1}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="114" cy="318" r="12" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
    <circle cx="286" cy="318" r="12" fill="#ffffff" stroke="${c1}" stroke-width="5"/>
    ${bubbles([[318, 210, 10], [330, 254, 7], [310, 268, 5]], c2, 0.7)}`,

  bulb: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.24)}"/>
    ${Array.from({ length: 8 })
      .map((_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${(200 + Math.cos(a) * 104).toFixed(1)}" y1="${(176 + Math.sin(a) * 104).toFixed(1)}" x2="${(200 + Math.cos(a) * 132).toFixed(1)}" y2="${(176 + Math.sin(a) * 132).toFixed(1)}" stroke="${c2}" stroke-width="9" stroke-linecap="round" opacity=".72"/>`;
      })
      .join('')}
    <circle cx="200" cy="176" r="88" fill="${c1}" stroke="${shade(c1, -26)}" stroke-width="6"/>
    <path d="M176 126 q24 -20 48 0" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity=".6"/>
    <rect x="168" y="256" width="64" height="24" rx="10" fill="#9aa8b4"/>
    <rect x="174" y="280" width="52" height="18" rx="8" fill="#b8c3cd"/>
    <rect x="182" y="298" width="36" height="16" rx="7" fill="#9aa8b4"/>
    <circle cx="182" cy="172" r="9" fill="#26364a"/>
    <circle cx="218" cy="172" r="9" fill="#26364a"/>
    <path d="M182 200 q18 16 36 0" stroke="#26364a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="164" cy="196" r="9" fill="#ffb3a7" opacity=".7"/>
    <circle cx="236" cy="196" r="9" fill="#ffb3a7" opacity=".7"/>
    ${star(302, 120, 14, c2)}`,

  magnet: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.18)}"/>
    <path d="M116 128 v80 a84 84 0 0 0 168 0 v-80 h-58 v80 a26 26 0 0 1 -52 0 v-80 z" fill="${c1}"/>
    <rect x="116" y="128" width="52" height="34" fill="${c2}"/>
    <rect x="232" y="128" width="52" height="34" fill="${c2}"/>
    <text x="142" y="154" text-anchor="middle" font-size="24" font-weight="900" fill="#ffffff" font-family="${FONT}">N</text>
    <text x="258" y="154" text-anchor="middle" font-size="24" font-weight="900" fill="#ffffff" font-family="${FONT}">S</text>
    <circle cx="176" cy="206" r="9" fill="#ffffff"/>
    <circle cx="224" cy="206" r="9" fill="#ffffff"/>
    <path d="M178 232 q22 18 44 0" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="160" cy="228" r="8" fill="#ffd9d4" opacity=".85"/>
    <circle cx="240" cy="228" r="8" fill="#ffd9d4" opacity=".85"/>
    ${[[300, 140, 12], [312, 182, 8], [84, 250, 10], [96, 300, 7]].map(([x, y, r]) => star(x, y, r, c2, 0.8)).join('')}
    <path d="M96 210 q-18 14 -8 34" fill="none" stroke="${c2}" stroke-width="4" opacity=".5" stroke-linecap="round"/>`,

  gear: (c1, c2) => `<circle cx="200" cy="200" r="168" fill="${rgba(c1, 0.16)}"/>
    ${gear(196, 190, 96, 12, c1)}
    <circle cx="180" cy="176" r="9" fill="#26364a"/>
    <circle cx="216" cy="176" r="9" fill="#26364a"/>
    <path d="M180 202 q16 14 32 0" stroke="#26364a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="164" cy="198" r="8" fill="#ffd9d4" opacity=".8"/>
    <circle cx="232" cy="198" r="8" fill="#ffd9d4" opacity=".8"/>
    ${gear(306, 314, 46, 10, c2)}
    <circle cx="306" cy="314" r="10" fill="#ffffff" opacity=".8"/>
    ${star(312, 120, 14, c2)}${star(84, 300, 10, c1)}`,
};

export function character(name) {
  const [c1, c2] = CHARACTER_COLORS[name] || ['#64b9e8', '#ffd65a'];
  const scene = CHARACTERS[name] || CHARACTERS.kid;
  const label = {
    kid: '角色插画：戴护目镜、穿实验服的小小科学家',
    wonder: '角色插画：科学机器人 Wonder，用屏幕脸解释原理',
    tube: '角色插画：拟人化试管小博',
    bulb: '角色插画：拟人化灯泡亮亮',
    magnet: '角色插画：拟人化磁铁 N 与 S',
    gear: '角色插画：拟人化齿轮咔嗒',
  }[name] || '科学伙伴角色插画';
  return frame(400, 400, c1, c2, scene(c1, c2), label);
}

/* ---------------- 首页 Hero 场景 ---------------- */

export function heroArt() {
  const skin = '#f6d2b2';
  return wrap(
    960,
    816,
    `<defs>
      <linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f4fcf7"/><stop offset=".55" stop-color="#eaf6fe"/><stop offset="1" stop-color="#fff6e8"/>
      </linearGradient>
      <radialGradient id="hglow" cx="50%" cy="34%" r="62%">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".92"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <filter id="hsoft" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#26364a" flood-opacity=".14"/>
      </filter>
    </defs>
    <rect width="960" height="816" fill="url(#hbg)"/>
    <rect width="960" height="816" fill="url(#hglow)"/>
    <circle cx="120" cy="150" r="140" fill="#32a879" opacity=".1"/>
    <circle cx="880" cy="660" r="180" fill="#64b9e8" opacity=".12"/>

    ${['#e04747', '#f0851f', '#f2c31b', '#32a879', '#3d7fc4'].map((col, i) => `<path d="M${480 - (330 + i * 16)} 690 A${330 + i * 16} ${330 + i * 16} 0 0 1 ${480 + (330 + i * 16)} 690" fill="none" stroke="${col}" stroke-width="16" opacity=".28"/>`).join('')}

    <path d="M36 62 Q480 30 924 62" fill="none" stroke="#d8c6a8" stroke-width="4"/>
    ${Array.from({ length: 12 }).map((_, i) => { const x = 66 + i * 74; const y = 58 + Math.sin((i / 11) * Math.PI) * 4; const col = ['#32a879', '#ff9c55', '#64b9e8', '#ffd65a', '#a68ae8'][i % 5]; return `<polygon points="${x},${y} ${x + 28},${y} ${x + 14},${(y + 34).toFixed(0)}" fill="${col}" opacity=".8"/>`; }).join('')}

    <rect x="92" y="152" width="292" height="16" rx="8" fill="#d8c6a8"/>
    ${jar(112, 58, 78, 94, '#bfe6f7')}
    ${jar(208, 46, 82, 106, '#ffe0b8')}
    ${jar(306, 72, 58, 80, '#d9f0d0')}
    <rect x="404" y="108" width="112" height="14" rx="7" fill="#d8c6a8" opacity=".7"/>
    ${[[430, 84, 16, '#ffd65a'], [468, 92, 12, '#ff9c55'], [496, 80, 14, '#a68ae8']].map(([x, y, r, col]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('')}

    ${planet(820, 132, 44, '#a68ae8', '#ffd65a')}
    <g transform="translate(566 128)">
      <circle r="12" fill="#3d7fc4"/>
      ${[0, 60, 120].map((deg) => `<ellipse rx="54" ry="22" fill="none" stroke="#3d7fc4" stroke-width="4" opacity=".55" transform="rotate(${deg})"/>`).join('')}
      <circle cx="54" cy="0" r="6" fill="#64b9e8"/>
    </g>
    <g transform="translate(122 306)">
      <circle r="11" fill="#32a879"/>
      <circle cx="-30" cy="18" r="8" fill="#7cc79a"/><circle cx="30" cy="18" r="8" fill="#7cc79a"/>
      <line x1="0" y1="0" x2="-30" y2="18" stroke="#26364a" stroke-width="3" opacity=".3"/>
      <line x1="0" y1="0" x2="30" y2="18" stroke="#26364a" stroke-width="3" opacity=".3"/>
    </g>

    <g transform="translate(320 0)" filter="url(#hsoft)">
      <rect x="-20" y="398" width="40" height="60" rx="18" fill="${shade(skin, -14)}"/>
      <path d="M-152 660 q0 -192 152 -192 q152 0 152 192 z" fill="#ffffff"/>
      <path d="M-48 660 v-96 h96 v96 z" fill="#dff1fb"/>
      <path d="M-98 512 l40 32 M98 512 l-40 32" stroke="#e3ded2" stroke-width="7" stroke-linecap="round"/>
      <rect x="-32" y="490" width="64" height="34" rx="10" fill="#ffd65a"/>
      <path d="M118 522 q62 -52 98 -132" fill="none" stroke="#ffffff" stroke-width="36" stroke-linecap="round"/>
      <circle cx="222" cy="382" r="27" fill="${skin}"/>
      <g transform="translate(252 300) rotate(16)">
        <rect x="-19" y="-62" width="38" height="152" rx="19" fill="#ffffff" opacity=".82" stroke="#ffffff" stroke-width="5"/>
        <rect x="-12" y="20" width="24" height="62" rx="12" fill="#7ce8b0"/>
        ${bubbles([[-2, 34, 5], [4, 52, 4], [-4, 66, 3]], '#ffffff', 0.75)}
      </g>
      <ellipse cx="0" cy="330" rx="92" ry="98" fill="${skin}"/>
      <circle cx="-92" cy="340" r="16" fill="${shade(skin, -8)}"/>
      <circle cx="92" cy="340" r="16" fill="${shade(skin, -8)}"/>
      <path d="M-92 318 q0 -92 92 -92 q92 0 92 92 q-22 -44 -92 -44 q-70 0 -92 44 z" fill="#3b312a"/>
      <circle cx="-38" cy="336" r="30" fill="#eaf7ff" stroke="#64b9e8" stroke-width="8"/>
      <circle cx="38" cy="336" r="30" fill="#eaf7ff" stroke="#64b9e8" stroke-width="8"/>
      <path d="M-8 336 h16" stroke="#64b9e8" stroke-width="8"/>
      <path d="M-68 332 h-26 M68 332 h26" stroke="#64b9e8" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-38" cy="338" r="8" fill="#26364a"/>
      <circle cx="38" cy="338" r="8" fill="#26364a"/>
      <path d="M-24 392 q24 22 48 0" stroke="#26364a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="-62" cy="380" r="11" fill="#ffb3a7" opacity=".65"/>
      <circle cx="62" cy="380" r="11" fill="#ffb3a7" opacity=".65"/>
    </g>

    <g transform="translate(700 0)" filter="url(#hsoft)">
      <rect x="-88" y="470" width="176" height="150" rx="40" fill="#64b9e8"/>
      <circle cx="0" cy="540" r="40" fill="#ffffff" opacity=".92"/>
      ${star(0, 540, 20, '#ffd65a')}
      <circle cx="-44" cy="500" r="10" fill="#ffffff" opacity=".7"/>
      <circle cx="0" cy="500" r="10" fill="#ffd65a"/>
      <circle cx="44" cy="500" r="10" fill="#ffffff" opacity=".7"/>
      <path d="M-88 512 q-58 -20 -70 -80" stroke="#64b9e8" stroke-width="26" fill="none" stroke-linecap="round"/>
      <circle cx="-160" cy="424" r="17" fill="#ffffff" stroke="#64b9e8" stroke-width="6"/>
      <path d="M88 512 q58 -20 72 -68" stroke="#64b9e8" stroke-width="26" fill="none" stroke-linecap="round"/>
      <circle cx="164" cy="436" r="17" fill="#ffffff" stroke="#64b9e8" stroke-width="6"/>
      <rect x="-92" y="218" width="184" height="150" rx="44" fill="#ffffff" stroke="#64b9e8" stroke-width="9"/>
      <rect x="-68" y="244" width="136" height="94" rx="28" fill="#26364a"/>
      <circle cx="-30" cy="286" r="13" fill="#7ce8e8"/>
      <circle cx="30" cy="286" r="13" fill="#7ce8e8"/>
      <path d="M-26 312 q26 18 52 0" stroke="#7ce8e8" stroke-width="7" fill="none" stroke-linecap="round"/>
      <line x1="0" y1="218" x2="0" y2="176" stroke="#9aa8b4" stroke-width="9" stroke-linecap="round"/>
      <circle cx="0" cy="166" r="15" fill="#ffd65a"/>
      <rect x="-114" y="272" width="22" height="56" rx="11" fill="#9aa8b4"/>
      <rect x="92" y="272" width="22" height="56" rx="11" fill="#9aa8b4"/>
    </g>

    <rect x="70" y="648" width="820" height="40" rx="20" fill="#e6d6bb"/>
    <rect x="70" y="648" width="820" height="14" rx="7" fill="#f3e8d4"/>
    <rect x="122" y="688" width="40" height="110" rx="14" fill="#d8c6a8"/>
    <rect x="798" y="688" width="40" height="110" rx="14" fill="#d8c6a8"/>

    ${jar(120, 500, 110, 148, '#ffd1e8')}
    <g transform="rotate(-10 330 616)">
      <rect x="270" y="598" width="120" height="36" rx="14" fill="#e0574f"/>
      <rect x="330" y="598" width="60" height="36" rx="14" fill="#3a8fd1"/>
      <rect x="330" y="598" width="22" height="36" fill="#3a8fd1"/>
      <text x="296" y="623" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff" font-family="${FONT}">N</text>
      <text x="366" y="623" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff" font-family="${FONT}">S</text>
    </g>
    ${flask(478, 566, '#9be3c8', 0.92)}
    <g>
      <rect x="572" y="616" width="152" height="24" rx="12" fill="#c9bda6"/>
      ${[[586, 462, '#ffd65a'], [626, 496, '#a68ae8'], [666, 474, '#ff9c55']]
        .map(([x, y, col]) => `<rect x="${x}" y="${y}" width="30" height="${640 - y}" rx="15" fill="#ffffff" opacity=".6" stroke="#ffffff" stroke-width="4"/><rect x="${x + 6}" y="${y + 92}" width="18" height="${550 - y}" rx="9" fill="${col}"/>`)
        .join('')}
    </g>
    <g transform="translate(812 560)">
      <ellipse cx="0" cy="84" rx="62" ry="16" fill="#9c7312" opacity=".25"/>
      <rect x="-46" y="66" width="92" height="22" rx="11" fill="#43566e"/>
      <rect x="-10" y="12" width="20" height="58" rx="9" fill="#43566e"/>
      <path d="M-10 34 q-36 6 -40 44" fill="none" stroke="#43566e" stroke-width="16" stroke-linecap="round"/>
      <rect x="-22" y="-8" width="44" height="26" rx="11" fill="#26364a"/>
      <rect x="-26" y="54" width="52" height="12" rx="6" fill="#64b9e8"/>
      <circle cx="-42" cy="80" r="9" fill="#ffd65a"/>
    </g>
    ${gear(890, 430, 34, 10, '#ffd65a')}
    ${gear(936, 464, 22, 8, '#a68ae8')}

    <g transform="translate(470 186)">
      <circle r="62" fill="#ffd65a" opacity=".22"/>
      <circle r="42" fill="#ffd65a"/>
      <path d="M-14 -6 q14 -18 28 0" fill="none" stroke="#f2c31b" stroke-width="5" stroke-linecap="round"/>
      ${Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${(Math.cos(a) * 54).toFixed(1)}" y1="${(Math.sin(a) * 54).toFixed(1)}" x2="${(Math.cos(a) * 72).toFixed(1)}" y2="${(Math.sin(a) * 72).toFixed(1)}" stroke="#ffd65a" stroke-width="6" stroke-linecap="round" opacity=".65"/>`; }).join('')}
      <rect x="-13" y="40" width="26" height="18" rx="6" fill="#9aa8b4"/>
    </g>

    ${star(180, 460, 14, '#ff9c55', 0.8)}${star(560, 70, 10, '#a68ae8', 0.7)}${star(880, 300, 12, '#32a879', 0.7)}${star(60, 620, 9, '#64b9e8', 0.6)}${sparkles(hash('hero'), '#32a879', '#ff9c55')}`,
    '3D 卡通风格的科学实验室：小小科学家戴着护目镜，机器人伙伴 Wonder 站在旁边，桌上有试管、烧杯、磁铁、齿轮、彩虹和发光灯泡'
  );
}

export function logoSVG() {
  return wrap(
    64,
    64,
    `<defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#32a879"/><stop offset=".55" stop-color="#2e9ca6"/><stop offset="1" stop-color="#2b83b5"/>
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill="url(#lg)"/>
    <path d="M26 13 h12 v17 l14 22 q4 7 -5 7 h-30 q-9 0 -5 -7 l14 -22 z" fill="#ffffff" opacity=".96"/>
    <path d="M22 40 h20 l7 13 q2 4 -4 4 h-26 q-6 0 -4 -4 z" fill="#ffd65a"/>
    <circle cx="28" cy="45" r="2.6" fill="#ffffff" opacity=".85"/>
    <circle cx="35" cy="50" r="1.8" fill="#ffffff" opacity=".7"/>
    ${star(49, 15, 6.5, '#ffd65a')}`,
    '奇妙科学探索馆标志'
  );
}