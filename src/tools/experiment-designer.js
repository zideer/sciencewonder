/**
 * ScienceWonder · 实验设计挑战
 * 按「问题—假设—自变量—控制变量—因变量—结论」六步生成实验设计报告。
 */

import { qs, qsa, on, toast } from '../lib/util.js';
import { saveReport } from '../lib/store.js';

const FIELDS = ['question', 'hypothesis', 'independent', 'controls', 'dependent', 'conclusion'];
const DRAFT_KEY = 'sciencewonder.designer.v1';

function init() {
  const form = qs('[data-designer]');
  if (!form) return;

  const inputs = {};
  FIELDS.forEach((key) => {
    inputs[key] = qs(`[data-field="${key}"]`, form);
  });

  const reportFields = {};
  qsa('[data-report-field]', form.parentElement).forEach((el) => {
    reportFields[el.dataset.reportField] = el;
  });

  const checkEl = qs('[data-report-check]');
  const dateEl = qs('[data-report-date]');
  const saveBtn = qs('[data-report-save]');
  const resetBtn = qs('[data-designer-reset]');

  const readValues = () => FIELDS.reduce((acc, key) => {
    acc[key] = inputs[key] ? inputs[key].value.trim() : '';
    return acc;
  }, {});

  const paintReport = () => {
    const values = readValues();
    let filled = 0;
    FIELDS.forEach((key) => {
      const el = reportFields[key];
      if (!el) return;
      const value = values[key];
      el.textContent = value || '尚未填写';
      el.classList.toggle('report__val--empty', !value);
      if (value) filled += 1;
    });
    if (checkEl) {
      checkEl.textContent =
        filled === FIELDS.length
          ? '6 项都填好了，可以保存到「我的实验室」'
          : `已经完成 ${filled} / 6 项，还差 ${FIELDS.length - filled} 项`;
    }
    return { values, filled };
  };

  const saveDraft = () => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(readValues()));
    } catch (err) {
      /* 忽略：草稿保存失败不影响使用 */
    }
  };

  const restoreDraft = () => {
    try {
      const raw = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || 'null');
      if (!raw) return;
      FIELDS.forEach((key) => {
        if (inputs[key] && typeof raw[key] === 'string') inputs[key].value = raw[key];
      });
    } catch (err) {
      /* 忽略 */
    }
  };

  // 快捷标签
  qsa('[data-chips]').forEach((group) => {
    const key = group.dataset.chips;
    const multi = group.dataset.multi === 'true';
    qsa('[data-chip]', group).forEach((chip) => {
      on(chip, 'click', () => {
        const input = inputs[key];
        if (!input) return;
        const text = chip.dataset.chip;
        if (multi) {
          const parts = input.value
            .split(/[、,，]/)
            .map((s) => s.trim())
            .filter(Boolean);
          const i = parts.indexOf(text);
          if (i >= 0) parts.splice(i, 1);
          else parts.push(text);
          input.value = parts.join('、');
          chip.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
        } else {
          input.value = text;
          qsa('[data-chip]', group).forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
        }
        paintReport();
        saveDraft();
      });
    });
  });

  FIELDS.forEach((key) => {
    const input = inputs[key];
    if (!input) return;
    on(input, 'input', () => {
      paintReport();
      saveDraft();
    });
  });

  on(form, 'submit', (event) => {
    event.preventDefault();
    const { filled } = paintReport();
    if (filled < FIELDS.length) {
      toast('还有几项没填完，补齐后报告才算完整');
      const firstEmpty = FIELDS.find((key) => inputs[key] && !inputs[key].value.trim());
      if (firstEmpty) inputs[firstEmpty].focus();
      return;
    }
    if (dateEl) {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      dateEl.textContent = `生成于 ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }
    toast('报告已生成，记得保存到我的实验室');
    const report = qs('[data-report]');
    if (report) report.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  on(saveBtn, 'click', () => {
    const { values, filled } = paintReport();
    if (filled < FIELDS.length) {
      toast('先填完 6 项，再保存报告');
      return;
    }
    saveReport(values);
    toast('实验设计报告已保存到「我的实验室」');
  });

  on(resetBtn, 'click', () => {
    if (!window.confirm('清空当前填写的实验设计吗？')) return;
    FIELDS.forEach((key) => {
      if (inputs[key]) inputs[key].value = '';
    });
    qsa('[data-chip]').forEach((chip) => chip.setAttribute('aria-pressed', 'false'));
    paintReport();
    saveDraft();
    toast('已清空，可以重新设计一个实验');
  });

  restoreDraft();
  paintReport();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();