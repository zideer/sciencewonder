/**
 * ScienceWonder · 内联图标库
 * 统一 24×24 视框、线性描边风格，颜色继承 currentColor。
 */

const P = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  heart:
    '<path d="M12 20.5c-.6 0-1.2-.2-1.6-.6C6.2 16 3.5 13.2 3.5 9.6 3.5 6.9 5.6 4.8 8.2 4.8c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.6 0 4.7 2.1 4.7 4.8 0 3.6-2.7 6.4-6.9 10.3-.4.4-1 .6-1.6.6Z"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  'check-circle': '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>',
  'arrow-right': '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5"/><path d="m11 6-6 6 6 6"/>',
  'arrow-up': '<path d="M12 20V5"/><path d="m6 11 6-6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  users:
    '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.2 14.9c2 .6 3.3 2.3 3.3 4.6"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c0-3.6 3.2-6 7.2-6s7.2 2.4 7.2 6"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  close: '<path d="m6 6 12 12"/><path d="m18 6-12 12"/>',
  'chevron-down': '<path d="m6 9.5 6 6 6-6"/>',
  'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
  bookmark: '<path d="M6.5 4.5h11v16l-5.5-4-5.5 4z"/>',
  book: '<path d="M4 5.5h6a2.5 2.5 0 0 1 2 2v12a2 2 0 0 0-2-1.5H4z"/><path d="M20 5.5h-6a2.5 2.5 0 0 0-2 2v12a2 2 0 0 1 2-1.5h6z"/>',
  trophy:
    '<path d="M8 4.5h8v4.2a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.2v1.6A3.4 3.4 0 0 0 8.6 10.5"/><path d="M16 5.5h2.8v1.6a3.4 3.4 0 0 1-3.4 3.4"/><path d="M12 12.7v4"/><path d="M8.5 20h7"/><path d="M9.6 16.7h4.8l.6 3.3H9z"/>',
  star: '<path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8z"/>',
  sparkles:
    '<path d="m12 3.5 1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7z"/><path d="m18.5 14 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
  shield: '<path d="M12 3.5 19 6v5.5c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  home: '<path d="m4 10.5 8-6.5 8 6.5"/><path d="M6.5 9.8V20h11V9.8"/>',
  play: '<path d="M8.5 5.5 18 12l-9.5 6.5z"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M19.5 4.5v4.2h-4.2"/>',
  download: '<path d="M12 4v11"/><path d="m7.5 11 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  bulb:
    '<path d="M9 15.5c-1.3-1-2-2.5-2-4a5 5 0 1 1 10 0c0 1.5-.7 3-2 4-.6.5-1 1.2-1 2H10c0-.8-.4-1.5-1-2Z"/><path d="M10.2 20h3.6"/>',
  compass:
    '<circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-1.9 4.4-4.4 1.9 1.9-4.4z"/>',
  scale: '<path d="M12 4v16"/><path d="M6 20h12"/><path d="M4 9h16"/><path d="M4 9 1.8 14a3.2 3.2 0 0 0 4.4 0z"/><path d="M20 9l-2.2 5a3.2 3.2 0 0 0 4.4 0z"/>',
  droplet: '<path d="M12 3.5c3.2 4 5.5 6.7 5.5 9.6A5.5 5.5 0 0 1 12 18.6a5.5 5.5 0 0 1-5.5-5.5c0-2.9 2.3-5.6 5.5-9.6Z"/>',
  magnet:
    '<path d="M6 4v7a6 6 0 0 0 12 0V4h-3.5v7a2.5 2.5 0 0 1-5 0V4z"/><path d="M6 9h3.5"/><path d="M14.5 9H18"/>',
  prism: '<path d="M12 4.5 20 18.5H4z"/><path d="M2 12h6"/><path d="M15 15.5h6"/>',
  rainbow: '<path d="M3 18a9 9 0 0 1 18 0"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M9 18a3 3 0 0 1 6 0"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M9 6.5h11"/><path d="M9 12h11"/><path d="M9 17.5h11"/><circle cx="5" cy="6.5" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="17.5" r="1"/>',
  trash: '<path d="M5 7h14"/><path d="M9 7V4.8h6V7"/><path d="M6.5 7 7.5 20h9l1-13"/><path d="M10.5 11v5"/><path d="M13.5 11v5"/>',
  pencil: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  eye: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  ruler: '<rect x="2.5" y="8.5" width="19" height="7" rx="1.5"/><path d="M7 8.5v3"/><path d="M11 8.5v4"/><path d="M15 8.5v3"/><path d="M19 8.5v4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/>',
  alert: '<path d="M12 4 21 20H3z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.4" r=".9" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.3-3.6-8.5S9.6 5.9 12 3.5Z"/>',
  flask: '<path d="M9.5 4h5"/><path d="M10.5 4v5L5.6 17.4A2 2 0 0 0 7.3 20.5h9.4a2 2 0 0 0 1.7-3.1L13.5 9V4"/><path d="M7.5 15.5h9"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2v2.4M12 18.4v2.4M4.8 12H2.4M21.6 12h-2.4M6.9 6.9 5.2 5.2M18.8 18.8l-1.7-1.7M6.9 17.1 5.2 18.8M18.8 5.2l-1.7 1.7"/>',
  leaf: '<path d="M19.5 4.5C11 4.5 5 8 5 14.5c0 2.5 1.5 4.5 4 4.5 6.5 0 10.5-6 10.5-14.5Z"/><path d="M4 20c3-5 7.5-8.5 12-10.5"/>',
  rocket: '<path d="M13.5 4.5c3 1.8 4.8 5 4.8 8.5L12 19.5 5.7 13c0-3.5 1.8-6.7 4.8-8.5 1-.6 2-.6 3 0Z"/><circle cx="12" cy="10.5" r="1.8"/><path d="M8.5 15.5 5 19"/><path d="M15.5 15.5 19 19"/>',
  microscope: '<path d="M8 20h12"/><path d="M9.5 20v-4h6v4"/><path d="M13 12.5 9.5 16"/><path d="M11 4.5 8.5 9a2.5 2.5 0 0 0 1 3.4l1.4.8 4.2-7.3-1.4-.8A2.5 2.5 0 0 0 11 4.5Z"/><path d="m7 8 2-2"/>',
  pin: '<path d="M12 21s6.5-6.2 6.5-11a6.5 6.5 0 1 0-13 0C5.5 14.8 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/>',
  speaker: '<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="M16 9.5a4 4 0 0 1 0 5"/><path d="M18.5 7a8 8 0 0 1 0 10"/>',
  bolt: '<path d="M13.5 3 5.5 13.5h5L10 21l8-10.5h-5z"/>',
  puzzle: '<path d="M9.5 4.5h5v2a2 2 0 1 0 4 0v-2h1v5h-2a2 2 0 1 0 0 4h2v5h-5v-2a2 2 0 1 0-4 0v2h-5v-5h2a2 2 0 1 0 0-4h-2v-5h2a2 2 0 1 0 4 0z"/>',
  camera: '<rect x="3.5" y="7" width="17" height="12" rx="2.5"/><circle cx="12" cy="13" r="3.2"/><path d="M8.5 7 10 4.5h4L15.5 7"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  wand: '<path d="m4 20 9-9"/><path d="m12 4 .9 2.1L15 7l-2.1.9L12 10l-.9-2.1L9 7l2.1-.9z"/><path d="m18 12 .7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  note: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8.5 8.5h7"/><path d="M8.5 12h7"/><path d="M8.5 15.5h4"/>',
};

/**
 * @param {string} name 图标名
 * @param {{size?:number, cls?:string, stroke?:number}} [opts]
 */
export function icon(name, opts = {}) {
  const body = P[name];
  if (!body) return '';
  const size = opts.size || 20;
  const cls = opts.cls ? ` class="${opts.cls}"` : '';
  const sw = opts.stroke || 1.7;
  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function hasIcon(name) {
  return Boolean(P[name]);
}

export const iconNames = Object.keys(P);