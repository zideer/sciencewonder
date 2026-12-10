/**
 * ScienceWonder · 科学挑战
 * 8 组专题闯关（每组 5 题）、最好成绩记录、动手挑战完成标记。
 */

import { qs, qsa, on, toast } from '../lib/util.js';
import { quizResult, saveQuiz, isChallengeDone, toggleChallenge } from '../lib/store.js';

const LETTERS = ['A', 'B', 'C', 'D'];

function readQuizData() {
  const el = document.getElementById('quiz-data');
  if (!el) return [];
  try {
    const data = JSON.parse(el.textContent);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn('[ScienceWonder] 题库解析失败', err);
    return [];
  }
}

function initQuiz(quizzes) {
  const shell = qs('[data-quiz]');
  const resultBox = qs('[data-quiz-result]');
  const startBtns = qsa('[data-quiz-start]');
  const bestEl = qs('[data-quiz-best]');
  if (!shell || !resultBox || !quizzes.length) return;

  const el = {
    count: qs('[data-quiz-count]', shell),
    bar: qs('[data-quiz-bar]', shell),
    question: qs('[data-quiz-question]', shell),
    options: qs('[data-quiz-options]', shell),
    feedback: qs('[data-quiz-feedback]', shell),
    verdict: qs('[data-quiz-verdict]', shell),
    explain: qs('[data-quiz-explain]', shell),
    hint: qs('[data-quiz-hint]', shell),
    next: qs('[data-quiz-next]', shell),
    exit: qs('[data-quiz-exit]', shell),
  };

  const state = { quiz: null, index: 0, score: 0, locked: false };

  const paintBest = () => {
    if (!bestEl) return;
    const rows = quizzes
      .map((q) => ({ q, r: quizResult(q.slug) }))
      .filter((row) => row.r);
    if (!rows.length) {
      bestEl.textContent = '还没有答题记录';
      return;
    }
    const totalBest = rows.reduce((n, row) => n + (row.r.best || 0), 0);
    bestEl.textContent = `已闯 ${rows.length} / ${quizzes.length} 组，最好成绩合计 ${totalBest} 题`;
  };

  const showShell = () => {
    resultBox.hidden = true;
    shell.hidden = false;
    shell.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const renderQuestion = () => {
    const quiz = state.quiz;
    const item = quiz.questions[state.index];
    state.locked = false;

    if (el.count) el.count.textContent = `第 ${state.index + 1} / ${quiz.questions.length} 题`;
    if (el.bar) el.bar.style.width = `${(state.index / quiz.questions.length) * 100}%`;
    if (el.question) el.question.textContent = item.q;
    if (el.feedback) el.feedback.hidden = true;
    if (el.next) {
      el.next.disabled = true;
      el.next.textContent = state.index === quiz.questions.length - 1 ? '查看成绩' : '下一题';
    }
    if (el.hint) el.hint.textContent = '选择一个你认为正确的答案';

    if (el.options) {
      el.options.innerHTML = '';
      item.options.forEach((text, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.dataset.index = String(i);
        const letter = document.createElement('span');
        letter.className = 'quiz-option__letter';
        letter.textContent = LETTERS[i];
        const label = document.createElement('span');
        label.className = 'quiz-option__text';
        label.textContent = text;
        btn.append(letter, label);
        on(btn, 'click', () => choose(i));
        el.options.appendChild(btn);
      });
    }
  };

  const choose = (index) => {
    if (state.locked) return;
    state.locked = true;
    const quiz = state.quiz;
    const item = quiz.questions[state.index];
    const buttons = qsa('.quiz-option', el.options);
    const correct = index === item.answer;
    if (correct) state.score += 1;

    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === item.answer) btn.classList.add('is-correct');
      else if (i === index) btn.classList.add('is-wrong');
      btn.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    if (el.feedback) {
      el.feedback.hidden = false;
      el.feedback.classList.toggle('is-correct', correct);
    }
    if (el.verdict) el.verdict.textContent = correct ? '答对了！' : '再想一想';
    if (el.explain) el.explain.textContent = item.explain;
    if (el.hint) el.hint.textContent = correct ? '继续下一题' : '看完解释再继续';
    if (el.next) el.next.disabled = false;
  };

  const finish = () => {
    const quiz = state.quiz;
    const total = quiz.questions.length;
    const saved = saveQuiz(quiz.slug, state.score, total);
    shell.hidden = true;
    resultBox.hidden = false;

    const scoreEl = qs('[data-quiz-score]', resultBox);
    const totalEl = qs('[data-quiz-total]', resultBox);
    const titleEl = qs('[data-quiz-result-title]', resultBox);
    const textEl = qs('[data-quiz-result-text]', resultBox);
    if (scoreEl) scoreEl.textContent = String(state.score);
    if (totalEl) totalEl.textContent = String(total);

    const ratio = total ? state.score / total : 0;
    let title = '完成挑战！';
    let text = '每题的解释都值得再读一遍。';
    if (ratio === 1) {
      title = '全部答对，太厉害了！';
      text = '试着把每道题的解释讲给家人听。能讲清楚，才说明真的理解了。';
    } else if (ratio >= 0.6) {
      title = '不错，已经抓住重点了';
      text = '回到答错的题目，看看是哪个概念还没想通，再去做一次对应的实验。';
    } else {
      title = '别急，这正是学习的开始';
      text = '先读一遍解释，再去对应的专题页看实验，然后回来重试。分数不是目的。';
    }
    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = `${text} 本次答对 ${state.score} / ${total} 题，历史最好 ${saved.best} 题。`;

    resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    paintBest();
  };

  const start = (slug) => {
    const quiz = quizzes.find((q) => q.slug === slug);
    if (!quiz) return;
    state.quiz = quiz;
    state.index = 0;
    state.score = 0;
    showShell();
    renderQuestion();
  };

  startBtns.forEach((btn) => on(btn, 'click', () => start(btn.dataset.quizStart)));

  on(el.next, 'click', () => {
    if (!state.quiz) return;
    if (state.index < state.quiz.questions.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      finish();
    }
  });

  on(el.exit, 'click', () => {
    shell.hidden = true;
    resultBox.hidden = true;
    state.quiz = null;
    toast('已退出闯关，随时可以重新开始');
  });

  on(qs('[data-quiz-restart]', resultBox), 'click', () => {
    if (!state.quiz) return;
    state.index = 0;
    state.score = 0;
    showShell();
    renderQuestion();
  });

  paintBest();

  if (window.location.hash === '#quiz') {
    const first = startBtns[0];
    if (first) first.focus({ preventScroll: true });
  }
}

function initHandsOn() {
  qsa('[data-challenge-done]').forEach((button) => {
    const slug = button.dataset.challengeDone;
    const label = qs('[data-challenge-label]', button);
    const paint = () => {
      const done = isChallengeDone(slug);
      button.setAttribute('aria-pressed', done ? 'true' : 'false');
      button.classList.toggle('is-done', done);
      if (label) label.textContent = done ? '挑战已完成' : '标记挑战完成';
    };
    on(button, 'click', () => {
      const done = toggleChallenge(slug);
      paint();
      toast(done ? '挑战完成，记得把证据写在记录本上' : '已取消完成标记');
    });
    paint();
  });
}

function init() {
  const quizzes = readQuizData();
  initQuiz(quizzes);
  initHandsOn();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();