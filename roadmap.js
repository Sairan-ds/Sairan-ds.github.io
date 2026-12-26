(function () {
  'use strict';

  const courses = window.HUB_COURSES || [];
  const roadmap = window.PMSE_ROADMAP;
  const isLocalFile = window.location.protocol === 'file:';
  const MANUAL_KEY = 'pmse_roadmap_manual';

  if (!roadmap) return;

  const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]));
  const plannedById = Object.fromEntries((roadmap.plannedCourses || []).map((c) => [c.id, c]));

  const state = {
    status: 'all',
    priority: 'all',
    query: '',
    expanded: new Set(['db-internals-oltp', 'ux-craft-and-states', 'test-design-and-strategy', 'production-llm-and-evals']),
    allExpanded: false,
    manualDone: new Set(loadJSON(MANUAL_KEY, []))
  };

  const els = {
    title: document.getElementById('rmTitle'),
    lead: document.getElementById('rmLead'),
    statsGrid: document.getElementById('rmStatsGrid'),
    statusFilters: document.getElementById('statusFilters'),
    priorityFilters: document.getElementById('priorityFilters'),
    searchInput: document.getElementById('rmSearchInput'),
    toggleAllBtn: document.getElementById('toggleAllNodesBtn'),
    stagesRoot: document.getElementById('stagesRoot'),
    extensionsGrid: document.getElementById('extensionsGrid'),
    plannedCoursesGrid: document.getElementById('plannedCoursesGrid'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    toast: document.getElementById('toast')
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2400);
  }

  /* Theme sync */
  function initTheme() {
    const saved =
      localStorage.getItem('hub_theme') ||
      localStorage.getItem('db_mastery_theme') ||
      localStorage.getItem('sd_mastery_theme');
    const preferred =
      saved ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(preferred, false);
  }

  function applyTheme(theme, notify) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('hub_theme', theme);
      courses.forEach((c) => {
        if (c.storagePrefix) localStorage.setItem(`${c.storagePrefix}_theme`, theme);
      });
    } catch (_) {}
    if (notify) {
      showToast(theme === 'dark' ? 'Тёмная тема включена' : 'Светлая тема включена');
    }
  }

  function toggleTheme() {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark', true);
  }

  function getCourseBaseHref(course) {
    if (!course) return '#';
    return isLocalFile ? course.localUrl : course.webUrl;
  }

  function getCompletedSet(courseId) {
    const c = coursesById[courseId];
    if (!c || !c.storagePrefix) return new Set();
    const arr = loadJSON(`${c.storagePrefix}_completed`, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function getNodeProgress(node) {
    let totalLinked = 0;
    let doneLinked = 0;
    (node.courseLinks || []).forEach((link) => {
      const doneSet = getCompletedSet(link.courseId);
      const ids = link.lessonIds || [];
      totalLinked += ids.length;
      ids.forEach((id) => {
        if (doneSet.has(id)) doneLinked += 1;
      });
    });
    const isManual = state.manualDone.has(node.id);
    const isComplete = isManual || (totalLinked > 0 && doneLinked === totalLinked && node.status === 'ready');
    return { totalLinked, doneLinked, isManual, isComplete };
  }

  const STATUS_META = {
    ready: { label: 'Готово в курсах', badgeClass: 'badge-live' },
    partial: { label: 'Частично + Soon', badgeClass: 'badge-partial' },
    extend: { label: 'Дополнить курс', badgeClass: 'badge-extend' },
    soon: { label: 'Скоро (Soon)', badgeClass: 'badge-soon' }
  };

  const PRIORITY_META = {
    must: { label: 'Must-have (0–12 мес)', cls: 'prio-must' },
    growth: { label: 'Growth (1–2 года)', cls: 'prio-growth' },
    moat: { label: 'Staff+ Moat (2–5 лет)', cls: 'prio-moat' }
  };

  function getAllNodes() {
    return roadmap.stages.flatMap((s) => s.nodes);
  }

  function renderStats() {
    const allNodes = getAllNodes();
    const readyCount = allNodes.filter((n) => n.status === 'ready').length;
    const partialOrExtend = allNodes.filter((n) => n.status === 'partial' || n.status === 'extend').length;
    const soonCount = allNodes.filter((n) => n.status === 'soon').length;

    let completedNodes = 0;
    let totalTrackedLessons = 0;
    let doneTrackedLessons = 0;

    allNodes.forEach((n) => {
      const p = getNodeProgress(n);
      if (p.isComplete) completedNodes += 1;
      totalTrackedLessons += p.totalLinked;
      doneTrackedLessons += p.doneLinked;
    });

    const pctNodes = allNodes.length ? Math.round((completedNodes / allNodes.length) * 100) : 0;

    els.statsGrid.innerHTML = `
      <div class="stat-card">
        <div class="stat-val">${roadmap.stages.length} этапов · ${allNodes.length} узлов</div>
        <div class="stat-label">Системная карта 2026–2031</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${readyCount} + ${partialOrExtend}</div>
        <div class="stat-label">Узлов закрыто / частично (${courses.length} курсов)</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${soonCount} узлов · ${roadmap.plannedCourses.length} курсов</div>
        <div class="stat-label">Запланировано (Soon)</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${completedNodes} / ${allNodes.length} (${pctNodes}%)</div>
        <div class="stat-label">Личный прогресс (${doneTrackedLessons}/${totalTrackedLessons} оп. ур.)</div>
      </div>
    `;
  }

  function renderFilters() {
    const allNodes = getAllNodes();
    const extendCount = allNodes.filter((n) => n.status === 'extend').length;
    const statusOpts = [
      { id: 'all', label: `Все (${allNodes.length})` },
      { id: 'ready', label: `Готово (${allNodes.filter((n) => n.status === 'ready').length})` },
      { id: 'partial', label: `Частично (${allNodes.filter((n) => n.status === 'partial').length})` },
      ...(extendCount > 0 ? [{ id: 'extend', label: `Дополнить (${extendCount})` }] : []),
      { id: 'soon', label: `Soon (${allNodes.filter((n) => n.status === 'soon').length})` }
    ];

    const prioOpts = [
      { id: 'all', label: 'Любой горизонт' },
      { id: 'must', label: '0–12 мес (Must-have)' },
      { id: 'growth', label: '1–2 года (Growth)' },
      { id: 'moat', label: '2–5 лет (Staff+ Moat)' }
    ];

    els.statusFilters.innerHTML = statusOpts
      .map(
        (o) =>
          `<button type="button" class="filter-chip ${state.status === o.id ? 'active' : ''}" data-status="${o.id}">${escapeHTML(o.label)}</button>`
      )
      .join('');

    els.priorityFilters.innerHTML = prioOpts
      .map(
        (o) =>
          `<button type="button" class="filter-chip ${state.priority === o.id ? 'active' : ''}" data-prio="${o.id}">${escapeHTML(o.label)}</button>`
      )
      .join('');

    els.statusFilters.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.status = btn.dataset.status;
        renderFilters();
        renderStages();
      });
    });

    els.priorityFilters.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.priority = btn.dataset.prio;
        renderFilters();
        renderStages();
      });
    });
  }

  function matchesFilters(node, stage) {
    if (state.status !== 'all' && node.status !== state.status) return false;
    if (state.priority !== 'all' && node.priority !== state.priority) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    const planned = node.plannedCourseId ? plannedById[node.plannedCourseId] : null;
    const hay = [
      stage.title,
      node.title,
      node.summary,
      node.extensionNote || '',
      node.aiSplit ? node.aiSplit.delegateToAi : '',
      node.aiSplit ? node.aiSplit.ownYourself : '',
      planned ? planned.title : '',
      ...(node.courseLinks || []).map((l) => `${l.label} ${(l.lessonIds || []).join(' ')}`)
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  }

  function formatLessonLabel(courseId, lessonId) {
    const map = window.PMSE_LESSON_TITLES || {};
    const key = `${courseId}:${lessonId}`;
    if (map[key]) return map[key];
    const parts = lessonId.split('-');
    const num = parts[0];
    const slug = parts.slice(1).join(' ');
    return `${num}. ${slug}`;
  }

  function renderNodeCard(node) {
    const isExpanded = state.expanded.has(node.id);
    const st = STATUS_META[node.status] || STATUS_META.soon;
    const pr = PRIORITY_META[node.priority] || PRIORITY_META.must;
    const prog = getNodeProgress(node);
    const planned = node.plannedCourseId ? plannedById[node.plannedCourseId] : null;

    const linksHTML = (node.courseLinks || [])
      .map((link) => {
        const c = coursesById[link.courseId];
        if (!c) return '';
        const baseHref = getCourseBaseHref(c);
        const doneSet = getCompletedSet(link.courseId);
        const ids = link.lessonIds || [];
        const doneInGroup = ids.filter((id) => doneSet.has(id)).length;

        const chipsHTML = ids
          .map((id) => {
            const isDone = doneSet.has(id);
            const href = `${baseHref}#lesson/${id}`;
            return `<a href="${escapeHTML(href)}" class="rm-lesson-chip ${isDone ? 'done' : ''}" title="Открыть урок">${isDone ? '✓ ' : ''}${escapeHTML(formatLessonLabel(link.courseId, id))}</a>`;
          })
          .join('');

        return `
          <div class="rm-course-link-block">
            <div class="rm-course-link-head">
              <a href="${escapeHTML(baseHref)}" class="rm-course-link-title" style="color: ${c.accent};">
                <span class="rm-mini-code" style="background: ${c.accentSoft}; color: ${c.accent};">${escapeHTML(c.code)}</span>
                ${escapeHTML(link.label)} →
              </a>
              <span class="rm-mini-progress">${doneInGroup}/${ids.length} пройдено</span>
            </div>
            <div class="rm-lesson-chips">${chipsHTML}</div>
          </div>
        `;
      })
      .join('');

    const plannedHTML = planned
      ? `
        <div class="rm-soon-box">
          <span class="badge badge-soon">Soon · ${escapeHTML(planned.priority)}</span>
          <div>
            <strong>Будущий курс: ${escapeHTML(planned.title)}</strong> (${escapeHTML(planned.lessonsEstimate)}) — ${escapeHTML(planned.subtitle)}
          </div>
        </div>
      `
      : '';

    const extHTML = node.extensionNote
      ? `
        <div class="rm-extend-box">
          <span class="badge badge-extend">+ Дополнение курса</span>
          <div>${escapeHTML(node.extensionNote)}</div>
        </div>
      `
      : '';

    const progressTag =
      prog.totalLinked > 0
        ? `<span class="rm-node-prog">${prog.doneLinked}/${prog.totalLinked} ур.</span>`
        : '';

    return `
      <article class="rm-node ${isExpanded ? 'open' : ''} ${prog.isComplete ? 'completed' : ''}" data-node-id="${escapeHTML(node.id)}">
        <div class="rm-node-head">
          <button type="button" class="rm-check-btn ${prog.isComplete ? 'checked' : ''}" data-check-node="${escapeHTML(node.id)}" title="${prog.isManual ? 'Снять ручную отметку' : 'Отметить узел освоенным вручную'}" aria-label="Отметить узел освоенным">
            ${prog.isComplete ? '✓' : ''}
          </button>
          <button type="button" class="rm-node-trigger" data-toggle-node="${escapeHTML(node.id)}" aria-expanded="${isExpanded}">
            <div class="rm-node-title-row">
              <span class="rm-node-title">${escapeHTML(node.title)}</span>
              <span class="rm-node-badges">
                ${progressTag}
                <span class="badge ${pr.cls}">${escapeHTML(pr.label)}</span>
                <span class="badge ${st.badgeClass}">${escapeHTML(st.label)}</span>
              </span>
            </div>
            <div class="rm-node-summary">${escapeHTML(node.summary)}</div>
          </button>
          <button type="button" class="rm-chevron-btn" data-toggle-node="${escapeHTML(node.id)}" aria-label="Развернуть подробности">
            ${isExpanded ? '−' : '+'}
          </button>
        </div>

        <div class="rm-node-body">
          ${
            node.aiSplit
              ? `
            <div class="rm-ai-split">
              <div class="rm-ai-col rm-ai-delegate">
                <div class="rm-ai-label">Делегируем ИИ</div>
                <div>${escapeHTML(node.aiSplit.delegateToAi)}</div>
              </div>
              <div class="rm-ai-col rm-ai-own">
                <div class="rm-ai-label">Держим в голове сами</div>
                <div>${escapeHTML(node.aiSplit.ownYourself)}</div>
              </div>
            </div>
          `
              : ''
          }
          ${linksHTML}
          ${extHTML}
          ${plannedHTML}
        </div>
      </article>
    `;
  }

  function renderStages() {
    const blocks = [];
    roadmap.stages.forEach((stage) => {
      const visibleNodes = stage.nodes.filter((n) => matchesFilters(n, stage));
      if (visibleNodes.length === 0) return;

      const stageDone = stage.nodes.filter((n) => getNodeProgress(n).isComplete).length;
      blocks.push(`
        <section class="rm-stage" id="${escapeHTML(stage.id)}">
          <div class="rm-stage-head">
            <div class="rm-stage-title-wrap">
              <span class="rm-stage-code">Этап ${escapeHTML(stage.code)}</span>
              <div>
                <h2 class="rm-stage-title">${escapeHTML(stage.title)}</h2>
                <p class="rm-stage-summary">${escapeHTML(stage.summary)}</p>
              </div>
            </div>
            <div class="rm-stage-meta">
              <span class="badge">${escapeHTML(stage.horizon)}</span>
              <span class="badge">${stageDone} / ${stage.nodes.length} узл.</span>
            </div>
          </div>
          <div class="rm-nodes-list">
            ${visibleNodes.map(renderNodeCard).join('')}
          </div>
        </section>
      `);
    });

    els.stagesRoot.innerHTML =
      blocks.length > 0
        ? blocks.join('')
        : `<div class="rm-empty">По текущим фильтрам и поиску узлов не нашлось.</div>`;

    els.stagesRoot.querySelectorAll('[data-toggle-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleNode;
        if (state.expanded.has(id)) state.expanded.delete(id);
        else state.expanded.add(id);
        renderStages();
      });
    });

    els.stagesRoot.querySelectorAll('[data-check-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.checkNode;
        if (state.manualDone.has(id)) {
          state.manualDone.delete(id);
          showToast('Ручная отметка снята');
        } else {
          state.manualDone.add(id);
          showToast('Узел отмечен освоенным');
        }
        saveJSON(MANUAL_KEY, Array.from(state.manualDone));
        renderStats();
        renderStages();
      });
    });
  }

  function renderExtensions() {
    els.extensionsGrid.innerHTML = (roadmap.courseExtensions || [])
      .map((ext) => {
        const c = coursesById[ext.courseId];
        const href = c ? getCourseBaseHref(c) : '#';
        const doneSet = getCompletedSet(ext.courseId);
        const chipsHTML = (ext.lessonIds || [])
          .map((lid) => {
            const isDone = doneSet.has(lid);
            return `<a href="${escapeHTML(href)}#lesson/${escapeHTML(lid)}" class="rm-lesson-chip ${isDone ? 'done' : ''}">${isDone ? '✓ ' : ''}${escapeHTML(formatLessonLabel(ext.courseId, lid))}</a>`;
          })
          .join('');
        const items = ext.addLessons.map((l) => `<li>${escapeHTML(l)}</li>`).join('');
        return `
          <article class="rm-ext-card">
            <div class="rm-ext-head">
              ${c ? `<span class="course-code" style="background: ${c.accentSoft}; color: ${c.accent};">${escapeHTML(c.code)}</span>` : ''}
              <div>
                <h3 class="rm-ext-title">${escapeHTML(ext.title)}</h3>
                <a href="${escapeHTML(href)}" class="rm-ext-link">Открыть обновлённый курс →</a>
              </div>
            </div>
            <p class="rm-ext-why">${escapeHTML(ext.why)}</p>
            <div class="rm-ext-list-title">${ext.done ? 'Добавленные уроки:' : 'Какие уроки дописать:'}</div>
            ${chipsHTML ? `<div class="rm-lesson-chips">${chipsHTML}</div>` : `<ul class="rm-ext-list">${items}</ul>`}
          </article>
        `;
      })
      .join('');
  }

  function renderPlannedCourses() {
    els.plannedCoursesGrid.innerHTML = (roadmap.plannedCourses || [])
      .map(
        (pc) => `
        <article class="rm-planned-card">
          <div class="course-top" style="margin-bottom: 10px;">
            <div class="course-badge-row">
              <span class="course-code" style="background: color-mix(in srgb, ${pc.accent} 14%, transparent); color: ${pc.accent};">${escapeHTML(pc.code)}</span>
              <span class="badge">${escapeHTML(pc.priority)}</span>
            </div>
            <span class="badge badge-soon">Soon · ${escapeHTML(pc.lessonsEstimate)}</span>
          </div>
          <h3 class="rm-planned-title">${escapeHTML(pc.title)}</h3>
          <div class="course-subtitle">${escapeHTML(pc.subtitle)}</div>
          <p class="course-desc" style="margin-bottom: 0;">${escapeHTML(pc.why)}</p>
        </article>
      `
      )
      .join('');
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener('click', toggleTheme);

    els.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderStages();
    });

    els.toggleAllBtn.addEventListener('click', () => {
      const allIds = getAllNodes().map((n) => n.id);
      if (state.allExpanded) {
        state.expanded.clear();
        state.allExpanded = false;
        els.toggleAllBtn.textContent = 'Развернуть все узлы';
      } else {
        allIds.forEach((id) => state.expanded.add(id));
        state.allExpanded = true;
        els.toggleAllBtn.textContent = 'Свернуть все узлы';
      }
      renderStages();
    });

    window.addEventListener('storage', () => {
      renderStats();
      renderStages();
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') {
        if (e.key === 'Escape') els.searchInput.blur();
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') {
        toggleTheme();
      }
    });
  }

  els.title.textContent = roadmap.title;
  els.lead.textContent = roadmap.lead;

  initTheme();
  renderStats();
  renderFilters();
  renderStages();
  renderExtensions();
  renderPlannedCourses();
  bindEvents();
})();
