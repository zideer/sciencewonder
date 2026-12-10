/**
 * ScienceWonder · 本地学习记录
 * 只用 localStorage，不上传任何数据，不涉及个人信息。
 */

const KEY = 'sciencewonder.lab.v1';

const EMPTY = () => ({
  favorites: [],
  completed: [],
  records: [],
  recent: [],
  quiz: {},
  challenges: [],
  reports: [],
  updatedAt: 0,
});

function normalize(raw) {
  const base = EMPTY();
  if (!raw || typeof raw !== 'object') return base;
  const arr = (v) => (Array.isArray(v) ? v : []);
  return {
    favorites: arr(raw.favorites).filter((s) => typeof s === 'string'),
    completed: arr(raw.completed).filter((s) => typeof s === 'string'),
    records: arr(raw.records).filter((r) => r && typeof r.text === 'string').slice(0, 50),
    recent: arr(raw.recent).filter((r) => r && r.slug).slice(0, 12),
    quiz: raw.quiz && typeof raw.quiz === 'object' ? raw.quiz : {},
    challenges: arr(raw.challenges).filter((s) => typeof s === 'string'),
    reports: arr(raw.reports).filter((r) => r && r.question).slice(0, 20),
    updatedAt: Number(raw.updatedAt) || 0,
  };
}

export function read() {
  try {
    return normalize(JSON.parse(window.localStorage.getItem(KEY) || 'null'));
  } catch (err) {
    console.warn('[ScienceWonder] 无法读取本地记录，将使用空数据。', err);
    return EMPTY();
  }
}

let cache = null;

export function state() {
  if (!cache) cache = read();
  return cache;
}

function commit(next) {
  cache = next;
  next.updatedAt = Date.now();
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (err) {
    console.warn('[ScienceWonder] 本地存储写入失败，可能是浏览器限制或空间已满。', err);
  }
  document.dispatchEvent(new CustomEvent('sw:change', { detail: next }));
  return next;
}

function toggleIn(list, slug) {
  const i = list.indexOf(slug);
  if (i >= 0) {
    list.splice(i, 1);
    return false;
  }
  list.push(slug);
  return true;
}

export function isFavorite(slug) {
  return state().favorites.includes(slug);
}

export function toggleFavorite(slug) {
  const next = { ...state(), favorites: [...state().favorites] };
  const added = toggleIn(next.favorites, slug);
  commit(next);
  return added;
}

export function isCompleted(slug) {
  return state().completed.includes(slug);
}

export function toggleCompleted(slug) {
  const next = { ...state(), completed: [...state().completed] };
  const added = toggleIn(next.completed, slug);
  commit(next);
  return added;
}

export function addRecord({ slug, title, text }) {
  const body = String(text || '').trim().slice(0, 500);
  if (!body) return null;
  const record = { id: `r${Date.now()}`, slug, title, text: body, at: Date.now() };
  const next = { ...state(), records: [record, ...state().records].slice(0, 50) };
  commit(next);
  return record;
}

export function removeRecord(id) {
  const next = { ...state(), records: state().records.filter((r) => r.id !== id) };
  commit(next);
}

export function addRecent({ slug, title, topic, cover }) {
  if (!slug) return;
  const rest = state().recent.filter((r) => r.slug !== slug);
  const next = {
    ...state(),
    recent: [{ slug, title, topic, cover, at: Date.now() }, ...rest].slice(0, 12),
  };
  commit(next);
}

export function quizResult(slug) {
  return state().quiz[slug] || null;
}

export function saveQuiz(slug, score, total) {
  const prev = state().quiz[slug];
  const best = prev ? Math.max(prev.best || 0, score) : score;
  const attempts = (prev ? prev.attempts || 0 : 0) + 1;
  const next = {
    ...state(),
    quiz: { ...state().quiz, [slug]: { best, total, attempts, at: Date.now() } },
  };
  commit(next);
  return next.quiz[slug];
}

export function isChallengeDone(slug) {
  return state().challenges.includes(slug);
}

export function toggleChallenge(slug) {
  const next = { ...state(), challenges: [...state().challenges] };
  const added = toggleIn(next.challenges, slug);
  commit(next);
  return added;
}

export function saveReport(report) {
  const next = {
    ...state(),
    reports: [{ id: `p${Date.now()}`, at: Date.now(), ...report }, ...state().reports].slice(0, 20),
  };
  commit(next);
}

export function counts() {
  const s = state();
  return {
    favorites: s.favorites.length,
    completed: s.completed.length,
    records: s.records.length,
    quiz: Object.keys(s.quiz).length,
    challenges: s.challenges.length,
  };
}

export function clearAll() {
  cache = EMPTY();
  try {
    window.localStorage.removeItem(KEY);
  } catch (err) {
    console.warn('[ScienceWonder] 清除本地记录失败。', err);
  }
  document.dispatchEvent(new CustomEvent('sw:change', { detail: cache }));
}

export function formatDate(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}