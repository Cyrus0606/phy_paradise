// =========================================================================
// core_engine.js — PhysicsParadise v2 Core Engine
// KaTeX math typesetting, HKEAA 2026/2027 Formula Sheet, Quiz, Recall & Flashcards
// =========================================================================
(function () {
  'use strict';

  const THEME_KEY = 'pp_phy_theme_v1';

  window.ppState = {
    theme: (localStorage.getItem(THEME_KEY) === 'dark') ? 'dark' : 'light',
    score: 0,
    streak: 0,
    weaknessQueue: [],
    activeTopicId: null,
    activeSub: 'sheet',
    quizDeck: [],
    quizCurrent: null,
    quizCount: 0,
    quizAnswered: false,
    quizPoolFilter: 'all',
    recallDeck: [],
    recallCurrent: null,
    recallCount: 0,
    recallAnswered: false,
    fcMode: 'flashcard',
    fcIdx: 0,
    fcFlipped: false,
    fcSearch: '',
    fcShowAnswers: true,
    fcRevealed: new Set()
  };

  // =======================================================================
  // 1. UTILITIES, KATEX RENDERER & READABLE PROMPT FORMATTER
  // =======================================================================
  window.ppEscape = function (str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  };

  window.ppShuffle = function (arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  window.ppRenderMath = function (el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {}
  };

  window.ppFormatPrompt = function (rawPrompt) {
    let text = String(rawPrompt || '');
    let boxHtml = '';

    const pipeIdx = text.indexOf(' | ');
    if (pipeIdx !== -1) {
      const before = text.slice(0, pipeIdx).trim();
      const after = text.slice(pipeIdx + 3).trim();
      const stmtStart = after.search(/\s*\(1\)\s+/);
      if (stmtStart !== -1) {
        boxHtml = `<div class="pp-formula-box">${ppEscape(after.slice(0, stmtStart).trim())}</div>`;
        text = before + ' ' + after.slice(stmtStart).trim();
      } else {
        boxHtml = `<div class="pp-formula-box">${ppEscape(after)}</div>`;
        text = before;
      }
    }

    const evalMatch = text.match(/^(.*?)\s*\(1st\)\s*(.*?)\s*\(2nd\)\s*(.*)$/);
    if (evalMatch) {
      return `
        <div class="pp-stem">${ppEscape(evalMatch[1].trim())}</div>
        ${boxHtml}
        <div class="pp-stmt-list">
          <div class="pp-stmt-row"><span class="pp-stmt-num">1st</span><span>${ppEscape(evalMatch[2].trim())}</span></div>
          <div class="pp-stmt-row"><span class="pp-stmt-num">2nd</span><span>${ppEscape(evalMatch[3].trim())}</span></div>
        </div>
      `;
    }

    const numMatch = text.match(/^(.*?)\s*\(1\)\s*(.*?)\s*\(2\)\s*(.*?)(?:\s*\(3\)\s*(.*))?$/);
    if (numMatch) {
      const items = [
        { n: '(1)', body: numMatch[2].trim() },
        { n: '(2)', body: numMatch[3].trim() }
      ];
      if (numMatch[4] && numMatch[4].trim()) {
        items.push({ n: '(3)', body: numMatch[4].trim() });
      }
      return `
        <div class="pp-stem">${ppEscape(numMatch[1].trim())}</div>
        ${boxHtml}
        <div class="pp-stmt-list">
          ${items.map(it => `<div class="pp-stmt-row"><span class="pp-stmt-num">${it.n}</span><span>${ppEscape(it.body)}</span></div>`).join('')}
        </div>
      `;
    }

    return `<div class="pp-stem">${ppEscape(text)}</div>${boxHtml}`;
  };

  // =======================================================================
  // 2. THEME SWITCHER
  // =======================================================================
  window.applyPhysicsTheme = function (theme) {
    ppState.theme = theme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.remove('pp-light', 'pp-dark', 'dark');
    if (ppState.theme === 'dark') {
      root.classList.add('pp-dark', 'dark');
    } else {
      root.classList.add('pp-light');
    }
    try { localStorage.setItem(THEME_KEY, ppState.theme); } catch (e) {}

    const btn = document.getElementById('pp-theme-toggle');
    if (btn) {
      btn.textContent = ppState.theme === 'light' ? '🌙' : '☀️';
      btn.title = ppState.theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }
    if (typeof window.renderTopicHubGrid === 'function') window.renderTopicHubGrid();
    window.renderHeroMiniLab();
  };

  window.togglePhysicsTheme = function () {
    window.applyPhysicsTheme(ppState.theme === 'light' ? 'dark' : 'light');
  };

  // =======================================================================
  // 3. SCREEN ROUTER & HUD
  // =======================================================================
  window.showScreen = function (id) {
    ['screen-home', 'screen-topic', 'screen-review'].forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });
    const target = document.getElementById(id);
    if (target) {
      target.classList.remove('hidden');
      target.classList.remove('pp-anim-in');
      void target.offsetWidth;
      target.classList.add('pp-anim-in');
      window.ppRenderMath(target);
    }
    if (typeof window.updateReviewBadges === 'function') window.updateReviewBadges();
  };

  window.updateHUD = function () {
    const scoreEl = document.getElementById('hud-score');
    const streakEl = document.getElementById('hud-streak');
    const flameEl = document.getElementById('hud-flame');
    if (scoreEl) scoreEl.textContent = ppState.score;
    if (streakEl) streakEl.textContent = ppState.streak;
    if (flameEl) flameEl.style.opacity = ppState.streak >= 2 ? '1' : '0.45';
    if (typeof window.persistCurrentProgress === 'function') window.persistCurrentProgress();
    if (typeof window.updateReviewBadges === 'function') window.updateReviewBadges();
  };

  // =======================================================================
  // 4. HERO LIVE MINI-LAB PREVIEW
  // =======================================================================
  const MINI_SAMPLES = [
    {
      q: 'Area under a velocity–time ($v\\text{–}t$) graph represents:',
      opts: ['Displacement ($\\Delta s$)', 'Acceleration ($a$)', 'Momentum ($p$)'],
      ans: 0,
      light: { bg: '#eff6ff', fg: '#1d4ed8', border: '#bfdbfe' },
      dark:  { bg: 'rgba(37, 99, 235, 0.2)', fg: '#bfdbfe', border: 'rgba(96, 165, 250, 0.4)' }
    },
    {
      q: 'A water wave enters a shallow region. Its frequency $f$:',
      opts: ['Decreases', 'Remains unchanged', 'Increases'],
      ans: 1,
      light: { bg: '#ecfeff', fg: '#0e7490', border: '#a5f3fc' },
      dark:  { bg: 'rgba(8, 145, 178, 0.2)', fg: '#a5f3fc', border: 'rgba(34, 211, 238, 0.4)' }
    },
    {
      q: 'Two parallel wires carry current in the SAME direction. They:',
      opts: ['Attract each other', 'Repel each other', 'Exert zero force'],
      ans: 0,
      light: { bg: '#f0fdf4', fg: '#047857', border: '#bbf7d0' },
      dark:  { bg: 'rgba(16, 185, 129, 0.2)', fg: '#a7f3d0', border: 'rgba(52, 211, 153, 0.4)' }
    }
  ];
  let miniIdx = 0;

  window.renderHeroMiniLab = function () {
    const box = document.getElementById('pp-mini-lab');
    if (!box) return;
    const s = MINI_SAMPLES[miniIdx % MINI_SAMPLES.length];
    const pal = ppState.theme === 'dark' ? s.dark : s.light;
    box.innerHTML = `
      <div class="flex items-center justify-between text-xs pp-muted mb-3">
        <span>Quick Concept Check</span>
        <span class="font-mono text-[#2563eb] dark:text-[#60a5fa]">1-Click Preview</span>
      </div>
      <div class="rounded-xl p-4 mb-4 border-2 text-center" style="background:${pal.bg}; color:${pal.fg}; border-color:${pal.border};">
        <div class="text-sm sm:text-base font-medium leading-snug">${ppEscape(s.q)}</div>
      </div>
      <div class="space-y-2">
        ${s.opts.map((o, i) => `
          <button type="button" onclick="checkHeroMiniLab(${i})"
            class="pp-mini-opt pp-opt-btn py-3 px-4 text-sm">
            ${ppEscape(o)}
          </button>
        `).join('')}
      </div>
      <div id="pp-mini-res" class="hidden mt-3 text-xs flex items-center justify-between"></div>
    `;
    window.ppRenderMath(box);
  };

  window.checkHeroMiniLab = function (idx) {
    const s = MINI_SAMPLES[miniIdx % MINI_SAMPLES.length];
    const btns = document.querySelectorAll('.pp-mini-opt');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === s.ans) b.classList.add('pp-opt-correct');
      else if (i === idx) b.classList.add('pp-opt-wrong');
    });
    const res = document.getElementById('pp-mini-res');
    if (res) {
      res.classList.remove('hidden');
      res.innerHTML = `
        <span class="${idx === s.ans ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">
          ${idx === s.ans ? 'Correct. Pick a unit below to keep practising.' : 'Answer: ' + ppEscape(s.opts[s.ans])}
        </span>
        <button type="button" onclick="nextHeroMiniLab()" class="text-[#2563eb] dark:text-[#60a5fa] hover:underline font-medium">Next →</button>
      `;
      window.ppRenderMath(res);
    }
  };

  window.nextHeroMiniLab = function () {
    miniIdx++;
    window.renderHeroMiniLab();
  };

  // =======================================================================
  // 5. OFFICIAL HKEAA 2026/2027 FORMULA & CONSTANTS MODAL (KaTeX)
  // =======================================================================
  const FORMULA_TABS = {
    constants: [
      { item: 'Acceleration due to gravity (close to Earth)', val: '$g = 9.81\\text{ m s}^{-2}$' },
      { item: 'Universal gravitational constant', val: '$G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$' },
      { item: 'Universal gas constant', val: '$R = 8.31\\text{ J mol}^{-1}\\text{ K}^{-1}$' },
      { item: 'Avogadro constant', val: '$N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$' },
      { item: 'Speed of light in vacuum', val: '$c = 3.00 \\times 10^8\\text{ m s}^{-1}$' },
      { item: 'Planck constant', val: '$h = 6.63 \\times 10^{-34}\\text{ J s}$' },
      { item: 'Charge of electron', val: '$e = 1.60 \\times 10^{-19}\\text{ C}$' },
      { item: 'Electron rest mass', val: '$m_e = 9.11 \\times 10^{-31}\\text{ kg}$' },
      { item: 'Permittivity of free space', val: '$\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}$' },
      { item: 'Permeability of free space', val: '$\\mu_0 = 4\\pi \\times 10^{-7}\\text{ N A}^{-2}$' },
      { item: 'Atomic mass unit', val: '$1\\text{ u} = 1.661 \\times 10^{-27}\\text{ kg} \\approx 931\\text{ MeV}$' }
    ],
    provided: [
      { item: 'A1–A2 · Heating & Change of State', val: '$E = mc\\Delta T \\quad|\\quad E = l\\Delta m$' },
      { item: 'A3–A5 · Ideal Gas & Kinetic Theory', val: '$pV = nRT \\quad|\\quad pV = \\dfrac{1}{3}Nm\\overline{c^2} \\quad|\\quad E_K = \\dfrac{3RT}{2N_A}$' },
      { item: 'Rectilinear Motion (constant $a$)', val: '$v = u + at \\quad|\\quad s = ut + \\dfrac{1}{2}at^2 \\quad|\\quad v^2 = u^2 + 2as$' },
      { item: 'B1–B5 · Force, Moment, Energy & Power', val: '$F = \\dfrac{\\Delta p}{\\Delta t} \\quad|\\quad \\text{moment} = Fd \\quad|\\quad E_P = mgh \\quad|\\quad E_K = \\dfrac{1}{2}mv^2 \\quad|\\quad P = Fv$' },
      { item: 'B6–B7 · Circular Motion & Gravity', val: '$a = \\dfrac{v^2}{r} = \\omega^2 r \\quad|\\quad F = \\dfrac{Gm_1 m_2}{r^2}$' },
      { item: 'C1–C3 · Double Slit, Grating & Lens', val: '$\\Delta y = \\dfrac{\\lambda D}{a} \\quad|\\quad d\\sin\\theta = n\\lambda \\quad|\\quad \\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}$' },
      { item: 'D1–D7 · Electrostatics & Circuits', val: '$F = \\dfrac{Q_1 Q_2}{4\\pi\\varepsilon_0 r^2} \\quad|\\quad E = \\dfrac{V}{d} \\quad|\\quad R = \\dfrac{\\rho l}{A} \\quad|\\quad P = IV = I^2R$' },
      { item: 'D8–D14 · Magnetism, Induction & A.C.', val: '$F = BQv\\sin\\theta \\quad|\\quad F = BIl\\sin\\theta \\quad|\\quad B = \\dfrac{\\mu_0 I}{2\\pi r} \\quad|\\quad \\varepsilon = -N\\dfrac{\\Delta\\Phi}{\\Delta t} \\quad|\\quad \\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$' },
      { item: 'E1–E3 · Radioactivity & Nuclear', val: '$N = N_0 e^{-kt} \\quad|\\quad t_{1/2} = \\dfrac{\\ln 2}{k} \\quad|\\quad A = kN \\quad|\\quad \\Delta E = \\Delta m c^2$' }
    ],
    must_memorize: [
      { item: 'Wave Equation & Period (Key formula)', val: '$v = f\\lambda \\quad|\\quad f = \\dfrac{1}{T}$' },
      { item: 'Snell\'s Law & Critical Angle (Key formula)', val: '$n_1\\sin\\theta_1 = n_2\\sin\\theta_2 \\quad|\\quad \\sin C = \\dfrac{1}{n} \\quad|\\quad n = \\dfrac{c}{v}$' },
      { item: 'Lens Magnification (Key formula)', val: '$m = \\dfrac{h_i}{h_o} = \\left|\\dfrac{v}{u}\\right|$' },
      { item: 'Momentum, Work & Average Velocity (Key formula)', val: '$p = mv \\quad|\\quad W = Fs\\cos\\theta \\quad|\\quad s = \\dfrac{1}{2}(u+v)t$' },
      { item: 'Ohm\'s Law, Charge & Internal Resistance', val: '$V = IR \\quad|\\quad Q = It \\quad|\\quad \\varepsilon = V + Ir \\quad|\\quad V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}$' },
      { item: 'E2 · Photoelectric, Bohr & de Broglie', val: '$hf = \\phi + eV_s \\quad|\\quad E_n = -\\dfrac{13.6}{n^2}\\text{ eV} \\quad|\\quad \\lambda = \\dfrac{h}{p} \\quad|\\quad \\theta \\approx \\dfrac{1.22\\lambda}{d}$' },
      { item: 'E3 · U-Value, Wind Power & Illuminance', val: '$\\dfrac{P}{A} = U\\Delta T \\quad|\\quad P_{\\text{wind}} = \\dfrac{1}{2}\\rho A v^3 \\quad|\\quad E = \\dfrac{\\Phi}{4\\pi r^2}$' }
    ]
  };

  window.openFormulaModal = function (tab = 'provided') {
    const modal = document.getElementById('formula-modal');
    if (!modal) return;
    window.renderFormulaTab(tab);
    modal.classList.remove('hidden');
  };

  window.closeFormulaModal = function () {
    document.getElementById('formula-modal')?.classList.add('hidden');
  };

  window.renderFormulaTab = function (tab) {
    ['constants', 'provided', 'must_memorize'].forEach(k => {
      const btn = document.getElementById('ftab-' + k);
      if (btn) {
        btn.className = k === tab
          ? 'px-3 py-1.5 rounded-lg text-xs pp-tab-active transition'
          : 'px-3 py-1.5 rounded-lg text-xs pp-tab-inactive transition';
      }
    });
    const rows = FORMULA_TABS[tab] || FORMULA_TABS.provided;
    const body = document.getElementById('formula-table-body');
    if (body) {
      body.innerHTML = rows.map(r => `
        <tr class="border-b pp-divider">
          <td class="py-3 px-3 text-sm font-medium w-2/5">${ppEscape(r.item)}</td>
          <td class="py-3 px-3 pp-math-cell"><span class="pp-math-badge">${ppEscape(r.val)}</span></td>
        </tr>
      `).join('');
      window.ppRenderMath(body);
    }
  };

  // =======================================================================
  // 6. TOPIC WORKSPACE (Concept Sheet, Recall Typing, Quiz, Flashcards)
  // =======================================================================
  function hasExtendedAccess() {
    return typeof window.canAccessExclusiveQuestions === 'function' && window.canAccessExclusiveQuestions();
  }

  window.launchTopicWorkspace = function (topicId, sub = 'sheet') {
    const topic = window.PHYSICS_TOPICS?.[topicId];
    if (!topic) return;
    if (typeof window.canAccessTopic === 'function' && !window.canAccessTopic(topicId)) {
      if (typeof window.promptRestrictedTopic === 'function') window.promptRestrictedTopic();
      return;
    }

    ppState.activeTopicId = topicId;
    ppState.quizDeck = [];
    ppState.quizCurrent = null;
    ppState.quizCount = 0;
    ppState.recallDeck = [];
    ppState.recallCurrent = null;
    ppState.recallCount = 0;
    ppState.fcIdx = 0;
    ppState.fcFlipped = false;
    ppState.fcSearch = '';
    ppState.fcRevealed.clear();

    document.getElementById('topic-ws-title').textContent = topic.title;
    document.getElementById('topic-ws-sub').textContent = topic.subtitle;

    const sheetBody = document.getElementById('ws-sheet-body');
    sheetBody.innerHTML = topic.conceptSheet.map(row => `
      <tr class="border-b pp-divider">
        <td class="py-3.5 px-3 text-sm font-medium">
          ${ppEscape(row.concept)}
          ${row.mustMemorize ? '<span class="pp-tag-must">Memorize</span>' : ''}
        </td>
        <td class="py-3.5 px-3 pp-math-cell"><span class="pp-math-badge">${ppEscape(row.formula)}</span></td>
        <td class="py-3.5 px-3 text-xs sm:text-sm pp-subtext leading-relaxed">${ppEscape(row.notes)}</td>
      </tr>
    `).join('');

    window.showScreen('screen-topic');
    window.switchTopicSub(sub);
    window.ppRenderMath(sheetBody);
  };

  window.switchTopicSub = function (sub) {
    if (sub === 'flashcards' && !hasExtendedAccess()) sub = 'quiz';
    ppState.activeSub = sub;

    const exTab = document.getElementById('ws-tab-flashcards');
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (exTab) {
      if (hasExtendedAccess() && topic) {
        exTab.classList.remove('hidden');
        exTab.textContent = `Flashcards (${topic.extendedQuestions.length})`;
      } else {
        exTab.classList.add('hidden');
      }
    }

    ['sheet', 'recall', 'quiz', 'flashcards'].forEach(k => {
      const btn = document.getElementById('ws-tab-' + k);
      const panel = document.getElementById('ws-panel-' + k);
      if (btn) {
        btn.className = (k === sub)
          ? 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm pp-tab-active transition'
          : 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm pp-tab-inactive transition';
        if (k === 'flashcards' && !hasExtendedAccess()) btn.classList.add('hidden');
      }
      if (panel) panel.classList.toggle('hidden', k !== sub);
    });

    if (sub === 'recall' && !ppState.recallCurrent) window.nextRecallCard();
    if (sub === 'quiz') {
      window.renderQuizPoolBar();
      if (!ppState.quizCurrent) window.nextTopicQuiz();
    }
    if (sub === 'flashcards') window.renderFlashcardsPanel();

    if (typeof window.updateReviewBadges === 'function') window.updateReviewBadges();
  };

  // --- SUBMODE A: Formula & Concept Recall (Typing) ---
  function normalizeRecall(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  window.nextRecallCard = function () {
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!topic) return;
    if (ppState.recallDeck.length === 0) ppState.recallDeck = ppShuffle(topic.recallCards);
    const card = ppState.recallDeck.pop();
    ppState.recallCurrent = card;
    ppState.recallCount++;
    ppState.recallAnswered = false;

    document.getElementById('ws-recall-count').textContent = `Recall #${ppState.recallCount}`;
    const pr = document.getElementById('ws-recall-prompt');
    pr.innerHTML = ppEscape(card.prompt);
    document.getElementById('ws-recall-sub').textContent = card.sub;
    const inp = document.getElementById('ws-recall-input');
    inp.value = '';
    inp.disabled = false;
    inp.focus();
    document.getElementById('ws-recall-submit-wrap').classList.remove('hidden');
    document.getElementById('ws-recall-fb').classList.add('hidden');
    window.ppRenderMath(pr);
    if (typeof window.updateReviewBadges === 'function') window.updateReviewBadges();
  };

  window.gradeRecallCard = function () {
    if (ppState.recallAnswered || !ppState.recallCurrent) return;
    const inp = document.getElementById('ws-recall-input');
    const raw = normalizeRecall(inp.value);
    if (!raw) return;

    ppState.recallAnswered = true;
    inp.disabled = true;
    document.getElementById('ws-recall-submit-wrap').classList.add('hidden');

    const card = ppState.recallCurrent;
    const compactRaw = raw.replace(/\s+/g, '');
    const isCorrect = card.accepted.some(a => {
      const normA = normalizeRecall(a);
      return raw === normA || compactRaw === normA.replace(/\s+/g, '');
    });

    const fb = document.getElementById('ws-recall-fb');
    if (isCorrect) {
      ppState.score += 15;
      ppState.streak++;
      fb.className = 'pp-fb-ok space-y-2';
      document.getElementById('ws-recall-fb-title').textContent = 'Correct (+15 pts)';
      document.getElementById('ws-recall-fb-title').className = 'font-medium text-emerald-600 dark:text-emerald-400';
    } else {
      ppState.streak = 0;
      fb.className = 'pp-fb-bad space-y-2';
      document.getElementById('ws-recall-fb-title').textContent = 'Incorrect — saved to Error Log';
      document.getElementById('ws-recall-fb-title').className = 'font-medium text-rose-600 dark:text-rose-400';
      if (typeof window.recordPhysicsError === 'function') {
        window.recordPhysicsError({
          uid: `rec:${card.id}`,
          modeLabel: `${window.PHYSICS_TOPICS[ppState.activeTopicId].title} · Recall`,
          prompt: card.prompt,
          options: null,
          answerText: card.answer,
          explanation: card.note
        });
      }
    }
    const det = document.getElementById('ws-recall-fb-details');
    det.innerHTML = `
      <div class="text-sm">Model answer: <span class="pp-math-badge">${ppEscape(card.answer)}</span></div>
      <div class="text-sm pp-subtext">${ppEscape(card.note)}</div>
    `;
    fb.classList.remove('hidden');
    window.ppRenderMath(fb);
    window.updateHUD();
  };

  // --- SUBMODE B: Interactive Quiz + Spaced Repetition ---
  window.setQuizPoolFilter = function (filter) {
    if (!hasExtendedAccess()) return;
    ppState.quizPoolFilter = filter === 'extended' ? 'extended' : 'all';
    ppState.quizDeck = [];
    ppState.quizCurrent = null;
    ppState.quizCount = 0;
    window.renderQuizPoolBar();
    window.nextTopicQuiz();
  };

  window.renderQuizPoolBar = function () {
    const bar = document.getElementById('ws-quiz-pool-bar');
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!bar || !topic) return;

    if (!hasExtendedAccess()) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }

    const total = topic.standardQuestions.length + topic.extendedQuestions.length;
    const isEx = ppState.quizPoolFilter === 'extended';
    bar.className = 'flex flex-wrap items-center justify-between gap-2 pb-3 border-b pp-divider text-xs';
    bar.innerHTML = `
      <div class="flex flex-wrap items-center gap-3">
        <span class="pp-muted">Question Pool (${total})</span>
        <button type="button" onclick="switchTopicSub('flashcards')" class="text-[#2563eb] dark:text-[#60a5fa] hover:underline">Open Flashcards (${topic.extendedQuestions.length}) →</button>
      </div>
      <div class="inline-flex rounded-lg pp-tab-bar p-0.5 gap-1">
        <button type="button" onclick="setQuizPoolFilter('all')" class="px-2.5 py-1 rounded-md transition ${!isEx ? 'pp-tab-active' : 'pp-tab-inactive'}">All (${total})</button>
        <button type="button" onclick="setQuizPoolFilter('extended')" class="px-2.5 py-1 rounded-md transition ${isEx ? 'pp-tab-active' : 'pp-tab-inactive'}">Extended (${topic.extendedQuestions.length})</button>
      </div>
    `;
  };

  function getActiveQuizPool(topic) {
    if (!hasExtendedAccess()) return topic.standardQuestions;
    if (ppState.quizPoolFilter === 'extended') return topic.extendedQuestions;
    return [...topic.standardQuestions, ...topic.extendedQuestions];
  }

  window.nextTopicQuiz = function () {
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!topic) return;

    ppState.weaknessQueue.forEach(item => {
      if (item.topicId === topic.id) item.countdown--;
    });
    const readyIdx = ppState.weaknessQueue.findIndex(item => item.topicId === topic.id && item.countdown <= 0);
    let q = null;
    let isSR = false;
    if (readyIdx !== -1) {
      q = ppState.weaknessQueue.splice(readyIdx, 1)[0].q;
      isSR = true;
    } else {
      const pool = getActiveQuizPool(topic);
      if (ppState.quizDeck.length === 0) ppState.quizDeck = ppShuffle(pool);
      q = ppState.quizDeck.pop();
    }

    ppState.quizCurrent = q;
    ppState.quizCount++;
    ppState.quizAnswered = false;

    document.getElementById('ws-quiz-cat').textContent = isSR ? `${q.cat} · Review` : q.cat;
    document.getElementById('ws-quiz-count').textContent = `Question #${ppState.quizCount}`;
    const promptEl = document.getElementById('ws-quiz-prompt');
    promptEl.innerHTML = ppFormatPrompt(q.prompt);
    document.getElementById('ws-quiz-fb').classList.add('hidden');

    const letters = ['A', 'B', 'C', 'D'];
    const indexed = ppShuffle(q.options.map((text, i) => ({ text, isAns: i === q.ans })));
    const wrap = document.getElementById('ws-quiz-options');
    wrap.innerHTML = '';

    indexed.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pp-quiz-opt pp-opt-btn';
      const parts = opt.text.split(' | ').map(p => `<div>${ppEscape(p)}</div>`).join('');
      btn.innerHTML = `
        <span class="pp-opt-letter">${letters[idx] || (idx + 1)}</span>
        <span class="flex-1 min-w-0 space-y-0.5">${parts}</span>
      `;
      btn.onclick = () => gradeTopicQuiz(btn, opt.isAns, indexed, q);
      wrap.appendChild(btn);
    });

    window.ppRenderMath(document.getElementById('ws-panel-quiz'));
    if (typeof window.updateReviewBadges === 'function') window.updateReviewBadges();
  };

  function gradeTopicQuiz(clickedBtn, isCorrect, indexed, q) {
    if (ppState.quizAnswered) return;
    ppState.quizAnswered = true;

    document.querySelectorAll('.pp-quiz-opt').forEach((btn, i) => {
      btn.disabled = true;
      if (indexed[i].isAns) btn.classList.add('pp-opt-correct');
    });

    const fb = document.getElementById('ws-quiz-fb');
    const pts = q.exclusive ? 20 : 15;
    if (isCorrect) {
      ppState.score += pts;
      ppState.streak++;
      fb.className = 'pp-fb-ok space-y-2.5';
      document.getElementById('ws-quiz-fb-title').textContent = `Correct (+${pts} pts)`;
      document.getElementById('ws-quiz-fb-title').className = 'font-medium text-emerald-600 dark:text-emerald-400';
    } else {
      clickedBtn.classList.add('pp-opt-wrong');
      ppState.streak = 0;
      if (!ppState.weaknessQueue.some(item => item.q.id === q.id)) {
        ppState.weaknessQueue.push({ q, topicId: ppState.activeTopicId, countdown: 2 });
      }
      fb.className = 'pp-fb-bad space-y-2.5';
      document.getElementById('ws-quiz-fb-title').textContent = 'Incorrect — saved to Error Log';
      document.getElementById('ws-quiz-fb-title').className = 'font-medium text-rose-600 dark:text-rose-400';
      if (typeof window.recordPhysicsError === 'function') {
        window.recordPhysicsError({
          uid: `q:${q.id}`,
          modeLabel: `${window.PHYSICS_TOPICS[ppState.activeTopicId].title} · Quiz`,
          prompt: q.prompt,
          options: [...q.options],
          answerText: q.options[q.ans],
          explanation: q.exp
        });
      }
    }
    const det = document.getElementById('ws-quiz-fb-details');
    det.innerHTML = ppEscape(q.exp);
    fb.classList.remove('hidden');
    window.ppRenderMath(fb);
    window.updateHUD();
  }

  // --- SUBMODE C: Clickable Flashcards & All-Questions Viewer ---
  function getFilteredTopicExtended() {
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!topic || !hasExtendedAccess()) return [];
    let list = [...topic.extendedQuestions];
    const s = ppState.fcSearch.trim().toLowerCase();
    if (s) {
      list = list.filter(q =>
        q.prompt.toLowerCase().includes(s) ||
        q.cat.toLowerCase().includes(s) ||
        q.exp.toLowerCase().includes(s) ||
        q.options.some(o => o.toLowerCase().includes(s))
      );
    }
    return list;
  }

  window.setFcMode = function (mode) {
    ppState.fcMode = mode === 'list' ? 'list' : 'flashcard';
    ppState.fcFlipped = false;
    window.renderFlashcardsPanel();
  };
  window.flipFcCard = function () {
    ppState.fcFlipped = !ppState.fcFlipped;
    window.renderFlashcardsPanel();
  };
  window.stepFcCard = function (delta) {
    const list = getFilteredTopicExtended();
    if (!list.length) return;
    ppState.fcIdx = (ppState.fcIdx + delta + list.length) % list.length;
    ppState.fcFlipped = false;
    window.renderFlashcardsPanel();
  };
  window.jumpFcCard = function (idx) {
    const list = getFilteredTopicExtended();
    if (!list.length) return;
    ppState.fcIdx = Math.max(0, Math.min(list.length - 1, Number(idx) || 0));
    ppState.fcFlipped = false;
    window.renderFlashcardsPanel();
  };
  window.shuffleFcCards = function () {
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!topic) return;
    topic.extendedQuestions.sort(() => Math.random() - 0.5);
    ppState.fcIdx = 0;
    ppState.fcFlipped = false;
    window.renderFlashcardsPanel();
  };
  window.searchFcCards = function (val) {
    ppState.fcSearch = String(val || '');
    ppState.fcIdx = 0;
    ppState.fcFlipped = false;
    window.renderFlashcardsPanel();
  };
  window.toggleFcAnswersAll = function () {
    ppState.fcShowAnswers = !ppState.fcShowAnswers;
    if (!ppState.fcShowAnswers) ppState.fcRevealed.clear();
    window.renderFlashcardsPanel();
  };
  window.toggleSingleFcAns = function (id) {
    if (ppState.fcRevealed.has(id)) ppState.fcRevealed.delete(id);
    else ppState.fcRevealed.add(id);
    window.renderFlashcardsPanel();
  };

  window.renderFlashcardsPanel = function () {
    const panel = document.getElementById('ws-panel-flashcards');
    if (!panel) return;
    if (!hasExtendedAccess()) {
      panel.innerHTML = '';
      return;
    }

    const list = getFilteredTopicExtended();
    const letters = ['A', 'B', 'C', 'D'];
    const isCard = ppState.fcMode === 'flashcard';

    let bodyHtml = '';
    if (list.length === 0) {
      bodyHtml = `<div class="p-8 text-center rounded-2xl border pp-divider pp-muted text-sm">No questions match "${ppEscape(ppState.fcSearch)}".</div>`;
    } else if (isCard) {
      if (ppState.fcIdx >= list.length) ppState.fcIdx = 0;
      const idx = ppState.fcIdx;
      const q = list[idx];
      const flipped = ppState.fcFlipped;

      bodyHtml = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs pp-muted">
            <span>Card ${idx + 1} of ${list.length} · ${ppEscape(q.cat)}</span>
            <div class="flex items-center gap-2">
              <button type="button" onclick="shuffleFcCards()" class="px-2.5 py-1 rounded-lg pp-btn-secondary text-xs">Shuffle</button>
              <select onchange="jumpFcCard(this.value)" class="px-2.5 py-1 rounded-lg pp-input text-xs max-w-[230px]">
                ${list.map((it, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>Card ${i + 1}: ${ppEscape(it.cat)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div onclick="flipFcCard()" class="pp-flashcard ${flipped ? 'pp-flashcard-back' : ''} space-y-4">
            <div class="flex items-center justify-between text-xs pp-muted">
              <span>${flipped ? 'Answer & Explanation' : 'Question'}</span>
              <span class="text-[#2563eb] dark:text-[#60a5fa]">${flipped ? 'Click card to see question' : 'Click card to flip'}</span>
            </div>

            ${!flipped ? `
              <div>${ppFormatPrompt(q.prompt)}</div>
              <div class="grid grid-cols-1 gap-2 pt-1">
                ${q.options.map((opt, oi) => `
                  <div class="flex items-start gap-2.5 p-2.5 rounded-xl border pp-divider text-sm">
                    <span class="pp-opt-letter">${letters[oi]}</span>
                    <span>${ppEscape(opt)}</span>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="space-y-3">
                <div class="text-xs pp-muted">${ppEscape(q.prompt)}</div>
                <div class="flex items-start gap-2.5 p-3 rounded-xl border pp-opt-correct text-sm">
                  <span class="pp-opt-letter">${letters[q.ans]}</span>
                  <span class="flex-1">${ppEscape(q.options[q.ans])}</span>
                  <span class="font-mono text-xs self-center">✓</span>
                </div>
                <div class="p-3.5 rounded-xl pp-surface text-xs sm:text-sm leading-relaxed">
                  ${ppEscape(q.exp)}
                </div>
              </div>
            `}
          </div>

          <div class="grid grid-cols-3 gap-2.5">
            <button type="button" onclick="stepFcCard(-1)" class="py-2.5 rounded-xl pp-btn-secondary text-xs sm:text-sm">← Previous</button>
            <button type="button" onclick="flipFcCard()" class="py-2.5 rounded-xl pp-btn-primary text-xs sm:text-sm">${flipped ? 'Show Question' : 'Flip Card'}</button>
            <button type="button" onclick="stepFcCard(1)" class="py-2.5 rounded-xl pp-btn-secondary text-xs sm:text-sm">Next →</button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `<div class="space-y-4">${list.map((q, idx) => {
        const showAns = ppState.fcShowAnswers || ppState.fcRevealed.has(q.id);
        return `
          <div class="pp-surface rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between gap-2 text-xs pp-muted">
              <span>Q${idx + 1} · ${ppEscape(q.cat)}</span>
              ${ppState.fcShowAnswers ? '' : `
                <button type="button" onclick="toggleSingleFcAns('${q.id}')" class="text-[#2563eb] dark:text-[#60a5fa] hover:underline">
                  ${showAns ? 'Hide Answer' : 'Show Answer'}
                </button>
              `}
            </div>
            <div>${ppFormatPrompt(q.prompt)}</div>
            <div class="grid grid-cols-1 gap-2">
              ${q.options.map((opt, oi) => {
                const isRight = showAns && oi === q.ans;
                return `
                  <div class="flex items-start gap-2.5 p-2.5 rounded-xl border pp-divider text-sm ${isRight ? 'pp-opt-correct' : ''}">
                    <span class="pp-opt-letter">${letters[oi]}</span>
                    <span class="flex-1">${ppEscape(opt)}</span>
                    ${isRight ? '<span class="font-mono text-xs self-center">✓</span>' : ''}
                  </div>
                `;
              }).join('')}
            </div>
            ${showAns ? `
              <div class="p-3 rounded-xl pp-fb-ok text-xs sm:text-sm leading-relaxed">
                Answer (${letters[q.ans]}): ${ppEscape(q.exp)}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}</div>`;
    }

    panel.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b pp-divider">
        <div>
          <h3 class="text-lg sm:text-xl font-bold">Flashcards &amp; Extended Bank (${list.length})</h3>
          <p class="text-xs sm:text-sm pp-muted mt-0.5">${isCard ? 'Click any card to flip between the question and model explanation.' : 'Browse all extended questions on one page.'}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="inline-flex rounded-xl pp-tab-bar p-0.5 gap-1 text-xs">
            <button type="button" onclick="setFcMode('flashcard')" class="px-3 py-1.5 rounded-lg transition ${isCard ? 'pp-tab-active' : 'pp-tab-inactive'}">Flashcards</button>
            <button type="button" onclick="setFcMode('list')" class="px-3 py-1.5 rounded-lg transition ${!isCard ? 'pp-tab-active' : 'pp-tab-inactive'}">All Questions</button>
          </div>
          ${!isCard ? `
            <button type="button" onclick="toggleFcAnswersAll()" class="px-3 py-1.5 rounded-xl pp-btn-secondary text-xs">
              ${ppState.fcShowAnswers ? 'Hide Answers' : 'Show Answers'}
            </button>
          ` : ''}
        </div>
      </div>

      <div class="flex justify-end">
        <input
          type="text"
          value="${ppEscape(ppState.fcSearch)}"
          oninput="searchFcCards(this.value)"
          placeholder="Filter by keyword, formula, or law..."
          class="w-full sm:w-72 px-3.5 py-2 rounded-xl pp-input text-xs sm:text-sm"
        />
      </div>

      ${bodyHtml}
    `;
    window.ppRenderMath(panel);
  };

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const topicScr = document.getElementById('screen-topic');
    const recPanel = document.getElementById('ws-panel-recall');
    if (topicScr && !topicScr.classList.contains('hidden') && recPanel && !recPanel.classList.contains('hidden')) {
      if (ppState.recallAnswered) window.nextRecallCard();
      else window.gradeRecallCard();
    }
  });

  function bootCore() {
    window.applyPhysicsTheme(ppState.theme);
    window.updateHUD();
    // Re-render math once deferred KaTeX auto-render finishes loading
    window.addEventListener('load', () => window.ppRenderMath(document.body));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCore);
  } else {
    bootCore();
  }
})();
