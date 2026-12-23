(function () {
  'use strict';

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

  /**
   * Renders an interactive quiz (Lesson Quiz or Module Capstone Exam) inside targetEl.
   * config: { title, mode: 'lesson'|'capstone', questions, passPercent, onComplete(result) }
   */
  function mountQuiz(targetEl, config) {
    var questions = config.questions || [];
    if (!questions.length) {
      targetEl.innerHTML =
        '<div class="empty-state">Quiz questions for this lesson will be added once its transcript is processed.</div>';
      return;
    }

    var state = {
      items: (config.shuffle ? shuffleCopy(questions) : questions.slice()).map(function (q) {
        var order = shuffleCopy([0, 1, 2, 3].slice(0, (q.options || []).length));
        return {
          id: q.id,
          tag: q.tag,
          prompt: q.prompt,
          arabic: q.arabic,
          arabicOptions: q.arabicOptions,
          explanation: q.explanation,
          options: order.map(function (i) { return q.options[i]; }),
          answer: order.indexOf(q.answer)
        };
      }),
      index: 0,
      selected: null,
      score: 0,
      answers: []
    };

    function renderQuestion() {
      var item = state.items[state.index];
      var pct = Math.round((state.index / state.items.length) * 100);
      var answered = state.selected !== null;

      var html = '<div class="quiz-box">';
      html += '<div class="quiz-progress-row">';
      html += '<span>Question ' + (state.index + 1) + ' of ' + state.items.length + '</span>';
      html += '<span>Score: <strong>' + state.score + ' / ' + state.answers.length + '</strong></span>';
      html += '</div>';
      html += '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>';

      html += '<div class="quiz-prompt-card">';
      if (item.tag) {
        html += '<div class="quiz-tag">' + esc(item.tag) + '</div>';
      }
      html += '<div class="quiz-q">' + formatMixedText(item.prompt) + '</div>';
      if (item.arabic) {
        html += '<div class="quiz-arabic ar" lang="ar" dir="rtl">' + esc(item.arabic) + '</div>';
      }
      html += '</div>';

      html += '<div class="quiz-options">';
      item.options.forEach(function (opt, idx) {
        var cls = 'quiz-opt';
        var marker = '';
        if (answered) {
          if (idx === item.answer) {
            cls += ' correct';
            marker = '<span>✓</span>';
          } else if (idx === state.selected) {
            cls += ' wrong';
            marker = '<span>✕</span>';
          }
        }
        var optHtml = item.arabicOptions
          ? '<span class="ar" lang="ar" dir="rtl" style="font-size:20px">' + esc(opt) + '</span>'
          : '<span>' + formatMixedText(opt) + '</span>';
        html +=
          '<button class="' + cls + '" type="button" data-idx="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
          optHtml + marker +
          '</button>';
      });
      html += '</div>';

      if (answered) {
        var isRight = state.selected === item.answer;
        html += '<div class="quiz-feedback ' + (isRight ? 'ok' : 'err') + '">';
        html += '<strong>' + (isRight ? 'Sahi Jawab! ' : 'Ghalat Jawab — ') + '</strong>';
        html += formatMixedText(item.explanation || '');
        html += '</div>';
        html += '<div style="display:flex;justify-content:flex-end">';
        html += '<button class="btn btn-primary" type="button" data-action="next">';
        html += state.index + 1 < state.items.length ? 'Next Question →' : 'See Final Result →';
        html += '</button></div>';
      }

      html += '</div>';
      targetEl.innerHTML = html;

      targetEl.querySelectorAll('.quiz-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.selected !== null) return;
          var chosen = Number(btn.getAttribute('data-idx'));
          state.selected = chosen;
          var ok = chosen === item.answer;
          if (ok) state.score += 1;
          state.answers.push({ item: item, chosen: chosen, ok: ok });
          renderQuestion();
        });
      });

      var nextBtn = targetEl.querySelector('[data-action="next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (state.index + 1 < state.items.length) {
            state.index += 1;
            state.selected = null;
            renderQuestion();
          } else {
            renderSummary();
          }
        });
      }
    }

    function buildTagBreakdown() {
      var map = {};
      state.answers.forEach(function (a) {
        var key = a.item.tag || 'General';
        if (!map[key]) map[key] = { total: 0, right: 0 };
        map[key].total += 1;
        if (a.ok) map[key].right += 1;
      });
      return Object.keys(map).map(function (k) {
        return { tag: k, right: map[k].right, total: map[k].total };
      });
    }

    function renderSummary() {
      var total = state.items.length;
      var percent = Math.round((state.score / total) * 100);
      var passMin = config.passPercent || 70;
      var passed = percent >= passMin;

      if (typeof config.onComplete === 'function') {
        config.onComplete({
          score: state.score,
          total: total,
          percent: percent,
          passed: passed
        });
      }

      var html = '<div class="quiz-box">';
      html += '<div class="quiz-prompt-card" style="text-align:center">';
      html += '<div class="quiz-tag">' + (config.mode === 'capstone' ? 'Module Capstone Result' : 'Lesson Quiz Result') + '</div>';
      html += '<div style="font-size:2rem;font-weight:800;color:var(--primary);margin-top:6px">' + state.score + ' / ' + total + ' (' + percent + '%)</div>';
      html += '<p style="margin:6px 0 0;color:var(--muted)">';
      html += passed
        ? 'Shabash! Aapne ' + passMin + '%+ target hasil kar liya — concept clear hai.'
        : 'Pass hone ke liye kam az kam ' + passMin + '% chahiye. Notes ek baar revise karke dobara try karein.';
      html += '</p></div>';

      if (config.mode === 'capstone') {
        var breakdown = buildTagBreakdown();
        html += '<div class="note-section"><h4>Topic-Wise Accuracy Breakdown</h4>';
        html += '<table class="cheat-table"><thead><tr><th>Topic</th><th>Score</th></tr></thead><tbody>';
        breakdown.forEach(function (row) {
          html += '<tr><td>' + esc(row.tag) + '</td><td><strong>' + row.right + ' / ' + row.total + '</strong></td></tr>';
        });
        html += '</tbody></table></div>';
      }

      var wrongOnes = state.answers.filter(function (a) { return !a.ok; });
      if (wrongOnes.length) {
        html += '<div class="note-section"><h4>Mistakes Review (' + wrongOnes.length + ')</h4>';
        wrongOnes.forEach(function (w) {
          html += '<div class="quiz-feedback err" style="margin-bottom:8px">';
          html += '<div><strong>Sawal:</strong> ' + formatMixedText(w.item.prompt) + '</div>';
          html += '<div><strong>Sahi Jawab:</strong> ' + formatMixedText(w.item.options[w.item.answer]) + '</div>';
          if (w.item.explanation) {
            html += '<div style="margin-top:3px">' + formatMixedText(w.item.explanation) + '</div>';
          }
          html += '</div>';
        });
        html += '</div>';
      }

      html += '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">';
      if (wrongOnes.length) {
        html += '<button class="btn btn-outline" type="button" data-action="retry-wrong">Retry Missed Only (' + wrongOnes.length + ')</button>';
      }
      html += '<button class="btn btn-primary" type="button" data-action="retry-all">Retake Full Quiz</button>';
      html += '</div></div>';

      targetEl.innerHTML = html;

      var retryWrongBtn = targetEl.querySelector('[data-action="retry-wrong"]');
      if (retryWrongBtn) {
        retryWrongBtn.addEventListener('click', function () {
          state.items = wrongOnes.map(function (w) { return w.item; });
          state.index = 0;
          state.selected = null;
          state.score = 0;
          state.answers = [];
          renderQuestion();
        });
      }

      targetEl.querySelector('[data-action="retry-all"]').addEventListener('click', function () {
        state.items = config.shuffle ? shuffleCopy(questions) : questions.slice();
        state.index = 0;
        state.selected = null;
        state.score = 0;
        state.answers = [];
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /**
   * Optional interactive 28-letter 4x7 explorer + Ay->Aa drill for Lesson 1.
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
      html += '<h4>28-Letter Grid (4x7 Abjad Order — Click Any Letter)</h4>';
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
      html += '<div class="ar" lang="ar" dir="rtl" style="font-size:2.4rem;color:var(--primary)">' + cur[0] + '</div>';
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
    mountAlphabetExplorer: mountAlphabetExplorer,
    formatMixedText: formatMixedText
  };
})();
