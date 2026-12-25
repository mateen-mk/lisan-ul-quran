(function () {
  'use strict';

  var STORAGE_KEY = 'lisan_ul_quran_progress_v2';
  var LEGACY_KEY = 'lisan_ul_quran_progress_v1';
  var NOTES_READ_KEY = 'lisan_notes_read_v1';
  var REVIEW_INTERVALS = [1, 3, 7, 21];

  function readNotesReadMap() {
    try {
      var raw = localStorage.getItem(NOTES_READ_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && parsed.lessons) return parsed.lessons;
    } catch (err) {
      // ignore
    }
    return {};
  }

  function saveNotesReadMap(lessonsMap) {
    try {
      localStorage.setItem(NOTES_READ_KEY, JSON.stringify({ version: 1, lessons: lessonsMap }));
    } catch (err) {
      // ignore
    }
  }

  function isSectionRead(lessonNum, secIdx) {
    var map = readNotesReadMap();
    return !!(map[String(lessonNum)] && map[String(lessonNum)][String(secIdx)]);
  }

  function markSectionRead(lessonNum, secIdx) {
    var map = readNotesReadMap();
    var lk = String(lessonNum);
    if (!map[lk]) map[lk] = {};
    if (map[lk][String(secIdx)]) return false;
    map[lk][String(secIdx)] = true;
    saveNotesReadMap(map);
    return true;
  }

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
    return { lessons: {}, capstones: {}, theme: null };
  }

  function resolveTheme() {
    if (progress.theme === 'dark' || progress.theme === 'light') {
      return progress.theme;
    }
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (err) {
      return 'light';
    }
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

  var appShell = document.getElementById('appShell');
  var notesPageEl = document.getElementById('notesPage');
  var quizPageEl = document.getElementById('quizPage');
  var lastSyncedHash = '';
  var pendingHighlightTag = '';
  var notesCleanup = null;

  function buildBaseHash() {
    if (uiState.view === 'due') return '#due';
    if (uiState.view === 'all') return '#all';
    return '#module-' + uiState.moduleId;
  }

  function setHash(hash, replace) {
    lastSyncedHash = hash;
    if (window.location.hash !== hash) {
      if (replace && window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', hash);
      } else {
        window.location.hash = hash;
      }
    }
  }

  function parseHashAction(rawHash) {
    var h = String(rawHash || '').trim().toLowerCase();
    if (!h || h === '#') {
      return { view: 'module', moduleId: findInitialModule(), pageRoute: null };
    }
    if (h === '#due') return { view: 'due', moduleId: uiState.moduleId, pageRoute: null };
    if (h === '#all') return { view: 'all', moduleId: uiState.moduleId, pageRoute: null };

    var modMatch = h.match(/^#module-(\d+)$/);
    if (modMatch) {
      var modId = Number(modMatch[1]);
      if (data.modules.some(function (m) { return m.id === modId; })) {
        return { view: 'module', moduleId: modId, pageRoute: null };
      }
    }

    // Full-page routes: #/lesson/<n>/notes, #/lesson/<n>/quiz, #/module/<m>/exam
    var newNotesMatch = h.match(/^#\/lesson\/(\d+)\/notes$/);
    if (newNotesMatch) {
      var nNum = Number(newNotesMatch[1]);
      var nLesson = data.lessons.find(function (l) { return l.number === nNum; });
      if (nLesson) {
        return {
          view: 'module',
          moduleId: nLesson.moduleId,
          pageRoute: { type: 'notes', num: nNum }
        };
      }
    }

    var newQuizMatch = h.match(/^#\/lesson\/(\d+)\/quiz$/);
    if (newQuizMatch) {
      var qNum = Number(newQuizMatch[1]);
      var qLesson = data.lessons.find(function (l) { return l.number === qNum; });
      if (qLesson) {
        return {
          view: 'module',
          moduleId: qLesson.moduleId,
          pageRoute: { type: 'quiz', num: qNum }
        };
      }
    }

    var newExamMatch = h.match(/^#\/module\/(\d+)\/exam$/);
    if (newExamMatch) {
      var eModId = Number(newExamMatch[1]);
      if (getCapstone(eModId)) {
        return {
          view: 'module',
          moduleId: eModId,
          pageRoute: { type: 'capstone', modId: eModId }
        };
      }
    }

    // Legacy #lesson-<n>, #lesson-<n>-notes, #lesson-<n>-quiz redirect to new full-page routes
    var lesMatch = h.match(/^#lesson-(\d+)(?:-(notes|quiz))?$/);
    if (lesMatch) {
      var num = Number(lesMatch[1]);
      var lesson = data.lessons.find(function (l) { return l.number === num; });
      if (lesson) {
        if (lesMatch[2] === 'quiz') {
          return {
            view: 'module',
            moduleId: lesson.moduleId,
            pageRoute: { type: 'quiz', num: num },
            redirectHash: '#/lesson/' + num + '/quiz'
          };
        }
        return {
          view: 'module',
          moduleId: lesson.moduleId,
          pageRoute: { type: 'notes', num: num },
          redirectHash: '#/lesson/' + num + '/notes'
        };
      }
    }

    // Legacy #capstone-<m> redirects to #/module/<m>/exam
    var capMatch = h.match(/^#capstone-(\d+)$/);
    if (capMatch) {
      var capModId = Number(capMatch[1]);
      if (getCapstone(capModId)) {
        return {
          view: 'module',
          moduleId: capModId,
          pageRoute: { type: 'capstone', modId: capModId },
          redirectHash: '#/module/' + capModId + '/exam'
        };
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

  function syncThemeButton(btn) {
    if (!btn) return;
    var dark = resolveTheme() === 'dark';
    btn.innerHTML = dark ? SVG.sun : SVG.moon;
    btn.title = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', dark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }

  function applyTheme() {
    var theme = resolveTheme();
    document.documentElement.setAttribute('data-theme', theme);
    syncThemeButton(document.getElementById('themeBtn'));
    document.querySelectorAll('[data-action="theme"]').forEach(syncThemeButton);
  }

  function toggleTheme() {
    progress.theme = resolveTheme() === 'dark' ? 'light' : 'dark';
    saveProgress();
    applyTheme();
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
      openLessonNotesPage(next.number);
    });
    var hq = document.getElementById('heroQuiz');
    if (hq) hq.addEventListener('click', function () { openLessonQuizPage(next.number); });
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
      row.querySelector('[data-action="notes"]').addEventListener('click', function () { openLessonNotesPage(num); });
      var qBtn = row.querySelector('[data-action="quiz"]');
      if (qBtn) qBtn.addEventListener('click', function () { openLessonQuizPage(num); });
    });

    var capRowBtn = document.getElementById('capRowBtn');
    if (capRowBtn && currentModule) {
      capRowBtn.addEventListener('click', function () {
        openCapstoneExamPage(currentModule.id);
      });
    }
  }

  /* Modals (How to Study + Backup & Share only) */
  var backdrop = document.getElementById('modalBackdrop');
  var modalTitle = document.getElementById('modalTitle');
  var modalBody = document.getElementById('modalBody');
  var modalFooter = document.getElementById('modalFooter');

  function closeModal() {
    backdrop.classList.add('hidden');
  }

  function hideNotesPage() {
    if (typeof notesCleanup === 'function') {
      notesCleanup();
      notesCleanup = null;
    }
    notesPageEl.classList.add('hidden');
    notesPageEl.innerHTML = '';
  }

  function hideQuizPage() {
    window.QuizEngine.unmountQuiz();
    quizPageEl.classList.add('hidden');
    quizPageEl.innerHTML = '';
  }

  function showDashboardShell() {
    hideNotesPage();
    hideQuizPage();
    appShell.classList.remove('hidden');
  }

  function renderInlineArabicPair(lhs, rhs) {
    var isUr = /[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1\u06CC\u06D2\u06D3]/.test(lhs);
    var lhsCls = isUr ? 'ur' : 'ar';
    var lhsLang = isUr ? 'ur' : 'ar';
    return (
      '<span class="pair-chip">' +
        '<bdi class="' + lhsCls + '" lang="' + lhsLang + '" dir="rtl">' + esc(lhs.trim()) + '</bdi>' +
        '<span class="pair-arr" aria-hidden="true">&#8594;</span>' +
        '<bdi class="ar" lang="ar" dir="rtl">' + esc(rhs.trim()) + '</bdi>' +
      '</span>'
    );
  }

  function renderNotePointHtml(rawPt) {
    var pt = String(rawPt || '');
    var labelHtml = '';
    var body = pt;

    // 1. Bold short lead-in label before colon (<= 42 chars)
    var colonIdx = pt.indexOf(': ');
    if (colonIdx > 0 && colonIdx <= 42 && !/https?/.test(pt.slice(0, colonIdx))) {
      var lbl = pt.slice(0, colonIdx).trim();
      if (!/[\u0600-\u06FF]{3,}/.test(lbl) || lbl.length <= 30) {
        labelHtml = '<strong class="pt-lead">' + window.QuizEngine.formatMixedText(lbl) + ':</strong> ';
        body = pt.slice(colonIdx + 2);
      }
    }

    // 2. Detect Arabic/Urdu arrow pair chain inside parentheses: (بے -> بَا, تے -> تَا, ...)
    var pairBlockMatch = body.match(/^(.*?)\(([^()]*[\u0600-\u06FF][^()]*->[^()]*[\u0600-\u06FF][^()]*)\)(.*)$/);
    if (pairBlockMatch) {
      var preText = pairBlockMatch[1].trim();
      var inside = pairBlockMatch[2];
      var postText = pairBlockMatch[3].trim();
      var rawPairs = inside.split(/,\s*/);
      var allPairs = rawPairs.length >= 2 && rawPairs.every(function (p) { return /->/.test(p); });
      if (allPairs) {
        var chips = rawPairs.map(function (p) {
          var parts = p.split(/\s*->\s*/);
          return renderInlineArabicPair(parts[0], parts[1]);
        }).join('');
        // Also extract trailing standalone pairs like "Yunhi طوے -> طَا aur ظوے -> ظَا!"
        var extraPairs = [];
        var postClean = postText.replace(/([\u0600-\u06FF\u064B-\u065F\u0670]+)\s*->\s*([\u0600-\u06FF\u064B-\u065F\u0670]+)/g, function (_, a, b) {
          extraPairs.push(renderInlineArabicPair(a, b));
          return '';
        }).replace(/^\.\s*/, '').replace(/\b(Yunhi|aur)\b/gi, '').replace(/[!.]+/g, '').trim();
        var extraChips = extraPairs.join('');
        var postNote = postClean ? '<div class="pair-caption">' + window.QuizEngine.formatMixedText(postClean) + '</div>' : '';
        return (
          '<li>' +
            labelHtml + window.QuizEngine.formatMixedText(preText) +
            '<div class="pair-chip-grid">' + chips + extraChips + '</div>' +
            postNote +
          '</li>'
        );
      }
    }

    // 3. Detect letter lists like "...: Alif, Jīm (ج), Dāl (د), ..." (>= 4 comma items with single Arabic letters)
    var listPrefixHtml = labelHtml;
    var listBody = body;
    if (!labelHtml && body.indexOf(': ') > 0) {
      var lColon = body.indexOf(': ');
      listPrefixHtml = '<strong class="pt-lead">' + window.QuizEngine.formatMixedText(body.slice(0, lColon).trim()) + ':</strong> ';
      listBody = body.slice(lColon + 2);
    }
    if (/,\s*[^,]+\([\u0600-\u06FF]\s*\)/.test(listBody)) {
      var letterItems = listBody.replace(/\.$/, '').split(/,\s*/);
      var arCount = letterItems.filter(function (it) { return /\([\u0600-\u06FF]{1,2}\)/.test(it); }).length;
      if (letterItems.length >= 4 && arCount >= 3) {
        var lChips = letterItems.map(function (it) {
          var m = it.match(/^(.+?)\s*\(([\u0600-\u06FF]+)\)\s*$/);
          if (m) {
            return '<span class="letter-chip"><bdi class="ar" lang="ar" dir="rtl">' + esc(m[2]) + '</bdi><small>' + esc(m[1].trim()) + '</small></span>';
          }
          if (/^alif$/i.test(it.trim())) {
            return '<span class="letter-chip"><bdi class="ar" lang="ar" dir="rtl">ا</bdi><small>' + esc(it.trim()) + '</small></span>';
          }
          return '<span class="letter-chip"><small>' + esc(it.trim()) + '</small></span>';
        }).join('');
        return '<li>' + listPrefixHtml + '<div class="letter-chip-grid">' + lChips + '</div></li>';
      }
    }

    return '<li>' + labelHtml + window.QuizEngine.formatMixedText(body) + '</li>';
  }

  function estimateReadMinutes(lesson, content) {
    var words = String(lesson.summaryRomanUrdu || '').split(/\s+/).length;
    if (content && content.notes && Array.isArray(content.notes.sections)) {
      content.notes.sections.forEach(function (sec) {
        words += String(sec.title || '').split(/\s+/).length;
        (sec.points || []).forEach(function (p) { words += String(p).split(/\s+/).length; });
        if (sec.rule) words += String(sec.rule).split(/\s+/).length;
        if (sec.trap) words += String(sec.trap).split(/\s+/).length;
      });
    }
    return Math.max(1, Math.round(words / 160));
  }

  function openLessonNotesPage(num, skipHash, highlightTag) {
    var lesson = data.lessons.find(function (l) { return l.number === num; });
    if (!lesson) return;
    var tagToHighlight = highlightTag || pendingHighlightTag || '';
    pendingHighlightTag = '';

    var content = getLessonContent(lesson);
    var rec = getRec(lesson.number);
    var hasQuiz = !!(content && content.quiz && content.quiz.length);
    var sections = (content && content.notes && content.notes.sections) ? content.notes.sections : [];
    var prevLesson = data.lessons.find(function (l) { return l.number === num - 1; }) || null;
    var nextLesson = data.lessons.find(function (l) { return l.number === num + 1; }) || null;
    var readMins = estimateReadMinutes(lesson, content);
    var hasPractice = !!(content && content.interactiveType === 'alphabet');

    uiState.view = 'module';
    uiState.moduleId = lesson.moduleId;
    backdrop.classList.add('hidden');
    hideQuizPage();
    hideNotesPage();
    appShell.classList.add('hidden');
    if (!skipHash) setHash('#/lesson/' + num + '/notes');

    // Mark section 0 (open by default) as read automatically
    if (sections.length) markSectionRead(lesson.number, 0);

    var openMap = {};
    sections.forEach(function (_, i) { openMap[i] = i === 0; });

    var arrowLeft = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>';
    var arrowRight = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
    var chevDown = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    var checkSm = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

    function countRead() {
      var c = 0;
      sections.forEach(function (_, i) { if (isSectionRead(lesson.number, i)) c += 1; });
      return c;
    }

    var readCount = countRead();
    var readPct = sections.length ? Math.round((readCount / sections.length) * 100) : 0;

    // Optional Lesson 1 pilot: keyTakeaways
    var takeawaysHtml = '';
    if (content && content.notes && Array.isArray(content.notes.keyTakeaways) && content.notes.keyTakeaways.length) {
      takeawaysHtml =
        '<div class="notes-takeaways">' +
          '<div class="notes-takeaways-title">Key takeaways</div>' +
          '<ul>' +
            content.notes.keyTakeaways.map(function (t) {
              var txt = typeof t === 'string' ? t : t.text;
              var ts = typeof t === 'object' && t.ts ? ' <span class="notes-ts">' + esc(t.ts) + '</span>' : '';
              return '<li>' + window.QuizEngine.formatMixedText(txt) + ts + '</li>';
            }).join('') +
          '</ul>' +
        '</div>';
    }

    // TOC items (desktop sticky sidebar + mobile chip bar)
    var tocEntries = sections.map(function (s, i) {
      var shortTitle = String(s.title || '').replace(/^\d+\.\s*/, '');
      return { id: 'note-sec-' + i, label: (i + 1) + '. ' + shortTitle, chipLabel: (i + 1) + '. ' + (shortTitle.length > 22 ? shortTitle.slice(0, 20) + '…' : shortTitle) };
    });
    if (hasPractice) tocEntries.push({ id: 'notesPracticeSlot', label: 'Practice grid', chipLabel: 'Practice' });
    tocEntries.push({ id: 'notesScratchCard', label: 'My notes', chipLabel: 'My notes' });

    var tocHtml = tocEntries.map(function (e, i) {
      return '<button type="button" class="toc-link' + (i === 0 ? ' active' : '') + '" data-toc-target="' + e.id + '">' + esc(e.label) + '</button>';
    }).join('');

    var mobChipsHtml = tocEntries.map(function (e, i) {
      return '<button type="button" class="toc-chip' + (i === 0 ? ' active' : '') + '" data-toc-target="' + e.id + '">' + esc(e.chipLabel) + '</button>';
    }).join('');

    // Build collapsible section cards
    var sectionsHtml = '';
    if (sections.length) {
      sectionsHtml = sections.map(function (sec, sIdx) {
        var isOpen = !!openMap[sIdx];
        var isRead = isSectionRead(lesson.number, sIdx);
        var hasPilot = !!(sec.rule || (sec.examples && sec.examples.length) || sec.trap);
        var cleanTitle = String(sec.title || '').replace(/^\d+\.\s*/, '');

        var inner = '';
        if (hasPilot) {
          if (sec.rule) {
            inner += '<div class="pilot-rule"><strong>Rule:</strong> ' + window.QuizEngine.formatMixedText(sec.rule) +
              (sec.ruleTs ? ' <span class="notes-ts">' + esc(sec.ruleTs) + '</span>' : '') + '</div>';
          }
          if (sec.examples && sec.examples.length) {
            inner += '<div class="table-scroll"><table class="cheat-table pilot-ex-table"><thead><tr><th>Arabic</th><th>Reading</th><th>Meaning</th></tr></thead><tbody>' +
              sec.examples.map(function (ex) {
                return '<tr><td class="ar" lang="ar" dir="rtl">' + esc(ex.ar) + '</td><td>' + esc(ex.tr) + '</td><td>' + esc(ex.meaning) + (ex.ts ? ' <span class="notes-ts">' + esc(ex.ts) + '</span>' : '') + '</td></tr>';
              }).join('') +
              '</tbody></table></div>';
          }
          if (sec.trap) {
            inner += '<div class="pilot-trap"><strong>Common mistake:</strong> ' + window.QuizEngine.formatMixedText(sec.trap) +
              (sec.trapTs ? ' <span class="notes-ts">' + esc(sec.trapTs) + '</span>' : '') + '</div>';
          }
          // Existing bullets inside collapsible "Full notes"
          var fullInner = '';
          if (sec.points && sec.points.length) {
            fullInner += '<ul class="note-list notes-list">' + sec.points.map(renderNotePointHtml).join('') + '</ul>';
          }
          if (sec.table && sec.table.rows && sec.table.rows.length) {
            fullInner += '<div class="table-scroll"><table class="cheat-table sticky-col"><thead><tr>' +
              sec.table.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
              '</tr></thead><tbody>' +
              sec.table.rows.map(function (r) {
                return '<tr>' + r.map(function (cell, idx) {
                  var isAr = sec.table.arabicCols && sec.table.arabicCols.indexOf(idx) !== -1;
                  return isAr ? '<td class="ar" lang="ar" dir="rtl">' + esc(cell) + '</td>' : '<td>' + window.QuizEngine.formatMixedText(cell) + '</td>';
                }).join('') + '</tr>';
              }).join('') +
              '</tbody></table></div>';
          }
          inner += '<details class="pilot-full-notes"><summary>Full notes</summary><div class="pilot-full-body">' + fullInner + '</div></details>';
        } else {
          if (sec.points && sec.points.length) {
            inner += '<ul class="note-list notes-list">' + sec.points.map(renderNotePointHtml).join('') + '</ul>';
          }
          if (sec.table && sec.table.rows && sec.table.rows.length) {
            inner += '<div class="table-scroll"><table class="cheat-table sticky-col"><thead><tr>' +
              sec.table.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
              '</tr></thead><tbody>' +
              sec.table.rows.map(function (r) {
                return '<tr>' + r.map(function (cell, idx) {
                  var isAr = sec.table.arabicCols && sec.table.arabicCols.indexOf(idx) !== -1;
                  return isAr ? '<td class="ar" lang="ar" dir="rtl">' + esc(cell) + '</td>' : '<td>' + window.QuizEngine.formatMixedText(cell) + '</td>';
                }).join('') + '</tr>';
              }).join('') +
              '</tbody></table></div>';
          }
        }

        return (
          '<section id="note-sec-' + sIdx + '" class="note-acc note-section' + (isOpen ? ' open' : '') + '" data-sec-idx="' + sIdx + '" data-sec-title="' + esc(sec.title) + '">' +
            '<button type="button" class="note-acc-head" data-sec-toggle="' + sIdx + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
              '<span class="note-acc-num">' + String(sIdx + 1).padStart(2, '0') + '</span>' +
              '<span class="note-acc-title">' + esc(cleanTitle) + '</span>' +
              '<span class="note-acc-read' + (isRead ? ' done' : '') + '" data-read-badge="' + sIdx + '" aria-label="' + (isRead ? 'Read' : 'Unread') + '">' + (isRead ? checkSm + '<span>Read</span>' : '') + '</span>' +
              '<span class="note-acc-chev" aria-hidden="true">' + chevDown + '</span>' +
            '</button>' +
            '<div class="note-acc-body">' + inner + '</div>' +
          '</section>'
        );
      }).join('');
    } else {
      sectionsHtml = '<div class="empty-state">Study notes for Lesson ' + lesson.number + ' are not available yet.</div>';
    }

    var html =
      '<header class="quiz-topbar">' +
        '<div class="quiz-topbar-inner">' +
          '<div class="quiz-topbar-left">' +
            '<button class="btn btn-secondary btn-sm" type="button" data-notes="back">' + arrowLeft + '<span>Back</span></button>' +
            '<div class="quiz-topbar-title">Lesson ' + lesson.number + ': ' + esc(lesson.topic) + '</div>' +
          '</div>' +
          '<div class="quiz-topbar-right">' +
            '<button class="icon-btn" type="button" data-action="theme" title="Toggle Dark Mode" aria-label="Toggle Dark Mode"></button>' +
          '</div>' +
        '</div>' +
      '</header>' +

      '<div class="notes-layout">' +
        '<aside class="notes-toc" aria-label="On this page">' +
          '<div class="notes-toc-label">Sections</div>' +
          tocHtml +
        '</aside>' +

        '<main class="notes-shell">' +
          '<section class="notes-glance">' +
            '<div class="notes-glance-meta">Module ' + lesson.moduleId + ' &middot; ' + esc(lesson.duration) + ' &middot; ' + sections.length + ' section' + (sections.length === 1 ? '' : 's') + ' &middot; ~' + readMins + ' min read</div>' +
            (lesson.notVerifiedAgainstLecture ? '<div class="unverified-note-row"><span class="badge badge-gold">Not yet verified against the lecture</span></div>' : '') +
            '<h1 class="notes-glance-title">Lesson ' + lesson.number + ': ' + esc(lesson.topic) + '</h1>' +
            takeawaysHtml +
            '<div class="notes-read-row">' +
              '<span id="notesReadText" class="notes-read-text">' + readCount + ' of ' + sections.length + ' sections read</span>' +
              '<div class="progress-track"><div id="notesReadFill" class="progress-fill" style="width:' + readPct + '%"></div></div>' +
            '</div>' +
            '<div class="notes-glance-actions">' +
              '<a class="btn btn-primary btn-sm" href="' + esc(lesson.url) + '"' + watchTargetAttr() + '>' + SVG.play + '<span>Watch Lecture</span></a>' +
              (hasQuiz ? '<button type="button" class="btn btn-secondary btn-sm" data-notes="quiz">Take Quiz</button>' : '') +
              (sections.length > 1 ? '<button type="button" class="btn btn-secondary btn-sm" id="notesExpandAllBtn">Expand all</button>' : '') +
            '</div>' +
          '</section>' +

          '<nav class="notes-mob-toc" aria-label="Jump to section">' + mobChipsHtml + '</nav>' +

          '<div class="notes-sections-stack">' + sectionsHtml + '</div>' +

          (hasPractice ? '<section id="notesPracticeSlot" class="notes-card"></section>' : '') +

          '<section id="notesScratchCard" class="notes-card notes-scratch-card">' +
            '<div class="notes-scratch-head">' +
              '<h2 class="notes-sec-heading">My Personal Notes</h2>' +
              '<span id="notesSaveStatus" class="notes-save-status">Autosaves locally</span>' +
            '</div>' +
            '<textarea id="personalScratchpad" class="scratchpad" placeholder="Write personal reminders or questions here...">' + esc(rec.notes || '') + '</textarea>' +
          '</section>' +

          '<footer class="notes-footer">' +
            '<div class="notes-footer-primary">' +
              '<a class="btn btn-secondary" href="' + esc(lesson.url) + '"' + watchTargetAttr() + '>' + SVG.play + '<span>Watch Lecture</span></a>' +
              (hasQuiz ? '<button type="button" class="btn btn-primary" data-notes="quiz">Take Quiz</button>' : '') +
              '<button type="button" class="btn btn-secondary" data-notes="done">' + SVG.check + '<span>' + (rec.done ? 'Completed (Undo)' : 'Mark Completed') + '</span></button>' +
            '</div>' +
            '<div class="notes-prev-next">' +
              (prevLesson
                ? '<button type="button" class="btn btn-secondary btn-sm" data-notes-nav="' + prevLesson.number + '">' + arrowLeft + '<span>Lesson ' + prevLesson.number + '</span></button>'
                : '<span></span>') +
              (nextLesson
                ? '<button type="button" class="btn btn-secondary btn-sm" data-notes-nav="' + nextLesson.number + '"><span>Lesson ' + nextLesson.number + '</span>' + arrowRight + '</button>'
                : '<span></span>') +
            '</div>' +
          '</footer>' +
        '</main>' +
      '</div>' +

      '<div class="notes-mobile-bar">' +
        '<a class="btn btn-secondary" href="' + esc(lesson.url) + '"' + watchTargetAttr() + '>' + SVG.play + '<span>Watch</span></a>' +
        (hasQuiz ? '<button type="button" class="btn btn-primary" data-notes="quiz">Quiz</button>' : '') +
        '<button type="button" class="btn btn-secondary" data-notes="done">' + SVG.check + '<span>' + (rec.done ? 'Done' : 'Complete') + '</span></button>' +
      '</div>';

    notesPageEl.innerHTML = html;
    notesPageEl.classList.remove('hidden');
    window.scrollTo(0, 0);

    applyTheme();
    notesPageEl.querySelectorAll('[data-action="theme"]').forEach(function (tb) {
      tb.addEventListener('click', toggleTheme);
    });

    function refreshReadUI() {
      var c = countRead();
      var rt = document.getElementById('notesReadText');
      var rf = document.getElementById('notesReadFill');
      if (rt) rt.textContent = c + ' of ' + sections.length + ' sections read';
      if (rf) rf.style.width = (sections.length ? Math.round((c / sections.length) * 100) : 0) + '%';
    }

    function syncExpandBtn() {
      var btn = document.getElementById('notesExpandAllBtn');
      if (!btn) return;
      var allOpen = sections.every(function (_, i) {
        var el = document.getElementById('note-sec-' + i);
        return el && el.classList.contains('open');
      });
      btn.textContent = allOpen ? 'Collapse all' : 'Expand all';
    }

    function setSecOpen(sIdx, open) {
      var el = document.getElementById('note-sec-' + sIdx);
      if (!el) return;
      el.classList.toggle('open', open);
      var hdr = el.querySelector('.note-acc-head');
      if (hdr) hdr.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && markSectionRead(lesson.number, sIdx)) {
        var badge = el.querySelector('[data-read-badge="' + sIdx + '"]');
        if (badge) {
          badge.classList.add('done');
          badge.setAttribute('aria-label', 'Read');
          badge.innerHTML = checkSm + '<span>Read</span>';
        }
        refreshReadUI();
      }
      syncExpandBtn();
    }

    notesPageEl.querySelectorAll('[data-sec-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sIdx = Number(btn.getAttribute('data-sec-toggle'));
        var el = document.getElementById('note-sec-' + sIdx);
        setSecOpen(sIdx, !(el && el.classList.contains('open')));
      });
    });

    var expandBtn = document.getElementById('notesExpandAllBtn');
    if (expandBtn) {
      expandBtn.addEventListener('click', function () {
        var allOpen = sections.every(function (_, i) {
          var el = document.getElementById('note-sec-' + i);
          return el && el.classList.contains('open');
        });
        sections.forEach(function (_, i) { setSecOpen(i, !allOpen); });
      });
    }

    function setActiveToc(targetId) {
      notesPageEl.querySelectorAll('[data-toc-target]').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-toc-target') === targetId);
      });
    }

    notesPageEl.querySelectorAll('[data-toc-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tid = btn.getAttribute('data-toc-target');
        var secMatch = tid.match(/^note-sec-(\d+)$/);
        if (secMatch) setSecOpen(Number(secMatch[1]), true);
        setActiveToc(tid);
        var el = document.getElementById(tid);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    var practiceSlot = document.getElementById('notesPracticeSlot');
    if (practiceSlot) {
      window.QuizEngine.mountAlphabetExplorer(practiceSlot);
    }

    var pad = document.getElementById('personalScratchpad');
    var saveStatus = document.getElementById('notesSaveStatus');
    var saveTimer = null;

    function persistNotesNow() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      var key = String(lesson.number);
      var cur = progress.lessons[key] || {};
      if (cur.notes === pad.value) return;
      var updated = Object.assign({}, cur);
      updated.notes = pad.value;
      progress.lessons[key] = updated;
      saveProgress();
      if (saveStatus) saveStatus.textContent = 'Saved';
    }

    pad.addEventListener('input', function () {
      if (saveStatus) saveStatus.textContent = 'Saving...';
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(persistNotesNow, 250);
    });
    pad.addEventListener('blur', persistNotesNow);

    // Highlight current TOC item on scroll
    var observer = null;
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (visible.length) {
          setActiveToc(visible[0].target.id);
        }
      }, { rootMargin: '-72px 0px -65% 0px', threshold: 0 });
      tocEntries.forEach(function (e) {
        var el = document.getElementById(e.id);
        if (el) observer.observe(el);
      });
    }

    notesCleanup = function () {
      persistNotesNow();
      if (observer) observer.disconnect();
    };

    notesPageEl.querySelectorAll('[data-notes="back"]').forEach(function (b) {
      b.addEventListener('click', function () {
        persistNotesNow();
        showDashboardShell();
        setHash('#module-' + lesson.moduleId);
        renderAll();
      });
    });

    notesPageEl.querySelectorAll('[data-notes="quiz"]').forEach(function (b) {
      b.addEventListener('click', function () {
        persistNotesNow();
        openLessonQuizPage(lesson.number);
      });
    });

    notesPageEl.querySelectorAll('[data-notes="done"]').forEach(function (b) {
      b.addEventListener('click', function () {
        persistNotesNow();
        toggleLessonDone(lesson.number);
        var nowDone = !!getRec(lesson.number).done;
        notesPageEl.querySelectorAll('[data-notes="done"]').forEach(function (btn) {
          var isMob = !!btn.closest('.notes-mobile-bar');
          btn.innerHTML = SVG.check + '<span>' + (isMob ? (nowDone ? 'Done' : 'Complete') : (nowDone ? 'Completed (Undo)' : 'Mark Completed')) + '</span>';
        });
      });
    });

    notesPageEl.querySelectorAll('[data-notes-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        persistNotesNow();
        openLessonNotesPage(Number(b.getAttribute('data-notes-nav')));
      });
    });

    if (tagToHighlight) {
      var cleanWords = String(tagToHighlight)
        .replace(/Lesson\s*\d+|Capstone|L\d+/gi, '')
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(function (w) { return w.length >= 3; });
      var bestEl = null;
      var bestScore = 0;
      notesPageEl.querySelectorAll('.note-section[data-sec-title]').forEach(function (el) {
        var hay = (el.getAttribute('data-sec-title') + ' ' + el.textContent).toLowerCase();
        var score = 0;
        cleanWords.forEach(function (w) { if (hay.indexOf(w) !== -1) score += 1; });
        if (score > bestScore) { bestScore = score; bestEl = el; }
      });
      if (bestEl) {
        var bIdx = Number(bestEl.getAttribute('data-sec-idx'));
        setSecOpen(bIdx, true);
        bestEl.classList.add('note-highlight');
        setActiveToc(bestEl.id);
        setTimeout(function () {
          bestEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }

  function openLessonQuizPage(num, skipHash) {
    var lesson = data.lessons.find(function (l) { return l.number === num; });
    if (!lesson) return;
    var content = getLessonContent(lesson);
    uiState.view = 'module';
    uiState.moduleId = lesson.moduleId;
    backdrop.classList.add('hidden');
    hideNotesPage();
    if (!skipHash) setHash('#/lesson/' + num + '/quiz');

    appShell.classList.add('hidden');
    quizPageEl.classList.remove('hidden');
    window.scrollTo(0, 0);
    applyTheme();

    window.QuizEngine.mountQuiz(quizPageEl, {
      sessionKey: 'lesson_' + lesson.number,
      title: 'Lesson ' + lesson.number + ': ' + lesson.topic,
      mode: 'lesson',
      lessonNumber: lesson.number,
      notVerifiedAgainstLecture: !!lesson.notVerifiedAgainstLecture,
      questions: content ? content.quiz : [],
      passPercent: 70,
      watchTargetAttr: watchTargetAttr(),
      onSyncThemeBtn: syncThemeButton,
      onToggleTheme: toggleTheme,
      getLessonMeta: function (ln) {
        return data.lessons.find(function (l) { return l.number === ln; }) || null;
      },
      isLessonDone: function () {
        return !!getRec(lesson.number).done;
      },
      onToggleDone: function () {
        toggleLessonDone(lesson.number);
      },
      onOpenNotes: function (ln, tag) {
        pendingHighlightTag = tag || '';
        openLessonNotesPage(ln, false, tag);
      },
      onExit: function () {
        showDashboardShell();
        setHash('#module-' + lesson.moduleId);
        renderAll();
      },
      onComplete: function (result) {
        if (result.attemptType !== 'official') return;
        var key = String(lesson.number);
        var rec = Object.assign({}, progress.lessons[key] || {});
        var entry = {
          score: result.score,
          total: result.total,
          percent: result.percent,
          passed: result.passed,
          date: todayISO(),
          durationSeconds: result.durationSeconds,
          topicResults: result.topicResults
        };
        rec.quizAttempts = (rec.quizAttempts || 0) + 1;
        rec.quizBest = typeof rec.quizBest === 'number' ? Math.max(rec.quizBest, result.percent) : result.percent;
        rec.lastQuiz = entry;
        rec.quizHistory = Array.isArray(rec.quizHistory) ? rec.quizHistory.slice(-9) : [];
        rec.quizHistory.push(entry);
        progress.lessons[key] = rec;
        saveProgress();
        renderSidebar();
        renderHero();
        renderLessonsList();
      }
    });
  }

  function openCapstoneExamPage(moduleId, skipHash) {
    var mod = data.modules.find(function (m) { return m.id === moduleId; });
    var cap = getCapstone(moduleId);
    if (!mod || !cap) return;
    uiState.view = 'module';
    uiState.moduleId = moduleId;
    backdrop.classList.add('hidden');
    hideNotesPage();
    if (!skipHash) setHash('#/module/' + moduleId + '/exam');

    appShell.classList.add('hidden');
    quizPageEl.classList.remove('hidden');
    window.scrollTo(0, 0);
    applyTheme();

    window.QuizEngine.mountQuiz(quizPageEl, {
      sessionKey: 'capstone_' + moduleId,
      title: /\(lessons/i.test(cap.title) ? cap.title : (cap.title + ' (Lessons ' + mod.lessonsRange + ')'),
      mode: 'capstone',
      moduleId: moduleId,
      questions: cap.questions || [],
      passPercent: cap.passPercent || 70,
      shuffle: true,
      watchTargetAttr: watchTargetAttr(),
      onSyncThemeBtn: syncThemeButton,
      onToggleTheme: toggleTheme,
      getLessonMeta: function (ln) {
        return data.lessons.find(function (l) { return l.number === ln; }) || null;
      },
      onOpenNotes: function (ln, tag) {
        pendingHighlightTag = tag || '';
        openLessonNotesPage(ln, false, tag);
      },
      onExit: function () {
        showDashboardShell();
        setHash('#module-' + moduleId);
        renderAll();
      },
      onComplete: function (result) {
        if (result.attemptType !== 'official') return;
        var key = String(moduleId);
        var prev = progress.capstones[key] || {};
        progress.capstones[key] = {
          attempts: (prev.attempts || 0) + 1,
          bestPercent: typeof prev.bestPercent === 'number' ? Math.max(prev.bestPercent, result.percent) : result.percent,
          passed: !!(prev.passed || result.passed),
          lastAt: todayISO(),
          lastAttempt: {
            score: result.score,
            total: result.total,
            percent: result.percent,
            passed: result.passed,
            date: todayISO(),
            durationSeconds: result.durationSeconds,
            topicResults: result.topicResults
          }
        };
        saveProgress();
        renderSidebar();
        renderHero();
        renderLessonsList();
      }
    });
  }

  function openGuideModal() {
    modalTitle.textContent = 'How to Study';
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
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeModal();
  });
  document.getElementById('searchInput').addEventListener('input', function (e) {
    uiState.search = e.target.value;
    renderLessonsList();
  });

  function syncFromHash() {
    lastSyncedHash = window.location.hash || '';
    var parsed = parseHashAction(lastSyncedHash);
    if (parsed) {
      uiState.view = parsed.view;
      uiState.moduleId = parsed.moduleId;
      if (parsed.redirectHash) {
        setHash(parsed.redirectHash, true);
      }
    }

    // Always apply theme on every route before rendering
    applyTheme();

    if (parsed && parsed.pageRoute) {
      if (parsed.pageRoute.type === 'notes') {
        openLessonNotesPage(parsed.pageRoute.num, true);
      } else if (parsed.pageRoute.type === 'quiz') {
        openLessonQuizPage(parsed.pageRoute.num, true);
      } else if (parsed.pageRoute.type === 'capstone') {
        openCapstoneExamPage(parsed.pageRoute.modId, true);
      }
      return;
    }

    showDashboardShell();
    renderAll();
    closeModal();
  }

  window.addEventListener('hashchange', function () {
    if ((window.location.hash || '') === lastSyncedHash) return;
    syncFromHash();
  });

  if (isMobileBrowser) {
    var playlistLink = document.querySelector('a[href*="youtube.com/playlist"]');
    if (playlistLink) {
      playlistLink.removeAttribute('target');
      playlistLink.removeAttribute('rel');
    }
  }

  applyTheme();
  syncFromHash();
})();
