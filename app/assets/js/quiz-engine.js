(function () {
  'use strict';

  var SESSION_STORAGE_KEY = 'lisan_quiz_session_v1';

  var ICON = {
    arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    flag: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>',
    flagFilled: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    cross: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    minus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
    refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path></svg>'
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMixedText(str) {
    var safe = esc(str);
    return safe.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g, function (match) {
      var isUrdu = /[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1\u06CC\u06D2\u06D3]/.test(match);
      if (isUrdu) {
        return '\u200E<span class="ur" lang="ur" dir="rtl">' + match + '</span>\u200E';
      }
      return '\u200E<span class="ar ar-inline" lang="ar" dir="rtl">' + match + '</span>\u200E';
    });
  }

  function shuffleCopy(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.round(sec || 0));
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    if (mins === 0) return rem + 's';
    if (mins < 60) return mins + 'm ' + String(rem).padStart(2, '0') + 's';
    var hrs = Math.floor(mins / 60);
    var rmins = mins % 60;
    return hrs + 'h ' + rmins + 'm';
  }

  function parseLessonFromTag(tag, fallbackLessonNum) {
    var m = String(tag || '').match(/\b(?:L|Lesson\s*)(\d{1,2})\b/i);
    if (m) return Number(m[1]);
    return fallbackLessonNum || null;
  }

  function readAllSessions() {
    try {
      var raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.version === 1 && parsed.sessions) {
        return parsed.sessions;
      }
    } catch (err) {
      // Ignore corrupt session storage
    }
    return {};
  }

  function writeAllSessions(sessions) {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
        version: 1,
        sessions: sessions
      }));
    } catch (err) {
      // Ignore quota errors
    }
  }

  function loadSession(sessionKey) {
    var sessions = readAllSessions();
    return sessions[sessionKey] || null;
  }

  function saveSession(sessionKey, sessionObj) {
    var sessions = readAllSessions();
    sessions[sessionKey] = sessionObj;
    writeAllSessions(sessions);
  }

  function clearSession(sessionKey) {
    var sessions = readAllSessions();
    if (sessions[sessionKey]) {
      delete sessions[sessionKey];
      writeAllSessions(sessions);
    }
  }

  function hasInProgressSession(sessionKey) {
    var s = loadSession(sessionKey);
    if (!s) return false;
    var ansCount = Object.keys(s.answers || {}).length;
    var flagCount = Object.keys(s.flags || {}).length;
    return ansCount > 0 || flagCount > 0;
  }

  var activeCleanup = null;

  function unmountQuiz() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  /**
   * Full-page exam-mode quiz runner (Lesson Quiz or Module Capstone Exam).
   * - No live score, no right/wrong colors, no visible timer during the quiz.
   * - Saves in-progress session (answers, flags, option order, startedAt) under lisan_quiz_session_v1.
   * - Only full ('official') attempts call config.onComplete(result).
   * - Partial / missed-only attempts run as 'practice' and NEVER mutate official progress.
   */
  function mountQuiz(targetEl, config) {
    unmountQuiz();

    var allQuestions = (config.questions || []).slice();
    var sessionKey = config.sessionKey || ('quiz_' + (config.mode || 'lesson'));
    var passMin = typeof config.passPercent === 'number' ? config.passPercent : 70;
    var byId = {};
    allQuestions.forEach(function (q, idx) {
      var qid = q.id || ('q_' + idx);
      byId[qid] = q;
    });

    if (!allQuestions.length) {
      targetEl.innerHTML =
        '<div class="quiz-topbar">' +
          '<div class="quiz-topbar-inner">' +
            '<button class="btn btn-secondary btn-sm" type="button" data-action="exit">' + ICON.arrowLeft + '<span>Exit</span></button>' +
            '<div class="quiz-topbar-title">' + esc(config.title || 'Quiz') + '</div>' +
            '<span></span>' +
          '</div>' +
        '</div>' +
        '<div class="quiz-shell"><div class="empty-state">No quiz questions available for this lesson yet.</div></div>';
      var eBtn = targetEl.querySelector('[data-action="exit"]');
      if (eBtn) eBtn.addEventListener('click', function () {
        if (typeof config.onExit === 'function') config.onExit(false);
      });
      return;
    }

    function buildFreshSession(subsetIds, attemptType) {
      var list = subsetIds
        ? subsetIds.map(function (id) { return byId[id]; }).filter(Boolean)
        : allQuestions.slice();
      var ordered = config.shuffle ? shuffleCopy(list) : list;
      var isFullOfficial = attemptType === 'official' && ordered.length === allQuestions.length;
      return {
        version: 1,
        sessionKey: sessionKey,
        mode: config.mode || 'lesson',
        attemptType: isFullOfficial ? 'official' : 'practice',
        startedAt: Date.now(),
        currentIndex: 0,
        items: ordered.map(function (q, idx) {
          var qid = q.id || ('q_' + idx);
          var nOpts = (q.options || []).length;
          var indices = [];
          for (var i = 0; i < nOpts; i++) indices.push(i);
          return {
            id: qid,
            order: shuffleCopy(indices)
          };
        }),
        answers: {},
        flags: {}
      };
    }

    function validateRestoredSession(s) {
      if (!s || !Array.isArray(s.items) || !s.items.length) return false;
      for (var i = 0; i < s.items.length; i++) {
        var it = s.items[i];
        var q = byId[it.id];
        if (!q || !Array.isArray(it.order) || it.order.length !== (q.options || []).length) {
          return false;
        }
      }
      return true;
    }

    var session = loadSession(sessionKey);
    if (!validateRestoredSession(session)) {
      session = buildFreshSession(null, 'official');
      saveSession(sessionKey, session);
    }

    var view = 'quiz'; // 'quiz' | 'results'
    var overlay = null; // null | 'submit-confirm' | 'exit-confirm' | 'restart-confirm'
    var lastResult = null;
    var reviewFilter = 'needs'; // 'needs' | 'all' | 'correct' | 'flagged'
    var expandedIdx = null; // question original index currently open in accordion (one at a time)
    var showAllFocus = false;
    var expandedExplain = {}; // map of question index -> true when "Read more" clicked

    function getHydratedItems() {
      return session.items.map(function (it) {
        var q = byId[it.id];
        return {
          id: it.id,
          tag: q.tag || 'General',
          prompt: q.prompt,
          arabic: q.arabic,
          arabicOptions: q.arabicOptions,
          explanation: q.explanation || '',
          options: it.order.map(function (origIdx) { return q.options[origIdx]; }),
          answer: it.order.indexOf(q.answer)
        };
      });
    }

    function getCounts() {
      var answered = 0;
      var flagged = 0;
      session.items.forEach(function (it) {
        if (typeof session.answers[it.id] === 'number') answered += 1;
        if (session.flags[it.id]) flagged += 1;
      });
      return {
        total: session.items.length,
        answered: answered,
        unanswered: session.items.length - answered,
        flagged: flagged
      };
    }

    function persist() {
      saveSession(sessionKey, session);
    }

    function requestExit() {
      if (view === 'results') {
        if (typeof config.onExit === 'function') config.onExit(false);
        return;
      }
      var counts = getCounts();
      if (counts.answered > 0 || counts.flagged > 0) {
        overlay = 'exit-confirm';
        render();
      } else {
        if (typeof config.onExit === 'function') config.onExit(false);
      }
    }

    function requestSubmit() {
      var counts = getCounts();
      if (counts.unanswered > 0) {
        overlay = 'submit-confirm';
        render();
      } else {
        finalizeQuiz();
      }
    }

    function finalizeQuiz() {
      overlay = null;
      var items = getHydratedItems();
      var elapsedSec = Math.max(1, Math.round((Date.now() - (session.startedAt || Date.now())) / 1000));
      var attemptType = session.attemptType === 'official' && items.length === allQuestions.length ? 'official' : 'practice';

      var correct = 0;
      var wrong = 0;
      var unanswered = 0;
      var flaggedCount = 0;
      var topicMap = {};
      var lessonMap = {};

      var records = items.map(function (item, idx) {
        var chosen = typeof session.answers[item.id] === 'number' ? session.answers[item.id] : null;
        var isFlagged = !!session.flags[item.id];
        if (isFlagged) flaggedCount += 1;
        var status = chosen === null ? 'unanswered' : (chosen === item.answer ? 'correct' : 'wrong');
        if (status === 'correct') correct += 1;
        else if (status === 'wrong') wrong += 1;
        else unanswered += 1;

        var lessonNum = config.mode === 'capstone'
          ? parseLessonFromTag(item.tag, config.lessonNumber)
          : (config.lessonNumber || null);

        var tKey = item.tag || 'General';
        if (!topicMap[tKey]) {
          topicMap[tKey] = { tag: tKey, lessonNum: lessonNum, total: 0, right: 0, missed: 0 };
        }
        topicMap[tKey].total += 1;
        if (status === 'correct') topicMap[tKey].right += 1;
        else topicMap[tKey].missed += 1;

        if (config.mode === 'capstone' && lessonNum) {
          if (!lessonMap[lessonNum]) {
            lessonMap[lessonNum] = { lessonNum: lessonNum, total: 0, right: 0, missed: 0, topics: {} };
          }
          lessonMap[lessonNum].total += 1;
          if (status === 'correct') lessonMap[lessonNum].right += 1;
          else lessonMap[lessonNum].missed += 1;
          if (!lessonMap[lessonNum].topics[tKey]) {
            lessonMap[lessonNum].topics[tKey] = { tag: tKey, total: 0, right: 0, missed: 0 };
          }
          lessonMap[lessonNum].topics[tKey].total += 1;
          if (status === 'correct') lessonMap[lessonNum].topics[tKey].right += 1;
          else lessonMap[lessonNum].topics[tKey].missed += 1;
        }

        return {
          index: idx,
          item: item,
          chosen: chosen,
          status: status,
          flagged: isFlagged,
          lessonNum: lessonNum
        };
      });

      var total = items.length;
      var percent = Math.round((correct / total) * 100);
      var passed = percent >= passMin;

      var topicResults = Object.keys(topicMap).map(function (k) {
        return topicMap[k];
      });
      var weakTopics = topicResults.filter(function (t) { return t.missed > 0; })
        .sort(function (a, b) {
          if (b.missed !== a.missed) return b.missed - a.missed;
          return (a.right / a.total) - (b.right / b.total);
        });

      var weakLessons = Object.keys(lessonMap).map(function (ln) {
        var entry = lessonMap[ln];
        var topicsArr = Object.keys(entry.topics).map(function (tk) { return entry.topics[tk]; })
          .filter(function (t) { return t.missed > 0; })
          .sort(function (a, b) { return b.missed - a.missed; });
        return {
          lessonNum: entry.lessonNum,
          total: entry.total,
          right: entry.right,
          missed: entry.missed,
          topics: topicsArr
        };
      }).filter(function (l) { return l.missed > 0; })
        .sort(function (a, b) {
          if (b.missed !== a.missed) return b.missed - a.missed;
          return a.lessonNum - b.lessonNum;
        });

      lastResult = {
        attemptType: attemptType,
        score: correct,
        wrong: wrong,
        unanswered: unanswered,
        flaggedCount: flaggedCount,
        total: total,
        percent: percent,
        passed: passed,
        durationSeconds: elapsedSec,
        records: records,
        topicResults: topicResults,
        weakTopics: weakTopics,
        weakLessons: weakLessons
      };

      // Clear saved session once submitted
      clearSession(sessionKey);

      // IMPORTANT: Only FULL official attempts save to progress / pass status / review schedule
      if (attemptType === 'official' && typeof config.onComplete === 'function') {
        config.onComplete({
          score: correct,
          total: total,
          percent: percent,
          passed: passed,
          durationSeconds: elapsedSec,
          attemptType: 'official',
          topicResults: topicResults
        });
      }

      view = 'results';
      reviewFilter = (wrong + unanswered) > 0 ? 'needs' : 'all';
      expandedIdx = null;
      showAllFocus = false;
      expandedExplain = {};
      render();
      window.scrollTo(0, 0);
    }

    function renderOverlay() {
      if (!overlay) return '';
      var counts = getCounts();
      if (overlay === 'submit-confirm') {
        return (
          '<div class="quiz-confirm-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="qcTitle">' +
            '<div class="quiz-confirm-card">' +
              '<h3 id="qcTitle">Submit with unanswered questions?</h3>' +
              '<p>You have <strong>' + counts.unanswered + ' unanswered</strong> question' + (counts.unanswered === 1 ? '' : 's') +
                (counts.flagged > 0 ? ' and <strong>' + counts.flagged + ' flagged</strong> for review' : '') +
                '. Unanswered questions count as missed.</p>' +
              '<div class="quiz-confirm-actions">' +
                '<button class="btn btn-secondary" type="button" data-ov="cancel">Keep Answering</button>' +
                '<button class="btn btn-primary" type="button" data-ov="submit-now">Submit Anyway</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
      if (overlay === 'exit-confirm') {
        return (
          '<div class="quiz-confirm-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="qcTitle">' +
            '<div class="quiz-confirm-card">' +
              '<h3 id="qcTitle">Leave this quiz?</h3>' +
              '<p>You have <strong>' + counts.answered + ' of ' + counts.total + '</strong> answered' +
                (counts.flagged > 0 ? ' and <strong>' + counts.flagged + ' flagged</strong>' : '') +
                '. Save to resume later, or discard this attempt.</p>' +
              '<div class="quiz-confirm-actions">' +
                '<button class="btn btn-secondary" type="button" data-ov="cancel">Stay</button>' +
                '<button class="btn btn-danger" type="button" data-ov="discard-exit">Discard &amp; Exit</button>' +
                '<button class="btn btn-primary" type="button" data-ov="save-exit">Save &amp; Exit</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
      if (overlay === 'restart-confirm') {
        return (
          '<div class="quiz-confirm-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="qcTitle">' +
            '<div class="quiz-confirm-card">' +
              '<h3 id="qcTitle">Restart this attempt?</h3>' +
              '<p>This clears your current answers and flags and reshuffles the options.</p>' +
              '<div class="quiz-confirm-actions">' +
                '<button class="btn btn-secondary" type="button" data-ov="cancel">Cancel</button>' +
                '<button class="btn btn-danger" type="button" data-ov="confirm-restart">Restart</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }
      return '';
    }

    function renderQuestionView() {
      var items = getHydratedItems();
      var idx = Math.max(0, Math.min(session.currentIndex, items.length - 1));
      session.currentIndex = idx;
      var item = items[idx];
      var chosen = typeof session.answers[item.id] === 'number' ? session.answers[item.id] : null;
      var isFlagged = !!session.flags[item.id];
      var counts = getCounts();
      var pct = Math.round((counts.answered / counts.total) * 100);
      var isPractice = session.attemptType !== 'official';

      var chipsHtml = items.map(function (it, i) {
        var cCls = 'q-chip';
        var ans = typeof session.answers[it.id] === 'number';
        var flg = !!session.flags[it.id];
        if (ans) cCls += ' answered';
        if (flg) cCls += ' flagged';
        if (i === idx) cCls += ' current';
        var stateLabel = (ans ? 'answered' : 'unanswered') + (flg ? ', flagged' : '') + (i === idx ? ', current' : '');
        return '<button type="button" class="' + cCls + '" data-jump="' + i + '" aria-label="Question ' + (i + 1) + ', ' + stateLabel + '">' + (i + 1) + '</button>';
      }).join('');

      var optionsHtml = item.options.map(function (opt, oIdx) {
        var isSel = chosen === oIdx;
        var optBody = item.arabicOptions
          ? '<span class="ar quiz-opt-ar" lang="ar" dir="rtl">' + esc(opt) + '</span>'
          : '<span class="quiz-opt-text">' + formatMixedText(opt) + '</span>';
        return (
          '<label class="quiz-radio-opt' + (isSel ? ' selected' : '') + '" data-opt-idx="' + oIdx + '">' +
            '<input type="radio" class="quiz-radio-input" name="quiz_q_' + esc(item.id) + '" value="' + oIdx + '"' + (isSel ? ' checked' : '') + ' />' +
            '<span class="quiz-radio-dot" aria-hidden="true"></span>' +
            '<span class="quiz-opt-num" aria-hidden="true">' + (oIdx + 1) + '</span>' +
            optBody +
          '</label>'
        );
      }).join('');

      var html =
        '<header class="quiz-topbar">' +
          '<div class="quiz-topbar-inner">' +
            '<div class="quiz-topbar-left">' +
              '<button class="btn btn-secondary btn-sm" type="button" data-action="exit">' + ICON.arrowLeft + '<span>Exit</span></button>' +
              '<div class="quiz-topbar-title-wrap">' +
                '<div class="quiz-topbar-title">' + esc(config.title || 'Quiz') + '</div>' +
                (isPractice ? '<span class="badge badge-gold">Practice · Missed Only</span>' : '') +
                (config.notVerifiedAgainstLecture ? '<span class="badge badge-gold">Not yet verified against the lecture</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="quiz-topbar-right">' +
              '<span class="quiz-answered-count">' + counts.answered + ' of ' + counts.total + ' answered</span>' +
              '<button class="icon-btn" type="button" data-action="theme" title="Toggle Dark Mode" aria-label="Toggle Dark Mode"></button>' +
              '<button class="btn btn-secondary btn-sm quiz-restart-btn" type="button" data-action="restart" title="Restart attempt">' + ICON.refresh + '<span class="hide-sm">Restart</span></button>' +
              '<button class="btn btn-primary btn-sm" type="button" data-action="submit">Submit</button>' +
            '</div>' +
          '</div>' +
          '<div class="quiz-top-progress"><div class="quiz-top-progress-fill" style="width:' + pct + '%"></div></div>' +
        '</header>' +

        '<main class="quiz-shell quiz-shell-test">' +
          (isPractice
            ? '<div class="quiz-practice-banner">Practice mode (partial retake). This attempt does <strong>not</strong> change your official score, pass status, or review schedule.</div>'
            : '') +

          '<nav class="quiz-nav-strip" aria-label="Question navigator">' +
            '<div class="quiz-nav-chips">' + chipsHtml + '</div>' +
            '<div class="quiz-nav-legend" aria-hidden="true">' +
              '<span><i class="lg-dot lg-ans"></i>Answered</span>' +
              '<span><i class="lg-dot lg-flg"></i>Flagged</span>' +
              '<span><i class="lg-dot lg-un"></i>Unanswered</span>' +
            '</div>' +
          '</nav>' +

          '<section class="quiz-card" aria-labelledby="quizPromptHeading">' +
            '<div class="quiz-card-top">' +
              '<span class="quiz-tag">' + esc(item.tag) + '</span>' +
              '<span class="quiz-q-counter">Q' + (idx + 1) + ' / ' + items.length + '</span>' +
            '</div>' +
            '<h2 id="quizPromptHeading" class="quiz-q">' + formatMixedText(item.prompt) + '</h2>' +
            (item.arabic ? '<div class="quiz-arabic ar" lang="ar" dir="rtl">' + esc(item.arabic) + '</div>' : '') +
          '</section>' +

          '<fieldset class="quiz-options-fieldset">' +
            '<legend class="sr-only">Choose one answer for question ' + (idx + 1) + '</legend>' +
            '<div class="quiz-options">' + optionsHtml + '</div>' +
          '</fieldset>' +

          '<div class="quiz-actions-bar">' +
            '<button type="button" class="btn btn-secondary btn-sm' + (isFlagged ? ' btn-flagged' : '') + '" data-action="flag" aria-pressed="' + (isFlagged ? 'true' : 'false') + '">' +
              (isFlagged ? ICON.flagFilled : ICON.flag) +
              '<span>' + (isFlagged ? 'Flagged' : 'Flag for review') + '</span>' +
            '</button>' +
            '<div class="quiz-nav-btns">' +
              '<button type="button" class="btn btn-secondary" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>' + ICON.arrowLeft + '<span>Previous</span></button>' +
              (idx + 1 < items.length
                ? '<button type="button" class="btn btn-primary" data-action="next"><span>Next</span>' + ICON.arrowRight + '</button>'
                : '<button type="button" class="btn btn-primary" data-action="submit"><span>Submit Quiz</span></button>') +
            '</div>' +
          '</div>' +
          '<div class="quiz-kbd-hint">Keys: <kbd>1</kbd>–<kbd>4</kbd> select &middot; <kbd>&larr;</kbd> <kbd>&rarr;</kbd> move &middot; <kbd>Enter</kbd> next</div>' +
        '</main>' +

        '<div class="quiz-mobile-bar">' +
          '<button type="button" class="btn btn-secondary" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>' + ICON.arrowLeft + '<span>Previous</span></button>' +
          (idx + 1 < items.length
            ? '<button type="button" class="btn btn-primary" data-action="next"><span>Next</span>' + ICON.arrowRight + '</button>'
            : '<button type="button" class="btn btn-primary" data-action="submit"><span>Submit</span></button>') +
        '</div>' +

        renderOverlay();

      targetEl.innerHTML = html;
      bindCommonHandlers();

      targetEl.querySelectorAll('.quiz-radio-input').forEach(function (inp) {
        inp.addEventListener('change', function () {
          var chosenIdx = Number(inp.value);
          session.answers[item.id] = chosenIdx;
          persist();
          // Update UI cleanly without losing focus or re-rendering feedback
          targetEl.querySelectorAll('.quiz-radio-opt').forEach(function (lbl) {
            var li = Number(lbl.getAttribute('data-opt-idx'));
            lbl.classList.toggle('selected', li === chosenIdx);
          });
          var curChip = targetEl.querySelector('.q-chip[data-jump="' + idx + '"]');
          if (curChip) curChip.classList.add('answered');
          var newCounts = getCounts();
          var cntEl = targetEl.querySelector('.quiz-answered-count');
          if (cntEl) cntEl.textContent = newCounts.answered + ' of ' + newCounts.total + ' answered';
          var fillEl = targetEl.querySelector('.quiz-top-progress-fill');
          if (fillEl) fillEl.style.width = Math.round((newCounts.answered / newCounts.total) * 100) + '%';
        });
      });

      targetEl.querySelectorAll('[data-jump]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          session.currentIndex = Number(chip.getAttribute('data-jump'));
          persist();
          render();
        });
      });

      var flagBtn = targetEl.querySelector('[data-action="flag"]');
      if (flagBtn) {
        flagBtn.addEventListener('click', function () {
          if (session.flags[item.id]) delete session.flags[item.id];
          else session.flags[item.id] = true;
          persist();
          render();
        });
      }

      targetEl.querySelectorAll('[data-action="prev"]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (session.currentIndex > 0) {
            session.currentIndex -= 1;
            persist();
            render();
          }
        });
      });

      targetEl.querySelectorAll('[data-action="next"]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (session.currentIndex + 1 < session.items.length) {
            session.currentIndex += 1;
            persist();
            render();
          } else {
            requestSubmit();
          }
        });
      });

      targetEl.querySelectorAll('[data-action="submit"]').forEach(function (b) {
        b.addEventListener('click', requestSubmit);
      });

      var rBtn = targetEl.querySelector('[data-action="restart"]');
      if (rBtn) {
        rBtn.addEventListener('click', function () {
          var c = getCounts();
          if (c.answered > 0 || c.flagged > 0) {
            overlay = 'restart-confirm';
            render();
          } else {
            session = buildFreshSession(null, 'official');
            persist();
            render();
          }
        });
      }
    }

    function renderResultsView() {
      var res = lastResult;
      var isPractice = res.attemptType !== 'official';
      var missedTotal = res.wrong + res.unanswered;
      var missedIds = res.records.filter(function (r) { return r.status !== 'correct'; }).map(function (r) { return r.item.id; });
      var isDone = typeof config.isLessonDone === 'function' ? !!config.isLessonDone() : false;
      var needCount = Math.ceil((passMin / 100) * res.total);
      var statusLine = res.passed
        ? 'Passed — met the ' + needCount + ' of ' + res.total + ' target.'
        : 'Not passed yet. Need ' + needCount + ' of ' + res.total + '.';

      var pctOk = res.total ? (res.score / res.total) * 100 : 0;
      var pctWrong = res.total ? (res.wrong / res.total) * 100 : 0;
      var pctSkip = res.total ? (res.unanswered / res.total) * 100 : 0;

      // Result chips in original question order
      var resChipsHtml = res.records.map(function (r) {
        var cls = 'r-chip ' + (r.status === 'correct' ? 'rc-ok' : (r.status === 'wrong' ? 'rc-wrong' : 'rc-skip'));
        var label = 'Q' + (r.index + 1) + ': ' + r.status + (r.flagged ? ', flagged' : '');
        return '<button type="button" class="' + cls + (r.flagged ? ' rc-flagged' : '') + '" data-jump-res="' + r.index + '" aria-label="' + esc(label) + '">' +
          (r.index + 1) +
        '</button>';
      }).join('');

      // Layer 2: Focus on these (max 3 shown, rest behind "Show N more")
      var focusHtml = '';
      if (missedTotal === 0) {
        focusHtml = '<section class="res-layer"><div class="res-focus-ok">' + ICON.check + '<span>Nothing to review — every question answered correctly.</span></div></section>';
      } else if (config.mode === 'capstone' && res.weakLessons.length) {
        var visibleLessons = showAllFocus ? res.weakLessons : res.weakLessons.slice(0, 3);
        var hiddenLessonsCount = res.weakLessons.length - visibleLessons.length;
        focusHtml += '<section class="res-layer">';
        focusHtml += '<h3 class="res-section-title">Focus on these</h3>';
        focusHtml += '<div class="res-focus-list">';
        visibleLessons.forEach(function (wl) {
          var meta = typeof config.getLessonMeta === 'function' ? config.getLessonMeta(wl.lessonNum) : null;
          var label = meta ? ('Lesson ' + wl.lessonNum + ': ' + meta.topic) : ('Lesson ' + wl.lessonNum);
          focusHtml += '<div class="res-focus-row">';
          focusHtml += '<div class="res-focus-info"><span class="res-focus-name">' + esc(label) + '</span><span class="res-focus-count">' + wl.missed + ' missed</span></div>';
          focusHtml += '<div class="res-focus-links">';
          focusHtml += '<button type="button" class="link-btn" data-open-notes="' + wl.lessonNum + '">Review notes</button>';
          if (meta && meta.url) {
            focusHtml += '<a class="link-btn" href="' + esc(meta.url) + '"' + (config.watchTargetAttr || '') + '>Rewatch</a>';
          }
          focusHtml += '</div></div>';
        });
        focusHtml += '</div>';
        if (hiddenLessonsCount > 0) {
          focusHtml += '<button type="button" class="res-show-more" data-focus-toggle="more">Show ' + hiddenLessonsCount + ' more</button>';
        } else if (res.weakLessons.length > 3 && showAllFocus) {
          focusHtml += '<button type="button" class="res-show-more" data-focus-toggle="less">Show less</button>';
        }
        focusHtml += '</section>';
      } else if (res.weakTopics.length) {
        var visibleTopics = showAllFocus ? res.weakTopics : res.weakTopics.slice(0, 3);
        var hiddenTopicsCount = res.weakTopics.length - visibleTopics.length;
        focusHtml += '<section class="res-layer">';
        focusHtml += '<h3 class="res-section-title">Focus on these</h3>';
        focusHtml += '<div class="res-focus-list">';
        visibleTopics.forEach(function (wt) {
          focusHtml += '<div class="res-focus-row">';
          focusHtml += '<div class="res-focus-info"><span class="res-focus-name">' + esc(wt.tag) + '</span>' +
            (wt.missed > 1 ? '<span class="res-focus-count">' + wt.missed + ' missed</span>' : '') +
            '</div>';
          focusHtml += '<div class="res-focus-links">';
          focusHtml += '<button type="button" class="link-btn" data-open-notes="' + (wt.lessonNum || config.lessonNumber || '') + '" data-notes-tag="' + esc(wt.tag) + '">Review notes</button>';
          focusHtml += '</div></div>';
        });
        focusHtml += '</div>';
        if (hiddenTopicsCount > 0) {
          focusHtml += '<button type="button" class="res-show-more" data-focus-toggle="more">Show ' + hiddenTopicsCount + ' more</button>';
        } else if (res.weakTopics.length > 3 && showAllFocus) {
          focusHtml += '<button type="button" class="res-show-more" data-focus-toggle="less">Show less</button>';
        }
        focusHtml += '</section>';
      }

      // Layer 3: Compact Accordion Review (one open at a time)
      var rankOrder = { wrong: 0, unanswered: 1, correct: 2 };
      var sortedRecords = res.records.slice().sort(function (a, b) {
        if (rankOrder[a.status] !== rankOrder[b.status]) return rankOrder[a.status] - rankOrder[b.status];
        return a.index - b.index;
      });

      var filteredRecords = sortedRecords.filter(function (r) {
        if (reviewFilter === 'needs') return r.status !== 'correct';
        if (reviewFilter === 'correct') return r.status === 'correct';
        if (reviewFilter === 'flagged') return r.flagged;
        return true;
      });

      var chevronDown = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

      var reviewRowsHtml = '';
      if (!filteredRecords.length) {
        reviewRowsHtml = '<div class="empty-state">No questions in this filter.</div>';
      } else {
        reviewRowsHtml = filteredRecords.map(function (r) {
          var isOpen = expandedIdx === r.index;
          var iconHtml = r.status === 'correct'
            ? '<span class="ri-icon ri-ok" aria-label="Correct">' + ICON.check + '</span>'
            : (r.status === 'wrong'
              ? '<span class="ri-icon ri-wrong" aria-label="Wrong">' + ICON.cross + '</span>'
              : '<span class="ri-icon ri-skip" aria-label="Unanswered">' + ICON.minus + '</span>');

          var bodyHtml = '';
          if (isOpen) {
            var youIcon = r.status === 'correct' ? ICON.check : (r.status === 'wrong' ? ICON.cross : ICON.minus);
            var youCls = r.status === 'correct' ? 'ra-ok' : (r.status === 'wrong' ? 'ra-wrong' : 'ra-skip');
            var youVal = r.chosen !== null
              ? (r.item.arabicOptions ? '<span class="ar" lang="ar" dir="rtl" style="font-size:20px">' + esc(r.item.options[r.chosen]) + '</span>' : formatMixedText(r.item.options[r.chosen]))
              : 'Skipped';
            var rightVal = r.item.arabicOptions
              ? '<span class="ar" lang="ar" dir="rtl" style="font-size:20px">' + esc(r.item.options[r.item.answer]) + '</span>'
              : formatMixedText(r.item.options[r.item.answer]);

            var rawExp = (r.item.explanation || '').trim();
            var isLongExp = rawExp.length > 150;
            var expFullOpen = !!expandedExplain[r.index];
            var expBlock = rawExp
              ? '<div class="ra-exp-text' + (isLongExp && !expFullOpen ? ' clamped' : '') + '">' + formatMixedText(rawExp) + '</div>' +
                (isLongExp ? '<button type="button" class="link-btn ra-read-more" data-exp-toggle="' + r.index + '">' + (expFullOpen ? 'Show less' : 'Read more') + '</button>' : '')
              : '<div class="ra-exp-text">No explanation yet — <button type="button" class="link-btn" data-open-notes="' + (r.lessonNum || config.lessonNumber || '') + '" data-notes-tag="' + esc(r.item.tag) + '">open lesson notes</button></div>';

            bodyHtml =
              '<div class="ra-body">' +
                '<div class="ra-prompt">' + formatMixedText(r.item.prompt) + '</div>' +
                (r.item.arabic ? '<div class="quiz-arabic ar" lang="ar" dir="rtl">' + esc(r.item.arabic) + '</div>' : '') +
                '<div class="ra-answers">' +
                  '<div class="ra-ans ' + youCls + '"><span class="ra-ans-ico">' + youIcon + '</span><span class="ra-ans-lbl">You:</span><span>' + youVal + '</span></div>' +
                  (r.status !== 'correct'
                    ? '<div class="ra-ans ra-ok"><span class="ra-ans-ico">' + ICON.check + '</span><span class="ra-ans-lbl">Correct:</span><span>' + rightVal + '</span></div>'
                    : '') +
                '</div>' +
                '<div class="ra-exp">' + expBlock + '</div>' +
                '<div class="ra-foot"><button type="button" class="link-btn" data-open-notes="' + (r.lessonNum || config.lessonNumber || '') + '" data-notes-tag="' + esc(r.item.tag) + '">Open in Notes</button><span class="ra-qid">' + esc(r.item.id) + '</span></div>' +
              '</div>';
          }

          return (
            '<div class="ra-item' + (isOpen ? ' open' : '') + (r.status === 'correct' ? ' is-correct' : '') + '" id="res-q-' + r.index + '">' +
              '<button type="button" class="ra-trigger" data-acc="' + r.index + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
                iconHtml +
                '<span class="ra-num">Q' + (r.index + 1) + '</span>' +
                '<span class="ra-q-clamp">' + formatMixedText(r.item.prompt) + '</span>' +
                (r.flagged ? '<span class="ra-flag" aria-label="Flagged">' + ICON.flagFilled + '</span>' : '') +
                '<span class="ra-tag">' + esc(r.item.tag) + '</span>' +
                '<span class="ra-chev" aria-hidden="true">' + chevronDown + '</span>' +
              '</button>' +
              bodyHtml +
            '</div>'
          );
        }).join('');
      }

      var primaryActionBtn = missedIds.length
        ? '<button type="button" class="btn btn-primary" data-res="retake-missed">Practice missed (' + missedIds.length + ')</button>'
        : '<button type="button" class="btn btn-primary" data-res="retake-all">Retake all</button>';

      var html =
        '<header class="quiz-topbar">' +
          '<div class="quiz-topbar-inner">' +
            '<div class="quiz-topbar-left">' +
              '<button class="btn btn-secondary btn-sm" type="button" data-action="exit">' + ICON.arrowLeft + '<span>Back</span></button>' +
              '<div class="quiz-topbar-title-wrap">' +
                '<div class="quiz-topbar-title">' + esc(config.title || 'Results') + '</div>' +
                (isPractice ? '<span class="badge badge-gold">Practice Only</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="quiz-topbar-right">' +
              '<span class="quiz-answered-count">' + res.score + ' / ' + res.total + ' (' + res.percent + '%)</span>' +
              '<button class="icon-btn" type="button" data-action="theme" title="Toggle Dark Mode" aria-label="Toggle Dark Mode"></button>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<main class="quiz-shell res-shell">' +
          (isPractice
            ? '<div class="quiz-practice-banner">Practice attempt complete — missed questions only. Official score, pass status, and review schedule were <strong>not</strong> changed.</div>'
            : '') +

          '<section class="res-hero">' +
            '<div class="res-hero-top">' +
              '<div class="res-score-line">' +
                '<span class="res-score-num">' + res.score + ' / ' + res.total + '</span>' +
                '<span class="res-score-pct">' + res.percent + '%</span>' +
              '</div>' +
              '<div class="res-status-row">' +
                '<span class="res-status-text">' + esc(statusLine) + '</span>' +
                '<span class="res-time">Time taken: ' + formatDuration(res.durationSeconds) + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="res-seg-wrap">' +
              '<div class="res-seg-bar" role="img" aria-label="' + res.score + ' correct, ' + res.wrong + ' wrong, ' + res.unanswered + ' unanswered">' +
                (pctOk > 0 ? '<div class="seg seg-ok" style="width:' + pctOk.toFixed(2) + '%"></div>' : '') +
                (pctWrong > 0 ? '<div class="seg seg-wrong" style="width:' + pctWrong.toFixed(2) + '%"></div>' : '') +
                (pctSkip > 0 ? '<div class="seg seg-skip" style="width:' + pctSkip.toFixed(2) + '%"></div>' : '') +
              '</div>' +
              '<div class="res-seg-legend">' +
                '<span><i class="lg-dot seg-ok"></i>Correct ' + res.score + '</span>' +
                '<span><i class="lg-dot seg-wrong"></i>Wrong ' + res.wrong + '</span>' +
                '<span><i class="lg-dot seg-skip"></i>Unanswered ' + res.unanswered + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="res-chips">' + resChipsHtml + '</div>' +

            '<div class="res-actions-desktop">' +
              primaryActionBtn +
              (missedIds.length ? '<button type="button" class="btn btn-secondary" data-res="retake-all">Retake all</button>' : '') +
              (config.mode === 'lesson' && typeof config.onToggleDone === 'function'
                ? '<button type="button" class="btn btn-secondary" data-res="toggle-done">' + (isDone ? 'Completed (Undo)' : 'Mark lesson completed') + '</button>'
                : '') +
              '<button type="button" class="btn btn-secondary" data-action="exit">Back to lessons</button>' +
            '</div>' +
          '</section>' +

          focusHtml +

          '<section class="res-layer">' +
            '<div class="quiz-review-head">' +
              '<h3 class="res-section-title">Review</h3>' +
              '<div class="quiz-filter-bar" role="tablist" aria-label="Filter review questions">' +
                '<button type="button" class="pill' + (reviewFilter === 'needs' ? ' active' : '') + '" data-filter="needs">Needs review (' + missedTotal + ')</button>' +
                '<button type="button" class="pill' + (reviewFilter === 'all' ? ' active' : '') + '" data-filter="all">All (' + res.total + ')</button>' +
                '<button type="button" class="pill' + (reviewFilter === 'correct' ? ' active' : '') + '" data-filter="correct">Correct (' + res.score + ')</button>' +
                (res.flaggedCount > 0 ? '<button type="button" class="pill' + (reviewFilter === 'flagged' ? ' active' : '') + '" data-filter="flagged">Flagged (' + res.flaggedCount + ')</button>' : '') +
              '</div>' +
            '</div>' +
            '<div class="ra-list">' + reviewRowsHtml + '</div>' +
          '</section>' +
        '</main>' +

        '<div class="res-mobile-bar">' +
          primaryActionBtn +
          '<button type="button" class="btn btn-secondary" data-action="exit">Lessons</button>' +
        '</div>';

      targetEl.innerHTML = html;
      bindCommonHandlers();

      targetEl.querySelectorAll('[data-jump-res]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qIdx = Number(b.getAttribute('data-jump-res'));
          var rec = res.records.find(function (r) { return r.index === qIdx; });
          if (!rec) return;
          // Make sure filter includes this question
          if (reviewFilter === 'needs' && rec.status === 'correct') reviewFilter = 'all';
          if (reviewFilter === 'correct' && rec.status !== 'correct') reviewFilter = 'all';
          if (reviewFilter === 'flagged' && !rec.flagged) reviewFilter = 'all';
          expandedIdx = qIdx;
          render();
          setTimeout(function () {
            var el = document.getElementById('res-q-' + qIdx);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 30);
        });
      });

      var focusToggle = targetEl.querySelector('[data-focus-toggle]');
      if (focusToggle) {
        focusToggle.addEventListener('click', function () {
          showAllFocus = focusToggle.getAttribute('data-focus-toggle') === 'more';
          render();
        });
      }

      targetEl.querySelectorAll('[data-acc]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qIdx = Number(b.getAttribute('data-acc'));
          expandedIdx = expandedIdx === qIdx ? null : qIdx;
          render();
        });
      });

      targetEl.querySelectorAll('[data-exp-toggle]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qIdx = Number(b.getAttribute('data-exp-toggle'));
          if (expandedExplain[qIdx]) delete expandedExplain[qIdx];
          else expandedExplain[qIdx] = true;
          render();
        });
      });

      targetEl.querySelectorAll('[data-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          reviewFilter = b.getAttribute('data-filter');
          expandedIdx = null;
          render();
        });
      });

      targetEl.querySelectorAll('[data-open-notes]').forEach(function (b) {
        b.addEventListener('click', function () {
          var lNum = Number(b.getAttribute('data-open-notes')) || config.lessonNumber;
          var tag = b.getAttribute('data-notes-tag') || '';
          if (typeof config.onOpenNotes === 'function' && lNum) {
            config.onOpenNotes(lNum, tag);
          }
        });
      });

      targetEl.querySelectorAll('[data-res="retake-missed"]').forEach(function (b) {
        b.addEventListener('click', function () {
          session = buildFreshSession(missedIds, 'practice');
          persist();
          lastResult = null;
          view = 'quiz';
          render();
          window.scrollTo(0, 0);
        });
      });

      targetEl.querySelectorAll('[data-res="retake-all"]').forEach(function (b) {
        b.addEventListener('click', function () {
          session = buildFreshSession(null, 'official');
          persist();
          lastResult = null;
          view = 'quiz';
          render();
          window.scrollTo(0, 0);
        });
      });

      targetEl.querySelectorAll('[data-res="toggle-done"]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (typeof config.onToggleDone === 'function') {
            config.onToggleDone();
            render();
          }
        });
      });
    }

    function bindCommonHandlers() {
      if (typeof config.onSyncThemeBtn === 'function') {
        targetEl.querySelectorAll('[data-action="theme"]').forEach(function (tb) {
          config.onSyncThemeBtn(tb);
          tb.addEventListener('click', function () {
            if (typeof config.onToggleTheme === 'function') config.onToggleTheme();
          });
        });
      }

      targetEl.querySelectorAll('[data-action="exit"]').forEach(function (b) {
        b.addEventListener('click', requestExit);
      });

      var cancelBtn = targetEl.querySelector('[data-ov="cancel"]');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', function () {
          overlay = null;
          render();
        });
      }

      var submitNowBtn = targetEl.querySelector('[data-ov="submit-now"]');
      if (submitNowBtn) {
        submitNowBtn.addEventListener('click', finalizeQuiz);
      }

      var saveExitBtn = targetEl.querySelector('[data-ov="save-exit"]');
      if (saveExitBtn) {
        saveExitBtn.addEventListener('click', function () {
          overlay = null;
          persist();
          if (typeof config.onExit === 'function') config.onExit(false);
        });
      }

      var discardExitBtn = targetEl.querySelector('[data-ov="discard-exit"]');
      if (discardExitBtn) {
        discardExitBtn.addEventListener('click', function () {
          overlay = null;
          clearSession(sessionKey);
          if (typeof config.onExit === 'function') config.onExit(true);
        });
      }

      var restartConfirmBtn = targetEl.querySelector('[data-ov="confirm-restart"]');
      if (restartConfirmBtn) {
        restartConfirmBtn.addEventListener('click', function () {
          overlay = null;
          session = buildFreshSession(null, 'official');
          persist();
          render();
        });
      }
    }

    function onKeyDown(e) {
      if (view !== 'quiz') return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'TEXTAREA' || (tag === 'INPUT' && e.target.type !== 'radio')) return;

      if (overlay) {
        if (e.key === 'Escape') {
          overlay = null;
          render();
        }
        return;
      }

      if (e.key >= '1' && e.key <= '4') {
        var oIdx = Number(e.key) - 1;
        var item = session.items[session.currentIndex];
        if (item && oIdx < item.order.length) {
          e.preventDefault();
          session.answers[item.id] = oIdx;
          persist();
          var targetRadio = targetEl.querySelector('.quiz-radio-input[value="' + oIdx + '"]');
          if (targetRadio) {
            targetRadio.checked = true;
            targetRadio.focus();
            targetEl.querySelectorAll('.quiz-radio-opt').forEach(function (lbl) {
              lbl.classList.toggle('selected', Number(lbl.getAttribute('data-opt-idx')) === oIdx);
            });
            var curChip = targetEl.querySelector('.q-chip[data-jump="' + session.currentIndex + '"]');
            if (curChip) curChip.classList.add('answered');
            var nc = getCounts();
            var cntEl = targetEl.querySelector('.quiz-answered-count');
            if (cntEl) cntEl.textContent = nc.answered + ' of ' + nc.total + ' answered';
            var fillEl = targetEl.querySelector('.quiz-top-progress-fill');
            if (fillEl) fillEl.style.width = Math.round((nc.answered / nc.total) * 100) + '%';
          }
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (session.currentIndex > 0) {
          session.currentIndex -= 1;
          persist();
          render();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (session.currentIndex + 1 < session.items.length) {
          session.currentIndex += 1;
          persist();
          render();
        }
      } else if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        if (session.currentIndex + 1 < session.items.length) {
          session.currentIndex += 1;
          persist();
          render();
        } else {
          requestSubmit();
        }
      }
    }

    function render() {
      if (view === 'results') renderResultsView();
      else renderQuestionView();
    }

    document.addEventListener('keydown', onKeyDown);
    activeCleanup = function () {
      document.removeEventListener('keydown', onKeyDown);
    };

    render();
  }

  /**
   * Optional interactive 28-letter 4x7 explorer for Lesson 1 Notes ("Practice" section).
   */
  function mountAlphabetExplorer(targetEl) {
    var letters = [
      ['ا', 'Alif', 'A'], ['ب', 'Baa', 'B'], ['ت', 'Taa', 'T'], ['ث', 'Thaa', 'Th'],
      ['ج', 'Jeem', 'J'], ['ح', 'Haa', 'H (halaq)'], ['خ', 'Khaa', 'Kh'],
      ['د', 'Daal', 'D'], ['ذ', 'Dhaal', 'Dh'], ['ر', 'Raa', 'R'], ['ز', 'Zaa', 'Z'],
      ['س', 'Seen', 'S'], ['ش', 'Sheen', 'Sh'], ['ص', 'Saad', 'S (heavy)'],
      ['ض', 'Daad', 'D (heavy)'], ['ط', 'Taa', 'T (heavy)'], ['ظ', 'Dhaa', 'Z (heavy)'],
      ['ع', 'Ayn', 'Ayn (halaq)'], ['غ', 'Ghayn', 'Gh'], ['ف', 'Faa', 'F'], ['ق', 'Qaaf', 'Q'],
      ['ك', 'Kaaf', 'K'], ['ل', 'Laam', 'L'], ['م', 'Meem', 'M'], ['ن', 'Noon', 'N'],
      ['و', 'Waaw', 'W'], ['ه', 'Haa', 'H'], ['ي', 'Yaa', 'Y']
    ];
    var selected = 0;

    function render() {
      var cur = letters[selected];
      var html = '<div class="note-section">';
      html += '<h4>Practice: 28-Letter Grid (4×7 Abjad Order)</h4>';
      html += '<div class="alpha-grid">';
      letters.forEach(function (l, i) {
        html += '<button type="button" class="alpha-tile' + (i === selected ? ' selected' : '') + '" data-i="' + i + '">';
        html += '<span class="ar" lang="ar" dir="rtl">' + l[0] + '</span>';
        html += '<small>' + l[1] + '</small>';
        html += '</button>';
      });
      html += '</div>';
      html += '<div class="quiz-prompt-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">';
      html += '<div><strong>' + esc(cur[1]) + '</strong> &middot; Sound hint: ' + esc(cur[2]) + '</div>';
      html += '<div class="ar" lang="ar" dir="rtl" style="font-size:2.4rem;color:var(--accent-text)">' + cur[0] + '</div>';
      html += '</div></div>';
      targetEl.innerHTML = html;

      targetEl.querySelectorAll('.alpha-tile').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selected = Number(btn.getAttribute('data-i'));
          render();
        });
      });
    }
    render();
  }

  window.QuizEngine = {
    mountQuiz: mountQuiz,
    unmountQuiz: unmountQuiz,
    mountAlphabetExplorer: mountAlphabetExplorer,
    formatMixedText: formatMixedText,
    loadSession: loadSession,
    clearSession: clearSession,
    hasInProgressSession: hasInProgressSession,
    SESSION_STORAGE_KEY: SESSION_STORAGE_KEY
  };
})();
