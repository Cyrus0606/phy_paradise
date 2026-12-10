// =========================================================================
// accounts_review.js — Accounts, Role Access, Error Log & Bookmarks
// Admin: admin888 / 1*2*3*4*5
// VIP Stock: guests_123 (PhyVIP#123), guests_124 (PhyVIP#124), guests_125 (PhyVIP#125)
// Silent access control: zero perk-hinting messages for standard users
// =========================================================================
(function () {
  'use strict';

  const ACCOUNTS_KEY = 'pp_phy_accounts_v1';
  const SESSION_KEY = 'pp_phy_session_v1';
  const GUEST_KEY = 'pp_phy_guest_v1';

  const ADMIN_USER = 'admin888';
  const ADMIN_PASS = '1*2*3*4*5';

  const VIP_STOCK_ACCOUNTS = {
    guests_123: 'PhyVIP#123',
    guests_124: 'PhyVIP#124',
    guests_125: 'PhyVIP#125'
  };

  // Customize which topics non-admins can open (remove any id to lock it for non-admins)
  const PUBLIC_TOPICS = new Set(['heat', 'mechanics', 'waves', 'em', 'nuclear', 'e2_atomic', 'e3_energy']);

  const revState = {
    currentUser: null,
    errors: [],
    bookmarks: [],
    drillMode: null,
    drillDeck: [],
    drillCurrent: null,
    drillAnswered: false,
    drillCount: 0
  };

  function isAdminUser(u) {
    return (u || revState.currentUser) === ADMIN_USER;
  }

  function isVipUser(u) {
    const t = u || revState.currentUser;
    return !!(t && Object.prototype.hasOwnProperty.call(VIP_STOCK_ACCOUNTS, t));
  }

  window.canAccessTopic = function (topicId) {
    if (isAdminUser()) return true;
    return PUBLIC_TOPICS.has(topicId);
  };

  window.canAccessExclusiveQuestions = function () {
    return isAdminUser() || isVipUser();
  };

  window.isAdminAccount = function () {
    return isAdminUser();
  };

  window.promptRestrictedTopic = function () {
    window.openAccountModal();
    showAccMsg('This unit is currently unavailable for your account.', true);
  };

  // =======================================================================
  // 1. CRYPTO & STORAGE
  // =======================================================================
  async function hashPassword(pw) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(pw);
      const hash = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < pw.length; i++) {
      h ^= pw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fb_' + (h >>> 0).toString(16);
  }

  function loadAccounts() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function saveAccounts(accs) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs)); } catch (e) {}
  }

  async function ensureSeededAccounts() {
    const accs = loadAccounts();
    let changed = false;

    const adminHash = await hashPassword(ADMIN_PASS);
    if (!accs[ADMIN_USER] || accs[ADMIN_USER].hash !== adminHash) {
      accs[ADMIN_USER] = {
        hash: adminHash,
        role: 'admin',
        data: accs[ADMIN_USER]?.data || { score: 0, streak: 0, weaknessQueue: [], errors: [], bookmarks: [], topicProgress: {} }
      };
      changed = true;
    }

    for (const [uname, pw] of Object.entries(VIP_STOCK_ACCOUNTS)) {
      const vipHash = await hashPassword(pw);
      if (!accs[uname] || accs[uname].hash !== vipHash) {
        accs[uname] = {
          hash: vipHash,
          role: 'vip',
          data: accs[uname]?.data || { score: 0, streak: 0, weaknessQueue: [], errors: [], bookmarks: [], topicProgress: {} }
        };
        changed = true;
      }
    }

    if (changed) saveAccounts(accs);
  }

  function collectTopicProgress() {
    const prog = {};
    ['heat', 'mechanics', 'waves', 'em', 'nuclear', 'e2_atomic', 'e3_energy'].forEach(id => {
      try {
        const raw = localStorage.getItem('pp-progress-' + id);
        if (raw) prog[id] = JSON.parse(raw);
      } catch (e) {}
    });
    return prog;
  }

  function applyTopicProgress(prog) {
    ['heat', 'mechanics', 'waves', 'em', 'nuclear', 'e2_atomic', 'e3_energy'].forEach(id => {
      try {
        if (prog && Array.isArray(prog[id])) {
          localStorage.setItem('pp-progress-' + id, JSON.stringify(prog[id]));
        } else {
          localStorage.removeItem('pp-progress-' + id);
        }
      } catch (e) {}
    });
  }

  function snapshotProgress() {
    return {
      score: Number(ppState.score) || 0,
      streak: Number(ppState.streak) || 0,
      weaknessQueue: Array.isArray(ppState.weaknessQueue) ? ppState.weaknessQueue : [],
      errors: revState.errors,
      bookmarks: revState.bookmarks,
      topicProgress: collectTopicProgress()
    };
  }

  function applyProgress(data) {
    if (!data) data = {};
    ppState.score = Number(data.score) || 0;
    ppState.streak = Number(data.streak) || 0;
    ppState.weaknessQueue = Array.isArray(data.weaknessQueue) ? data.weaknessQueue : [];
    revState.errors = Array.isArray(data.errors) ? data.errors : [];
    revState.bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
    applyTopicProgress(data.topicProgress || {});

    if (!window.canAccessExclusiveQuestions()) {
      ppState.quizPoolFilter = 'all';
    }
    window.updateHUD();
    if (typeof window.renderTopicHubGrid === 'function') window.renderTopicHubGrid();
    if (ppState.activeTopicId) {
      window.switchTopicSub(ppState.activeSub);
    }
  }

  window.persistCurrentProgress = function () {
    const snap = snapshotProgress();
    if (revState.currentUser) {
      const accs = loadAccounts();
      if (accs[revState.currentUser]) {
        accs[revState.currentUser].data = snap;
        saveAccounts(accs);
      }
    } else {
      try { localStorage.setItem(GUEST_KEY, JSON.stringify(snap)); } catch (e) {}
    }
  };

  // =======================================================================
  // 2. ERROR LOG & BOOKMARKS
  // =======================================================================
  function getCurrentActiveItem() {
    const topicScr = document.getElementById('screen-topic');
    if (!topicScr || topicScr.classList.contains('hidden')) return null;
    const topic = window.PHYSICS_TOPICS?.[ppState.activeTopicId];
    if (!topic) return null;

    if (ppState.activeSub === 'quiz' && ppState.quizCurrent) {
      const q = ppState.quizCurrent;
      return {
        uid: `q:${q.id}`,
        modeLabel: `${topic.title} · Quiz`,
        prompt: q.prompt,
        options: [...q.options],
        answerText: q.options[q.ans],
        explanation: q.exp
      };
    }
    if (ppState.activeSub === 'recall' && ppState.recallCurrent) {
      const c = ppState.recallCurrent;
      return {
        uid: `rec:${c.id}`,
        modeLabel: `${topic.title} · Recall`,
        prompt: c.prompt,
        options: null,
        answerText: c.answer,
        explanation: c.note
      };
    }
    return null;
  }

  window.recordPhysicsError = function (item) {
    if (!item || !item.uid) return;
    if (!revState.errors.some(e => e.uid === item.uid)) {
      revState.errors.unshift(item);
      window.persistCurrentProgress();
      window.updateReviewBadges();
    }
  };

  window.toggleStarCurrentQuestion = function () {
    const q = getCurrentActiveItem();
    if (!q) return;
    const idx = revState.bookmarks.findIndex(b => b.uid === q.uid);
    if (idx === -1) revState.bookmarks.unshift(q);
    else revState.bookmarks.splice(idx, 1);
    window.persistCurrentProgress();
    window.updateReviewBadges();
  };

  window.removeErrorItem = function (uid) {
    revState.errors = revState.errors.filter(e => e.uid !== uid);
    window.persistCurrentProgress();
    window.updateReviewBadges();
    renderReviewScreen('errors');
  };

  window.removeBookmarkItem = function (uid) {
    revState.bookmarks = revState.bookmarks.filter(b => b.uid !== uid);
    window.persistCurrentProgress();
    window.updateReviewBadges();
    renderReviewScreen('bookmarks');
  };

  window.updateReviewBadges = function () {
    const errEl = document.getElementById('hud-err-count');
    const bmEl = document.getElementById('hud-bm-count');
    const accLabel = document.getElementById('hud-acc-label');
    const accAvatar = document.getElementById('hud-acc-avatar');
    const starBtn = document.getElementById('hud-star-btn');

    if (errEl) errEl.textContent = revState.errors.length;
    if (bmEl) bmEl.textContent = revState.bookmarks.length;

    const userText = revState.currentUser || 'Log in';
    if (accLabel) accLabel.textContent = userText;
    if (accAvatar) accAvatar.textContent = userText.charAt(0).toUpperCase();

    if (starBtn) {
      const q = getCurrentActiveItem();
      if (!q) {
        starBtn.classList.add('hidden');
      } else {
        starBtn.classList.remove('hidden');
        const starred = revState.bookmarks.some(b => b.uid === q.uid);
        starBtn.innerHTML = starred ? '<span>★</span><span>Saved</span>' : '<span>☆</span><span>Save Q</span>';
        starBtn.className = starred
          ? 'flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400 text-amber-600 dark:text-amber-300 text-xs font-medium transition shrink-0'
          : 'flex items-center gap-1 px-3 py-1.5 rounded-full pp-btn-secondary text-xs transition shrink-0';
      }
    }
  };

  // =======================================================================
  // 3. REVIEW HUB (ERRORS & BOOKMARKS + PRACTICE DRILL)
  // =======================================================================
  window.openReviewSection = function (type) {
    revState.drillMode = type;
    window.showScreen('screen-review');
    renderReviewScreen(type);
  };

  function renderReviewScreen(type) {
    const isErr = type === 'errors';
    document.getElementById('rev-tab-errors').className = isErr
      ? 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm bg-rose-500 text-white transition'
      : 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm pp-tab-inactive transition';
    document.getElementById('rev-tab-bookmarks').className = !isErr
      ? 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm bg-amber-400 text-slate-950 transition'
      : 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm pp-tab-inactive transition';

    document.getElementById('rev-list-view').classList.remove('hidden');
    document.getElementById('rev-drill-view').classList.add('hidden');

    const items = isErr ? revState.errors : revState.bookmarks;
    document.getElementById('rev-title').textContent = isErr ? `Error Log (${items.length})` : `Saved Questions (${items.length})`;
    document.getElementById('rev-subtitle').textContent = isErr
      ? 'Review questions you answered incorrectly and clear them once mastered.'
      : 'Questions you starred to review before quizzes and exams.';

    document.getElementById('rev-start-drill-btn').classList.toggle('hidden', items.length === 0);

    const container = document.getElementById('rev-items-container');
    if (items.length === 0) {
      container.innerHTML = `<div class="p-8 text-center rounded-2xl pp-surface pp-muted text-sm">
        ${isErr ? 'No errors recorded yet. Any question you miss will appear here automatically.' : 'No saved questions yet. Tap "☆ Save Q" in the top bar while practising.'}
      </div>`;
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="p-4 rounded-2xl pp-surface space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs pp-muted">
          <span>${ppEscape(item.modeLabel)}</span>
          <button type="button" onclick="${isErr ? 'removeErrorItem' : 'removeBookmarkItem'}('${item.uid.replace(/'/g, "\\'")}')" class="hover:text-rose-500 transition">✕ Remove</button>
        </div>
        <div class="text-sm sm:text-base font-medium">${ppEscape(item.prompt)}</div>
        <div class="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-mono">Answer: ${ppEscape(item.answerText)}</div>
        ${item.explanation ? `<p class="text-xs pp-subtext">${ppEscape(item.explanation)}</p>` : ''}
      </div>
    `).join('');
    if (typeof window.ppRenderMath === 'function') window.ppRenderMath(container);
  }

  window.startReviewDrill = function () {
    const items = revState.drillMode === 'errors' ? revState.errors : revState.bookmarks;
    if (!items.length) return;
    revState.drillDeck = ppShuffle(items);
    revState.drillCount = 0;
    document.getElementById('rev-list-view').classList.add('hidden');
    document.getElementById('rev-drill-view').classList.remove('hidden');
    window.nextReviewDrillQuestion();
  };

  window.exitReviewDrill = function () {
    renderReviewScreen(revState.drillMode || 'errors');
  };

  window.nextReviewDrillQuestion = function () {
    if (!revState.drillDeck.length) {
      window.exitReviewDrill();
      return;
    }
    const q = revState.drillDeck.pop();
    revState.drillCurrent = q;
    revState.drillCount++;
    revState.drillAnswered = false;

    document.getElementById('rev-drill-mode-tag').textContent = q.modeLabel;
    document.getElementById('rev-drill-count').textContent = `Review #${revState.drillCount} (${revState.drillDeck.length} left)`;
    document.getElementById('rev-drill-prompt').innerHTML = ppFormatPrompt(q.prompt);
    document.getElementById('rev-drill-fb').classList.add('hidden');
    document.getElementById('rev-drill-clear-btn').classList.add('hidden');

    const optWrap = document.getElementById('rev-drill-options');
    const revWrap = document.getElementById('rev-drill-reveal-wrap');
    optWrap.innerHTML = '';

    if (Array.isArray(q.options) && q.options.length > 1) {
      revWrap.classList.add('hidden');
      const letters = ['A', 'B', 'C', 'D'];
      ppShuffle(q.options).forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rev-opt-btn pp-opt-btn';
        btn.innerHTML = `<span class="pp-opt-letter">${letters[idx]}</span><span class="flex-1">${ppEscape(opt)}</span>`;
        btn.onclick = () => gradeReviewMCQ(btn, opt, q);
        optWrap.appendChild(btn);
      });
    } else {
      revWrap.classList.remove('hidden');
    }
    if (typeof window.ppRenderMath === 'function') window.ppRenderMath(document.getElementById('rev-drill-view'));
  };

  function gradeReviewMCQ(clickedBtn, chosen, q) {
    if (revState.drillAnswered) return;
    revState.drillAnswered = true;
    const isCorrect = chosen === q.answerText;
    document.querySelectorAll('.rev-opt-btn').forEach(btn => {
      btn.disabled = true;
      const txt = btn.querySelector('.flex-1')?.textContent;
      if (txt === q.answerText) btn.classList.add('pp-opt-correct');
      else if (btn === clickedBtn && !isCorrect) btn.classList.add('pp-opt-wrong');
    });

    const fb = document.getElementById('rev-drill-fb');
    if (isCorrect) {
      ppState.score += 10;
      ppState.streak++;
      fb.className = 'pp-fb-ok space-y-2.5';
      document.getElementById('rev-drill-fb-title').textContent = 'Correct (+10 pts)';
      document.getElementById('rev-drill-fb-title').className = 'font-medium text-emerald-600 dark:text-emerald-400';
      if (revState.drillMode === 'errors') document.getElementById('rev-drill-clear-btn').classList.remove('hidden');
    } else {
      ppState.streak = 0;
      fb.className = 'pp-fb-bad space-y-2.5';
      document.getElementById('rev-drill-fb-title').textContent = 'Incorrect — keep reviewing';
      document.getElementById('rev-drill-fb-title').className = 'font-medium text-rose-600 dark:text-rose-400';
    }
    document.getElementById('rev-drill-fb-details').innerHTML = `
      <div class="font-mono text-xs sm:text-sm">Answer: ${ppEscape(q.answerText)}</div>
      <div class="text-sm pp-subtext">${ppEscape(q.explanation)}</div>
    `;
    fb.classList.remove('hidden');
    if (typeof window.ppRenderMath === 'function') window.ppRenderMath(fb);
    window.updateHUD();
  }

  window.revealOpenEndedReview = function () {
    const q = revState.drillCurrent;
    if (!q) return;
    revState.drillAnswered = true;
    document.getElementById('rev-drill-reveal-wrap').classList.add('hidden');
    const fb = document.getElementById('rev-drill-fb');
    fb.className = 'pp-fb-ok space-y-2.5';
    document.getElementById('rev-drill-fb-title').textContent = 'Model Answer';
    document.getElementById('rev-drill-fb-title').className = 'font-medium text-emerald-600 dark:text-emerald-400';
    document.getElementById('rev-drill-fb-details').innerHTML = `
      <div class="font-mono text-sm">${ppEscape(q.answerText)}</div>
      <div class="text-sm pp-subtext">${ppEscape(q.explanation)}</div>
    `;
    if (revState.drillMode === 'errors') document.getElementById('rev-drill-clear-btn').classList.remove('hidden');
    fb.classList.remove('hidden');
  };

  window.markErrorMasteredAndNext = function () {
    if (revState.drillCurrent) {
      revState.errors = revState.errors.filter(e => e.uid !== revState.drillCurrent.uid);
      window.persistCurrentProgress();
      window.updateReviewBadges();
    }
    window.nextReviewDrillQuestion();
  };

  // =======================================================================
  // 4. ACCOUNT MODAL & ADMIN TOOLS
  // =======================================================================
  window.adminAction = function (action, targetUser) {
    if (!isAdminUser()) return;
    if (action === 'addPoints') {
      ppState.score += 500;
      ppState.streak = Math.max(ppState.streak, 10);
      window.updateHUD();
      window.openAccountModal();
      showAccMsg('Added +500 pts and set streak to 10.', false);
    } else if (action === 'unlockUnits') {
      const full = {
        heat: ['sheet', 'recall', 'quiz', 'flashcards'],
        mechanics: ['sheet', 'recall', 'quiz', 'flashcards'],
        waves: ['sheet', 'recall', 'quiz', 'flashcards'],
        em: ['sheet', 'recall', 'quiz', 'flashcards'],
        nuclear: ['sheet', 'recall', 'quiz', 'flashcards'],
        e2_atomic: ['sheet', 'recall', 'quiz', 'flashcards'],
        e3_energy: ['sheet', 'recall', 'quiz', 'flashcards']
      };
      applyTopicProgress(full);
      window.persistCurrentProgress();
      if (typeof window.renderTopicHubGrid === 'function') window.renderTopicHubGrid();
      window.openAccountModal();
      showAccMsg('All 7 units marked 100% explored.', false);
    } else if (action === 'clearErrors') {
      revState.errors = [];
      ppState.weaknessQueue = [];
      window.persistCurrentProgress();
      window.updateReviewBadges();
      window.openAccountModal();
      showAccMsg('Error log cleared.', false);
    } else if (action === 'resetAll') {
      applyProgress({ score: 0, streak: 0, weaknessQueue: [], errors: [], bookmarks: [], topicProgress: {} });
      window.persistCurrentProgress();
      window.openAccountModal();
      showAccMsg('Account stats reset to 0.', false);
    } else if (action === 'deleteUser' && targetUser && targetUser !== ADMIN_USER && !isVipUser(targetUser)) {
      const accs = loadAccounts();
      delete accs[targetUser];
      saveAccounts(accs);
      window.openAccountModal();
      showAccMsg(`Deleted "${targetUser}".`, false);
    }
  };

  function renderAdminPanelHTML() {
    const accs = loadAccounts();
    const names = Object.keys(accs);
    const rows = names.map(name => {
      const d = accs[name]?.data || {};
      const isProtected = name === ADMIN_USER || isVipUser(name);
      return `
        <div class="flex items-center justify-between gap-2 py-2 px-3 rounded-lg pp-surface text-xs">
          <div class="min-w-0">
            <span class="font-mono font-medium">${ppEscape(name)}</span>
            <div class="pp-muted font-mono mt-0.5">${Number(d.score) || 0} pts · ${(d.errors || []).length} errors · ${(d.bookmarks || []).length} saved</div>
          </div>
          ${isProtected ? '' : `<button type="button" onclick="adminAction('deleteUser', '${name.replace(/'/g, "\\'")}')" class="text-rose-500 hover:underline shrink-0">Remove</button>`}
        </div>
      `;
    }).join('');

    return `
      <div class="p-4 rounded-xl pp-surface space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-emerald-600 dark:text-emerald-400">Admin Controls</span>
          <span class="font-mono pp-muted">${names.length} account(s)</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="adminAction('addPoints')" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs">+500 Pts &amp; Streak</button>
          <button type="button" onclick="adminAction('unlockUnits')" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs">100% Progress</button>
          <button type="button" onclick="adminAction('clearErrors')" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs">Clear Errors</button>
          <button type="button" onclick="adminAction('resetAll')" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs text-rose-500">Reset Stats</button>
        </div>
        <div class="space-y-1.5 max-h-36 overflow-y-auto">${rows}</div>
      </div>
    `;
  }

  window.openAccountModal = function () {
    const modal = document.getElementById('account-modal');
    const body = document.getElementById('acc-modal-body');
    if (!modal || !body) return;

    if (revState.currentUser) {
      body.innerHTML = `
        <div class="p-4 rounded-xl pp-surface space-y-1">
          <div class="text-xs pp-muted">Signed in as</div>
          <div class="text-xl font-bold">${ppEscape(revState.currentUser)}</div>
          <div class="text-xs pp-subtext pt-1 font-mono">
            Score: ${ppState.score} · Errors: ${revState.errors.length} · Saved: ${revState.bookmarks.length}
          </div>
        </div>
        ${isAdminUser() ? renderAdminPanelHTML() : ''}
        <div class="space-y-2">
          <div class="text-xs pp-muted">Backup / Transfer Progress</div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="exportAccountJSON()" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs">Copy Save Code</button>
            <button type="button" onclick="importAccountJSON()" class="px-3 py-2 rounded-xl pp-btn-secondary text-xs">Import Save Code</button>
          </div>
        </div>
        <div id="acc-msg" class="hidden text-xs px-3 py-2 rounded-lg"></div>
        <button type="button" onclick="logoutAccount()" class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition">Log Out</button>
      `;
    } else {
      body.innerHTML = `
        <div class="space-y-3">
          <div>
            <label class="block text-xs pp-muted mb-1">Username</label>
            <input id="acc-user" type="text" placeholder="Enter username" class="w-full px-3.5 py-2.5 rounded-xl pp-input text-sm" />
          </div>
          <div>
            <label class="block text-xs pp-muted mb-1">Password</label>
            <input id="acc-pass" type="password" placeholder="At least 4 characters" class="w-full px-3.5 py-2.5 rounded-xl pp-input text-sm" />
          </div>
          <div id="acc-msg" class="hidden text-xs px-3 py-2 rounded-lg"></div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button type="button" onclick="handleAuth('login')" class="py-2.5 rounded-xl pp-btn-primary text-sm">Log In</button>
            <button type="button" onclick="handleAuth('register')" class="py-2.5 rounded-xl pp-btn-secondary text-sm">Create Account</button>
          </div>
        </div>
      `;
    }
    modal.classList.remove('hidden');
  };

  window.closeAccountModal = function () {
    document.getElementById('account-modal')?.classList.add('hidden');
  };

  function showAccMsg(text, isErr) {
    const el = document.getElementById('acc-msg');
    if (!el) return;
    el.textContent = text;
    el.className = isErr
      ? 'text-xs px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-600 dark:text-rose-300'
      : 'text-xs px-3 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300';
    el.classList.remove('hidden');
  }

  window.handleAuth = async function (type) {
    const u = (document.getElementById('acc-user')?.value || '').trim();
    const p = (document.getElementById('acc-pass')?.value || '').trim();
    if (u.length < 2 || p.length < 4) {
      showAccMsg('Username (2+ chars) and Password (4+ chars) required.', true);
      return;
    }
    await ensureSeededAccounts();
    const accs = loadAccounts();
    const hash = await hashPassword(p);

    if (type === 'register') {
      if (u === ADMIN_USER || isVipUser(u) || accs[u]) {
        showAccMsg('Username already exists. Please log in.', true);
        return;
      }
      accs[u] = { hash, role: 'student', data: snapshotProgress() };
      saveAccounts(accs);
      revState.currentUser = u;
      localStorage.setItem(SESSION_KEY, u);
      applyProgress(accs[u].data);
      showAccMsg('Account created and progress saved.', false);
      setTimeout(() => window.closeAccountModal(), 600);
    } else {
      if (!accs[u] || accs[u].hash !== hash) {
        showAccMsg('Invalid username or password.', true);
        return;
      }
      revState.currentUser = u;
      localStorage.setItem(SESSION_KEY, u);
      applyProgress(accs[u].data);
      showAccMsg(`Welcome back, ${u}! Progress loaded.`, false);
      setTimeout(() => {
        if (isAdminUser()) window.openAccountModal();
        else window.closeAccountModal();
      }, 600);
    }
  };

  window.logoutAccount = function () {
    window.persistCurrentProgress();
    revState.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    let guestData = {};
    try { guestData = JSON.parse(localStorage.getItem(GUEST_KEY)) || {}; } catch (e) {}
    applyProgress(guestData);
    if (typeof window.resetToAllTopics === 'function') window.resetToAllTopics();
    window.closeAccountModal();
  };

  window.exportAccountJSON = function () {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(snapshotProgress()))));
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => showAccMsg('Save code copied to clipboard.', false));
    } else {
      window.prompt('Copy your save code:', code);
    }
  };

  window.importAccountJSON = function () {
    const code = window.prompt('Paste your exported save code:');
    if (!code) return;
    try {
      const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      applyProgress(parsed);
      window.persistCurrentProgress();
      showAccMsg('Progress imported successfully.', false);
    } catch (e) {
      showAccMsg('Invalid save code format.', true);
    }
  };

  // Boot & restore session
  async function bootAccounts() {
    await ensureSeededAccounts();
    const savedUser = localStorage.getItem(SESSION_KEY);
    const accs = loadAccounts();
    if (savedUser && accs[savedUser]) {
      revState.currentUser = savedUser;
      applyProgress(accs[savedUser].data);
    } else {
      let guestData = {};
      try { guestData = JSON.parse(localStorage.getItem(GUEST_KEY)) || {}; } catch (e) {}
      applyProgress(guestData);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAccounts);
  } else {
    bootAccounts();
  }
})();
