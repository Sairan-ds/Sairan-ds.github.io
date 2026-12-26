(function () {
  'use strict';

  const courses = window.HUB_COURSES || [];
  const isLocalFile = window.location.protocol === 'file:';

  const state = {
    category: 'all',
    query: '',
    availability: {}
  };

  const els = {
    statsGrid: document.getElementById('statsGrid'),
    categoryFilters: document.getElementById('categoryFilters'),
    coursesGrid: document.getElementById('coursesGrid'),
    searchInput: document.getElementById('searchInput'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    exportNotesBtn: document.getElementById('exportNotesBtn'),
    exportBackupBtn: document.getElementById('exportBackupBtn'),
    importBackupInput: document.getElementById('importBackupInput'),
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
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }

  /* Theme — syncs across hub and courses on the same origin */
  function initTheme() {
    const saved =
      localStorage.getItem('hub_theme') ||
      localStorage.getItem('sd_mastery_theme') ||
      localStorage.getItem('ux_mastery_theme');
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
      showToast(theme === 'dark' ? 'Тёмная тема включена для всех курсов' : 'Светлая тема включена для всех курсов');
    }
  }

  function toggleTheme() {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark', true);
  }

  /* Course progress from shared origin localStorage */
  function getCourseStats(course) {
    const completed = loadJSON(`${course.storagePrefix}_completed`, []);
    const notes = loadJSON(`${course.storagePrefix}_notes`, {});
    const doneCount = Array.isArray(completed) ? completed.length : 0;
    const notesCount = Object.values(notes || {}).filter((v) => typeof v === 'string' && v.trim().length > 0).length;
    const pct = course.lessonsCount ? Math.min(100, Math.round((doneCount / course.lessonsCount) * 100)) : 0;
    return { doneCount, notesCount, pct };
  }

  function getCourseHref(course) {
    return isLocalFile ? course.localUrl : course.webUrl;
  }

  /* Render overall stats */
  function renderStats() {
    const totalCourses = courses.length;
    const totalLessons = courses.reduce((acc, c) => acc + (c.lessonsCount || 0), 0);
    let totalDone = 0;
    let totalNotes = 0;

    courses.forEach((c) => {
      const s = getCourseStats(c);
      totalDone += s.doneCount;
      totalNotes += s.notesCount;
    });

    const overallPct = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;

    els.statsGrid.innerHTML = `
      <div class="stat-card">
        <div class="stat-val">${totalCourses}</div>
        <div class="stat-label">Курсов в библиотеке</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${totalDone} / ${totalLessons}</div>
        <div class="stat-label">Уроков пройдено (${overallPct}%)</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${totalNotes}</div>
        <div class="stat-label">Личных конспектов</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${isLocalFile ? 'Local' : 'Pages'}</div>
        <div class="stat-label">Режим запуска</div>
      </div>
    `;
  }

  /* Categories */
  function renderCategories() {
    const cats = ['all', ...Array.from(new Set(courses.map((c) => c.category)))];
    els.categoryFilters.innerHTML = cats
      .map((cat) => {
        const label = cat === 'all' ? 'Все направления' : cat;
        return `<button type="button" class="filter-chip ${state.category === cat ? 'active' : ''}" data-cat="${escapeHTML(cat)}">${escapeHTML(label)}</button>`;
      })
      .join('');

    els.categoryFilters.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        renderCategories();
        renderCourses();
      });
    });
  }

  /* Courses grid */
  function renderCourses() {
    const q = state.query.trim().toLowerCase();
    const visible = courses.filter((c) => {
      if (state.category !== 'all' && c.category !== state.category) return false;
      if (!q) return true;
      const hay = [c.title, c.subtitle, c.description, c.category, c.level, ...(c.tags || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (visible.length === 0) {
      els.coursesGrid.innerHTML = `<div style="grid-column: 1 / -1; padding: 28px; text-align: center; color: var(--text-muted); border: 1px dashed var(--border-strong); border-radius: 14px;">По запросу ничего не найдено.</div>`;
      return;
    }

    els.coursesGrid.innerHTML = visible
      .map((c) => {
        const stats = getCourseStats(c);
        const href = getCourseHref(c);
        const avail = state.availability[c.id];

        let statusBadge = '<span class="badge badge-live">Доступен</span>';
        if (!isLocalFile && avail === 'offline') {
          statusBadge = '<span class="badge badge-soon">Ещё не опубликован</span>';
        } else if (!isLocalFile && avail === 'checking') {
          statusBadge = '<span class="badge">Проверка...</span>';
        }

        const ctaText = stats.doneCount > 0 ? 'Продолжить курс' : 'Открыть курс';
        const tagsHTML = (c.tags || []).map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join('');

        return `
          <article class="course-card">
            <div class="course-top">
              <div class="course-badge-row">
                <span class="course-code" style="background: ${c.accentSoft}; color: ${c.accent};">${escapeHTML(c.code)}</span>
                <span class="badge">${escapeHTML(c.category)}</span>
                <span class="badge">${escapeHTML(c.level)}</span>
              </div>
              ${statusBadge}
            </div>

            <h2 class="course-title">${escapeHTML(c.title)}</h2>
            <div class="course-subtitle">${escapeHTML(c.subtitle)}</div>
            <p class="course-desc">${escapeHTML(c.description)}</p>

            <div class="course-tags">${tagsHTML}</div>

            <div class="course-progress">
              <div class="progress-row">
                <span>Прогресс: ${stats.doneCount} / ${c.lessonsCount} ур. (${stats.pct}%)</span>
                <span>Заметок: ${stats.notesCount}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${stats.pct}%; background: ${c.accent};"></div>
              </div>
            </div>

            <div class="course-actions">
              <span class="course-meta-line">${c.modulesCount} модулей · ${c.lessonsCount} уроков</span>
              <div style="display: flex; gap: 8px;">
                <a href="${escapeHTML(c.repoUrl)}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">GitHub</a>
                <a href="${escapeHTML(href)}" class="btn btn-sm btn-primary">${ctaText} →</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* Detect published status on GitHub Pages */
  function probeAvailability() {
    if (isLocalFile) return;
    courses.forEach((c) => {
      state.availability[c.id] = 'checking';
      fetch(c.webUrl, { method: 'HEAD', cache: 'no-store' })
        .then((res) => {
          state.availability[c.id] = res.ok ? 'live' : 'offline';
          renderCourses();
        })
        .catch(() => {
          state.availability[c.id] = 'offline';
          renderCourses();
        });
    });
    renderCourses();
  }

  /* Export all notes across all courses */
  function exportAllNotes() {
    const sections = ['# Mastery Hub — Все личные заметки\n'];
    let count = 0;

    courses.forEach((c) => {
      const notes = loadJSON(`${c.storagePrefix}_notes`, {});
      const entries = Object.entries(notes || {}).filter(([, v]) => typeof v === 'string' && v.trim());
      if (entries.length === 0) return;

      sections.push(`## ${c.title}\n`);
      entries.forEach(([lessonKey, text]) => {
        count++;
        sections.push(`### ${lessonKey}\n\n${text.trim()}\n`);
      });
    });

    if (count === 0) {
      showToast('Заметок пока нет ни в одном курсе');
      return;
    }

    downloadFile('all-courses-notes.md', sections.join('\n'), 'text/markdown;charset=utf-8');
    showToast(`Выгружено заметок: ${count}`);
  }

  /* Full JSON Backup & Restore */
  function exportBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      origin: window.location.origin,
      data: {}
    };

    const prefixes = ['hub_theme', 'pmse_roadmap_manual', ...courses.map((c) => `${c.storagePrefix}_`)];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (prefixes.some((p) => key === p || key.startsWith(p))) {
        payload.data[key] = localStorage.getItem(key);
      }
    }

    const keysCount = Object.keys(payload.data).length;
    downloadFile('mastery-hub-backup.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(`Бэкап сохранён (ключей: ${keysCount})`);
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed.data !== 'object') {
          throw new Error('Неверный формат файла');
        }
        let restored = 0;
        Object.entries(parsed.data).forEach(([k, v]) => {
          if (typeof v === 'string') {
            localStorage.setItem(k, v);
            restored++;
          }
        });
        initTheme();
        renderStats();
        renderCourses();
        showToast(`Восстановлено ключей: ${restored}`);
      } catch (_) {
        showToast('Не удалось прочитать JSON-бэкап');
      }
    };
    reader.readAsText(file);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener('click', toggleTheme);
    els.exportNotesBtn.addEventListener('click', exportAllNotes);
    els.exportBackupBtn.addEventListener('click', exportBackup);
    els.importBackupInput.addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });

    els.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderCourses();
    });

    window.addEventListener('storage', () => {
      renderStats();
      renderCourses();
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

  initTheme();
  renderStats();
  renderCategories();
  renderCourses();
  probeAvailability();
  bindEvents();
})();
