// Shared reader for Stories 2-39 — vanilla JS
// One reader for all 37 stories, modelled on Story 1 (story1.js):
//   * title page shows Younger Kids / Older Kids every time (saved choice
//     only marks the previously chosen button)
//   * one paragraph per page, Prev/Next + progress dots + keyboard arrows
//   * NO swipe page-turn (owner: kids drag pictures, never turn pages)
//   * NO auto quiz popup (owner, 2026-11-10): quiz opens only from the
//     floating ❓ Quiz button; floating stars stay visible in fullscreen
//   * narration audio: NOT YET for stories 2-39 (audio phase comes after
//     the stories, owner 2026-11-10), so there is no Hear button here.
// Data: stories-data.js (STORIES_DATA), generated from Mu's polished
// texts + the 3 quiz questions per story from app.js. Do NOT hand-edit
// the data file — re-run tools/build-stories-data.py after Mu updates.
// All relative URLs resolve against THIS page (story/story.html), so
// asset paths use ../assets/... (never ../../).

(function () {
  'use strict';

  // ---------- story selection ----------
  var params = new URLSearchParams(window.location.search);
  var storyId = parseInt(params.get('id'), 10);
  if (storyId === 1) { window.location.replace('story1.html'); return; }
  if (!STORIES_DATA || !STORIES_DATA[storyId]) {
    window.location.replace('../biblestory.php'); return;
  }
  var STORY = STORIES_DATA[storyId];
  // Total stories = stories-data entries (2..N) + Story 1 (its own reader).
  var TOTAL_STORIES = Object.keys(STORIES_DATA).length + 1;
  var MAX_STORY_ID = Math.max.apply(null, Object.keys(STORIES_DATA).map(Number));

  // ---------- state ----------
  var LS_VERSION_KEY = 'biblekids.storyVersion'; // shared with Story 1
  var LS_TEXT_KEY = 'biblekids.storyTextOn';
  var LS_QUIZ_KEY = 'biblekids.quizstars.' + storyId; // JSON: {answered:[i], stars:n}
  var state = {
    version: localStorage.getItem(LS_VERSION_KEY) || 'young',
    textOn: localStorage.getItem(LS_TEXT_KEY) !== 'off',
    currentPage: 0, // 0 = title, 1..N = paragraphs, N+1 = end
    quiz: loadQuizState(),
    isTransitioning: false
  };

  function loadQuizState() {
    try {
      var s = JSON.parse(localStorage.getItem(LS_QUIZ_KEY) || '{}');
      return { answered: new Set(s.answered || []), stars: s.stars || 0 };
    } catch (e) { return { answered: new Set(), stars: 0 }; }
  }
  function saveQuizState() {
    localStorage.setItem(LS_QUIZ_KEY, JSON.stringify({
      answered: Array.from(state.quiz.answered), stars: state.quiz.stars
    }));
  }
  function totalQuizStars() {
    var total = 0;
    for (var n = 2; n <= MAX_STORY_ID; n++) {
      try {
        var s = JSON.parse(localStorage.getItem('biblekids.quizstars.' + n) || '{}');
        total += s.stars || 0;
      } catch (e) { /* ignore corrupt entry */ }
    }
    return total;
  }

  function pages() { return state.version === 'old' ? STORY.el : STORY.kg; }
  function pageCount() { return pages().length + 2; } // title + paragraphs + end

  // ---------- DOM ----------
  var els = {};
  function cacheEls() {
    els.stage = document.getElementById('stage');
    els.stageBg = els.stage.querySelector('.stage-bg');
    els.textPanel = document.getElementById('text-panel');
    els.sceneText = document.getElementById('scene-text');
    els.prevBtn = document.getElementById('prev-btn');
    els.nextBtn = document.getElementById('next-btn');
    els.progress = document.getElementById('progress');
    els.quizBtn = document.getElementById('quiz-btn');
    els.quizStars = document.getElementById('quiz-stars');
    els.collectStars = document.getElementById('collect-stars');
    els.textToggleBtn = document.getElementById('text-toggle-btn');
    els.triviaModal = document.getElementById('trivia-modal');
    els.triviaTitle = document.getElementById('trivia-title');
    els.triviaBody = document.getElementById('trivia-body');
    els.headerTitle = document.getElementById('header-title');
    els.fullscreenBtn = document.getElementById('fullscreen-btn');
    els.fullscreenExitBtn = document.getElementById('fullscreen-exit-btn');
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function splitSentences(paragraph) {
    // One span per sentence, like Story 1 (narration highlight hooks later).
    return paragraph.split(/(?<=[.!?])\s+/).filter(Boolean);
  }

  // ---------- version ----------
  function setVersion(v) {
    state.version = v;
    localStorage.setItem(LS_VERSION_KEY, v);
  }

  // ---------- stars ----------
  function updateStarDisplay() {
    els.quizStars.textContent = '⭐ ' + state.quiz.stars + ' / ' + STORY.quiz.length;
    els.collectStars.textContent = '⭐ ' + totalQuizStars();
  }

  // ---------- progress ----------
  function renderProgress() {
    els.progress.innerHTML = '';
    for (var i = 0; i < pageCount(); i++) {
      var dot = document.createElement('span');
      dot.className = 'progress-dot' + (i === state.currentPage ? ' active' : '');
      dot.addEventListener('click', (function (idx) {
        return function () { goToPage(idx); };
      })(i));
      els.progress.appendChild(dot);
    }
  }

  // ---------- page rendering ----------
  function renderPage(pageIdx) {
    // Cover art is the stage backdrop on every page (stories 2-39 have
    // no per-scene illustrations yet — scene art is the next phase).
    els.stageBg.style.backgroundImage = "url('" + STORY.cover + "')";
    els.headerTitle.textContent = STORY.title;
    document.title = STORY.title + ' - Bible Stories for Kids';
    els.sceneText.innerHTML = '';

    if (pageIdx === 0) {
      // TITLE page: version choice every time; saved choice only marked.
      els.textPanel.classList.add('panel-card');
      els.textPanel.classList.remove('subtitle-mode');
      var prevId = storyId > 2 ? storyId - 1 : null;
      var nextId = storyId < MAX_STORY_ID ? storyId + 1 : null;
      els.sceneText.innerHTML =
        '<h1 class="sentence">' + esc(STORY.title) + '</h1>' +
        '<p>' + esc(STORY.reference) + ' · Story ' + storyId + ' of ' + TOTAL_STORIES + '</p>' +
        '<p class="version-prompt">Choose your version</p>' +
        '<div class="version-choice">' +
          '<button id="version-young-btn" class="version-btn' + (state.version === 'young' ? ' selected' : '') + '">' +
            '<span class="version-btn-title">🧒 Younger Kids</span>' +
            '<span class="version-btn-sub">Ages 4–7 · Short and simple</span></button>' +
          '<button id="version-old-btn" class="version-btn' + (state.version === 'old' ? ' selected' : '') + '">' +
            '<span class="version-btn-title">🧑 Older Kids</span>' +
            '<span class="version-btn-sub">Ages 8–12 · More detail</span></button>' +
        '</div>' +
        '<p class="audio-note">🎧 Narration audio coming soon — for now, read together!</p>' +
        '<p class="story-nav-links">' +
          (prevId ? '<a href="story.html?id=' + prevId + '">← Previous story</a>' : '') +
          (prevId && nextId ? ' · ' : '') +
          (nextId ? '<a href="story.html?id=' + nextId + '">Next story →</a>' : '') +
        '</p>';
      document.getElementById('version-young-btn').addEventListener('click', function () {
        setVersion('young'); goToPage(1);
      });
      document.getElementById('version-old-btn').addEventListener('click', function () {
        setVersion('old'); goToPage(1);
      });
    } else if (pageIdx === pageCount() - 1) {
      // END page
      els.textPanel.classList.add('panel-card');
      els.textPanel.classList.remove('subtitle-mode');
      els.sceneText.innerHTML =
        '<h1>The End</h1><p>You finished ' + esc(STORY.title) + '!</p>' +
        '<div class="end-buttons">' +
          '<button id="play-again-btn" class="btn-primary">Play Again</button>' +
          '<button id="quiz-again-btn" class="btn-secondary">Take the Quiz</button>' +
          '<button id="back-stories-btn" class="btn-secondary">Back to Stories</button>' +
        '</div>';
      document.getElementById('play-again-btn').addEventListener('click', function () { goToPage(0); });
      document.getElementById('quiz-again-btn').addEventListener('click', openQuiz);
      document.getElementById('back-stories-btn').addEventListener('click', function () {
        window.location.href = '../biblestory.php';
      });
    } else {
      // STORY page: one paragraph, split into sentence spans.
      els.textPanel.classList.add('subtitle-mode');
      els.textPanel.classList.remove('panel-card');
      splitSentences(pages()[pageIdx - 1]).forEach(function (s, i) {
        var span = document.createElement('span');
        span.className = 'sentence';
        span.dataset.i = i;
        span.textContent = s;
        els.sceneText.appendChild(span);
        els.sceneText.appendChild(document.createTextNode(' '));
      });
    }

    els.prevBtn.disabled = pageIdx === 0;
    els.nextBtn.disabled = pageIdx === pageCount() - 1;
    renderProgress();
    applyTextVisibility();
  }

  function showPage(pageIdx) {
    if (state.isTransitioning || pageIdx === state.currentPage) return;
    if (pageIdx < 0 || pageIdx >= pageCount()) return;
    state.isTransitioning = true;
    els.textPanel.classList.add('transitioning');
    els.stage.classList.add('fading');
    setTimeout(function () {
      state.currentPage = pageIdx;
      renderPage(pageIdx);
      els.stage.classList.remove('fading');
      els.textPanel.classList.remove('transitioning');
      state.isTransitioning = false;
    }, 400);
  }
  function goToPage(pageIdx) { showPage(pageIdx); }
  function goPrev() { if (state.currentPage > 0) showPage(state.currentPage - 1); }
  function goNext() { if (state.currentPage < pageCount() - 1) showPage(state.currentPage + 1); }

  // ---------- text toggle ----------
  function applyTextVisibility() {
    els.textPanel.classList.toggle('hidden', !state.textOn);
    els.textToggleBtn.setAttribute('aria-pressed', String(state.textOn));
    els.textToggleBtn.classList.toggle('off', !state.textOn);
  }

  // ---------- quiz (opens ONLY from the floating Quiz button) ----------
  function openQuiz() {
    var next = -1;
    for (var i = 0; i < STORY.quiz.length; i++) {
      if (!state.quiz.answered.has(i)) { next = i; break; }
    }
    if (next === -1) next = 0; // all answered: replay the first
    showQuiz(next);
  }
  function showQuiz(qi) {
    var q = STORY.quiz[qi];
    if (!q) return;
    els.triviaTitle.textContent = q.q;
    els.triviaBody.innerHTML = '';
    var row = document.createElement('div');
    row.className = 'trivia-options-row';
    q.options.forEach(function (label, oi) {
      var btn = document.createElement('button');
      btn.className = 'trivia-option';
      btn.textContent = label;
      btn.addEventListener('click', function () { handleQuizAnswer(qi, oi, btn); });
      row.appendChild(btn);
    });
    els.triviaBody.appendChild(row);
    els.triviaModal.hidden = false;
    els.triviaModal.classList.add('open');
  }
  function handleQuizAnswer(qi, oi, btn) {
    var q = STORY.quiz[qi];
    var isCorrect = oi === q.answer;
    if (isCorrect) {
      btn.classList.add('correct');
      if (!state.quiz.answered.has(qi)) {
        state.quiz.answered.add(qi);
        state.quiz.stars++;
        saveQuizState();
        updateStarDisplay();
      }
    } else {
      btn.classList.add('wrong');
    }
    els.triviaBody.querySelectorAll('.trivia-option').forEach(function (b, bi) {
      b.disabled = true;
      if (bi === q.answer) b.classList.add('correct');
    });
    if (!state.quiz.answered.has(qi)) state.quiz.answered.add(qi);
    saveQuizState();
    var msg = document.createElement('div');
    msg.className = 'trivia-feedback';
    msg.textContent = isCorrect ? 'Correct! ⭐' : 'Good try! The answer is shown in green.';
    els.triviaBody.appendChild(msg);
    setTimeout(closeQuiz, isCorrect ? 1000 : 1800);
  }
  function closeQuiz() {
    els.triviaModal.classList.remove('open');
    els.triviaModal.hidden = true;
  }

  // ---------- fullscreen ----------
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }

  // ---------- init ----------
  function init() {
    cacheEls();
    updateStarDisplay();
    renderPage(0);
    els.prevBtn.addEventListener('click', goPrev);
    els.nextBtn.addEventListener('click', goNext);
    els.quizBtn.addEventListener('click', openQuiz);
    els.textToggleBtn.addEventListener('click', function () {
      state.textOn = !state.textOn;
      localStorage.setItem(LS_TEXT_KEY, state.textOn ? 'on' : 'off');
      applyTextVisibility();
    });
    els.triviaModal.addEventListener('click', function (e) {
      if (e.target === els.triviaModal) closeQuiz();
    });
    els.fullscreenBtn.addEventListener('click', toggleFullscreen);
    els.fullscreenExitBtn.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'Escape' && !els.triviaModal.hidden) closeQuiz();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
