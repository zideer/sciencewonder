/**
 * ScienceWonder · 实验数据聚合
 * 汇总各专题实验，清洗 related 引用，并导出查询工具。
 */

import { physicsExperiments } from './physics.js';
import { physicsExperiments2 } from './physics-2.js';
import { physicsExperiments3 } from './physics-3.js';
import { chemistryExperiments } from './chemistry.js';
import { chemistryExperiments2 } from './chemistry-2.js';
import { biologyExperiments } from './biology.js';
import { biologyExperiments2 } from './biology-2.js';
import { earthSpaceExperiments } from './earth-space.js';
import { earthSpaceExperiments2 } from './earth-space-2.js';
import { engineeringExperiments } from './engineering.js';
import { engineeringExperiments2 } from './engineering-2.js';
import { everydayExperiments } from './everyday.js';
import { everydayExperiments2 } from './everyday-2.js';
import { inventionExperiments } from './inventions.js';
import { thinkingExperiments } from './thinking.js';

const raw = [
  ...physicsExperiments,
  ...physicsExperiments2,
  ...physicsExperiments3,
  ...chemistryExperiments,
  ...chemistryExperiments2,
  ...biologyExperiments,
  ...biologyExperiments2,
  ...earthSpaceExperiments,
  ...earthSpaceExperiments2,
  ...engineeringExperiments,
  ...engineeringExperiments2,
  ...everydayExperiments,
  ...everydayExperiments2,
  ...inventionExperiments,
  ...thinkingExperiments,
];

const bySlug = new Map();
const warnings = [];

for (const exp of raw) {
  if (bySlug.has(exp.slug)) {
    warnings.push(`重复的实验 slug：${exp.slug}`);
  }
  bySlug.set(exp.slug, exp);
}

/** 补齐可选字段 + 清洗相关推荐 */
export const experiments = raw.map((exp) => {
  const peers = raw.filter((x) => x.topic === exp.topic && x.slug !== exp.slug);
  const related = (exp.related || []).filter((slug) => bySlug.has(slug) && slug !== exp.slug);
  for (const peer of peers) {
    if (related.length >= 3) break;
    if (!related.includes(peer.slug)) related.push(peer.slug);
  }
  const minGrade = exp.grade[0];
  const maxGrade = exp.grade[1];
  return {
    ...exp,
    cover: `/assets/images/experiments/${exp.slug}.svg`,
    gradeLabel: minGrade === maxGrade ? `${minGrade} 年级` : `${minGrade}–${maxGrade} 年级`,
    gradeMin: minGrade,
    gradeMax: maxGrade,
    related,
    readingMinutes: Math.max(4, Math.round((JSON.stringify(exp).length / 900) * 2)),
    searchText: [
      exp.title,
      exp.subtitle,
      exp.question,
      ...(exp.keywords || []),
      ...(exp.materials || []),
      ...(exp.application || []),
    ]
      .join(' ')
      .toLowerCase(),
  };
});

export const experimentBySlug = Object.fromEntries(experiments.map((e) => [e.slug, e]));

export const experimentsByTopic = experiments.reduce((acc, exp) => {
  (acc[exp.topic] ||= []).push(exp);
  return acc;
}, {});

export const experimentsBySlug = experiments.reduce((acc, exp) => {
  acc[exp.slug] = exp;
  return acc;
}, {});

export function getExperiment(slug) {
  return experimentBySlug[slug] || null;
}

export function getRelated(slug) {
  const exp = getExperiment(slug);
  if (!exp) return [];
  return exp.related.map((s) => getExperiment(s)).filter(Boolean);
}

export const experimentStats = {
  total: experiments.length,
  byTopic: Object.fromEntries(
    Object.entries(experimentsByTopic).map(([topic, list]) => [topic, list.length])
  ),
  adultCount: experiments.filter((e) => e.safety.adult).length,
  totalMinutes: experiments.reduce((sum, e) => sum + e.time, 0),
  dataWarnings: warnings,
};

if (warnings.length) {
  console.warn('[ScienceWonder] 实验数据警告：\n' + warnings.join('\n'));
}