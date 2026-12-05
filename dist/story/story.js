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
//     probed once per page+version (Audio element) and hidden if the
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
  // Overlay mode (owner, 2026-12-04): the map opens this reader in a
  // fullscreen iframe and sets this flag just before; the level is
  // already chosen there, so the title page is skipped and "Back"
  // closes the overlay instead of navigating. A direct visit has no
  // flag (and no parent frame), so it keeps the old behaviour.
  var IS_OVERLAY = false;
  try {
    IS_OVERLAY = window.self !== window.top && sessionStorage.getItem('biblekids.overlay') === '1';
  } catch (e) {}
  if (IS_OVERLAY) document.body.classList.add('in-overlay');
  function closeToMap() {
    if (IS_OVERLAY && window.parent) {
      // Same-origin iframe we created; file:// has an opaque origin,
      // so '*' is the only target that works everywhere here.
      window.parent.postMessage({ type: 'bible-close-reader' }, '*');
    } else {
      window.location.href = '../biblestory.php';
    }
  }
  var LS_TEXT_KEY = 'biblekids.storyTextOn';
  var LS_AUDIO_KEY = 'biblekids.storyAudioOn'; // shared across stories 2-39
  var LS_QUIZ_KEY = 'biblekids.quizstars.' + storyId; // JSON: {answered:[i], stars:n}
  var state = {
    version: localStorage.getItem(LS_VERSION_KEY) || 'old', // default Upper (owner, 2026-12-04)
    textOn: localStorage.getItem(LS_TEXT_KEY) !== 'off',
    audioOn: localStorage.getItem(LS_AUDIO_KEY) !== 'off',
    currentPage: 0, // 0 = title, 1..N = paragraphs, N+1 = end
    quiz: loadQuizState(),
    isTransitioning: false,
    narrationPlaying: false,
    narrationAudio: null,
    audioAvailableByPage: {}, // page -> true/false; absent = not probed yet, null = probing
    readRecorded: false, // this session's read already counted for the map stars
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
  function recordStoryRead() {
    // Map stars (app.js readCounts: 1/5/10 reads = 1/2/3 stars).
    // Count once per session, when the reader first reaches the end page.
    if (state.readRecorded) return;
    state.readRecorded = true;
    try {
      var counts = JSON.parse(localStorage.getItem('biblekids.readCounts') || '{}') || {};
      counts[storyId] = (counts[storyId] || 0) + 1;
      localStorage.setItem('biblekids.readCounts', JSON.stringify(counts));
    } catch (e) { /* private mode etc: stars just don't persist */ }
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
    // Cutout layer (created once): sits above the bg, below the text
    // panel and top controls; renderCutouts() fills it per page.
    els.cutouts = els.stage.querySelector('.stage-cutouts');
    if (!els.cutouts) {
      els.cutouts = document.createElement('div');
      els.cutouts.className = 'stage-cutouts';
      els.stage.insertBefore(els.cutouts, els.stage.querySelector('.stage-stars'));
    }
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
    // No lookbehind (?<=...): it throws a SyntaxError and kills the whole
    // script on older Safari/iOS (<16.4). Mark each sentence end with a
    // newline instead, then split on it — same split points as before.
    return paragraph.replace(/([.!?]["')\]]?)\s+/g, '$1\n').split('\n').filter(Boolean);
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
    reactToSentence(spans[state.sentenceIdx] ? spans[state.sentenceIdx].textContent : '');
  }
  // Scene motion (scene-motion.js): the characters named in the sentence
  // that is now shown react once; rain falls while the sentence is about
  // rain. Runs once per (page, sentence).
  var reactKey = '', reactTimer = null;
  function reactToSentence(text) {
    var key = state.currentPage + ':' + state.sentenceIdx;
    if (key === reactKey || !window.SceneMotion || !els.cutouts) return;
    reactKey = key;
    clearTimeout(reactTimer);
    // short delay: on a page change the new cutouts are still being drawn
    reactTimer = setTimeout(function () {
      if (!els.cutouts) return;
      var rain = els.cutouts.querySelector('.rain-fx');
      if (rain) rain.classList.toggle('on', window.SceneMotion.wantsRain(text));
      var items = [];
      els.cutouts.querySelectorAll('.cutout').forEach(function (w) { if (w._sm) items.push(w._sm); });
      window.SceneMotion.mentioned(text, items).forEach(function (it, n) {
        setTimeout(function () {
          var img = it.img; if (!img || !img.isConnected || img.className.indexOf('tap-') >= 0) return;
          var cls = window.SceneMotion.reaction(it.meta, it.c.action);
          img.classList.remove('react-nod', 'react-hop', 'react-flap');
          void img.offsetWidth; // restart the animation
          img.classList.add(cls);
          setTimeout(function () { img.classList.remove(cls); }, 1000);
        }, n * 180);
      });
    }, 320);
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
    state.audioAvailableByPage = {}; // re-probe for the new version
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
    els.hearBtn.textContent = state.narrationPlaying ? '⏸' : '▶️';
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
    var avail = state.audioAvailableByPage[state.currentPage];
    if (avail === true) {
      els.hearBtn.style.display = 'inline-flex';
      return;
    }
    if (avail === false) {
      els.hearBtn.style.display = 'none';
      return;
    }
    // Not probed yet (or probing): hide until the probe confirms the clip exists.
    els.hearBtn.style.display = 'none';
    probeParagraphAudio();
  }
  function probeParagraphAudio() {
    // Probe with an Audio element (same pattern as Story 1's
    // checkSentenceClips): loadedmetadata = clip exists, error = 404.
    // Availability is tracked PER PAGE: one page without audio must not
    // hide the Hear button on later pages that do have audio.
    if (!isStoryPage(state.currentPage)) return;
    var page = state.currentPage;
    if (state.audioAvailableByPage[page] !== undefined) return; // probed or probing
    state.audioAvailableByPage[page] = null; // probing: do not re-probe
    var probe = new Audio(paragraphClipUrl());
    var settled = false;
    var done = function (ok) {
      if (settled) return;
      settled = true;
      state.audioAvailableByPage[page] = ok;
      // Only touch the button/autoplay if we are still on the probed page.
      if (page === state.currentPage) refreshHearButton();
      // Autoplay (owner, 2026-11-11): when the probe confirms the clip
      // exists and we are still on the probed page, start it.
      if (ok && page === state.currentPage) maybeAutoplayNarration();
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
  /* ---------- narration speed (5 levels; same key/rates as the WordWords books,
     so a teacher's speed choice carries over between the two apps) ---------- */
  var NARRATION_SPEED_RATES = [0.6, 0.7, 0.8, 0.85, 1.0];
  var NARRATION_SPEED_LABELS = ['0.6×', '0.7×', '0.8×', '0.85×', '1×'];
  var NARRATION_SPEED_KEY = 'wordwords.narrationSpeedLevel';
  var NARRATION_SPEED_DEFAULT = 4; // 0.85x — the rate narration used before the stepper existed
  function getNarrationSpeedLevel() { try { var v = parseInt(localStorage.getItem(NARRATION_SPEED_KEY), 10); if (v >= 1 && v <= 5) return v; } catch (e) {} return NARRATION_SPEED_DEFAULT; }
  function getNarrationSpeedRate() { return NARRATION_SPEED_RATES[getNarrationSpeedLevel() - 1]; }
  function setNarrationSpeedLevel(level) { level = parseInt(level, 10); if (isNaN(level)) level = NARRATION_SPEED_DEFAULT; level = Math.max(1, Math.min(5, level)); try { localStorage.setItem(NARRATION_SPEED_KEY, String(level)); } catch (e) {} applyNarrationSpeed(); updSpeedPill(); }
  function applyNarrationSpeed() { try { if (state.narrationAudio) { state.narrationAudio.playbackRate = getNarrationSpeedRate(); state.narrationAudio.preservesPitch = true; } } catch (e) {} }
  function updSpeedPill() { var lv = getNarrationSpeedLevel(); var n = document.getElementById('speed-level'); if (n) n.textContent = NARRATION_SPEED_LABELS[lv - 1]; var m = document.getElementById('speed-minus'); if (m) m.disabled = lv <= 1; var p = document.getElementById('speed-plus'); if (p) p.disabled = lv >= 5; }
  function bindSpeedPill() { var m = document.getElementById('speed-minus'); if (m) m.addEventListener('click', function () { setNarrationSpeedLevel(getNarrationSpeedLevel() - 1); }); var p = document.getElementById('speed-plus'); if (p) p.addEventListener('click', function () { setNarrationSpeedLevel(getNarrationSpeedLevel() + 1); }); updSpeedPill(); }
  function playNarration() {
    // Shared by the Hear button and autoplay: play the current page's
    // paragraph clip. Returns nothing; errors hide the Hear button.
    if (!isStoryPage(state.currentPage) || state.narrationPlaying) return;
    var audio = new Audio(paragraphClipUrl());
    state.narrationAudio = audio;
    // Narration is a touch fast for young listeners — default 0.85x (level 4);
    // the speed pill in the top-right lets the teacher change it.
    // preservesPitch keeps the voice natural (default true, set explicitly).
    audio.playbackRate = getNarrationSpeedRate();
    audio.preservesPitch = true;
    state.narrationPlaying = true;
    setHearBtnLabel();
    audio.addEventListener('timeupdate', updateSentenceFromAudio);
    audio.addEventListener('ended', function () { stopNarration(); });
    audio.addEventListener('error', function () {
      // Clip missing after all (probe raced a partial batch): hide the
      // button instead of leaving a dead control.
      state.audioAvailableByPage[state.currentPage] = false;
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
    var avail = state.audioAvailableByPage[state.currentPage];
    if (avail === true) { playNarration(); return; }
    if (avail === undefined) probeParagraphAudio();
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
  // ---------- tap sounds (synthesised Web Audio, like Story 1) ----------
  // Cutout tap actions play a short synthesised sound. Silenced when the
  // master audio toggle is off (state.audioOn), same as Story 1.
  var tapAudioCtx = null;
  function getTapAudioCtx() {
    if (!tapAudioCtx) tapAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (tapAudioCtx.state === 'suspended') tapAudioCtx.resume();
    return tapAudioCtx;
  }
  function playSynth(type) {
    if (!state.audioOn) return;
    try {
      var ctx = getTapAudioCtx();
      var now = ctx.currentTime;
      var osc, gain, i, f;
      switch (type) {
        case 'pop':
          osc = ctx.createOscillator(); gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, now);
          osc.frequency.exponentialRampToValueAtTime(900, now + 0.12);
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now); osc.stop(now + 0.13);
          break;
        case 'chime':
          [880, 1320].forEach(function (fr, idx) {
            osc = ctx.createOscillator(); gain = ctx.createGain();
            osc.type = 'sine'; osc.frequency.value = fr;
            gain.gain.setValueAtTime(0.2, now + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
            osc.connect(gain).connect(ctx.destination);
            osc.start(now + idx * 0.1); osc.stop(now + idx * 0.1 + 0.5);
          });
          break;
        case 'trumpet':
          [220, 330].forEach(function (fr, idx) {
            osc = ctx.createOscillator(); gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(fr, now + idx * 0.15);
            osc.frequency.exponentialRampToValueAtTime(fr * 1.2, now + idx * 0.15 + 0.25);
            gain.gain.setValueAtTime(0.12, now + idx * 0.15);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.15 + 0.3);
            osc.connect(gain).connect(ctx.destination);
            osc.start(now + idx * 0.15); osc.stop(now + idx * 0.15 + 0.35);
          });
          break;
        case 'splash': {
          var bufferSize = ctx.sampleRate * 0.3;
          var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          var data = buffer.getChannelData(0);
          for (i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.1));
          var source = ctx.createBufferSource();
          var filter = ctx.createBiquadFilter();
          filter.type = 'bandpass'; filter.frequency.value = 800;
          gain = ctx.createGain();
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          source.buffer = buffer;
          source.connect(filter).connect(gain).connect(ctx.destination);
          source.start(now);
          break;
        }
        case 'wake':
          [660, 880, 1320].forEach(function (fr, idx) {
            osc = ctx.createOscillator(); gain = ctx.createGain();
            osc.type = 'sine'; osc.frequency.value = fr;
            gain.gain.setValueAtTime(0.15, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
            osc.connect(gain).connect(ctx.destination);
            osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.4);
          });
          break;
      }
    } catch (e) { /* tap sounds are best-effort */ }
  }

  // ---------- cutouts: interactive overlays (stories 2-39) ----------
  // Data: STORY.cutouts (parallel to STORY.scenes, KG) and STORY.cutoutsEl
  // (parallel to STORY.scenesEl, EL). Each entry is the cutout list for one
  // page: [{src, x, y, w, action}] with x/y = centre and w = width as
  // fractions of the stage. The wrapper is centred on (x, y) via
  // translate(-50%,-50%); the img inside takes the tap animation.
  // Tap: character-fitting animation + synthesised sound (Story 1's
  // vocabulary). Drag: pointer drag moves the cutout (clamped in the
  // stage); a plain tap still plays its action (a drag suppresses the tap
  // via the justDragged flag).
  var TAP_ACTIONS = {
    wave:    { cls: 'tap-wave',    sound: 'chime',   ms: 600 },
    trumpet: { cls: 'tap-trumpet', sound: 'trumpet', ms: 600 },
    leap:    { cls: 'tap-leap',    sound: 'splash',  ms: 600 },
    fly:     { cls: 'tap-fly',     sound: 'chime',   ms: 800 },
    hide:    { cls: 'tap-hide',    sound: 'pop',     ms: 600 },
    pop:     { cls: 'tap-bounce',  sound: 'pop',     ms: 400 },
    wake:    { cls: 'tap-bounce',  sound: 'wake',    ms: 400 },
    startle: { cls: 'tap-startle', sound: 'pop',     ms: 500 }
  };
  function cutoutsForPage(pageIdx) {
    // Content pages only (title/end have no cutouts); the version's
    // cutouts array is parallel to its scenes array.
    if (pageIdx <= 0 || pageIdx >= pageCount() - 1) return [];
    var arr = (state.version === 'old' && Array.isArray(STORY.cutoutsEl))
      ? STORY.cutoutsEl : STORY.cutouts;
    if (!Array.isArray(arr)) return [];
    var list = arr[pageIdx - 1];
    return Array.isArray(list) ? list : [];
  }
  function renderCutouts(pageIdx) {
    if (!els.cutouts) return;
    els.cutouts.innerHTML = '';
    var list = cutoutsForPage(pageIdx);
    list.forEach(function (c) {
      var wrap = document.createElement('div');
      wrap.className = 'cutout';
      wrap.style.left = (c.x * 100).toFixed(2) + '%';
      wrap.style.top = (c.y * 100).toFixed(2) + '%';
      wrap.style.width = (c.w * 100).toFixed(2) + '%';
      var img = document.createElement('img');
      img.src = c.src;
      img.alt = '';
      img.draggable = false;
      wrap.appendChild(img);
      if (window.SceneMotion) {
        var meta = window.SceneMotion.describe(c);
        if (meta.idle) {
          img.classList.add('idle-' + meta.idle);
          // desynchronise the loops so a group does not move in lockstep
          img.style.animationDelay = (-(Math.random() * 4)).toFixed(2) + 's';
        }
        wrap._sm = { c: c, img: img, meta: meta };
      }
      wrap.addEventListener('click', function (e) {
        e.stopPropagation();
        if (wrap.dataset.justDragged === '1') {
          delete wrap.dataset.justDragged;
          return;
        }
        handleCutoutTap(c, img);
      });
      makeCutoutDraggable(wrap);
      els.cutouts.appendChild(wrap);
    });
    var rainFx = document.createElement('div');
    rainFx.className = 'rain-fx';
    els.cutouts.insertBefore(rainFx, els.cutouts.firstChild);
    reactKey = ''; // a new page: let its first sentence react again
  }
  function handleCutoutTap(cutout, img) {
    var a = TAP_ACTIONS[cutout.action] || TAP_ACTIONS.wave;
    img.classList.add(a.cls);
    playSynth(a.sound);
    setTimeout(function () { img.classList.remove(a.cls); }, a.ms);
  }
  function makeCutoutDraggable(wrap) {
    var drag = null;
    wrap.addEventListener('pointerdown', function (e) {
      var stageRect = els.cutouts.getBoundingClientRect();
      var r = wrap.getBoundingClientRect();
      drag = {
        startX: e.clientX, startY: e.clientY,
        // Centre of the cutout (the wrapper is translate(-50%,-50%),
        // so left/top ARE the centre, as % of the stage).
        startCx: r.left - stageRect.left + r.width / 2,
        startCy: r.top - stageRect.top + r.height / 2,
        halfW: r.width / 2, halfH: r.height / 2,
        moved: false
      };
      wrap.setPointerCapture(e.pointerId);
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.startX;
      var dy = e.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 8) return;
      if (!drag.moved) {
        drag.moved = true;
        wrap.classList.add('dragging');
      }
      var stageRect = els.cutouts.getBoundingClientRect();
      var cx = drag.startCx + dx;
      var cy = drag.startCy + dy;
      // Keep the whole cutout inside the stage (clamp by its centre).
      cx = Math.max(drag.halfW, Math.min(cx, stageRect.width - drag.halfW));
      cy = Math.max(drag.halfH, Math.min(cy, stageRect.height - drag.halfH));
      wrap.style.left = (cx / stageRect.width * 100).toFixed(2) + '%';
      wrap.style.top = (cy / stageRect.height * 100).toFixed(2) + '%';
    });
    var endDrag = function () {
      if (!drag) return;
      var wasDrag = drag.moved;
      drag = null;
      wrap.classList.remove('dragging');
      if (wasDrag) wrap.dataset.justDragged = '1';
    };
    wrap.addEventListener('pointerup', endDrag);
    wrap.addEventListener('pointercancel', endDrag);
  }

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
    // Title page (pageIdx 0) and END page (last page): show the first scene
    // image as the backdrop too, so the version-choice and "The End"
    // screens match the story art instead of the old pale cover SVG.
    // Both share scenes[0].
    if ((pageIdx === 0 || pageIdx === pageCount() - 1) && Array.isArray(scenes) && scenes[0]) {
      bg = scenes[0]; isScene = true;
    }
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
    // Interactive cutouts for this page (stories with cutouts only;
    // title/end pages and stories without cutouts get an empty layer).
    renderCutouts(pageIdx);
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
            '<span class="version-btn-title">🧒 Lower</span>' +
            '<span class="version-btn-sub">Ages 4–7 · Short and simple</span></button>' +
          '<button id="version-old-btn" class="version-btn' + (state.version === 'old' ? ' selected' : '') + '">' +
            '<span class="version-btn-title">🧑 Upper</span>' +
            '<span class="version-btn-sub">Ages 8–12 · More detail</span></button>' +
        '</div>' +
        '<p class="audio-note">🎧 Each page is read aloud automatically. Tap 🔊 to turn the sound off.</p>' +
        '<p class="story-nav-links">' +
          (prevId ? '<a href="story.html?id=' + prevId + '">← Previous story</a>' : '') +
          (prevId && nextId ? ' · ' : '') +
          (nextId ? '<a href="story.html?id=' + nextId + '">Next story →</a>' : '') +
        '</p>';
      document.getElementById('version-young-btn').addEventListener('click', function () {
        setVersion('young'); goToPage(1); enterFullscreen();
      });
      document.getElementById('version-old-btn').addEventListener('click', function () {
        setVersion('old'); goToPage(1); enterFullscreen();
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
      document.getElementById('back-stories-btn').addEventListener('click', closeToMap);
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
    if (pageIdx === pageCount() - 1) recordStoryRead();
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
  // navigationUI: 'hide' asks the browser to hide its own navigation UI
  // (incl. the bottom fullscreen-exit hint bar) so fullscreen is clean.
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen({ navigationUI: 'hide' });
  }
  // Enter fullscreen (owner, 2026-11-19): the version-choice tap starts
  // the story in fullscreen. Called from the tap handler, so the browser
  // allows it (a tap on this page is a valid gesture). Failing silently
  // is fine — the story still starts.
  function enterFullscreen() {
    if (!document.fullscreenElement) {
      var p = document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      if (p && p.catch) p.catch(function () {});
    }
  }

  // ---------- init ----------
  function init() {
    cacheEls();
    updateStarDisplay();
    // Overlay mode: the level is already chosen on the map, so start
    // on the first story page instead of the title page.
    if (IS_OVERLAY) {
      state.currentPage = 1;
      renderPage(1);
    } else {
      renderPage(0);
    }
    // In the overlay the header Home link must close the reader
    // instead of loading the map inside the iframe.
    if (IS_OVERLAY) {
      var homeLink = document.querySelector('.home-btn');
      if (homeLink) homeLink.addEventListener('click', function (e) {
        e.preventDefault();
        closeToMap();
      });
    }
    els.prevBtn.addEventListener('click', goPrev);
    els.nextBtn.addEventListener('click', goNext);
    els.quizBtn.addEventListener('click', openQuiz);
    if (els.hearBtn) els.hearBtn.addEventListener('click', toggleNarration);
    bindSpeedPill();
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
