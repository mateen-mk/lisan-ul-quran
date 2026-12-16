(function () {
  'use strict';

  var STORAGE_KEY = 'lisan_ul_quran_progress_v2';
  var LEGACY_KEY = 'lisan_ul_quran_progress_v1';
  var REVIEW_INTERVALS = [1, 3, 7, 21];

  var data = window.COURSE_DATA;
  var moduleContent = window.MODULE_CONTENT || {};

  var SVG = {
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    award: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>',
    ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
  };

  function todayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysISO(iso, days) {
    var parts = iso.split('-').map(Number);
    var dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + days);
    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, '0');
    var day = String(dt.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function defaultProgress() {
    return { lessons: {}, capstones: {}, theme: 'light' };
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign(defaultProgress(), JSON.parse(raw));
      var legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (legacyRaw) {
        var legacy = JSON.parse(legacyRaw);
        var migrated = defaultProgress();
        if (legacy && legacy.lessons) migrated.lessons = legacy.lessons;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    } catch (err) {
      // Ignore storage read error
    }
    return defaultProgress();
  }

  var progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (err) {
      // Ignore quota error
    }
  }

  var isMobileBrowser = /Android|iPhone|iPad|iPod/i.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');

  function watchTargetAttr() {
    return isMobileBrowser ? '' : ' target="_blank" rel="noopener"';
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRec(num) {
    return progress.lessons[String(num)] || {};
  }

  function getLessonContent(lesson) {
    var mod = moduleContent[lesson.moduleId];
    if (!mod || !mod.lessons) return null;
    return mod.lessons[lesson.number] || mod.lessons[String(lesson.number)] || null;
  }

  function getCapstone(moduleId) {
    var mod = moduleContent[moduleId];
    return mod && mod.capstone ? mod.capstone : null;
  }

  function isReviewDue(rec) {
    return !!(rec.done && rec.nextReviewAt && rec.nextReviewAt <= todayISO());
  }

  function findInitialModule() {
    var next = data.lessons.find(function (l) { return !getRec(l.number).done; });
    return next ? next.moduleId : 1;
  }

  var uiState = {
    view: 'module', // 'module' | 'due' | 'all'
    moduleId: findInitialModule(),
    search: ''
  };

  var lastSyncedHash = '';

  function buildBaseHash() {
    if (uiState.view === 'due') return '#due';
    if (uiState.view === 'all') return '#all';
    return '#module-' + uiState.moduleId;
  }

  function setHash(hash) {
    lastSyncedHash = hash;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
  }

  function parseHashAction(rawHash) {
    var h = String(rawHash || '').trim().toLowerCase();
    if (!h || h === '#') {
      return { view: 'module', moduleId: findInitialModule(), modal: null };
    }
    if (h === '#due') return { view: 'due', moduleId: uiState.moduleId, modal: null };
    if (h === '#all') return { view: 'all', moduleId: uiState.moduleId, modal: null };

    var modMatch = h.match(/^#module-(\d+)$/);
    if (modMatch) {
      var modId = Number(modMatch[1]);
      if (data.modules.some(function (m) { return m.id === modId; })) {
        return { view: 'module', moduleId: modId, modal: null };
      }
    }

    var lesMatch = h.match(/^#lesson-(\d+)(?:-(notes|quiz))?$/);
    if (lesMatch) {
      var num = Number(lesMatch[1]);
      var lesson = data.lessons.find(function (l) { return l.number === num; });
      if (lesson) {
        return {
          view: uiState.view === 'module' ? 'module' : uiState.view,
          moduleId: uiState.view === 'module' ? lesson.moduleId : uiState.moduleId,
          modal: { type: 'lesson', num: num, tab: lesMatch[2] || 'notes' }
        };
      }
    }

    var capMatch = h.match(/^#capstone-(\d+)$/);
    if (capMatch) {
      var capModId = Number(capMatch[1]);
      if (getCapstone(capModId)) {
        return { view: 'module', moduleId: capModId, modal: { type: 'capstone', modId: capModId } };
      }
    }

    return null;
  }

  function toggleLessonDone(num) {
    var key = String(num);
    var rec = Object.assign({}, progress.lessons[key] || {});
    if (rec.done) {
      rec.done = false;
      rec.nextReviewAt = null;
    } else {
      rec.done = true;
      rec.completedAt = todayISO();
      rec.reviewStage = 0;
      rec.nextReviewAt = addDaysISO(todayISO(), REVIEW_INTERVALS[0]);
    }
    progress.lessons[key] = rec;
    saveProgress();
    renderAll();
  }

  function markReviewed(num) {
    var key = String(num);
    var rec = Object.assign({}, progress.lessons[key] || {});
    if (!rec.done) return;
    var nextStage = (rec.reviewStage || 0) + 1;
    rec.reviewStage = nextStage;
    rec.nextReviewAt = nextStage < REVIEW_INTERVALS.length ? addDaysISO(todayISO(), REVIEW_INTERVALS[nextStage]) : null;
    progress.lessons[key] = rec;
    saveProgress();
    renderAll();
  }

  function applyTheme() {
    var dark = progress.theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var themeBtn = document.getElementById('themeBtn');
    themeBtn.innerHTML = dark ? SVG.sun : SVG.moon;
    themeBtn.title = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }

  function makeRingSvg(done, total) {
    var r = 6;
    var c = 2 * Math.PI * r;
    var pct = total ? done / total : 0;
    var offset = (c * (1 - pct)).toFixed(2);
    return (
      '<svg class="ring-svg" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">' +
        '<circle class="ring-bg" cx="8" cy="8" r="' + r + '" fill="none" stroke-width="2"></circle>' +
        '<circle class="ring-fg" cx="8" cy="8" r="' + r + '" fill="none" stroke-width="2" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset + '"></circle>' +
      '</svg>'
    );
  }

  function renderSidebar() {
    var total = data.lessons.length;
    var doneCount = 0;
    var doneSec = 0;
    var totalSec = 0;
    var dueCount = 0;

    data.lessons.forEach(function (l) {
      totalSec += l.durationSeconds;
      var r = getRec(l.number);
      if (r.done) {
        doneCount += 1;
        doneSec += l.durationSeconds;
      }
      if (isReviewDue(r)) dueCount += 1;
    });

    var remHrs = ((totalSec - doneSec) / 3600).toFixed(1);
    var pct = Math.round((doneCount / total) * 100);
    document.getElementById('progressText').textContent =
      doneCount + ' of ' + total + ' lessons · ' + remHrs + ' hrs left';
    document.getElementById('progressFill').style.width = pct + '%';

    var shortTitles = {
      1: 'Huroof aur Harakaat',
      2: 'Ism ke Qawaid',
      3: 'Jumla Ismiyah & Naqisa',
      4: 'Zor, Nafi & Istifham',
      5: 'Feil Mazi & Jumla Feiliyah',
      6: 'Feil Muzarey & More'
    };

    var modHtml = '';
    data.modules.forEach(function (m) {
      var modLessons = data.lessons.filter(function (l) { return l.moduleId === m.id; });
      var done = modLessons.filter(function (l) { return !!getRec(l.number).done; }).length;
      var active = uiState.view === 'module' && uiState.moduleId === m.id;

      modHtml +=
        '<button type="button" class="nav-item' + (active ? ' active' : '') + '" data-mod="' + m.id + '">' +
          '<span class="nav-row-top">' +
            '<span class="nav-label">Module ' + m.id + '</span>' +
            '<span class="nav-meta">' + makeRingSvg(done, modLessons.length) + done + '/' + modLessons.length + '</span>' +
          '</span>' +
          '<span class="nav-sub">' + esc(shortTitles[m.id] || m.title) + '</span>' +
        '</button>';
    });
    var navEl = document.getElementById('moduleNav');
    navEl.innerHTML = modHtml;
    navEl.querySelectorAll('[data-mod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiState.view = 'module';
        uiState.moduleId = Number(btn.getAttribute('data-mod'));
        uiState.search = '';
        document.getElementById('searchInput').value = '';
        setHash(buildBaseHash());
        renderAll();
      });
    });

    var quickEl = document.getElementById('quickNav');
    quickEl.innerHTML =
      '<button type="button" class="nav-item nav-compact' + (uiState.view === 'due' ? ' active' : '') + '" data-q="due">' +
        '<span class="nav-label">Reviews Due</span><span class="nav-meta">' + dueCount + '</span>' +
      '</button>' +
      '<button type="button" class="nav-item nav-compact' + (uiState.view === 'all' ? ' active' : '') + '" data-q="all">' +
        '<span class="nav-label">All Lessons</span><span class="nav-meta">60</span>' +
      '</button>';

    quickEl.querySelectorAll('[data-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiState.view = btn.getAttribute('data-q');
        setHash(buildBaseHash());
        renderAll();
      });
    });
  }

  function renderHero() {
    var heroEl = document.getElementById('heroCard');

    for (var i = 0; i < data.modules.length; i++) {
      var m = data.modules[i];
      var modLessons = data.lessons.filter(function (l) { return l.moduleId === m.id; });
      var allDone = modLessons.every(function (l) { return !!getRec(l.number).done; });
      var cap = getCapstone(m.id);
      var capRec = progress.capstones[String(m.id)];
      if (allDone && cap && !(capRec && capRec.passed)) {
        heroEl.innerHTML =
          '<div class="hero-info">' +
            '<div class="hero-eyebrow">Up Next &middot; Module ' + m.id + ' Capstone</div>' +
            '<h2 class="hero-title">' + esc(cap.title) + '</h2>' +
            '<div class="hero-meta">Covers Lessons ' + esc(m.lessonsRange) + '</div>' +
          '</div>' +
          '<div class="hero-actions">' +
            '<button class="btn btn-primary" type="button" id="heroCapBtn">Start Capstone</button>' +
          '</div>';
        document.getElementById('heroCapBtn').addEventListener('click', function () {
          openCapstoneModal(m.id);
        });
        return;
      }
    }

    var next = data.lessons.find(function (l) { return !getRec(l.number).done; });
    if (!next) {
      heroEl.innerHTML =
        '<div class="hero-info">' +
          '<div class="hero-eyebrow">Course Complete</div>' +
          '<h2 class="hero-title">All 60 Lessons Completed</h2>' +
          '<div class="hero-meta">Revisit Reviews Due or Module Capstones anytime.</div>' +
        '</div>';
      return;
    }

    var content = getLessonContent(next);
    var hasQuiz = !!(content && content.quiz && content.quiz.length);

    heroEl.innerHTML =
      '<div class="hero-info">' +
        '<div class="hero-eyebrow">Up Next &middot; Lesson ' + next.number + '</div>' +
        '<h2 class="hero-title">' + esc(next.topic) + '</h2>' +
        '<div class="hero-meta">' + esc(next.duration) + ' &middot; Module ' + next.moduleId + '</div>' +
      '</div>' +
      '<div class="hero-actions">' +
        '<a class="btn btn-primary" href="' + esc(next.url) + '"' + watchTargetAttr() + '>' + SVG.play + '<span>Watch</span></a>' +
        '<button class="btn btn-secondary" type="button" id="heroNotes">Notes</button>' +
        (hasQuiz ? '<button class="btn btn-secondary" type="button" id="heroQuiz">Quiz</button>' : '') +
        '<button class="btn btn-secondary" type="button" id="heroDone">' + SVG.check + '<span>Done</span></button>' +
      '</div>';

    document.getElementById('heroNotes').addEventListener('click', function () {
      openLessonModal(next.number, 'notes');
    });
    var hq = document.getElementById('heroQuiz');
    if (hq) hq.addEventListener('click', function () { openLessonModal(next.number, 'quiz'); });
    document.getElementById('heroDone').addEventListener('click', function () { toggleLessonDone(next.number); });
  }

  function renderLessonsList() {
    var titleEl = document.getElementById('listTitle');
    var searchEl = document.getElementById('searchInput');
    var listEl = document.getElementById('lessonsList');
    var q = uiState.search.trim().toLowerCase();

    var lessons = [];
    var currentModule = null;

    if (uiState.view === 'all') {
      searchEl.style.display = '';
      titleEl.textContent = q ? 'Search Results' : 'All Lessons (1–60)';
      lessons = q
        ? data.lessons.filter(function (l) {
            return (l.number + ' ' + l.topic + ' ' + l.title).toLowerCase().indexOf(q) !== -1;
          })
        : data.lessons;
    } else if (uiState.view === 'due') {
      searchEl.style.display = 'none';
      titleEl.textContent = 'Reviews Due';
      lessons = data.lessons.filter(function (l) { return isReviewDue(getRec(l.number)); });
    } else {
      searchEl.style.display = 'none';
      currentModule = data.modules.find(function (m) { return m.id === uiState.moduleId; });
      titleEl.textContent = 'Module ' + currentModule.id + ': ' + currentModule.title;
      lessons = data.lessons.filter(function (l) { return l.moduleId === currentModule.id; });
    }

    if (!lessons.length) {
      listEl.innerHTML = '<div class="empty-state">' +
        (uiState.view === 'due' ? 'No spaced reviews due today.' : 'No matching lessons found.') +
        '</div>';
      return;
    }

    var html = '';
    lessons.forEach(function (l) {
      var rec = getRec(l.number);
      var content = getLessonContent(l);
      var due = isReviewDue(rec);
      var hasQuiz = !!(content && content.quiz && content.quiz.length);

      html += '<div class="lesson-row' + (rec.done ? ' done' : '') + '" data-num="' + l.number + '">';
      html += '<div class="lesson-left">';
      html += '<input class="lesson-check" type="checkbox" aria-label="Mark Lesson ' + l.number + ' complete"' + (rec.done ? ' checked' : '') + ' />';
      html += '<span class="lesson-num">' + String(l.number).padStart(2, '0') + '</span>';
      html += '<div class="lesson-text">';
      html += '<span class="lesson-topic">' + esc(l.topic) + '</span>';
      html += '<span class="lesson-duration">' + esc(l.duration) + '</span>';
      html += '</div>';
      if (typeof rec.quizBest === 'number') html += '<span class="badge badge-accent">' + rec.quizBest + '%</span>';
      if (due) html += '<span class="badge badge-gold">Review</span>';
      html += '</div>';

      html += '<div class="lesson-right">';
      if (due) html += '<button class="btn btn-gold btn-sm" type="button" data-action="review">Reviewed</button>';
      html += '<button class="btn btn-secondary btn-sm" type="button" data-action="notes">Notes</button>';
      if (hasQuiz) html += '<button class="btn btn-secondary btn-sm" type="button" data-action="quiz">Quiz</button>';
      html += '<a class="btn btn-secondary btn-sm" href="' + esc(l.url) + '"' + watchTargetAttr() + ' aria-label="Watch Lesson ' + l.number + '" title="Watch on YouTube">' + SVG.ext + '</a>';
      html += '</div></div>';
    });

    if (currentModule) {
      var cap = getCapstone(currentModule.id);
      var capRec = progress.capstones[String(currentModule.id)];
      var hasCapQ = !!(cap && cap.questions && cap.questions.length);

      html += '<div class="capstone-row">';
      html += '<div class="capstone-title">';
      html += '<span class="capstone-icon">' + SVG.award + '</span>';
      html += '<span>Module ' + currentModule.id + ' Capstone Exam</span>';
      if (capRec && capRec.passed) {
        html += '<span class="badge badge-accent">Passed ' + capRec.bestPercent + '%</span>';
      }
      html += '</div>';
      html += '<div class="lesson-right">';
      if (hasCapQ) {
        html += '<button class="btn btn-gold btn-sm" type="button" id="capRowBtn">Start Exam</button>';
      } else {
        html += '<span class="lesson-duration">Lessons ' + esc(currentModule.lessonsRange) + '</span>';
      }
      html += '</div></div>';
    }

    listEl.innerHTML = html;

    listEl.querySelectorAll('.lesson-row').forEach(function (row) {
      var num = Number(row.getAttribute('data-num'));
      row.querySelector('.lesson-check').addEventListener('change', function () { toggleLessonDone(num); });
      var rev = row.querySelector('[data-action="review"]');
      if (rev) rev.addEventListener('click', function () { markReviewed(num); });
      row.querySelector('[data-action="notes"]').addEventListener('click', function () { openLessonModal(num, 'notes'); });
      var qBtn = row.querySelector('[data-action="quiz"]');
      if (qBtn) qBtn.addEventListener('click', function () { openLessonModal(num, 'quiz'); });
    });

    var capRowBtn = document.getElementById('capRowBtn');
    if (capRowBtn && currentModule) {
      capRowBtn.addEventListener('click', function () {
        openCapstoneModal(currentModule.id);
      });
    }
  }

  /* Modals */
  var backdrop = document.getElementById('modalBackdrop');
  var modalTitle = document.getElementById('modalTitle');
  var modalTabs = document.getElementById('modalTabs');
  var modalBody = document.getElementById('modalBody');
  var modalFooter = document.getElementById('modalFooter');

  function closeModal(skipHash) {
    backdrop.classList.add('hidden');
    if (skipHash !== true && /^#(lesson-|capstone-)/i.test(window.location.hash || '')) {
      setHash(buildBaseHash());
    }
  }

  function renderNotesTab(lesson) {
    var content = getLessonContent(lesson);
    var rec = getRec(lesson.number);
    var html = '<div class="quiz-prompt-card" style="margin-bottom:16px"><strong>Topic Summary:</strong> ' + esc(lesson.summaryRomanUrdu);
    if (lesson.titleNote) {
      html += '<div style="margin-top:4px;font-size:12px;color:var(--gold)">' + esc(lesson.titleNote) + '</div>';
    }
    html += '</div>';

    if (content && content.notes) {
      (content.notes.sections || []).forEach(function (sec) {
        html += '<div class="note-section"><h4>' + esc(sec.title) + '</h4>';
        if (sec.points && sec.points.length) {
          html += '<ul class="note-list">';
          sec.points.forEach(function (pt) { html += '<li>' + window.QuizEngine.formatMixedText(pt) + '</li>'; });
          html += '</ul>';
        }
        if (sec.table && sec.table.rows && sec.table.rows.length) {
          html += '<table class="cheat-table"><thead><tr>';
          sec.table.headers.forEach(function (h) { html += '<th>' + esc(h) + '</th>'; });
          html += '</tr></thead><tbody>';
          sec.table.rows.forEach(function (r) {
            html += '<tr>';
            r.forEach(function (cell, idx) {
              var isAr = sec.table.arabicCols && sec.table.arabicCols.indexOf(idx) !== -1;
              html += isAr
                ? '<td class="ar" lang="ar" dir="rtl">' + esc(cell) + '</td>'
                : '<td>' + window.QuizEngine.formatMixedText(cell) + '</td>';
            });
            html += '</tr>';
          });
          html += '</tbody></table>';
        }
        html += '</div>';
      });
    } else {
      html += '<div class="empty-state" style="margin-bottom:16px">Roman Urdu cheat sheet for Lesson ' + lesson.number + ' will be added from its transcript.</div>';
    }

    html += '<div class="note-section"><h4>My Personal Notes</h4>';
    html += '<textarea id="personalScratchpad" class="scratchpad" placeholder="Write personal reminders or questions here...">' + esc(rec.notes || '') + '</textarea>';
    html += '<div style="margin-top:8px;display:flex;justify-content:flex-end">';
    html += '<button id="savePersonalBtn" class="btn btn-primary btn-sm" type="button">Save Notes</button>';
    html += '</div></div>';

    modalBody.innerHTML = html;
    document.getElementById('savePersonalBtn').addEventListener('click', function () {
      var key = String(lesson.number);
      var updated = Object.assign({}, progress.lessons[key] || {});
      updated.notes = document.getElementById('personalScratchpad').value;
      progress.lessons[key] = updated;
      saveProgress();
      var btn = document.getElementById('savePersonalBtn');
      btn.textContent = 'Saved';
      setTimeout(function () { btn.textContent = 'Save Notes'; }, 1200);
    });
  }

  function renderQuizTab(lesson) {
    var content = getLessonContent(lesson);
    modalBody.innerHTML = '';

    if (content && content.interactiveType === 'alphabet') {
      var expWrap = document.createElement('div');
      modalBody.appendChild(expWrap);
      window.QuizEngine.mountAlphabetExplorer(expWrap);
    }

    var quizWrap = document.createElement('div');
    modalBody.appendChild(quizWrap);

    window.QuizEngine.mountQuiz(quizWrap, {
      title: 'Lesson ' + lesson.number + ' Quiz',
      mode: 'lesson',
      questions: content ? content.quiz : [],
      passPercent: 70,
      onComplete: function (result) {
        var key = String(lesson.number);
        var rec = Object.assign({}, progress.lessons[key] || {});
        rec.quizAttempts = (rec.quizAttempts || 0) + 1;
        rec.quizBest = typeof rec.quizBest === 'number' ? Math.max(rec.quizBest, result.percent) : result.percent;
        progress.lessons[key] = rec;
        saveProgress();
        renderAll();
      }
    });
  }

  function openLessonModal(num, initialTab, skipHash) {
    var lesson = data.lessons.find(function (l) { return l.number === num; });
    if (!lesson) return;
    var tab = initialTab || 'notes';
    if (!skipHash) setHash('#lesson-' + num + '-' + tab);
    var rec = getRec(num);
    var content = getLessonContent(lesson);
    var hasQuiz = !!(content && content.quiz && content.quiz.length);

    modalTitle.textContent = 'Lesson ' + lesson.number + ': ' + lesson.topic;
    modalTabs.classList.remove('hidden');
    modalTabs.innerHTML =
      '<button type="button" class="pill' + (tab === 'notes' ? ' active' : '') + '" data-tab="notes">Study Notes</button>' +
      '<button type="button" class="pill' + (tab === 'quiz' ? ' active' : '') + '" data-tab="quiz">Quiz &amp; Practice</button>';

    modalTabs.querySelectorAll('[data-tab]').forEach(function (b) {
      b.addEventListener('click', function () { openLessonModal(num, b.getAttribute('data-tab')); });
    });

    if (tab === 'quiz') renderQuizTab(lesson);
    else renderNotesTab(lesson);

    modalFooter.innerHTML =
      '<a class="btn btn-secondary btn-sm" href="' + esc(lesson.url) + '"' + watchTargetAttr() + '>Watch Lecture</a>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        (hasQuiz && tab !== 'quiz' ? '<button id="modalGoQuiz" class="btn btn-secondary btn-sm" type="button">Take Quiz</button>' : '') +
        '<button id="modalToggleDone" class="btn btn-primary btn-sm" type="button">' + (rec.done ? 'Completed (Undo)' : 'Mark Completed') + '</button>' +
      '</div>';

    var goQ = document.getElementById('modalGoQuiz');
    if (goQ) goQ.addEventListener('click', function () { openLessonModal(num, 'quiz'); });
    document.getElementById('modalToggleDone').addEventListener('click', function () {
      toggleLessonDone(num);
      openLessonModal(num, tab);
    });
    backdrop.classList.remove('hidden');
  }

  function openCapstoneModal(moduleId, skipHash) {
    var mod = data.modules.find(function (m) { return m.id === moduleId; });
    var cap = getCapstone(moduleId);
    if (!mod || !cap) return;
    if (!skipHash) setHash('#capstone-' + moduleId);

    modalTitle.textContent = cap.title + ' (Lessons ' + mod.lessonsRange + ')';
    modalTabs.classList.add('hidden');
    modalBody.innerHTML = '';

    var wrap = document.createElement('div');
    modalBody.appendChild(wrap);

    window.QuizEngine.mountQuiz(wrap, {
      title: cap.title,
      mode: 'capstone',
      questions: cap.questions || [],
      passPercent: cap.passPercent || 70,
      shuffle: true,
      onComplete: function (result) {
        var key = String(moduleId);
        var prev = progress.capstones[key] || {};
        progress.capstones[key] = {
          attempts: (prev.attempts || 0) + 1,
          bestPercent: typeof prev.bestPercent === 'number' ? Math.max(prev.bestPercent, result.percent) : result.percent,
          passed: !!(prev.passed || result.passed),
          lastAt: todayISO()
        };
        saveProgress();
        renderAll();
      }
    });

    modalFooter.innerHTML =
      '<span class="lesson-duration">Pass threshold: ' + (cap.passPercent || 70) + '%</span>' +
      '<button id="capCloseBtn" class="btn btn-secondary btn-sm" type="button">Done</button>';
    document.getElementById('capCloseBtn').addEventListener('click', closeModal);
    backdrop.classList.remove('hidden');
  }

  function openGuideModal() {
    modalTitle.textContent = 'How to Study';
    modalTabs.classList.add('hidden');
    modalBody.innerHTML =
      '<div class="note-section"><h4>Lisan ul Quran Course &middot; Ustad Amir Sohail (MILE Rawalpindi)</h4>' +
        '<p style="margin:0 0 16px;color:var(--muted)">60 lessons across 6 modules (~45.1 hours). UI is in English; notes and quizzes are in Roman Urdu &amp; Arabic.</p>' +
      '</div>' +
      '<div class="note-section"><h4>4-Step Routine</h4>' +
        '<ul class="note-list">' +
          '<li><strong>1. Watch:</strong> Open the Up Next YouTube lecture (~40–45 min).</li>' +
          '<li><strong>2. Revise:</strong> Read the Roman Urdu cheat sheet and save your own notes.</li>' +
          '<li><strong>3. Quiz:</strong> Complete the lesson quiz, then mark the lesson Done.</li>' +
          '<li><strong>4. Retain:</strong> Clear Reviews Due (+1, +3, +7, +21 days) and pass each Module Capstone Exam.</li>' +
        '</ul>' +
      '</div>';
    modalFooter.innerHTML = '<span></span><button id="guideCloseBtn" class="btn btn-primary btn-sm" type="button">Got It</button>';
    document.getElementById('guideCloseBtn').addEventListener('click', closeModal);
    backdrop.classList.remove('hidden');
  }

  function openBackupModal() {
    modalTitle.textContent = 'Backup & Share Progress';
    modalTabs.classList.add('hidden');
    modalBody.innerHTML =
      '<div class="note-section"><h4>Share With Friends</h4>' +
        '<ul class="note-list">' +
          '<li>Zip the <code>app/</code> folder or host it free on GitHub Pages / Netlify Drop.</li>' +
          '<li>Friends open <code>index.html</code> in any browser — zero install, private local progress.</li>' +
        '</ul>' +
      '</div>' +
      '<div class="note-section"><h4>Progress Backup (.json)</h4>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
          '<button id="exportJsonBtn" class="btn btn-primary btn-sm" type="button">Download Backup</button>' +
          '<label class="btn btn-secondary btn-sm" style="cursor:pointer">Restore Backup<input id="importJsonInput" type="file" accept=".json,application/json" style="display:none" /></label>' +
          '<button id="resetProgressBtn" class="btn btn-danger btn-sm" type="button">Reset Progress</button>' +
        '</div>' +
        '<p id="backupMsg" class="lesson-duration" style="margin-top:8px"></p>' +
      '</div>';

    modalFooter.innerHTML = '<span></span><button id="backupDoneClose" class="btn btn-secondary btn-sm" type="button">Done</button>';
    document.getElementById('backupDoneClose').addEventListener('click', closeModal);

    document.getElementById('exportJsonBtn').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'lisan-ul-quran-progress-' + todayISO() + '.json';
      a.click();
      URL.revokeObjectURL(url);
      document.getElementById('backupMsg').textContent = 'Backup downloaded.';
    });

    document.getElementById('importJsonInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var imported = JSON.parse(reader.result);
          if (!imported || !imported.lessons) throw new Error('Invalid');
          progress = Object.assign(defaultProgress(), imported);
          saveProgress();
          applyTheme();
          renderAll();
          document.getElementById('backupMsg').textContent = 'Progress restored.';
        } catch (err) {
          document.getElementById('backupMsg').textContent = 'Invalid JSON backup file.';
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetProgressBtn').addEventListener('click', function () {
      if (!window.confirm('Reset all completed lessons, quiz scores, and notes on this device?')) return;
      progress = defaultProgress();
      saveProgress();
      applyTheme();
      renderAll();
      document.getElementById('backupMsg').textContent = 'Progress reset.';
    });

    backdrop.classList.remove('hidden');
  }

  function renderAll() {
    applyTheme();
    renderSidebar();
    renderHero();
    renderLessonsList();
  }

  document.getElementById('guideBtn').addEventListener('click', openGuideModal);
  document.getElementById('backupBtn').addEventListener('click', openBackupModal);
  document.getElementById('themeBtn').addEventListener('click', function () {
    progress.theme = progress.theme === 'dark' ? 'light' : 'dark';
    saveProgress();
    applyTheme();
  });
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeModal();
  });
  document.getElementById('searchInput').addEventListener('input', function (e) {
    uiState.search = e.target.value;
    renderLessonsList();
  });

  function syncFromHash(isInitial) {
    lastSyncedHash = window.location.hash || '';
    var parsed = parseHashAction(lastSyncedHash);
    if (parsed) {
      uiState.view = parsed.view;
      uiState.moduleId = parsed.moduleId;
    }
    renderAll();

    if (parsed && parsed.modal) {
      if (parsed.modal.type === 'lesson') {
        openLessonModal(parsed.modal.num, parsed.modal.tab, true);
      } else if (parsed.modal.type === 'capstone') {
        openCapstoneModal(parsed.modal.modId, true);
      }
    } else if (!isInitial) {
      closeModal(true);
    }
  }

  window.addEventListener('hashchange', function () {
    if ((window.location.hash || '') === lastSyncedHash) return;
    syncFromHash(false);
  });

  if (isMobileBrowser) {
    var playlistLink = document.querySelector('a[href*="youtube.com/playlist"]');
    if (playlistLink) {
      playlistLink.removeAttribute('target');
      playlistLink.removeAttribute('rel');
    }
  }

  syncFromHash(true);
})();
