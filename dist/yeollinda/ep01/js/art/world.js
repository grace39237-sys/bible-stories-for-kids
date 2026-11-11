/*
 * art/world.js — the world itself: morning sky, sun, distant Jerusalem walls,
 * hills, and the stone road from Bethany. One fig tree stands in it (art/figtree.js).
 * Coordinate space: viewBox 0 0 1920 1080, the stage. Anchors the timeline relies on:
 *   road centreline passes (1030, 620) → (760, 1080); walls horizon y ≈ 540;
 *   sun centre (1500, 190); wooden roadside cross (1150, 600–750) — beside the
 *   road, with a cast shadow (not a floating icon in the sky).
 * Groups the timeline owns (opacity tweens — part of the contract):
 *   #w-refstone (Mark 11:12–14 carved on a roadside stone, hidden),
 *   #w-book (Russell title laid on the road, hidden),
 *   #w-palmsunday (dust letters on the road, hidden),
 *   #w-shaft (light shaft; the timeline raises it in Ch1).
 * Deterministic: procedural stones come from ART.rand(seed). No Math.random/Date.
 */
(function () {
  const ART = (window.ART = window.ART || {});
  const F = ART.f;

  // road centreline (Bethany → Jerusalem), top to bottom
  const ROAD = [[1055, 545], [1010, 640], [960, 760], [880, 880], [790, 990], [730, 1080]];

  function roadPoint(t) {
    const n = ROAD.length - 1;
    const x = t * n;
    const i = Math.min(n - 1, Math.floor(x));
    const k = x - i;
    return [ART.lerp(ROAD[i][0], ROAD[i + 1][0], k), ART.lerp(ROAD[i][1], ROAD[i + 1][1], k)];
  }

  ART.world = {
    build(el) {
      const r = ART.rand(11);
      // ---- road slabs in perspective (stone, not a ribbon): 12 slabs along the
      // centreline, half-width growing 33 → 117, alternating warm tones, dark gaps ----
      const SLAB_TONES = ['#d9c49a', '#cdb287', '#e2cfa9', '#c4a87e'];
      const N = 12;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const [cx, cy] = roadPoint(t);
        const w = 33 + 84 * t;
        pts.push([cx - w, cy, cx + w, cy]);
      }
      let slabs = '';
      for (let i = 0; i < N; i++) {
        const [l0, y0, r0] = pts[i];
        const [l1, y1, r1] = pts[i + 1];
        slabs += `<polygon points="${F(l0)},${F(y0)} ${F(r0)},${F(y0)} ${F(r1)},${F(y1)} ${F(l1)},${F(y1)}" fill="${SLAB_TONES[i % 4]}" stroke="#8a6c48" stroke-width="2.5" stroke-opacity="0.55"/>`;
      }
      // ---- pebbles and dust on the slabs ----
      let pebbles = '';
      for (let i = 0; i < 14; i++) {
        const t = r();
        const [cx, cy] = roadPoint(t);
        const w = (33 + 84 * t) * 0.8;
        pebbles += `<ellipse cx="${F(cx + (r() - 0.5) * 2 * w)}" cy="${F(cy + (r() - 0.5) * 18)}" rx="${F(4 + r() * 9)}" ry="${F(3 + r() * 6)}" fill="#a08055" opacity="${F(0.35 + r() * 0.3)}"/>`;
      }
      let dust = '';
      for (let i = 0; i < 22; i++) {
        const t = r();
        const [cx, cy] = roadPoint(t);
        dust += `<circle cx="${F(cx + (r() - 0.5) * 300 * t)}" cy="${F(cy + (r() - 0.5) * 26)}" r="${F(2 + r() * 5)}" fill="#e8d3a8" opacity="${F(0.25 + r() * 0.3)}"/>`;
      }
      // ---- wall crenellation (deterministic) ----
      let cren = '';
      for (let x = 1180; x <= 2300; x += 46) {
        cren += `<rect x="${x}" y="470" width="24" height="18" fill="#8a7a5e" opacity="0.8"/>`;
      }

      el.innerHTML = `
      <defs>
        <linearGradient id="wld-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3c98d"/>
          <stop offset="0.45" stop-color="#f8ddb0"/>
          <stop offset="0.78" stop-color="#fbeecb"/>
          <stop offset="1" stop-color="#f6e3bd"/>
        </linearGradient>
        <radialGradient id="wld-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#fff3cf" stop-opacity="0.95"/>
          <stop offset="0.35" stop-color="#ffd98a" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="wld-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c9a06e"/>
          <stop offset="1" stop-color="#9c7648"/>
        </linearGradient>
        <linearGradient id="wld-shaft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff0c0" stop-opacity="0"/>
          <stop offset="0.5" stop-color="#fff0c0" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#fff0c0" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="wld-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbeecb" stop-opacity="0"/>
          <stop offset="0.55" stop-color="#fbeecb" stop-opacity="0.45"/>
          <stop offset="1" stop-color="#fbeecb" stop-opacity="0.15"/>
        </linearGradient>
        <filter id="wld-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10"/>
        </filter>
        <filter id="wld-blur-sm" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
      </defs>
      <g id="w-sky"><rect x="-400" y="-300" width="2720" height="1680" fill="url(#wld-sky)"/></g>
      <g id="w-sun">
        <circle class="w-halo" cx="1500" cy="190" r="330" fill="url(#wld-sun)"/>
        <circle cx="1500" cy="190" r="74" fill="#ffedb0"/>
        <circle cx="1500" cy="190" r="58" fill="#fff3cf"/>
      </g>
      <g id="w-hills" opacity="0.85">
        <path d="M-400,560 Q480,470 960,540 T2320,520 L2320,640 L-400,640 Z" fill="#b5a48c"/>
        <path d="M-400,595 Q500,525 1000,578 T2320,562 L2320,660 L-400,660 Z" fill="#a89478"/>
      </g>
      <g id="w-walls" opacity="0.85">
        <rect x="1150" y="488" width="1170" height="60" fill="#9a8a6e"/>
        ${cren}
        <rect x="1230" y="438" width="52" height="70" fill="#8f7f63"/>
        <rect x="1420" y="426" width="60" height="82" fill="#8f7f63"/>
        <rect x="1700" y="444" width="54" height="64" fill="#8f7f63"/>
        <rect x="1560" y="452" width="40" height="56" fill="#857452"/>
        <path d="M1540,548 L1540,512 A26,26 0 0 1 1592,512 L1592,548 Z" fill="#6b563a"/>
      </g>
      <g id="w-haze"><rect x="-400" y="420" width="2720" height="220" fill="url(#wld-haze)"/></g>
      <g id="w-ground"><rect x="-400" y="560" width="2720" height="820" fill="url(#wld-ground)"/></g>
      <g id="w-road">
        ${slabs}${pebbles}${dust}
      </g>
      <g id="w-cross" class="w-cross" opacity="0">
        <ellipse cx="1080" cy="756" rx="110" ry="14" fill="#3a2a1a" opacity="0.28" filter="url(#wld-blur-sm)" transform="rotate(-12 1080 756)"/>
        <path d="M1140,748 L1144,608 L1152,600 L1162,606 L1158,748 Z" fill="#8a6a44" stroke="#3a2a1a" stroke-width="2"/>
        <path d="M1144,608 L1152,600 L1162,606 L1158,620 L1146,622 Z" fill="#a8845a"/>
        <path d="M1092,640 L1100,630 L1208,634 L1206,650 L1096,652 Z" fill="#8a6a44" stroke="#3a2a1a" stroke-width="2"/>
        <path d="M1092,640 L1100,630 L1208,634 L1208,640 L1096,642 Z" fill="#a8845a"/>
        <ellipse cx="1150" cy="752" rx="24" ry="7" fill="#8a6c48" opacity="0.6"/>
      </g>
      <g id="w-treeshadow" filter="url(#wld-blur)" opacity="0.9">
        <ellipse cx="1000" cy="985" rx="290" ry="42" fill="#3a2a1a" opacity="0.22" transform="rotate(-18 1000 985)"/>
        <ellipse cx="1080" cy="1010" rx="360" ry="58" fill="#3a2a1a" opacity="0.13" transform="rotate(-14 1080 1010)"/>
      </g>
      <g id="w-dapple" filter="url(#wld-blur-sm)" opacity="0.85">
        <ellipse cx="1120" cy="880" rx="42" ry="20" fill="#ffe9b0" opacity="0.28"/>
        <ellipse cx="1260" cy="920" rx="55" ry="24" fill="#ffe9b0" opacity="0.22"/>
        <ellipse cx="1400" cy="880" rx="38" ry="18" fill="#ffe9b0" opacity="0.26"/>
        <ellipse cx="1180" cy="970" rx="48" ry="22" fill="#ffe9b0" opacity="0.2"/>
        <ellipse cx="1350" cy="990" rx="60" ry="26" fill="#ffe9b0" opacity="0.18"/>
        <ellipse cx="1500" cy="950" rx="34" ry="16" fill="#ffe9b0" opacity="0.24"/>
      </g>
      <g id="w-shaft" class="w-shaft" opacity="0.12">
        <polygon points="1500,190 1180,1080 1420,1080 1620,190" fill="url(#wld-shaft)"/>
      </g>
      <g id="w-refstone" class="w-refstone" opacity="0">
        <ellipse cx="1500" cy="792" rx="260" ry="26" fill="#3a2a1a" opacity="0.25" filter="url(#wld-blur-sm)"/>
        <polygon points="1265,680 1735,680 1765,790 1235,790" fill="#c9ad87" stroke="#8a6c48" stroke-width="3"/>
        <polygon points="1265,680 1735,680 1750,712 1250,712" fill="#d8c49a" opacity="0.7"/>
        <text x="1500" y="752" text-anchor="middle" font-family="Fraunces, 'Pretendard', serif" font-weight="600" font-size="50" letter-spacing="1" fill="#5d4a2e" opacity="0.6" transform="translate(0 3)">Mark 11:12–14</text>
        <text x="1500" y="752" text-anchor="middle" font-family="Fraunces, 'Pretendard', serif" font-weight="600" font-size="50" letter-spacing="1" fill="#3a2a1a">Mark 11:12–14</text>
      </g>
      <g id="w-book" class="w-book" opacity="0">
        <ellipse cx="780" cy="802" rx="360" ry="24" fill="#3a2a1a" opacity="0.25" filter="url(#wld-blur-sm)"/>
        <polygon points="460,650 1100,650 1140,800 420,800" fill="#c9ad87" stroke="#8a6c48" stroke-width="3"/>
        <polygon points="460,650 1100,650 1115,682 445,682" fill="#d8c49a" opacity="0.7"/>
        <text x="780" y="706" text-anchor="middle" font-family="Inter, 'Pretendard', sans-serif" font-weight="600" font-size="34" letter-spacing="6" fill="#2a1a0a">BERTRAND RUSSELL</text>
        <text x="780" y="768" text-anchor="middle" font-family="Fraunces, 'Pretendard', serif" font-style="italic" font-weight="600" font-size="64" fill="#2a1a0a">Why I Am Not a Christian</text>
      </g>
      <g id="w-palmsunday" class="w-palmsunday" opacity="0">
        <g transform="rotate(-10 950 800)">
          <text x="950" y="800" text-anchor="middle" font-family="Fraunces, 'Pretendard', serif" font-style="italic" font-weight="500" font-size="64" fill="#4a3220" opacity="0.95">Palm Sunday</text>
        </g>
      </g>`;

      const halo = el.querySelector('.w-halo');
      return {
        animate(t) {
          // sun halo breathes, slowly — a pure function of t
          halo.setAttribute('opacity', ART.f(0.85 + 0.12 * Math.sin(t * 0.3), 3));
        },
      };
    },
  };
})();
