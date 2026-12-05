/* Scene motion (v44) for stories 2-39.
 *
 *  1. idle motion: every character gets a quiet "alive" loop picked from its
 *     file name + tap action (people breathe, birds flutter, fish swim, fire
 *     flickers, snakes sway, angels float ...). Amplitudes are tiny.
 *  2. sentence reaction: when the subtitle moves to a new sentence, the
 *     characters named in that sentence react (a short nod / hop / flap).
 *  3. weather: a rain layer while the sentence talks about rain or a storm.
 *
 * Pure helpers, no DOM state of its own. story.js calls into it. */
(function () {
  var DROP = /^(cut|green|blue|purple|yellow|brown|teal|grey|gray|orange|pink|beige|tan|gold|cream|maroon|red|dark|white|left|right|centre|center|front|far|farleft|mini|group)$/;
  var COLOR_BITS = /(green|blue|purple|yellow|brown|teal|grey|orange|pink|beige|cream|maroon|white|dark|turban|beard|dress|bucket|front)/g;
  var ROLES = ['woman', 'man', 'girl', 'boy'];
  // word in a sentence -> the file-name token it stands for
  var ALIAS = {
    men: 'man', women: 'woman', girls: 'girl', boys: 'boy', daughter: 'girl', son: 'boy',
    kids: 'child', children: 'child', people: 'crowd', everyone: 'crowd',
    lambs: 'sheep', lamb: 'sheep', flock: 'sheep', sheep: 'sheep',
    doves: 'dove', birds: 'bird', pigs: 'pig', lions: 'lion', cows: 'cow', camels: 'camel',
    elephants: 'elephant', frogs: 'frog', snake: 'serpent', serpent: 'serpent',
    fire: 'flame', flames: 'flame', burning: 'flame', torches: 'flame', torch: 'flame',
    angels: 'angel', stars: 'star', soldiers: 'soldier', guards: 'guard', priests: 'priest',
    servants: 'servant', brothers: 'brother', friends: 'friend', disciples: 'disciple',
    leaders: 'leader', workers: 'worker', stones: 'stone', fishes: 'fish', workmen: 'worker'
  };
  var ANIMALS = /^(lion|lions|sheep|lamb|donkey|deer|camel|camels|cow|cows|bull|pig|pigs|bear|elephant|elephants|ram|goat|rooster|frog|locusts)$/;
  var BIRDS = /^(bird|birds|dove|doves)$/;

  // Words of the file name that describe the character (colours dropped).
  function tokens(src) {
    var nm = String(src || '').split('/').pop().replace(/\.[a-z0-9]+$/i, '').replace(/^cut-\d+-/, '');
    var out = [];
    nm.split(/[-_]/).forEach(function (t) {
      t = t.toLowerCase().replace(/\d+/g, '');
      if (!t || DROP.test(t)) return;
      if (t.indexOf('angels') === 0) { out.push('angel'); return; }
      var role = null;
      ROLES.forEach(function (r) { if (!role && t.length > r.length && t.indexOf(r) >= 0) role = r; });
      if (role) { out.push(role); return; }
      var stripped = t.replace(COLOR_BITS, '');
      if (stripped) out.push(stripped);
    });
    return out;
  }
  function singular(t) {
    if (/ies$/.test(t)) return t.slice(0, -3) + 'y';
    if (/(ches|shes|sses|xes)$/.test(t)) return t.slice(0, -2);
    if (/s$/.test(t) && !/ss$/.test(t) && t.length > 3) return t.slice(0, -1);
    return t;
  }

  function describe(c) {
    var toks = tokens(c.src);
    var all = toks.join(' ');
    var idle = 'breathe', kind = 'person';
    if (toks.some(function (t) { return BIRDS.test(t); }) || c.action === 'fly') { idle = 'flutter'; kind = 'bird'; }
    else if (toks.some(function (t) { return /^(fish|dolphin)$/.test(t); })) { idle = 'swim'; kind = 'fish'; }
    else if (toks.some(function (t) { return /^(flame|fire|candle|lamp|lantern|torch)$/.test(t); })) { idle = 'flicker'; kind = 'light'; }
    else if (toks.some(function (t) { return /^(star|stars|sun|moon)$/.test(t); })) { idle = 'glow'; kind = 'light'; }
    else if (toks.some(function (t) { return /^(serpent|snake)$/.test(t); }) || c.action === 'hide') { idle = 'sway'; kind = 'snake'; }
    else if (toks.some(function (t) { return /^(angel|angels)$/.test(t); })) { idle = 'float'; kind = 'angel'; }
    else if (toks.some(function (t) { return ANIMALS.test(t); })) { idle = c.action === 'wake' ? 'breathe-slow' : 'breathe'; kind = 'animal'; }
    else if (c.action === 'pop') { idle = ''; kind = 'object'; }
    else if (/^(table|altar|basket|baskets|mat|stone|stones|house|boat|ark|bed|bench|manger|cradle|door|doorway|well|bread|food|sheet|trough|tiles|wood|pool|scroll|scrolls|staff|helmet|armor|sling|coat|coats|cloths)$/.test(toks[0] || '')) { idle = ''; kind = 'object'; }
    return { idle: idle, kind: kind, words: toks, key: all };
  }

  // Which characters does this sentence talk about?
  function mentioned(sentence, items) {
    var words = String(sentence || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
    var set = {};
    words.forEach(function (w) {
      w = w.replace(/'s$/, '');
      set[w] = true; set[singular(w)] = true;
      if (ALIAS[w]) set[ALIAS[w]] = true;
    });
    var hits = [];
    items.forEach(function (it) {
      var m = it.meta;
      if (!m || !m.words.length || m.kind === 'object') return;
      var ok = m.words.some(function (t) { return set[t] || set[singular(t)]; });
      if (ok) hits.push(it);
    });
    // named people first, then animals, then groups; at most 3 react at once
    hits.sort(function (a, b) { return rank(a.meta) - rank(b.meta); });
    return hits.slice(0, 3);
  }
  function rank(m) {
    if (m.kind === 'animal' || m.kind === 'bird') return 1;
    if (/^(woman|man|girl|boy|child|friend|disciple|crowd|leader|listener|worker|soldier|guard|priest|servant|brother|mourner|group|people)$/.test(m.words[0] || '')) return 2;
    return 0;
  }
  // reaction animation class (see story.css .react-*)
  function reaction(meta, action) {
    if (meta.kind === 'bird') return 'react-flap';
    if (meta.kind === 'animal') return action === 'trumpet' ? 'tap-trumpet' : (action === 'leap' ? 'react-hop' : 'react-nod');
    if (meta.kind === 'fish') return 'react-hop';
    return 'react-nod';
  }
  function wantsRain(sentence) {
    var s = String(sentence || '').toLowerCase();
    return /\b(rain|rained|raining|storm|hail|thunder|downpour)\b/.test(s) &&
      !/\b(stopped|stops|ended|over|gone|dry|until)\b|\bno\s+(rain|storm)|\bnot\s+(rain|storm)/.test(s);
  }

  window.SceneMotion = { describe: describe, mentioned: mentioned, reaction: reaction, wantsRain: wantsRain, tokens: tokens };
})();
