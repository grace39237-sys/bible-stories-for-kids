// Story 1 Interactive Reader — vanilla JS
// All data, logic, and self-test in one file

const STORY1 = {
  pages: [
    // p0 TITLE
    {
      id: 'title',
      type: 'title',
      bg: '../assets/images/story-1/media-generation-story-1-cover-0-92ad58d6-075f-465a-b202-1f5df8ffd6c5.jpg',
      title: 'Creation of the World',
      subtitle: 'Genesis 1–2',
      narrationId: 'title',
      sentences: ['Creation of the World'],
      layers: [],
      collectStar: false
    },
    // p1 SCENE 0
    {
      id: 'scene0',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s0-beach.jpg',
      narrationId: 's0',
      sentences: [
        "Look at our beautiful world!",
        "The sea, the land, the animals.",
        "God made them all.",
        "Let's go back to the very beginning."
      ],
      layers: [
        {id: 'elephant', src: '../assets/images/story-1/cut-elephant.png', left: '20%', bottom: '5%', width: '22%', idle: 'bob', tap: 'trumpet'},
        {id: 'rhino', src: '../assets/images/story-1/cut-s0-rhino.png', left: '3%', bottom: '12%', width: '16%', idle: 'bob', tap: 'run'},
        {id: 'giraffe', src: '../assets/images/story-1/cut-s0-giraffe.png', right: '4%', bottom: '2%', width: '14%', idle: 'bob', tap: 'wave'},
        {id: 'monkey', src: '../assets/images/story-1/cut-s0-monkey.png', right: '9%', top: '15%', width: '12%', idle: 'bob', tap: 'dance'},
        {id: 'pelican', src: '../assets/images/story-1/cut-s0-pelican.png', left: '46%', top: '8%', width: '14%', idle: 'orbit', tap: 'fly', path: true},
        {id: 'dolphin', src: '../assets/images/story-1/cut-s0-dolphin.png', left: '56%', bottom: '32%', width: '16%', idle: 'swim', tap: 'leap'},
        {id: 'fish', src: '../assets/images/story-1/cut-s0-fish.png', left: '40%', bottom: '34%', width: '10%', idle: 'swim', tap: 'leap'},
        {id: 'turtle', src: '../assets/images/story-1/cut-s0-turtle.png', left: '42%', bottom: '6%', width: '12%', idle: 'bob', tap: 'hide'}
      ],
      collectStar: true,
      starPos: {left: '90%', top: '8%'}
    },
    // p2 SCENE 1 (Day 1) - dual background crossfade
    {
      id: 'scene1',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s1-light.jpg',
      bgAlt: '../assets/images/story-1/bg-s1-dark.jpg',
      narrationId: 's1',
      sentences: [
        "In the beginning, there was only darkness.",
        "Then God said, 'Let there be light!'",
        "And the light came.",
        "God called the light Day, and the dark Night.",
        "That was Day 1."
      ],
      sentencesOld: [
        "In the beginning, there was nothing but darkness.",
        "The world was empty and quiet.",
        "Then God spoke.",
        "\"Let there be light!\" He said.",
        "And suddenly, light shone everywhere!",
        "God saw that the light was good.",
        "He called the light Day, and the darkness Night.",
        "That was the first day."
      ],
      layers: [],
      collectStar: true,
      starPos: {right: '6%', top: '12%'},
      special: 'daynight'
    },
    // p3 SCENE 2 (Day 2)
    {
      id: 'scene2',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s2-sky.jpg',
      narrationId: 's2',
      sentences: [
        "Then God made the sky.",
        "He put the waters above and the waters below, and the sky in between.",
        "That was Day 2."
      ],
      sentencesOld: [
        "On the second day, God made the sky.",
        "He put some water above the sky and some water below it.",
        "The sky was like a big blue roof over the world."
      ],
      layers: [
        {id: 'cloud-dog', src: '../assets/images/story-1/cut-s2-cloud-dog.png', left: '5%', top: '20%', width: '26%', idle: 'drift', tap: 'float'},
        {id: 'cloud-bird', src: '../assets/images/story-1/cut-s2-cloud-bird.png', left: '38%', top: '5%', width: '22%', idle: 'drift', tap: 'float'},
        {id: 'cloud-butterfly', src: '../assets/images/story-1/cut-s2-cloud-butterfly.png', right: '5%', top: '18%', width: '22%', idle: 'drift', tap: 'float'}
      ],
      collectStar: false
    },
    // p4 SCENE 3 (Day 3)
    {
      id: 'scene3',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s3-land.jpg',
      narrationId: 's3',
      sentences: [
        "God gathered the water together, and dry land appeared.",
        "Then green plants grew.",
        "Grass, flowers, and trees.",
        "That was Day 3."
      ],
      sentencesOld: [
        "On the third day, God gathered the water together.",
        "Dry land appeared, and God called it Earth.",
        "Then He made green plants grow.",
        "Soft grass covered the ground.",
        "Bright flowers opened.",
        "Tall trees reached up to the sky.",
        "God saw that it was good."
      ],
      layers: [
        {id: 'splash', src: '../assets/images/story-1/cut-s3-splash.png', left: '40%', bottom: '8%', width: '20%', idle: 'breathe', tap: 'splash'}
      ],
      collectStar: true,
      starPos: {left: '4%', bottom: '6%'},
      triviaOnFirstShow: 1
    },
    // p5 SCENE 4 (Day 4)
    {
      id: 'scene4',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s4-space.jpg',
      narrationId: 's4',
      sentences: [
        "God made the sun for the day, and the moon and stars for the night.",
        "They shine in the sky.",
        "That was Day 4."
      ],
      sentencesOld: [
        "On the fourth day, God made the sun to shine in the day and the moon and stars to shine at night.",
        "The sun is big and warm.",
        "The moon is soft and gentle.",
        "The stars twinkle like tiny lights."
      ],
      layers: [
        {id: 'mercury', src: '../assets/images/story-1/cut-s4-mercury.png', left: '5%', top: '45%', width: '7%', idle: 'orbit', tap: 'planet', order: 0},
        {id: 'venus', src: '../assets/images/story-1/cut-s4-venus.png', left: '14%', top: '38%', width: '9%', idle: 'orbit', tap: 'planet', order: 1},
        {id: 'earth', src: '../assets/images/story-1/cut-s4-earth.png', left: '25%', top: '32%', width: '11%', idle: 'orbit', tap: 'planet', order: 2},
        {id: 'mars', src: '../assets/images/story-1/cut-s4-mars.png', left: '38%', top: '28%', width: '8%', idle: 'orbit', tap: 'planet', order: 3},
        {id: 'jupiter', src: '../assets/images/story-1/cut-s4-jupiter.png', left: '48%', top: '22%', width: '16%', idle: 'orbit', tap: 'planet', order: 4},
        {id: 'saturn', src: '../assets/images/story-1/cut-s4-saturn.png', left: '66%', top: '20%', width: '15%', idle: 'orbit', tap: 'planet', order: 5},
        {id: 'uranus', src: '../assets/images/story-1/cut-s4-uranus.png', left: '82%', top: '25%', width: '10%', idle: 'orbit', tap: 'planet', order: 6},
        {id: 'neptune', src: '../assets/images/story-1/cut-s4-neptune.png', right: '4%', top: '30%', width: '10%', idle: 'orbit', tap: 'planet', order: 7}
      ],
      collectStar: false
    },
    // p6 SCENE 5 (Day 5)
    {
      id: 'scene5',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s5-sea.jpg',
      narrationId: 's5',
      sentences: [
        "God made the fish to swim in the sea, and the birds to fly in the sky.",
        "'Fill the world!' He said.",
        "That was Day 5."
      ],
      sentencesOld: [
        "On the fifth day, God filled the sea with fish and the sky with birds.",
        "Big fish and little fish swam in the deep blue sea.",
        "Colourful birds flew high in the sky.",
        "\"Fill the world!\" God said."
      ],
      layers: [
        {id: 'fish', src: '../assets/images/story-1/cut-s5-fish.png', left: '10%', top: '55%', width: '12%', idle: 'swim', tap: 'leap'},
        {id: 'whale', src: '../assets/images/story-1/cut-s5-whale.png', left: '25%', top: '35%', width: '26%', idle: 'swim', tap: 'leap'},
        {id: 'shark', src: '../assets/images/story-1/cut-s5-shark.png', right: '15%', top: '45%', width: '20%', idle: 'swim', tap: 'leap'},
        {id: 'crab', src: '../assets/images/story-1/cut-s5-crab.png', left: '20%', bottom: '5%', width: '12%', idle: 'bob', tap: 'hide'},
        {id: 'oyster', src: '../assets/images/story-1/cut-s5-oyster.png', right: '20%', bottom: '5%', width: '12%', idle: 'bob', tap: 'hide'},
        {id: 'pelican', src: '../assets/images/story-1/cut-s0-pelican.png', left: '50%', top: '5%', width: '14%', idle: 'orbit', tap: 'fly', path: true}
      ],
      collectStar: true,
      starPos: {right: '8%', top: '8%'}
    },
    // p7 SCENE 6 (Day 6 animals)
    {
      id: 'scene6',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s6-savanna.jpg',
      narrationId: 's6',
      sentences: [
        "Then God made the animals.",
        "Big ones and small ones, wild ones and tame ones.",
        "So many animals!"
      ],
      sentencesOld: [
        "On the sixth day, God made the animals.",
        "Big elephants and tiny mice.",
        "Wild lions and gentle sheep.",
        "So many animals, all different and all wonderful!"
      ],
      layers: [
        {id: 'donkey', src: '../assets/images/story-1/cut-s6-donkey.png', left: '3%', bottom: '5%', width: '16%', idle: 'bob', tap: 'run'},
        {id: 'giraffe', src: '../assets/images/story-1/cut-s0-giraffe.png', left: '22%', bottom: '8%', width: '14%', idle: 'bob', tap: 'wave'},
        {id: 'elephant', src: '../assets/images/story-1/cut-elephant.png', left: '38%', bottom: '3%', width: '20%', idle: 'bob', tap: 'trumpet'},
        {id: 'monkey', src: '../assets/images/story-1/cut-s0-monkey.png', right: '18%', bottom: '15%', width: '12%', idle: 'bob', tap: 'dance'},
        {id: 'bear', src: '../assets/images/story-1/cut-s6-bear.png', right: '5%', bottom: '5%', width: '16%', idle: 'bob', tap: 'startle'},
        {id: 'rhino', src: '../assets/images/story-1/cut-s0-rhino.png', right: '22%', bottom: '8%', width: '15%', idle: 'bob', tap: 'run'}
      ],
      collectStar: false
    },
    // p8 SCENE 7 (Day 6 people)
    {
      id: 'scene7',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s7-garden.jpg',
      narrationId: 's7',
      sentences: [
        "Last of all, God made people.",
        "A man and a woman.",
        "'Take care of the world,' He said.",
        "That was Day 6."
      ],
      sentencesOld: [
        "Last of all, God made people \u2014 a man and a woman.",
        "\"Take care of the world,\" God said.",
        "\"It is yours to love and to look after.\""
      ],
      layers: [
        {id: 'adam', src: '../assets/images/story-1/cut-s7-adam-tiger.png', left: '8%', top: '25%', width: '30%', idle: 'breathe', tap: 'adam'},
        {id: 'eve', src: '../assets/images/story-1/cut-s7-eve-croc.png', right: '8%', top: '25%', width: '30%', idle: 'breathe', tap: 'eve'},
        {id: 'lion', src: '../assets/images/story-1/cut-s6-lion.png', left: '3%', bottom: '8%', width: '16%', idle: 'bob', tap: 'trumpet'},
        {id: 'rabbit', src: '../assets/images/story-1/cut-s7-rabbit.png', left: '18%', bottom: '5%', width: '10%', idle: 'bob', tap: 'leap'},
        {id: 'bird', src: '../assets/images/story-1/cut-s7-bird.png', left: '45%', top: '5%', width: '10%', idle: 'drift', tap: 'fly'},
        {id: 'otter', src: '../assets/images/story-1/cut-s7-otter.png', right: '8%', bottom: '5%', width: '14%', idle: 'bob', tap: 'leap'}
      ],
      collectStar: true,
      starPos: {right: '5%', bottom: '8%'},
      triviaOnFirstShow: 2
    },
    // p9 SCENE 8 (Day 7 dream)
    {
      id: 'scene8',
      type: 'scene',
      bg: '../assets/images/story-1/bg-s8-night.jpg',
      narrationId: 's8',
      sentences: [
        "God looked at all He had made.",
        "'It is very good!' He said.",
        "Then on the seventh day, God rested.",
        "God made our world, and He made it very good."
      ],
      sentencesOld: [
        "Then God looked at everything He had made.",
        "\"It is very good!\" He said.",
        "On the seventh day, God rested.",
        "He had made a beautiful world, and it was very good."
      ],
      layers: [
        {id: 'rhino', src: '../assets/images/story-1/cut-s8-rhino.png', left: '3%', bottom: '10%', width: '14%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'lion', src: '../assets/images/story-1/cut-s8-lion.png', left: '18%', bottom: '12%', width: '16%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'hippo', src: '../assets/images/story-1/cut-s8-hippo.png', left: '35%', bottom: '8%', width: '18%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'giraffe', src: '../assets/images/story-1/cut-s8-giraffe.png', left: '53%', bottom: '5%', width: '14%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'elephant', src: '../assets/images/story-1/cut-s8-elephant.png', left: '68%', bottom: '10%', width: '16%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'turtle', src: '../assets/images/story-1/cut-s8-turtle.png', right: '18%', bottom: '15%', width: '12%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'donkey', src: '../assets/images/story-1/cut-s8-donkey.png', right: '8%', bottom: '12%', width: '14%', idle: 'zzz', tap: 'wake', sleeping: true},
        {id: 'monkey', src: '../assets/images/story-1/cut-s8-monkey.png', right: '3%', bottom: '18%', width: '12%', idle: 'zzz', tap: 'wake', sleeping: true}
      ],
      collectStar: true,
      starPos: {left: '50%', top: '5%'}
    },
    // p10 END
    {
      id: 'end',
      type: 'end',
      bg: '../assets/images/story-1/media-generation-story-1-cover-0-92ad58d6-075f-465a-b202-1f5df8ffd6c5.jpg',
      title: 'The End',
      text: "God made our world, and He made it very good.",
      layers: [],
      collectStar: false,
      triviaOnFirstShow: 3
    }
  ],
  trivia: [
    {
      id: 1,
      question: "What did God make on Day 1?",
      type: 'image',
      options: [
        {id: 'earth', img: '../assets/images/story-1/trivia-earth.jpg', label: 'Light / Earth', correct: true},
        {id: 'tree', img: '../assets/images/story-1/trivia-tree.jpg', label: 'Tree', correct: false},
        {id: 'elephant', img: '../assets/images/story-1/trivia-elephant.jpg', label: 'Elephant', correct: false}
      ],
      multiTry: true
    },
    {
      id: 2,
      question: "Were the animals the most special thing God made?",
      type: 'yesno',
      options: [
        {id: 'yes', label: 'Yes', correct: false},
        {id: 'no', label: 'No', correct: true}
      ],
      multiTry: false
    },
    {
      id: 3,
      question: "God was pleased with His creation, and He rested on the seventh day.",
      type: 'truefalse',
      options: [
        {id: 'true', label: 'True', correct: true},
        {id: 'false', label: 'False', correct: false}
      ],
      multiTry: false
    }
  ],
  activityBackgrounds: [
    '../assets/images/story-1/bg-s0-beach.jpg',
    '../assets/images/story-1/bg-s1-light.jpg',
    '../assets/images/story-1/bg-s2-sky.jpg',
    '../assets/images/story-1/bg-s3-land.jpg',
    '../assets/images/story-1/bg-s4-space.jpg',
    '../assets/images/story-1/bg-s5-sea.jpg',
    '../assets/images/story-1/bg-s6-savanna.jpg',
    '../assets/images/story-1/bg-s7-garden.jpg'
  ]
};

// ===== STATE =====
const state = {
  currentPage: 0,
  isTransitioning: false,
  collectedStars: new Set(),
  quizStars: 0,
  readRecorded: false, // this session's read already counted for the map stars
  activityStar: false,
  triviaAnswered: new Set(),
  triviaShown: new Set(),
  scene8awake: false,
  planetHighlightIndex: -1,
  dayNightLight: true, // true = light, false = dark
  activityOrder: [],
  activitySelected: null,
  narrationAudio: null,
  narrationPlaying: false,
  narrationPageIdx: -1,
  sentenceIdx: 0, // sentence currently shown (one at a time, subtitle mode)
  audioCtx: null,
  // Master toggles (defaults ON; persisted in localStorage).
  audioOn: true,
  textOn: true,
  autoAdvance: true, // advance to the next scene when narration ends
  version: 'old', // 'young' (KG) or 'old' (elementary); persisted below; default Upper (owner, 2026-12-04)
  autoAdvanceTimer: null, // pending setTimeout id, or null
  autoAdvanceWaitingTrivia: false, // narration ended while a trivia modal was open
  audioBlocked: false, // true when the browser refused autoplay (no gesture yet)
  touchStartX: 0,
  selfTestMode: false,
  selfTestLog: [],
  selfTestStep: 0
};

// ===== DOM REFERENCES =====
const els = {};
function cacheEls() {
  els.stage = document.getElementById('stage');
  els.stageBg = document.querySelector('.stage-bg');
  els.stageLayers = document.querySelector('.stage-layers');
  els.textPanel = document.getElementById('text-panel');
  els.sceneText = document.getElementById('scene-text');
  els.hearBtn = document.getElementById('hear-btn');
  els.hideTextBtn = document.getElementById('hide-text-btn');
  els.prevBtn = document.getElementById('prev-btn');
  els.nextBtn = document.getElementById('next-btn');
  els.progress = document.getElementById('progress');
  els.quizStars = document.getElementById('quiz-stars');
  els.collectStars = document.getElementById('collect-stars');
  els.activityBtn = document.getElementById('activity-btn');
  els.fullscreenBtn = document.getElementById('fullscreen-btn');
  els.audioToggleBtn = document.getElementById('audio-toggle-btn');
  els.autoAdvanceToggleBtn = document.getElementById('autoadvance-toggle-btn');
  els.textToggleBtn = document.getElementById('text-toggle-btn');
  els.triviaModal = document.getElementById('trivia-modal');
  els.triviaTitle = document.getElementById('trivia-title');
  els.triviaBody = document.getElementById('trivia-body');
  els.activityView = document.getElementById('activity-view');
  els.activityGrid = document.getElementById('activity-grid');
  els.activityCheck = document.getElementById('activity-check');
  els.activityBack = document.getElementById('activity-back');
}

// ===== AUDIO SYSTEM =====
function getAudioCtx() {
  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
  return state.audioCtx;
}

function playSynth(type) {
  // Master audio toggle off: silence all tap/quiz sounds too.
  if (!state.audioOn) return;
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    let osc, gain, filter;
    switch (type) {
      case 'pop':
        osc = ctx.createOscillator();
        gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.12);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
        break;
      case 'chime':
        [880, 1320].forEach((f, i) => {
          osc = ctx.createOscillator();
          gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = f;
          gain.gain.setValueAtTime(0.2, now + i * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.4);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 0.5);
        });
        break;
      case 'buzz':
        osc = ctx.createOscillator();
        gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = 140;
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
        break;
      case 'trumpet': // elephant: a brassy two-note blast
        [220, 330].forEach((f, i) => {
          osc = ctx.createOscillator();
          gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(f, now + i * 0.15);
          osc.frequency.exponentialRampToValueAtTime(f * 1.2, now + i * 0.15 + 0.25);
          gain.gain.setValueAtTime(0.12, now + i * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.3);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.15);
          osc.stop(now + i * 0.15 + 0.35);
        });
        break;
      case 'splash':
        const bufferSize = ctx.sampleRate * 0.3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.1));
        const source = ctx.createBufferSource();
        filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        gain = ctx.createGain();
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        source.buffer = buffer;
        source.connect(filter).connect(gain).connect(ctx.destination);
        source.start(now);
        break;
      case 'fanfare':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          osc = ctx.createOscillator();
          gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = f;
          gain.gain.setValueAtTime(0.15, now + i * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.5);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.15);
          osc.stop(now + i * 0.15 + 0.6);
        });
        break;
      case 'wake':
        [660, 880, 1320].forEach((f, i) => {
          osc = ctx.createOscillator();
          gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = f;
          gain.gain.setValueAtTime(0.15, now + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.4);
        });
        break;
      case 'lowchime':
        osc = ctx.createOscillator();
        gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 440;
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
      case 'highchime':
        osc = ctx.createOscillator();
        gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
    }
  } catch (e) {}
}

function sentenceClipUrl(page, idx) {
  // Older-version clips are named ${narrationId}-old-N.mp3. But pages
  // without their own sentencesOld (title, scene s0) share the younger
  // text in the older version too, so they use the younger clips.
  // (Without this, the old version looks for s0-old-1.mp3 / title-old-1.mp3,
  // which do not exist, and the probe below disables all old-version audio.)
  const hasOld = state.version === 'old' && Array.isArray(page.sentencesOld) && page.sentencesOld.length;
  const suffix = hasOld ? '-old' : '';
  return `../assets/audio/story1/sentences/${page.narrationId}${suffix}-${idx + 1}.mp3`;
}

function highlightSentence(idx) {
  state.sentenceIdx = idx;
  els.sceneText.querySelectorAll('.sentence').forEach(el => {
    el.classList.toggle('active', parseInt(el.dataset.i, 10) === idx);
  });
}

function clearSentenceHighlight() {
  // One sentence is always shown (the current one). Clearing never hides
  // the text — it only re-asserts the current sentence so no stale
  // highlight survives a stop. (Before the one-sentence display this
  // removed .active from all; that would now leave the panel empty.)
  highlightSentence(state.sentenceIdx || 0);
}

function setHearBtnLabel() {
  if (!els.hearBtn) return; // Hear button removed from the subtitle bar
  els.hearBtn.textContent = state.narrationPlaying ? '⏸ Stop' : '🔊 Hear the story';
}

// Play the current page's narration sentence by sentence, highlighting the
// sentence being spoken. One audio file per sentence = exact boundaries.
function playNarrationSentences(page) {
  if (!page || !page.narrationId || !pageSentences(page).length) return;
  stopNarration();
  state.narrationPlaying = true;
  state.narrationPageIdx = state.currentPage;
  setHearBtnLabel();
  playSentenceClip(page, 0);
}

// ---------- narration speed (5 levels; same key/rates as the WordWords books,
// so a teacher's speed choice carries over between the two apps) ----------
const NARRATION_SPEED_RATES = [0.6, 0.7, 0.8, 0.85, 1.0];
const NARRATION_SPEED_LABELS = ['0.6×', '0.7×', '0.8×', '0.85×', '1×'];
const NARRATION_SPEED_KEY = 'wordwords.narrationSpeedLevel';
const NARRATION_SPEED_DEFAULT = 4; // 0.85x — the rate narration used before the stepper existed
function getNarrationSpeedLevel() { try { const v = parseInt(localStorage.getItem(NARRATION_SPEED_KEY), 10); if (v >= 1 && v <= 5) return v; } catch (e) {} return NARRATION_SPEED_DEFAULT; }
function getNarrationSpeedRate() { return NARRATION_SPEED_RATES[getNarrationSpeedLevel() - 1]; }
function setNarrationSpeedLevel(level) { level = parseInt(level, 10); if (isNaN(level)) level = NARRATION_SPEED_DEFAULT; level = Math.max(1, Math.min(5, level)); try { localStorage.setItem(NARRATION_SPEED_KEY, String(level)); } catch (e) {} applyNarrationSpeed(); updSpeedPill(); }
function applyNarrationSpeed() { try { if (state.narrationAudio) { state.narrationAudio.playbackRate = getNarrationSpeedRate(); state.narrationAudio.preservesPitch = true; } } catch (e) {} }
function updSpeedPill() { const lv = getNarrationSpeedLevel(); const n = document.getElementById('speed-level'); if (n) n.textContent = NARRATION_SPEED_LABELS[lv - 1]; const m = document.getElementById('speed-minus'); if (m) m.disabled = lv <= 1; const p = document.getElementById('speed-plus'); if (p) p.disabled = lv >= 5; }
function bindSpeedPill() { const m = document.getElementById('speed-minus'); if (m) m.addEventListener('click', () => setNarrationSpeedLevel(getNarrationSpeedLevel() - 1)); const p = document.getElementById('speed-plus'); if (p) p.addEventListener('click', () => setNarrationSpeedLevel(getNarrationSpeedLevel() + 1)); updSpeedPill(); }

function playSentenceClip(page, idx) {
  if (!state.narrationPlaying || state.narrationPageIdx !== state.currentPage) return;
  if (idx >= pageSentences(page).length) {
    stopNarration();
    scheduleAutoAdvance();
    return;
  }
  highlightSentence(idx);
  const audio = new Audio(sentenceClipUrl(page, idx));
  state.narrationAudio = audio;
  // Narration is a touch fast for young listeners — default 0.85x (level 4);
  // the speed pill in the top-right lets the teacher change it.
  // preservesPitch keeps the voice natural (default true, set explicitly).
  audio.playbackRate = getNarrationSpeedRate();
  audio.preservesPitch = true;
  audio.addEventListener('ended', () => {
    if (state.narrationPlaying && state.narrationPageIdx === state.currentPage) {
      playSentenceClip(page, idx + 1);
    }
  });
  audio.addEventListener('error', () => {
    if (state.narrationPlaying && state.narrationPageIdx === state.currentPage) {
      playSentenceClip(page, idx + 1);
    }
  });
  audio.play().then(() => {
    state.audioBlocked = false;
  }).catch(() => {
    // Autoplay blocked (no user gesture yet): stop the sequence cleanly
    // and wait for the first tap/keypress to resume (handleFirstGesture).
    // Do NOT advance on a timer — the highlight must not move with no sound.
    if (state.narrationPlaying && state.narrationPageIdx === state.currentPage && state.narrationAudio === audio) {
      state.audioBlocked = true;
      stopNarration();
    }
  });
}

function toggleNarration(page) {
  // Pressing Hear while audio is off un-mutes and plays (the button is a
  // play control; the 🔊 toggle is the master mute).
  if (!state.audioOn) { setAudioOn(true); return; }
  if (state.narrationPlaying) stopNarration();
  else playNarrationSentences(page);
}

function stopNarration() {
  // Stopping narration (page change, audio off, new narration starting)
  // also drops any pending auto-advance and any trivia wait.
  cancelAutoAdvance();
  if (state.narrationAudio) {
    state.narrationAudio.pause();
    state.narrationAudio.currentTime = 0;
    state.narrationAudio = null;
  }
  state.narrationPlaying = false;
  state.narrationPageIdx = -1;
  clearSentenceHighlight();
  if (els.hearBtn) setHearBtnLabel();
}

// ===== MASTER AUDIO + TEXT TOGGLES (persisted in localStorage) =====
const LS_AUDIO_KEY = 'story1.audioOn';
const LS_TEXT_KEY = 'story1.textOn';
const LS_AUTOADVANCE_KEY = 'story1.autoAdvance';

function loadPrefs() {
  try {
    const a = localStorage.getItem(LS_AUDIO_KEY);
    if (a !== null) state.audioOn = a === '1';
    const t = localStorage.getItem(LS_TEXT_KEY);
    if (t !== null) state.textOn = t === '1';
    const v = localStorage.getItem(LS_AUTOADVANCE_KEY);
    if (v !== null) state.autoAdvance = v === '1';
    const ver = localStorage.getItem(LS_VERSION_KEY);
    if (ver !== null) state.version = ver === 'old' ? 'old' : 'young';
  } catch (e) {}
}

// ===== STORY VERSION (younger / older kids) =====
// Mu writes the two-version texts (stories-polished/STORY01_creation.md).
// `sentences` = younger (KG) text — the existing narration clips match it.
// `sentencesOld` = older (elementary) text — needs its own clips
//   (${narrationId}-old-N.mp3), not recorded yet.
const LS_VERSION_KEY = 'biblekids.storyVersion';
// Overlay mode (owner, 2026-12-04): the map opens this reader in a
// fullscreen iframe and sets this flag just before; the level is
// already chosen there, so the title page is skipped and "Back"
// closes the overlay instead of navigating. A direct visit has no
// flag (and no parent frame), so it keeps the old behaviour.
const IS_OVERLAY = (() => {
  try { return window.self !== window.top && sessionStorage.getItem('biblekids.overlay') === '1'; }
  catch (e) { return false; }
})();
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
function pageSentences(page) {
  if (!page) return [];
  if (state.version === 'old' && Array.isArray(page.sentencesOld) && page.sentencesOld.length) return page.sentencesOld;
  return page.sentences || [];
}
function versionHasAudio() {
  // Audio availability is a runtime fact, not a version flag. The young
  // (KG) clips exist on the server (27 files); the older-version clips
  // did not exist yet, so the older version's narration stays off until
  // its files land. probeVersionAudio() HEAD-checks the first clip of
  // the current version once per session and caches the result.
  return audioProbeCache[state.version] === true;
}
// null = not probed yet; young clips are known to exist.
var audioProbeCache = { young: true, old: null };
function probeVersionAudio(page) {
  // Probe with a HEAD request (same URL pattern as sentenceClipUrl):
  // 200 = the clip exists, 404 = it does not. HEAD does not depend on
  // audio preloading, which mobile browsers often block until the user
  // taps — an Audio-element probe can hang and time out as "missing".
  if (state.version === 'young') return;
  if (audioProbeCache.old !== null || !page || !page.narrationId) return;
  audioProbeCache.old = false; // probing: do not re-probe this session
  var url = sentenceClipUrl(page, 0);
  var settled = false;
  var done = function (ok) {
    if (settled) return;
    settled = true;
    audioProbeCache.old = ok;
    if (ok) refreshHearButton();
  };
  if (typeof fetch === 'function') {
    fetch(url, { method: 'HEAD' }).then(function (r) {
      done(r.ok);
    }).catch(function () {
      done(false);
    });
    setTimeout(function () { done(false); }, 5000);
  } else {
    var probe = new Audio(url);
    probe.addEventListener('loadedmetadata', function () { done(probe.duration > 0.3); });
    probe.addEventListener('error', function () { done(false); });
    setTimeout(function () { done(false); }, 3000);
  }
}
function refreshHearButton() {
  // Re-evaluate the Hear button / autoplay gate for the current page
  // after a probe confirms the older version's clips exist.
  var page = STORY1.pages[state.currentPage];
  if (els.hearBtn) els.hearBtn.style.display = (page && page.narrationId && versionHasAudio()) ? 'inline-flex' : 'none';
  if (page) maybeAutoplayNarration(page);
}
function setVersion(v) {
  state.version = v === 'old' ? 'old' : 'young';
  try { localStorage.setItem(LS_VERSION_KEY, state.version); } catch (e) {}
}

function updateAudioToggleBtn() {
  if (!els.audioToggleBtn) return;
  els.audioToggleBtn.textContent = state.audioOn ? '🔊' : '🔇';
  els.audioToggleBtn.classList.toggle('off', !state.audioOn);
  els.audioToggleBtn.setAttribute('aria-pressed', String(state.audioOn));
  els.audioToggleBtn.setAttribute('aria-label', state.audioOn ? 'Turn audio off' : 'Turn audio on');
}

function updateTextToggleBtn() {
  if (!els.textToggleBtn) return;
  els.textToggleBtn.classList.toggle('off', !state.textOn);
  els.textToggleBtn.setAttribute('aria-pressed', String(state.textOn));
  els.textToggleBtn.setAttribute('aria-label', state.textOn ? 'Hide subtitles' : 'Show subtitles');
}

function applyTextVisibility() {
  if (!els.textPanel) return;
  els.textPanel.classList.toggle('text-off', !state.textOn);
}

// Master audio toggle: off stops any playing narration immediately and
// silences tap sounds (playSynth checks audioOn); on resumes autoplay for
// the current scene.
function setAudioOn(on) {
  state.audioOn = on;
  try { localStorage.setItem(LS_AUDIO_KEY, on ? '1' : '0'); } catch (e) {}
  updateAudioToggleBtn();
  if (!on) {
    stopNarration();
  } else {
    maybeAutoplayNarration(STORY1.pages[state.currentPage]);
  }
}

function setTextOn(on) {
  state.textOn = on;
  try { localStorage.setItem(LS_TEXT_KEY, on ? '1' : '0'); } catch (e) {}
  updateTextToggleBtn();
  applyTextVisibility();
}

function updateAutoAdvanceToggleBtn() {
  if (!els.autoAdvanceToggleBtn) return;
  els.autoAdvanceToggleBtn.classList.toggle('off', !state.autoAdvance);
  els.autoAdvanceToggleBtn.setAttribute('aria-pressed', String(state.autoAdvance));
  els.autoAdvanceToggleBtn.setAttribute('aria-label', state.autoAdvance ? 'Turn auto-advance off' : 'Turn auto-advance on');
}

// Auto-advance toggle (⏩ next to the 🔊 toggle): off cancels any pending
// advance immediately; on takes effect from the next narration end.
function setAutoAdvance(on) {
  state.autoAdvance = on;
  try { localStorage.setItem(LS_AUTOADVANCE_KEY, on ? '1' : '0'); } catch (e) {}
  updateAutoAdvanceToggleBtn();
  if (!on) cancelAutoAdvance();
}

// Autoplay: when a scene opens, its narration starts by itself (default).
// Runs on every scene change, not just the first page. If the browser
// blocks it (no user gesture yet), playSentenceClip's catch sets
// audioBlocked and the first tap/keypress resumes it.
function maybeAutoplayNarration(page) {
  if (!state.audioOn || !page || !page.narrationId || !pageSentences(page).length || !versionHasAudio()) return;
  if (state.narrationPlaying) return;
  playNarrationSentences(page);
}

// First user gesture after an autoplay block: resume narration for the
// scene currently on screen.
function handleFirstGesture() {
  if (state.audioBlocked && state.audioOn && !state.narrationPlaying) {
    state.audioBlocked = false;
    maybeAutoplayNarration(STORY1.pages[state.currentPage]);
  }
}

// Auto-advance: after a scene's narration finishes, wait a short beat
// and move to the next page by itself. Runs only when the ⏩ toggle is
// ON and audio is ON. Only scene pages advance (never the title or end
// page); the activity view never advances. Any scene interaction cancels
// a pending advance; a trivia modal holds it until the trivia closes.
function scheduleAutoAdvance() {
  cancelAutoAdvance();
  if (!state.autoAdvance || !state.audioOn) return;
  const page = STORY1.pages[state.currentPage];
  if (!page || page.type !== 'scene') return;
  if (state.currentPage >= STORY1.pages.length - 1) return;
  if (els.activityView && !els.activityView.hidden) return;
  state.autoAdvanceTimer = setTimeout(() => {
    state.autoAdvanceTimer = null;
    if (!state.autoAdvance || !state.audioOn) return;
    if (!els.triviaModal.hidden) {
      // Trivia is open: hold the advance until it closes (closeTrivia
      // re-schedules). Never yank the child away mid-question.
      state.autoAdvanceWaitingTrivia = true;
      return;
    }
    if (state.isTransitioning) return;
    goNext();
  }, 1000);
}

function cancelAutoAdvance() {
  if (state.autoAdvanceTimer !== null) {
    clearTimeout(state.autoAdvanceTimer);
    state.autoAdvanceTimer = null;
  }
  state.autoAdvanceWaitingTrivia = false;
}

// ===== STAR DISPLAY =====
function recordStoryRead() {
  // Map stars (app.js readCounts: 1/5/10 reads = 1/2/3 stars).
  // Count once per session, when the reader first reaches the end page.
  if (state.readRecorded) return;
  state.readRecorded = true;
  try {
    var counts = JSON.parse(localStorage.getItem('biblekids.readCounts') || '{}') || {};
    counts[1] = (counts[1] || 0) + 1;
    localStorage.setItem('biblekids.readCounts', JSON.stringify(counts));
  } catch (e) { /* private mode etc: stars just don't persist */ }
}

function updateStarDisplay() {
  els.quizStars.textContent = `★ ${state.quizStars} / 3`;
  els.collectStars.textContent = `★ ${state.collectedStars.size} / 6`;
  if (state.activityStar) {
    els.quizStars.textContent += ' 🎨';
  }
}

// ===== PROGRESS DOTS =====
function renderProgress() {
  els.progress.innerHTML = '';
  STORY1.pages.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'progress-dot' + (i === state.currentPage ? ' active' : '');
    dot.dataset.page = i;
    dot.addEventListener('click', () => goToPage(i));
    els.progress.appendChild(dot);
  });
}

// ===== LAYER CREATION =====
function createLayerEl(layer, pageIdx) {
  const el = document.createElement('img');
  el.className = 'layer';
  el.src = layer.src;
  el.dataset.layerId = layer.id;
  el.draggable = false;
  
  // Inline styles for position
  const style = [];
  if (layer.left !== undefined) style.push(`left:${layer.left}`);
  if (layer.right !== undefined) style.push(`right:${layer.right}`);
  if (layer.top !== undefined) style.push(`top:${layer.top}`);
  if (layer.bottom !== undefined) style.push(`bottom:${layer.bottom}`);
  if (layer.width !== undefined) style.push(`width:${layer.width}`);
  el.style.cssText = style.join(';');
  
  // Idle animation class
  if (layer.idle) el.classList.add(layer.idle);
  
  // Tap handler (a drag suppresses the tap action: see makeLayerDraggable).
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (el.dataset.justDragged === '1') {
      delete el.dataset.justDragged;
      return;
    }
    handleLayerTap(layer, el, pageIdx);
  });
  // Draggable: kids drag the floating picture around the scene.
  makeLayerDraggable(el);
  
  return el;
}

function handleLayerTap(layer, el, pageIdx) {
  // Playing with a scene cancels a pending auto-advance: never yank
  // the child away mid-play.
  cancelAutoAdvance();
  const page = STORY1.pages[pageIdx];
  
  switch (layer.tap) {
    case 'bounce':
      el.classList.add('tap-bounce');
      playSynth('pop');
      setTimeout(() => el.classList.remove('tap-bounce'), 300);
      break;
    // Character-fitting tap actions: each animal does its own thing.
    case 'trumpet': // elephant: rears and shakes its trunk
      el.classList.add('tap-trumpet');
      playSynth('trumpet');
      setTimeout(() => el.classList.remove('tap-trumpet'), 600);
      break;
    case 'leap': // dolphin / fish / whale / shark: jumps out of the water
      el.classList.add('tap-leap');
      playSynth('splash');
      setTimeout(() => el.classList.remove('tap-leap'), 600);
      break;
    case 'dance': // monkey: dances side to side
      el.classList.add('tap-dance');
      playSynth('pop');
      setTimeout(() => el.classList.remove('tap-dance'), 600);
      break;
    case 'hide': // turtle / oyster / crab: ducks into its shell
      el.classList.add('tap-hide');
      playSynth('pop');
      setTimeout(() => el.classList.remove('tap-hide'), 600);
      break;
    case 'fly': // pelican / bird / butterfly: flies up and back
      el.classList.add('tap-fly');
      playSynth('chime');
      setTimeout(() => el.classList.remove('tap-fly'), 800);
      break;
    case 'wave': // giraffe: sways and waves hello
      el.classList.add('tap-wave');
      playSynth('chime');
      setTimeout(() => el.classList.remove('tap-wave'), 600);
      break;
    case 'run': // rhino / donkey: dashes sideways and back
      el.classList.add('tap-run');
      playSynth('buzz');
      setTimeout(() => el.classList.remove('tap-run'), 550);
      break;
    case 'startle': // surprise: jumps, then settles
      el.classList.add('tap-startle');
      playSynth('pop');
      setTimeout(() => el.classList.remove('tap-startle'), 500);
      break;
    case 'float':
      el.classList.add('fading');
      playSynth('chime');
      setTimeout(() => {
        el.classList.remove('fading');
      }, 800);
      break;
    case 'splash':
      el.style.transform = 'scale(1.5)';
      el.style.opacity = '0';
      playSynth('splash');
      setTimeout(() => {
        el.style.transform = '';
        el.style.opacity = '';
      }, 400);
      break;
    case 'planet':
      handlePlanetTap(layer, el);
      break;
    case 'adam':
      el.classList.add('tap-bounce');
      playSynth('lowchime');
      setTimeout(() => el.classList.remove('tap-bounce'), 300);
      break;
    case 'eve':
      el.classList.add('tap-bounce');
      playSynth('highchime');
      setTimeout(() => el.classList.remove('tap-bounce'), 300);
      break;
    case 'wake':
      if (!state.scene8awake) {
        state.scene8awake = true;
        document.querySelectorAll('.stage-layers .layer[data-layer-id]').forEach(l => {
          l.classList.remove('zzz');
          l.classList.add('tap-bounce');
          setTimeout(() => l.classList.remove('tap-bounce'), 500);
        });
        playSynth('wake');
        showWakeBubbles();
      }
      break;
  }
}

function handlePlanetTap(layer, el) {
  const planets = Array.from(els.stageLayers.querySelectorAll('.layer[data-layer-id^="mercury"], .layer[data-layer-id^="venus"], .layer[data-layer-id^="earth"], .layer[data-layer-id^="mars"], .layer[data-layer-id^="jupiter"], .layer[data-layer-id^="saturn"], .layer[data-layer-id^="uranus"], .layer[data-layer-id^="neptune"]'));
  planets.sort((a, b) => {
    const orderA = STORY1.pages[5].layers.find(l => l.id === a.dataset.layerId)?.order ?? 0;
    const orderB = STORY1.pages[5].layers.find(l => l.id === b.dataset.layerId)?.order ?? 0;
    return orderA - orderB;
  });
  
  const currentIdx = planets.findIndex(p => p.dataset.layerId === layer.id);
  const nextIdx = (currentIdx + 1) % planets.length;
  
  // Hide current
  el.style.opacity = '0';
  el.style.pointerEvents = 'none';
  
  // Highlight next
  const nextEl = planets[nextIdx];
  nextEl.classList.add('tap-bounce');
  playSynth('chime');
  setTimeout(() => nextEl.classList.remove('tap-bounce'), 500);
  
  // Restore after cycle? Spec says tapping cycles through all 8 and wraps.
  // We'll restore hidden ones when they become "next" again.
  // Actually, spec: "tapping cycles through all 8 and wraps" - so each tap hides current, highlights next.
  // When we wrap around, the previously hidden ones should reappear.
  // Let's track hidden planets.
  if (!state.hiddenPlanets) state.hiddenPlanets = new Set();
  state.hiddenPlanets.add(layer.id);
  
  // If next was hidden, show it
  if (state.hiddenPlanets.has(nextEl.dataset.layerId)) {
    state.hiddenPlanets.delete(nextEl.dataset.layerId);
    nextEl.style.opacity = '';
    nextEl.style.pointerEvents = '';
  }
}

function showWakeBubbles() {
  const layers = els.stageLayers.querySelectorAll('.layer');
  layers.forEach((el, i) => {
    setTimeout(() => {
      const bubble = document.createElement('div');
      bubble.className = 'wake-bubble';
      bubble.textContent = 'Good morning!';
      el.parentNode.appendChild(bubble);
      const rect = el.getBoundingClientRect();
      const stageRect = el.parentNode.getBoundingClientRect();
      bubble.style.left = (rect.left - stageRect.left + rect.width / 2) + 'px';
      bubble.style.top = (rect.top - stageRect.top) + 'px';
      setTimeout(() => bubble.remove(), 2000);
    }, i * 100);
  });
}

// The audio/text toggles float at the stage's top-right corner. If a
// collectible star would sit underneath them, push it just below the
// toggle row so it stays visible and tappable. Runs on live rects, so it
// holds at any viewport size (including short landscape stages, where a
// fixed % offset would still overlap).
function avoidToggleOverlap(star) {
  const toggles = document.getElementById('stage-toggles');
  if (!toggles || !star.isConnected) return;
  const t = toggles.getBoundingClientRect();
  const s = star.getBoundingClientRect();
  const overlap = s.left < t.right && s.right > t.left && s.top < t.bottom && s.bottom > t.top;
  if (overlap) {
    const stageTop = star.parentNode.getBoundingClientRect().top;
    star.style.top = (t.bottom - stageTop + 8) + 'px';
    star.style.bottom = '';
  }
}

// ===== PAGE RENDERING =====
function renderPage(pageIdx) {
  const page = STORY1.pages[pageIdx];
  
  // Background
  if (page.type === 'title' || page.type === 'end') {
    els.stageBg.style.backgroundImage = `url('${page.bg}')`;
    els.stageBg.classList.remove('day');
    els.stageBg.style.opacity = page.type === 'end' ? '0.5' : '1';
    // Remove any alt bg
    const altBg = els.stageBg.querySelector('.bg-alt');
    if (altBg) altBg.remove();
  } else if (page.special === 'daynight') {
    // Dual background crossfade: dark scene is the base background, the
    // light scene is an overlay child. Toggling fades only the overlay.
    els.stageBg.style.backgroundImage = `url('${page.bgAlt}')`;
    els.stageBg.style.opacity = '1';
    let altBg = els.stageBg.querySelector('.bg-alt');
    if (!altBg) {
      altBg = document.createElement('div');
      altBg.className = 'bg-alt';
      els.stageBg.appendChild(altBg);
    }
    altBg.style.backgroundImage = `url('${page.bg}')`;
    altBg.style.opacity = state.dayNightLight ? '1' : '0';
  } else {
    els.stageBg.style.backgroundImage = `url('${page.bg}')`;
    els.stageBg.classList.remove('day');
    els.stageBg.style.opacity = '1';
    const altBg = els.stageBg.querySelector('.bg-alt');
    if (altBg) altBg.remove();
  }
  
  // Layers
  els.stageLayers.innerHTML = '';
  page.layers.forEach(layer => {
    const el = createLayerEl(layer, pageIdx);
    els.stageLayers.appendChild(el);
  });
  
  // Restore hidden planets if on scene4
  if (pageIdx === 5 && state.hiddenPlanets) {
    state.hiddenPlanets.forEach(id => {
      const el = els.stageLayers.querySelector(`[data-layer-id="${id}"]`);
      if (el) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      }
    });
  }
  
  // Collectible star (remove any previous page's star first)
  els.stage.querySelectorAll('.collect-star').forEach(s => s.remove());
  if (page.collectStar && !state.collectedStars.has(pageIdx)) {
    const star = document.createElement('div');
    star.className = 'collect-star';
    star.dataset.page = pageIdx;
    star.textContent = '★';
    const pos = page.starPos;
    if (pos.left !== undefined) star.style.left = pos.left;
    if (pos.right !== undefined) star.style.right = pos.right;
    if (pos.top !== undefined) star.style.top = pos.top;
    if (pos.bottom !== undefined) star.style.bottom = pos.bottom;
    star.addEventListener('click', (e) => {
      e.stopPropagation();
      collectStar(pageIdx, star);
    });
    (els.stageLayers || els.stage).appendChild(star);
    avoidToggleOverlap(star);
  }
  
  // Text panel: subtitle overlay at the bottom of the stage for scenes,
  // taller card panel for title/end pages.
  clearSentenceHighlight();
  if (page.type === 'title') {
    els.textPanel.classList.add('panel-card');
    els.textPanel.classList.remove('subtitle-mode');
    els.sceneText.innerHTML = `<h1 class="sentence" data-i="0">${page.title}</h1><p>${page.subtitle}</p><p class="version-prompt">Choose your version</p><div class="version-choice"><button id="version-young-btn" class="version-btn${state.version === 'young' ? ' selected' : ''}"><span class="version-btn-title">🧒 Lower</span><span class="version-btn-sub">Ages 4–7 · Short and simple</span></button><button id="version-old-btn" class="version-btn${state.version === 'old' ? ' selected' : ''}"><span class="version-btn-title">🧑 Upper</span><span class="version-btn-sub">Ages 8–12 · More detail</span></button></div>`;
    document.getElementById('version-young-btn')?.addEventListener('click', () => { setVersion('young'); goToPage(1); enterFullscreen(); });
    document.getElementById('version-old-btn')?.addEventListener('click', () => { setVersion('old'); goToPage(1); enterFullscreen(); });
    if (els.hearBtn) els.hearBtn.style.display = page.narrationId ? 'inline-flex' : 'none';
  } else if (page.type === 'end') {
    els.textPanel.classList.add('panel-card');
    els.textPanel.classList.remove('subtitle-mode');
    els.sceneText.innerHTML = `<h1>${page.title}</h1><p>${page.text}</p><div class="end-buttons"><button id="play-again-btn" class="btn-primary">Play Again</button><button id="try-activity-btn" class="btn-secondary">Try the Activity</button><button id="back-stories-btn" class="btn-secondary">Back to Stories</button></div>`;
    document.getElementById('play-again-btn')?.addEventListener('click', () => goToPage(0));
    document.getElementById('try-activity-btn')?.addEventListener('click', () => showActivity());
    document.getElementById('back-stories-btn')?.addEventListener('click', () => closeToMap());
    if (els.hearBtn) els.hearBtn.style.display = 'none';
  } else {
    els.textPanel.classList.add('subtitle-mode');
    els.textPanel.classList.remove('panel-card');
    els.sceneText.innerHTML = pageSentences(page).map((s, i) => `<span class="sentence" data-i="${i}">${s}</span>`).join(' ');
    highlightSentence(0); // One sentence at a time: show the first until narration advances it.
    if (els.hearBtn) els.hearBtn.style.display = (page.narrationId && versionHasAudio()) ? 'inline-flex' : 'none';
    // Older version: probe once per session whether its clips exist yet.
    probeVersionAudio(page);
  }

  // Hear button: sentence-by-sentence narration with highlight
  if (els.hearBtn) els.hearBtn.onclick = () => toggleNarration(page);
  
  // Hide text toggle
  if (els.hideTextBtn) els.hideTextBtn.onclick = () => {
    els.textPanel.classList.toggle('hidden');
    els.hideTextBtn.textContent = els.textPanel.classList.contains('hidden') ? 'Show text' : 'Hide text';
  };
  
  // Navigation buttons
  els.prevBtn.disabled = pageIdx === 0;
  els.nextBtn.disabled = pageIdx === STORY1.pages.length - 1;
  
  // Progress
  renderProgress();

  // No auto quiz popup: the quiz opens only when the child taps the
  // Quiz button (owner, 2026-11-10).

  // Master text toggle survives page renders (renderPage never clears it,
  // but re-apply so a fresh panel state can't leak the subtitle back on).
  applyTextVisibility();
}

function showPage(pageIdx) {
  if (state.isTransitioning || pageIdx === state.currentPage) return;
  if (pageIdx < 0 || pageIdx >= STORY1.pages.length) return;
  
  state.isTransitioning = true;
  els.textPanel.classList.add('transitioning');
  els.stage.classList.add('fading');
  
  stopNarration();
  
  setTimeout(() => {
    state.currentPage = pageIdx;
    renderPage(pageIdx);
    if (pageIdx === STORY1.pages.length - 1) recordStoryRead();
    els.stage.classList.remove('fading');
    els.textPanel.classList.remove('transitioning');
    state.isTransitioning = false;
    // Narration autoplays for the new scene (default on).
    maybeAutoplayNarration(STORY1.pages[pageIdx]);

  }, 400);
}

function goToPage(pageIdx) {
  showPage(pageIdx);
}

function goPrev() {
  if (state.currentPage > 0) showPage(state.currentPage - 1);
}
function goNext() {
  if (state.currentPage < STORY1.pages.length - 1) showPage(state.currentPage + 1);
}

// ===== COLLECTIBLE STARS =====
function collectStar(pageIdx, starEl) {
  cancelAutoAdvance();
  if (state.collectedStars.has(pageIdx)) return;
  state.collectedStars.add(pageIdx);
  starEl.classList.add('collected');
  playSynth('chime');
  
  // Fly to header animation
  const headerStar = els.collectStars;
  const starRect = starEl.getBoundingClientRect();
  const headerRect = headerStar.getBoundingClientRect();
  const flying = document.createElement('div');
  flying.className = 'flying-star';
  flying.textContent = '★';
  flying.style.left = starRect.left + 'px';
  flying.style.top = starRect.top + 'px';
  document.body.appendChild(flying);
  
  requestAnimationFrame(() => {
    flying.style.transform = `translate(${headerRect.left - starRect.left}px, ${headerRect.top - starRect.top}px) scale(0.5)`;
    flying.style.opacity = '0';
  });
  
  setTimeout(() => {
    flying.remove();
    updateStarDisplay();
  }, 600);
}

// ===== TRIVIA SYSTEM =====
// Quiz opens only from the floating Quiz button (no auto popup).
// Shows the current page's quiz if it has one, else the first
// unanswered quiz, else the first quiz again (replay).
function openQuizForCurrentPage() {
  const page = STORY1.pages[state.currentPage];
  let triviaId = page && page.triviaOnFirstShow ? page.triviaOnFirstShow : null;
  if (!triviaId) {
    const next = STORY1.trivia.find(t => !state.triviaAnswered.has(t.id));
    triviaId = next ? next.id : STORY1.trivia[0].id;
  }
  showTrivia(triviaId);
}

function showTrivia(triviaId) {
  const trivia = STORY1.trivia.find(t => t.id === triviaId);
  if (!trivia) return;
  
  els.triviaTitle.textContent = trivia.question;
  els.triviaBody.innerHTML = '';
  
  if (trivia.type === 'image') {
    const row = document.createElement('div');
    row.className = 'trivia-options-row';
    trivia.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'trivia-option';
      btn.dataset.optionId = opt.id;
      btn.innerHTML = `<img src="${opt.img}" alt="${opt.label}"><span>${opt.label}</span>`;
      btn.addEventListener('click', () => handleTriviaAnswer(triviaId, opt.id, btn, trivia.multiTry));
      row.appendChild(btn);
    });
    els.triviaBody.appendChild(row);
  } else {
    const row = document.createElement('div');
    row.className = 'trivia-options-row';
    trivia.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'trivia-option';
      btn.dataset.optionId = opt.id;
      btn.textContent = opt.label;
      btn.addEventListener('click', () => handleTriviaAnswer(triviaId, opt.id, btn, trivia.multiTry));
      row.appendChild(btn);
    });
    els.triviaBody.appendChild(row);
  }
  
  els.triviaModal.hidden = false;
  els.triviaModal.classList.add('open');
}

function handleTriviaAnswer(triviaId, optionId, btn, multiTry) {
  const trivia = STORY1.trivia.find(t => t.id === triviaId);
  const option = trivia.options.find(o => o.id === optionId);
  const isCorrect = option.correct;
  
  if (isCorrect) {
    btn.classList.add('correct');
    playSynth('chime');
    if (!state.triviaAnswered.has(triviaId)) {
      state.triviaAnswered.add(triviaId);
      state.quizStars++;
      updateStarDisplay();
    }
    // Hide other options
    els.triviaBody.querySelectorAll('.trivia-option').forEach(b => {
      if (b !== btn) b.style.display = 'none';
    });
    setTimeout(() => closeTrivia(), 1000);
  } else {
    btn.classList.add('wrong');
    playSynth('buzz');
    if (!multiTry) {
      // One shot - lock and show result
      els.triviaBody.querySelectorAll('.trivia-option').forEach(b => {
        b.disabled = true;
        const opt = trivia.options.find(o => o.id === b.dataset.optionId);
        if (opt.correct) b.classList.add('correct');
      });
      const msg = document.createElement('div');
      msg.className = 'trivia-feedback';
      msg.textContent = isCorrect ? 'Correct!' : 'Try again next time!';
      els.triviaBody.appendChild(msg);
      if (!state.triviaAnswered.has(triviaId)) {
        state.triviaAnswered.add(triviaId);
        if (isCorrect) {
          state.quizStars++;
          updateStarDisplay();
        }
      }
      setTimeout(() => closeTrivia(), 1200);
    }
  }
}

function closeTrivia() {
  els.triviaModal.classList.remove('open');
  els.triviaModal.hidden = true;
  // An advance held back by this trivia now gets its short beat.
  if (state.autoAdvanceWaitingTrivia) {
    state.autoAdvanceWaitingTrivia = false;
    scheduleAutoAdvance();
  }
}

// ===== ACTIVITY VIEW =====
function showActivity() {
  els.activityView.hidden = false;
  els.activityView.classList.add('open');
  renderActivityGrid();
}

function hideActivity() {
  els.activityView.classList.remove('open');
  els.activityView.hidden = true;
}

function renderActivityGrid() {
  els.activityGrid.innerHTML = '';
  // Shuffle once per session
  if (!state.activityOrder.length) {
    state.activityOrder = [...STORY1.activityBackgrounds].sort(() => Math.random() - 0.5);
  }
  state.activityOrder.forEach((bg, i) => {
    const card = document.createElement('div');
    card.className = 'activity-card';
    card.dataset.index = i;
    card.dataset.correctIndex = STORY1.activityBackgrounds.indexOf(bg);
    card.style.backgroundImage = `url('${bg}')`;
    card.draggable = true;
    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);
    card.addEventListener('dragover', handleDragOver);
    card.addEventListener('drop', handleDrop);
    card.addEventListener('click', () => handleCardTap(card));
    els.activityGrid.appendChild(card);
  });
}

function handleDragStart(e) {
  e.target.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  state.activitySelected = e.target;
}
function handleDragEnd(e) {
  e.target.classList.remove('dragging');
}
function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}
function handleDrop(e) {
  e.preventDefault();
  const target = e.target.closest('.activity-card');
  if (target && target !== state.activitySelected) {
    swapCards(state.activitySelected, target);
  }
}
function handleCardTap(card) {
  if (state.activitySelected === card) {
    card.classList.remove('selected');
    state.activitySelected = null;
  } else if (state.activitySelected) {
    // Tap a second card to swap with the selected one (touch fallback).
    swapCards(state.activitySelected, card);
  } else {
    card.classList.add('selected');
    state.activitySelected = card;
  }
}
function swapCards(a, b) {
  if (a === b) return;
  const parent = els.activityGrid;
  // True position exchange (the old code moved one card past the other).
  const aNext = a.nextElementSibling;
  const bNext = b.nextElementSibling;
  if (aNext === b) {
    parent.insertBefore(b, a);
  } else if (bNext === a) {
    parent.insertBefore(a, b);
  } else {
    parent.insertBefore(a, bNext);
    parent.insertBefore(b, aNext);
  }
  // Update indices
  Array.from(parent.children).forEach((child, i) => child.dataset.index = i);
  state.activitySelected = null;
  parent.querySelectorAll('.selected').forEach(c => c.classList.remove('selected'));
}

function checkActivity() {
  let allCorrect = true;
  const cards = Array.from(els.activityGrid.children);
  cards.forEach((card, i) => {
    const correctIdx = parseInt(card.dataset.correctIndex);
    const old = card.querySelector('.result');
    if (old) old.remove();
    const mark = document.createElement('div');
    if (i === correctIdx) {
      card.classList.add('right');
      card.classList.remove('wrong', 'shake');
      mark.className = 'result correct';
      mark.textContent = '✓';
    } else {
      card.classList.add('wrong', 'shake');
      card.classList.remove('right');
      mark.className = 'result wrong';
      mark.textContent = '✗';
      allCorrect = false;
      setTimeout(() => card.classList.remove('shake'), 500);
    }
    card.appendChild(mark);
  });
  if (allCorrect && !state.activityStar) {
    state.activityStar = true;
    updateStarDisplay();
    playSynth('fanfare');
    const msg = document.createElement('div');
    msg.className = 'activity-success';
    msg.textContent = 'You did it! 🎉';
    els.activityGrid.parentNode.insertBefore(msg, els.activityGrid.nextSibling);
    setTimeout(() => msg.remove(), 3000);
  }
}

// ===== DAY/NIGHT TOGGLE (Scene 1) =====
function toggleDayNight() {
  if (state.currentPage !== 2) return;
  cancelAutoAdvance();
  state.dayNightLight = !state.dayNightLight;
  const altBg = els.stageBg.querySelector('.bg-alt');
  if (!altBg) return;
  altBg.style.opacity = state.dayNightLight ? '1' : '0';
  playSynth('chime');
}

// ===== DRAG LAYERS =====
// Kids drag the floating pictures around the scene to play with them.
// Dragging a picture must NEVER turn the page: there is no swipe
// navigation at all (pages change only via Prev/Next, the progress
// dots, or the keyboard arrows). A drag moves the picture; a plain
// tap (no real move) still plays the picture's tap action.
function makeLayerDraggable(el) {
  let drag = null;
  el.addEventListener('pointerdown', (e) => {
    // A scene interaction cancels a pending auto-advance.
    cancelAutoAdvance();
    const stageRect = els.stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    drag = {
      startX: e.clientX, startY: e.clientY,
      startLeft: r.left - stageRect.left,
      startTop: r.top - stageRect.top,
      moved: false
    };
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 8) return;
    if (!drag.moved) {
      drag.moved = true;
      el.classList.add('dragging');
      // Switch to left/top positioning so the drag controls the spot.
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    }
    const stageRect = els.stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    let nx = drag.startLeft + dx;
    let ny = drag.startTop + dy;
    // Keep the picture inside the stage.
    nx = Math.max(0, Math.min(nx, stageRect.width - r.width));
    ny = Math.max(0, Math.min(ny, stageRect.height - r.height));
    el.style.left = (nx / stageRect.width * 100).toFixed(2) + '%';
    el.style.top = (ny / stageRect.height * 100).toFixed(2) + '%';
  });
  const endDrag = () => {
    if (!drag) return;
    const wasDrag = drag.moved;
    drag = null;
    el.classList.remove('dragging');
    if (wasDrag) el.dataset.justDragged = '1';
  };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
}

// ===== FULLSCREEN =====
// navigationUI: 'hide' asks the browser to hide its own navigation UI
// (incl. the bottom fullscreen-exit hint bar) so fullscreen is clean.
function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else {
    // Fullscreen the whole document so the trivia modal and activity view
    // (fixed elements) stay visible. Works on Android Chrome.
    document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  }
}
// Enter fullscreen (owner, 2026-11-19): the version-choice tap starts the
// story in fullscreen. Called from the tap handler, so the browser allows
// it (a tap on this page is a valid gesture).
function enterFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  }
}

function updateFullscreenBtn() {
  if (!els.fullscreenBtn) return;
  els.fullscreenBtn.textContent = document.fullscreenElement ? '✕ Exit fullscreen' : '⛶ Fullscreen';
}

// ===== EVENT LISTENERS =====
function bindEvents() {
  els.prevBtn.addEventListener('click', goPrev);
  els.nextBtn.addEventListener('click', goNext);
  els.activityBtn.addEventListener('click', showActivity);
  const quizBtn = document.getElementById('quiz-btn');
  if (quizBtn) quizBtn.addEventListener('click', openQuizForCurrentPage);
  els.fullscreenBtn.addEventListener('click', toggleFullscreen);
  const exitBtn = document.getElementById('fullscreen-exit-btn');
  if (exitBtn) exitBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenBtn);
  els.audioToggleBtn.addEventListener('click', () => setAudioOn(!state.audioOn));
  els.autoAdvanceToggleBtn.addEventListener('click', () => setAutoAdvance(!state.autoAdvance));
  els.textToggleBtn.addEventListener('click', () => setTextOn(!state.textOn));
  bindSpeedPill();
  // The toggles sit inside the stage: their clicks must not reach the
  // stage's day/night toggle (same as the text panel below).
  document.getElementById('stage-toggles').addEventListener('click', (e) => e.stopPropagation());
  // A resize/orientation change can move the stage under a fixed-% star;
  // re-check the star against the toggle row.
  window.addEventListener('resize', () => {
    const star = els.stage && els.stage.querySelector('.collect-star');
    if (star) avoidToggleOverlap(star);
  });
  // Resume autoplay after a browser block, on the first user gesture.
  document.addEventListener('pointerdown', handleFirstGesture, true);
  document.addEventListener('keydown', handleFirstGesture, true);
  els.activityBack.addEventListener('click', hideActivity);
  els.activityCheck.addEventListener('click', checkActivity);

  // The text panel sits inside the stage: its clicks must not reach the
  // stage's day/night toggle.
  els.textPanel.addEventListener('click', (e) => e.stopPropagation());
  
  // Stage click for day/night
  els.stage.addEventListener('click', toggleDayNight);
  // A tap on the stage background (layers, stars and toggles stop
  // propagation or cancel in their own handlers) drops a pending advance.
  els.stage.addEventListener('click', cancelAutoAdvance);
  
  // No swipe page-turn: dragging moves the floating pictures, it
  // never changes the page (kids drag pictures to play with them).
  
  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    else if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'Escape') {
      if (els.triviaModal.classList.contains('open')) closeTrivia();
      else if (els.activityView.classList.contains('open')) hideActivity();
    }
  });
}

// ===== SELF-TEST =====
function initSelfTest() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('selftest') === '1') {
    state.selfTestMode = true;
    // Reuse the #selftest div already in the HTML (a second element with
    // the same id would make getElementById find the hidden one).
    const div = document.getElementById('selftest');
    div.hidden = false;
    logSelfTest('Self-test started');
    runSelfTestStep();
  }
}

function logSelfTest(msg, pass = true) {
  const div = document.getElementById('selftest');
  if (div) {
    const line = document.createElement('div');
    line.textContent = (pass ? 'PASS: ' : 'FAIL: ') + msg;
    line.style.color = pass ? '#0f0' : '#f00';
    div.appendChild(line);
    div.scrollTop = div.scrollHeight;
  }
  state.selfTestLog.push({msg, pass});
  const passes = state.selfTestLog.filter(l => l.pass).length;
  const total = state.selfTestLog.length;
  document.title = `SELFTEST ${passes === total ? 'PASS' : 'FAIL'} ${passes}/${total}`;
}

async function runSelfTestStep() {
  if (!state.selfTestMode) return;
  
  const steps = [
    // Entry: autoplay must be attempted on load, before any page change.
    // (Default is now Upper — owner, 2026-12-04 — whose narration clips
    // do not exist yet, so there is nothing to attempt for it; the step
    // passes when the current version has no audio, and still requires
    // a real attempt when it does.)
    async () => { await wait(600); logSelfTest('Autoplay attempted on entry', state.audioBlocked || state.narrationPlaying || !versionHasAudio()); },
    // Page 0: Title
    async () => { showPage(0); await wait(100); logSelfTest('Page 0 rendered'); },
    async () => { document.getElementById('version-young-btn')?.click(); await wait(500); logSelfTest('Version button clicked'); },
    // New UI: fullscreen button, subtitle overlay, sentence highlight
    async () => { logSelfTest('Fullscreen button present', !!document.getElementById('fullscreen-btn')); },
    async () => {
      const r = els.textPanel.getBoundingClientRect();
      const s = els.stage.getBoundingClientRect();
      const pos = getComputedStyle(els.textPanel).position;
      logSelfTest('Subtitle overlay at bottom of stage', pos === 'absolute' && r.bottom <= s.bottom + 2 && r.bottom > s.bottom - 160);
    },
    async () => {
      const spans = els.sceneText.querySelectorAll('.sentence');
      const countOk = spans.length === pageSentences(STORY1.pages[1]).length;
      highlightSentence(0);
      const first = els.sceneText.querySelector('.sentence.active');
      const firstOk = !!first && first.dataset.i === '0';
      highlightSentence(1);
      const second = els.sceneText.querySelector('.sentence.active');
      const secondOk = !!second && second.dataset.i === '1' && !spans[0].classList.contains('active');
      clearSentenceHighlight();
      const clipsOk = await checkSentenceClips(1);
      logSelfTest('Sentence highlight advances + clips load', countOk && firstOk && secondOk && clipsOk);
    },
    // New UI: audio + text master toggles (top-left), autoplay
    async () => {
      const audioBtn = document.getElementById('audio-toggle-btn');
      const textBtn = document.getElementById('text-toggle-btn');
      const present = !!audioBtn && !!textBtn;
      const audioDefaultOn = state.audioOn === true && audioBtn.textContent === '🔊';
      const textDefaultOn = state.textOn === true;
      logSelfTest('Audio + text toggles present, on by default', present && audioDefaultOn && textDefaultOn);
    },
    async () => {
      // Audio toggle off: icon flips to 🔇, narration stops, choice persists.
      setAudioOn(false);
      const offOk = state.audioOn === false && els.audioToggleBtn.textContent === '🔇'
        && state.narrationPlaying === false
        && localStorage.getItem('story1.audioOn') === '0';
      setAudioOn(true);
      const onOk = state.audioOn === true && els.audioToggleBtn.textContent === '🔊'
        && localStorage.getItem('story1.audioOn') === '1';
      stopNarration();
      logSelfTest('Audio toggle mutes all audio + persists', offOk && onOk);
    },
    async () => {
      // Autoplay: opening a scene starts its narration (first sentence
      // highlighted synchronously, before any async play() rejection).
      stopNarration();
      setAudioOn(true);
      maybeAutoplayNarration(STORY1.pages[state.currentPage]);
      const started = state.narrationPlaying === true
        && els.sceneText.querySelector('.sentence.active') !== null;
      stopNarration();
      logSelfTest('Autoplay starts narration on scene open', started);
    },
    async () => {
      // Text toggle off hides the whole subtitle bar; on shows it again.
      setTextOn(false);
      const hiddenOk = els.textPanel.classList.contains('text-off')
        && getComputedStyle(els.textPanel).display === 'none'
        && localStorage.getItem('story1.textOn') === '0';
      setTextOn(true);
      const shownOk = !els.textPanel.classList.contains('text-off')
        && getComputedStyle(els.textPanel).display !== 'none'
        && localStorage.getItem('story1.textOn') === '1';
      logSelfTest('Text toggle hides/shows subtitle + persists', hiddenOk && shownOk);
    },
    // Auto-advance: new ⏩ toggle next to the 🔊 toggle, on by default.
    async () => {
      const btn = document.getElementById('autoadvance-toggle-btn');
      const present = !!btn && document.getElementById('stage-toggles').contains(btn);
      const defaultOn = state.autoAdvance === true && !btn.classList.contains('off');
      logSelfTest('Auto-advance toggle present next to audio, on by default', present && defaultOn);
    },
    async () => {
      // Narration ending advances to the next page after a short beat.
      stopNarration();
      setAudioOn(true);
      setAutoAdvance(true);
      endNarrationForTest();
      await wait(2000);
      const advanced = state.currentPage === 2;
      stopNarration();
      logSelfTest('Auto-advance fires after narration ends', advanced);
    },
    async () => {
      // Toggle off: narration ending does NOT advance; choice persists.
      setAutoAdvance(false);
      const offOk = state.autoAdvance === false
        && els.autoAdvanceToggleBtn.classList.contains('off')
        && localStorage.getItem('story1.autoAdvance') === '0';
      endNarrationForTest();
      await wait(1800);
      const stayed = state.currentPage === 2;
      setAutoAdvance(true);
      const onOk = state.autoAdvance === true
        && !els.autoAdvanceToggleBtn.classList.contains('off')
        && localStorage.getItem('story1.autoAdvance') === '1';
      logSelfTest('Auto-advance toggle off blocks advance + persists', offOk && stayed && onOk);
    },
    async () => {
      // A scene tap cancels a pending advance.
      showPage(3);
      await wait(600);
      endNarrationForTest();
      const layer = els.stageLayers.querySelector('.layer');
      if (layer) layer.click();
      await wait(1800);
      const stayed = state.currentPage === 3;
      logSelfTest('Scene tap cancels pending advance', stayed);
    },
    async () => {
      // No advance while a trivia modal is open.
      showTrivia(1);
      await wait(200);
      const modalOpen = !els.triviaModal.hidden;
      endNarrationForTest();
      await wait(1800);
      const held = state.currentPage === 3 && !els.triviaModal.hidden;
      logSelfTest('No advance while trivia open', modalOpen && held);
    },
    async () => {
      // Advance resumes once the trivia closes.
      closeTrivia();
      await wait(2000);
      const resumed = state.currentPage === 4;
      stopNarration();
      logSelfTest('Advance resumes after trivia closes', resumed);
    },
    async () => {
      // Keep the rest of the test stable: auto-advance OFF, back on scene 0.
      // (Page 4's trivia re-opens 500ms after landing; let it open, then close it.)
      await wait(700);
      closeTrivia();
      stopNarration();
      setAutoAdvance(false);
      showPage(1);
      await wait(600);
      logSelfTest('Auto-advance off for remaining steps, back on scene 0', state.currentPage === 1);
    },
    // Page 1: Scene 0 - tap all layers
    async () => { await tapAllLayers(1); logSelfTest('Scene 0 layers tapped'); },
    async () => { collectStarIfPresent(1); logSelfTest('Scene 0 star collected'); },
    // Page 2: Scene 1 - toggle day/night
    async () => { showPage(2); await wait(500); toggleDayNight(); await wait(700); toggleDayNight(); await wait(700); logSelfTest('Day/night toggled'); },
    async () => { collectStarIfPresent(2); logSelfTest('Scene 1 star collected'); },
    // Page 3: Scene 2 - tap clouds
    async () => { showPage(3); await wait(500); await tapAllLayers(3); logSelfTest('Scene 2 clouds tapped'); },
    // Page 4: Scene 3 - tap splash, answer trivia Q1
    async () => { showPage(4); await wait(500); await tapAllLayers(4); await wait(500); answerTriviaSelfTest(1); logSelfTest('Scene 3 splash + trivia Q1'); },
    async () => { collectStarIfPresent(4); logSelfTest('Scene 3 star collected'); },
    // Page 5: Scene 4 - tap planets cycle
    async () => { showPage(5); await wait(500); await tapPlanetsCycle(); logSelfTest('Scene 4 planets cycled'); },
    // Page 6: Scene 5 - tap layers
    async () => { showPage(6); await wait(500); await tapAllLayers(6); logSelfTest('Scene 5 layers tapped'); },
    async () => { collectStarIfPresent(6); logSelfTest('Scene 5 star collected'); },
    // Page 7: Scene 6 - tap layers
    async () => { showPage(7); await wait(500); await tapAllLayers(7); logSelfTest('Scene 6 layers tapped'); },
    // Page 8: Scene 7 - tap adam/eve, answer trivia Q2
    async () => { showPage(8); await wait(500); await tapAllLayers(8); await wait(500); answerTriviaSelfTest(2); logSelfTest('Scene 7 + trivia Q2'); },
    async () => { collectStarIfPresent(8); logSelfTest('Scene 7 star collected'); },
    // Page 9: Scene 8 - wake sleepers
    async () => { showPage(9); await wait(500); wakeSleepers(); await wait(500); logSelfTest('Scene 8 sleepers woken'); },
    async () => { collectStarIfPresent(9); logSelfTest('Scene 8 star collected'); },
    // Page 10: End - answer trivia Q3
    async () => { showPage(10); await wait(1200); await answerTriviaSelfTest(3); logSelfTest('End page + trivia Q3', state.quizStars === 3); },
    // Activity
    async () => { showActivity(); await wait(500); completeActivitySelfTest(); await wait(500); logSelfTest('Activity completed', state.activityStar === true); },
    // Back to title
    async () => { hideActivity(); showPage(0); await wait(500); logSelfTest('Returned to title', state.collectedStars.size === 6 && state.quizStars === 3); },
    // Restore the auto-advance default for the next visit.
    async () => { setAutoAdvance(true); logSelfTest('Auto-advance restored on', state.autoAdvance === true && localStorage.getItem('story1.autoAdvance') === '1'); }
  ];
  
  if (state.selfTestStep < steps.length) {
    try {
      await steps[state.selfTestStep]();
      state.selfTestStep++;
      runSelfTestStep();
    } catch (e) {
      logSelfTest('Step ' + state.selfTestStep + ' error: ' + e.message, false);
      state.selfTestStep++;
      runSelfTestStep();
    }
  } else {
    logSelfTest('All steps completed');
  }
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

// Drive the real narration-end path in tests: pretend the last clip just
// finished, so the end branch (stop + schedule auto-advance) runs.
function endNarrationForTest() {
  const page = STORY1.pages[state.currentPage];
  state.narrationPlaying = true;
  state.narrationPageIdx = state.currentPage;
  playSentenceClip(page, pageSentences(page).length);
}

function checkSentenceClips(pageIdx) {
  const page = STORY1.pages[pageIdx];
  const checks = pageSentences(page).map((_, i) => new Promise((resolve) => {
    const a = new Audio(sentenceClipUrl(page, i));
    let settled = false;
    const done = (ok) => { if (!settled) { settled = true; resolve(ok); } };
    a.addEventListener('loadedmetadata', () => done(a.duration > 0.3));
    a.addEventListener('error', () => done(false));
    setTimeout(() => done(false), 3000);
  }));
  return Promise.all(checks).then(r => r.every(Boolean));
}

function tapAllLayers(pageIdx) {
  const page = STORY1.pages[pageIdx];
  const promises = page.layers.map(layer => {
    const el = els.stageLayers.querySelector(`[data-layer-id="${layer.id}"]`);
    if (el) {
      el.click();
      return wait(200);
    }
  });
  return Promise.all(promises);
}

function collectStarIfPresent(pageIdx) {
  const star = els.stage.querySelector(`.collect-star[data-page="${pageIdx}"]`);
  if (star && !state.collectedStars.has(pageIdx)) {
    star.click();
    return wait(700);
  }
}

function answerTriviaSelfTest(triviaId) {
  const trivia = STORY1.trivia.find(t => t.id === triviaId);
  const correctOpt = trivia.options.find(o => o.correct);
  const wrongOpt = trivia.options.find(o => !o.correct);
  
  if (trivia.multiTry && wrongOpt) {
    // Click wrong first
    const wrongBtn = els.triviaBody.querySelector(`[data-option-id="${wrongOpt.id}"]`);
    if (wrongBtn) wrongBtn.click();
    return wait(500).then(() => {
      const correctBtn = els.triviaBody.querySelector(`[data-option-id="${correctOpt.id}"]`);
      if (correctBtn) correctBtn.click();
      return wait(1200);
    });
  } else {
    const correctBtn = els.triviaBody.querySelector(`[data-option-id="${correctOpt.id}"]`);
    if (correctBtn) correctBtn.click();
    return wait(1300);
  }
}

async function tapPlanetsCycle() {
  // Tap each planet once to cycle through
  const planets = Array.from(els.stageLayers.querySelectorAll('.layer[data-layer-id^="mercury"], [data-layer-id^="venus"], [data-layer-id^="earth"], [data-layer-id^="mars"], [data-layer-id^="jupiter"], [data-layer-id^="saturn"], [data-layer-id^="uranus"], [data-layer-id^="neptune"]'));
  for (const el of planets) {
    el.click();
    await wait(300);
  }
}

function wakeSleepers() {
  const sleeper = els.stageLayers.querySelector('.layer[data-layer-id]');
  if (sleeper) sleeper.click();
}

function completeActivitySelfTest() {
  // Put cards in correct order
  const cards = Array.from(els.activityGrid.children);
  // Sort by correctIndex
  cards.sort((a, b) => parseInt(a.dataset.correctIndex) - parseInt(b.dataset.correctIndex));
  // Re-append in order
  cards.forEach(card => els.activityGrid.appendChild(card));
  // Update indices
  cards.forEach((card, i) => card.dataset.index = i);
  // Check
  checkActivity();
}

// ===== EXPOSED API =====
window.__story1test = {
  showPage,
  tapLayer: (layerId) => {
    const el = els.stageLayers.querySelector(`[data-layer-id="${layerId}"]`);
    if (el) el.click();
  },
  answerQuiz: (triviaId, optionId) => {
    const btn = els.triviaBody.querySelector(`[data-option-id="${optionId}"]`);
    if (btn) btn.click();
  },
  activityCheck: checkActivity,
  setAudioOn,
  setAutoAdvance,
  setTextOn,
  maybeAutoplay: () => maybeAutoplayNarration(STORY1.pages[state.currentPage]),
  get state() { return {...state}; }
};

// ===== INIT =====
function init() {
  cacheEls();
  loadPrefs();
  bindEvents();
  updateAudioToggleBtn();
  updateAutoAdvanceToggleBtn();
  updateTextToggleBtn();
  updateStarDisplay();
  // Overlay mode (owner, 2026-12-04): the level is already chosen on
  // the map, so start on the first scene instead of the title page.
  if (IS_OVERLAY) {
    state.currentPage = 1;
    // In the overlay the header Home link must close the reader
    // instead of loading the map inside the iframe.
    const homeLink = document.querySelector('.home-btn');
    if (homeLink) homeLink.addEventListener('click', (e) => { e.preventDefault(); closeToMap(); });
  }
  renderPage(state.currentPage);
  // Entry autoplay: the first scene must try to play when the reader
  // opens, not only on later page changes. Only attempt when the stage
  // is actually visible — in the embedded preview the view starts
  // hidden, and its view-show path calls maybeAutoplay instead.
  const stageRect = els.stage ? els.stage.getBoundingClientRect() : null;
  if (stageRect && stageRect.width > 0) maybeAutoplayNarration(STORY1.pages[state.currentPage]);
  initSelfTest();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
// Service worker: register so updates refresh this page too, and reload
// once when a new version takes over (only if this page was already
// controlled, so first visits never reload).
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/bible/sw.js').catch(() => {});
  });
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) window.location.reload();
  });
}
