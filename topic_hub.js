// =========================================================================
// topic_hub.js — Separated Compulsory (Sections A–E) & Elective (E2, E3) Hub
// =========================================================================
(function () {
  'use strict';

  function getOrderedTopics(partFilter) {
    if (!window.PHYSICS_TOPICS) return [];
    return Object.values(window.PHYSICS_TOPICS)
      .filter(t => !partFilter || (t.part || 'compulsory') === partFilter)
      .sort((a, b) => a.order - b.order);
  }

  window.getTopicProgress = function (topicId, total) {
    let visited = [];
    try {
      const raw = localStorage.getItem('pp-progress-' + topicId);
      if (raw) visited = JSON.parse(raw);
      if (!Array.isArray(visited)) visited = [];
    } catch (e) { visited = []; }
    const pct = total > 0 ? Math.round((100 * visited.length) / total) : 0;
    return { visited: visited.length, total, pct };
  };

  window.markSubmodeVisited = function (topicId, subKey) {
    try {
      const key = 'pp-progress-' + topicId;
      let arr = [];
      const raw = localStorage.getItem(key);
      if (raw) arr = JSON.parse(raw);
      if (!Array.isArray(arr)) arr = [];
      if (!arr.includes(subKey)) {
        arr.push(subKey);
        localStorage.setItem(key, JSON.stringify(arr));
        if (typeof window.updateHUD === 'function') window.updateHUD();
      }
    } catch (e) {}
  };

  function renderCardsHTML(topics) {
    const mode = ppState.theme === 'dark' ? 'dark' : 'light';
    const hasEx = typeof window.canAccessExclusiveQuestions === 'function' && window.canAccessExclusiveQuestions();

    return topics.map(t => {
      const c = t.palette[mode];
      const allowed = typeof window.canAccessTopic === 'function' ? window.canAccessTopic(t.id) : true;
      const totalModes = hasEx ? 4 : 3;
      const prog = window.getTopicProgress(t.id, totalModes);

      return `
        <button type="button" onclick="openPhysicsTopic('${t.id}')"
          class="pp-card pp-card-interactive p-6 text-left flex flex-col justify-between min-h-[215px] group ${allowed ? '' : 'opacity-65'}">
          <div class="flex items-start justify-between gap-4">
            <div class="w-13 h-13 p-3 rounded-2xl flex items-center justify-center shrink-0 border-2"
                 style="background:${c.bg}; border-color:${c.border}; color:${c.icon};">
              ${t.iconSvg}
            </div>
            <span class="text-xs pp-muted pt-1">${allowed ? t.code : 'Locked'}</span>
          </div>

          <div class="mt-4 space-y-1">
            <h3 class="text-xl font-bold group-hover:text-[#2563eb] dark:group-hover:text-[#60a5fa] transition">${ppEscape(t.title)}</h3>
            <p class="text-sm pp-subtext leading-relaxed">${ppEscape(t.subtitle)}</p>
          </div>

          <div class="mt-5 pt-3 border-t pp-divider space-y-1.5">
            ${allowed ? `
              <div class="flex items-center justify-between text-xs pp-muted">
                <span>${totalModes} study modes</span>
                <span style="color:${c.icon};">${prog.pct}% explored</span>
              </div>
              <div class="h-2 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" style="width:${prog.pct}%; background:${c.bar};"></div>
              </div>
            ` : `
              <div class="flex items-center justify-between text-xs pp-muted">
                <span>Currently unavailable</span>
                <span>🔒</span>
              </div>
            `}
          </div>
        </button>
      `;
    }).join('');
  }

  window.renderTopicHubGrid = function () {
    const compGrid = document.getElementById('topic-hub-grid');
    const elecGrid = document.getElementById('elective-hub-grid');
    if (compGrid) {
      compGrid.innerHTML = renderCardsHTML(getOrderedTopics('compulsory'));
    }
    if (elecGrid) {
      elecGrid.innerHTML = renderCardsHTML(getOrderedTopics('elective'));
    }
  };

  window.openPhysicsTopic = function (topicId) {
    if (typeof window.canAccessTopic === 'function' && !window.canAccessTopic(topicId)) {
      if (typeof window.promptRestrictedTopic === 'function') window.promptRestrictedTopic();
      return;
    }
    const topic = window.PHYSICS_TOPICS?.[topicId];
    if (!topic) return;

    const hubWrapper = document.getElementById('hub-sections-wrapper');
    const subPanel = document.getElementById('topic-submodes-view');
    if (hubWrapper) hubWrapper.classList.add('hidden');
    if (!subPanel) return;

    const hasEx = typeof window.canAccessExclusiveQuestions === 'function' && window.canAccessExclusiveQuestions();
    const modes = [
      { key: 'sheet', tag: 'Concept Sheet', title: 'Formulas & key laws', desc: `Read through ${topic.conceptSheet.length} key equations and ideas for ${topic.title}.` },
      { key: 'recall', tag: 'Active Recall', title: 'Formula & concept typing', desc: `Type ${topic.recallCards.length} core formulas, units, and rules directly from memory.` },
      { key: 'quiz', tag: 'Practice Quiz', title: 'Multiple-choice practice', desc: 'Practice conceptual and calculation problems with step-by-step feedback.' }
    ];
    if (hasEx) {
      modes.push({
        key: 'flashcards',
        tag: 'Flashcards',
        title: `Extended flashcards (${topic.extendedQuestions.length})`,
        desc: 'Flip through challenging practice cards with full worked explanations.'
      });
    }

    const partLabel = (topic.part === 'elective') ? 'Elective' : 'Core';

    subPanel.classList.remove('hidden');
    subPanel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b pp-divider">
        <button type="button" onclick="resetToAllTopics()" class="px-4 py-2 rounded-full pp-btn-secondary text-xs sm:text-sm">
          ← All Topics
        </button>
        <span class="text-xs pp-muted">${partLabel} · ${topic.code} · ${modes.length} Modes</span>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-bold">${ppEscape(topic.title)}</h2>
        <p class="text-sm pp-subtext mt-1">${ppEscape(topic.subtitle)}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${modes.map(m => `
          <button type="button" onclick="enterPhysicsSubmode('${topic.id}', '${m.key}')"
            class="pp-surface p-5 rounded-2xl text-left flex flex-col justify-between gap-2.5 hover:border-[#2563eb] dark:hover:border-[#60a5fa] transition group">
            <div class="flex items-center justify-between text-xs">
              <span class="font-mono pp-muted">${m.tag}</span>
              <span class="text-[#2563eb] dark:text-[#60a5fa] font-medium">Start →</span>
            </div>
            <div>
              <div class="text-base font-semibold">${ppEscape(m.title)}</div>
              <p class="text-xs sm:text-sm pp-subtext mt-1 leading-relaxed">${ppEscape(m.desc)}</p>
            </div>
          </button>
        `).join('')}
      </div>
    `;
    window.showScreen('screen-home');
  };

  window.enterPhysicsSubmode = function (topicId, subKey) {
    window.markSubmodeVisited(topicId, subKey);
    window.launchTopicWorkspace(topicId, subKey);
  };

  window.resetToAllTopics = function () {
    ppState.activeTopicId = null;
    const hubWrapper = document.getElementById('hub-sections-wrapper');
    const subPanel = document.getElementById('topic-submodes-view');
    if (subPanel) subPanel.classList.add('hidden');
    if (hubWrapper) {
      hubWrapper.classList.remove('hidden');
      window.renderTopicHubGrid();
    }
    window.showScreen('screen-home');
  };

  window.ppScrollToTopics = function () {
    window.resetToAllTopics();
    document.getElementById('hub-sections-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.renderTopicHubGrid());
  } else {
    window.renderTopicHubGrid();
  }
})();
