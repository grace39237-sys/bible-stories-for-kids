// Shared reader for Stories 2-39 — vanilla JS
// One reader for all 38 stories, modelled on Story 1 (story1.js):
//   * title page shows Younger Kids / Older Kids every time (saved choice
//     only marks the previously chosen button)
//   * one paragraph per page, Prev/Next + progress dots + keyboard arrows
//   * NO swipe page-turn (owner: kids drag pictures, never turn pages)
//   * NO auto quiz popup (owner, 2026-11-10): quiz opens only from the
//     floating ❓ Quiz button; floating stars stay visible in fullscreen
//   * narration audio: one paragraph clip per page per version
//     (assets/audio/story{N}/s{N}-p{page}-{kg|el}.mp3). The 🔊 Hear
//     button shows on story pages only when that clip exists — it is
//     probed once per story+version (Audio element) and hidden if the
//     file 404s, so the button stays invisible until the audio lands.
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

  // ---------- state ----------
  var LS_VERSION_KEY = 'biblekids.storyVersion'; // shared with Story 1
  var LS_TEXT_KEY = 'biblekids.storyTextOn';
  var LS_AUDIO_KEY = 'biblekids.storyAudioOn'; // shared across stories 2-39
  var LS_QUIZ_KEY = 'biblekids.quizstars.' + storyId; // JSON: {answered:[i], stars:n}
  var state = {
    version: localStorage.getItem(LS_VERSION_KEY) || 'young',
    textOn: localStorage.getItem(LS_TEXT_KEY) !== 'off',
    audioOn: localStorage.getItem(LS_AUDIO_KEY) !== 'off',
    currentPage: 0, // 0 = title, 1..N = paragraphs, N+1 = end
    quiz: loadQuizState(),
    isTransitioning: false,
    narrationPlaying: false,
    narrationAudio: null,
    audioAvailable: null, // null = not probed yet for this story+version
    sentenceIdx: 0 // subtitle: which sentence of the current paragraph is shown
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
    for (var n = 2; n <= 39; n++) {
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
    els.hearBtn = document.getElementById('hear-btn');
    els.audioToggleBtn = document.getElementById('audio-toggle-btn');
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
    // Also split after a closing quote/paren following the punctuation
    // (e.g. '...from one tree." Adam...' — the period is followed by a
    // quote, not whitespace, so the plain pattern kept two sentences in
    // one span and they showed together; found in live verification).
    return paragraph.split(/(?<=[.!?]["')\]]?)\s+/).filter(Boolean);
  }

  // ---------- subtitles: one sentence at a time (owner, 2026-11-11) ----------
  // Like Story 1: only the sentence being narrated is shown; the others are
  // hidden by story1.css (.subtitle-mode .sentence { display:none }).
  // The paragraph clip is one file per page, so sentence timing is
  // estimated from the clip duration split by each sentence's word count.
  // Tapping the subtitle advances manually when the narration is not playing.
  function highlightSentence(idx) {
    var spans = els.sceneText.querySelectorAll('.sentence');
    if (!spans.length) return;
    state.sentenceIdx = Math.max(0, Math.min(idx, spans.length - 1));
    spans.forEach(function (el) {
      el.classList.toggle('active', parseInt(el.dataset.i, 10) === state.sentenceIdx);
    });
  }
  function updateSentenceFromAudio() {
    var audio = state.narrationAudio;
    if (!audio || !isFinite(audio.duration) || audio.duration <= 0) return;
    var spans = els.sceneText.querySelectorAll('.sentence');
    if (spans.length < 2) return;
    var total = 0, counts = [];
    spans.forEach(function (el) {
      var w = el.textContent.trim().split(/\s+/).filter(Boolean).length;
      counts.push(w); total += w;
    });
    if (!total) return;
    var frac = audio.currentTime / audio.duration, acc = 0;
    for (var i = 0; i < counts.length; i++) {
      acc += counts[i] / total;
      if (frac < acc || i === counts.length - 1) { highlightSentence(i); return; }
    }
  }

  // ---------- version ----------
  function setVersion(v) {
    state.version = v;
    localStorage.setItem(LS_VERSION_KEY, v);
    state.audioAvailable = null; // re-probe for the new version
  }

  // ---------- narration (paragraph clips, one per page per version) ----------
  function paragraphClipUrl() {
    // currentPage is the paragraph number on story pages (1-based).
    var v = state.version === 'old' ? 'el' : 'kg';
    return '../assets/audio/story' + storyId + '/s' + storyId +
      '-p' + state.currentPage + '-' + v + '.mp3';
  }
  function isStoryPage(pageIdx) {
    return pageIdx > 0 && pageIdx < pageCount() - 1;
  }
  function setHearBtnLabel() {
    if (!els.hearBtn) return;
    els.hearBtn.textContent = state.narrationPlaying ? '⏸' : '🔊';
    els.hearBtn.setAttribute('aria-pressed', String(state.narrationPlaying));
    els.hearBtn.setAttribute('aria-label',
      state.narrationPlaying ? 'Stop the narration' : 'Hear the story');
  }
  function refreshHearButton() {
    if (!els.hearBtn) return;
    if (!isStoryPage(state.currentPage)) {
      els.hearBtn.style.display = 'none';
      return;
    }
    if (state.audioAvailable === true) {
      els.hearBtn.style.display = 'inline-flex';
      return;
    }
    if (state.audioAvailable === false) {
      els.hearBtn.style.display = 'none';
      return;
    }
    // Not probed yet: hide until the HEAD probe confirms the clip exists.
    els.hearBtn.style.display = 'none';
    probeParagraphAudio();
  }
  function probeParagraphAudio() {
    // Probe with an Audio element (same pattern as Story 1's
    // checkSentenceClips): loadedmetadata = clip exists, error = 404.
    if (state.audioAvailable !== null || !isStoryPage(state.currentPage)) return;
    state.audioAvailable = false; // probing: do not re-probe this session
    var probePage = state.currentPage;
    var probe = new Audio(paragraphClipUrl());
    var settled = false;
    var done = function (ok) {
      if (settled) return;
      settled = true;
      state.audioAvailable = ok;
      refreshHearButton();
      // Autoplay (owner, 2026-11-11): when the probe confirms the clip
      // exists and we are still on the probed page, start it.
      if (ok && probePage === state.currentPage) maybeAutoplayNarration();
    };
    probe.addEventListener('loadedmetadata', function () { done(probe.duration > 0.3); });
    probe.addEventListener('error', function () { done(false); });
    setTimeout(function () { done(false); }, 3000);
  }
  function stopNarration() {
    if (state.narrationAudio) {
      state.narrationAudio.pause();
      state.narrationAudio.currentTime = 0;
      state.narrationAudio = null;
    }
    state.narrationPlaying = false;
    setHearBtnLabel();
  }
  function playNarration() {
    // Shared by the Hear button and autoplay: play the current page's
    // paragraph clip. Returns nothing; errors hide the Hear button.
    if (!isStoryPage(state.currentPage) || state.narrationPlaying) return;
    var audio = new Audio(paragraphClipUrl());
    state.narrationAudio = audio;
    state.narrationPlaying = true;
    setHearBtnLabel();
    audio.addEventListener('timeupdate', updateSentenceFromAudio);
    audio.addEventListener('ended', function () { stopNarration(); });
    audio.addEventListener('error', function () {
      // Clip missing after all (probe raced a partial batch): hide the
      // button instead of leaving a dead control.
      state.audioAvailable = false;
      stopNarration();
      refreshHearButton();
    });
    audio.play().catch(function () { stopNarration(); });
  }
  function toggleNarration() {
    if (!isStoryPage(state.currentPage)) return;
    if (state.narrationPlaying) { stopNarration(); return; }
    playNarration();
  }
  // Autoplay like Story 1 (owner, 2026-11-11): when a story page opens,
  // the narration starts by itself if audio is on and the clip exists.
  // The version-choice tap is the user gesture that unlocks audio, the
  // same as Story 1. The speaker toggle is the global off switch.
  function maybeAutoplayNarration() {
    if (!state.audioOn || !isStoryPage(state.currentPage)) return;
    if (state.narrationPlaying) return;
    if (state.audioAvailable === true) { playNarration(); return; }
    if (state.audioAvailable === null) probeParagraphAudio();
  }
  function applyAudioToggle() {
    if (!els.audioToggleBtn) return;
    els.audioToggleBtn.textContent = state.audioOn ? '🔊' : '🔇';
    els.audioToggleBtn.classList.toggle('off', !state.audioOn);
    els.audioToggleBtn.setAttribute('aria-pressed', String(state.audioOn));
    els.audioToggleBtn.setAttribute('aria-label', state.audioOn ? 'Turn audio off' : 'Turn audio on');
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
    // Stage backdrop: a per-scene illustration when the story has one
    // for this page (STORY.scenes[pageIdx-1]); otherwise the cover art.
    // Scene art is a full illustration, so it fills the stage (`cover`);
    // the pale cover SVG stays `contain` on cream (the .cover-art class).
    var bg = STORY.cover;
    var isScene = false;
    // Older version uses its own scene order when the story defines one
    // (KG and EL can have different paragraph counts — see scenesEl).
    var scenes = (state.version === 'old' && Array.isArray(STORY.scenesEl))
      ? STORY.scenesEl : STORY.scenes;
    if (pageIdx > 0 && pageIdx < pageCount() - 1 && Array.isArray(scenes)) {
      var sceneImg = scenes[pageIdx - 1];
      if (sceneImg) { bg = sceneImg; isScene = true; }
    }
    els.stageBg.style.backgroundImage = "url('" + bg + "')";
    els.stageBg.classList.toggle('cover-art', !isScene);
    // Preload the NEXT page's scene so turning the page doesn't show a
    // blank stage while the 1920x1280 WebP downloads (v20261109-27).
    // Next page (pageIdx+1) is a content page when it sits before the end
    // page; its scene is scenes[pageIdx]. Uses the same version's `scenes`
    // array as above, so KG/EL mapping is preserved.
    var nextImg = (pageIdx + 1 > 0 && pageIdx + 1 < pageCount() - 1 && Array.isArray(scenes)) ? scenes[pageIdx] : null;
    if (nextImg) { var pre = new Image(); pre.src = nextImg; }
    els.headerTitle.textContent = STORY.title;
    document.title = STORY.title + ' - Bible Stories for Kids';
    els.sceneText.innerHTML = '';

    if (pageIdx === 0) {
      // TITLE page: version choice every time; saved choice only marked.
      els.textPanel.classList.add('panel-card');
      els.textPanel.classList.remove('subtitle-mode');
      var prevId = storyId > 2 ? storyId - 1 : null;
      var nextId = storyId < 39 ? storyId + 1 : null;
      els.sceneText.innerHTML =
        '<h1 class="sentence">' + esc(STORY.title) + '</h1>' +
        '<p>' + esc(STORY.reference) + ' · Story ' + storyId + ' of 39</p>' +
        '<p class="version-prompt">Choose your version</p>' +
        '<div class="version-choice">' +
          '<button id="version-young-btn" class="version-btn' + (state.version === 'young' ? ' selected' : '') + '">' +
            '<span class="version-btn-title">🧒 Younger Kids</span>' +
            '<span class="version-btn-sub">Ages 4–7 · Short and simple</span></button>' +
          '<button id="version-old-btn" class="version-btn' + (state.version === 'old' ? ' selected' : '') + '">' +
            '<span class="version-btn-title">🧑 Older Kids</span>' +
            '<span class="version-btn-sub">Ages 8–12 · More detail</span></button>' +
        '</div>' +
        '<p class="audio-note">🎧 Tap 🔊 Hear on a story page to listen.</p>' +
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
      // STORY page: one paragraph, split into sentence spans; only the
      // first sentence shows until the narration (or a tap) advances it.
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
      highlightSentence(0);
    }

    els.prevBtn.disabled = pageIdx === 0;
    els.nextBtn.disabled = pageIdx === pageCount() - 1;
    renderProgress();
    applyTextVisibility();
    applyAudioToggle();
    refreshHearButton();
    maybeAutoplayNarration();
  }

  function showPage(pageIdx) {
    if (state.isTransitioning || pageIdx === state.currentPage) return;
    if (pageIdx < 0 || pageIdx >= pageCount()) return;
    stopNarration();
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
    if (els.hearBtn) els.hearBtn.addEventListener('click', toggleNarration);
    // Speaker on/off (like Story 1): the global audio switch. Off stops
    // the narration; on plays the current page's clip.
    if (els.audioToggleBtn) els.audioToggleBtn.addEventListener('click', function () {
      state.audioOn = !state.audioOn;
      localStorage.setItem(LS_AUDIO_KEY, state.audioOn ? 'on' : 'off');
      applyAudioToggle();
      if (!state.audioOn) stopNarration();
      else maybeAutoplayNarration();
    });
    // Tap the subtitle to read the next sentence (only when the narration
    // is not playing — while it plays, the audio drives the highlight).
    els.textPanel.addEventListener('click', function () {
      if (!isStoryPage(state.currentPage) || state.narrationPlaying) return;
      var spans = els.sceneText.querySelectorAll('.sentence');
      if (spans.length > 1) highlightSentence(state.sentenceIdx + 1);
    });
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
