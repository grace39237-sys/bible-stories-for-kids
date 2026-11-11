/*
 * art/figtree.js — the one fig tree of the film, drawn from the reference photos
 * (plant/reference-photos/, research only — never in the video).
 * Coordinate space: viewBox 0 0 1920 1080, same as art/world.js. Anchors:
 *   trunk base (1250, 900); empty branch tip (828, 430); canopy centre (1300, 380);
 *   pag cluster ~(1240, 380); Bethany boulder (700, 880) — low, wide, half-buried
 *   beside the road; palms on the road (650–950, 900–1020).
 *   macro pag insert (branch tip in clear sky, ~(700, 300)); macro bikkurah insert
 *   (branch tip from the right edge, ~(1450, 320)); macro te'enah cluster (1300–1450, 520–640);
 *   young tree (base 1150, 950; canopy 1150, 550); reaching hand (fingertips ~(830, 400)).
 * Groups the timeline owns (opacity tweens — part of the contract):
 *   .ft-fruit-pag, .ft-fruit-bikkurah, .ft-fruit-teenah (all hidden at build),
 *   .ft-macro-pag, .ft-macro-bik, .ft-macro-tee (detail inserts, hidden),
 *   .ft-split-warm, .ft-split-cool (Ch4 split light on the tree, hidden),
 *   .ft-shaft (warm shaft on the empty branch, hidden — replaces the old rings),
 *   .ft-palms (hidden), .ft-stone (hidden),
 *   #t-old (the old tree — fades out in Ch7), #t-young (the young tree — fades in in Ch7),
 *   .ft-young-pag (pag knobs on the young tree, hidden), #t-hand (reaching hand, hidden),
 *   .ft-cross is in world.js (.w-cross).
 * animate(t, state): leaf sway (pure function of t) + pag glow pulse when state.pagGlow.
 * Deterministic: ART.rand(seed). No Math.random/Date.
 */
(function () {
  const ART = (window.ART = window.ART || {});
  const F = ART.f;

  // --- lobed fig leaf, local coords, tip up, length L, width W ---
  function leafPath(L, W) {
    const pts = [
      [0, -L / 2],
      [W * 0.52, -L * 0.30], [W * 0.24, -L * 0.10],
      [W * 0.50, L * 0.10], [W * 0.20, L * 0.26],
      [W * 0.16, L * 0.42], [0, L / 2],
      [-W * 0.16, L * 0.42], [-W * 0.20, L * 0.26],
      [-W * 0.50, L * 0.10], [-W * 0.24, -L * 0.10],
      [-W * 0.52, -L * 0.30],
    ];
    return ART.smooth(pts, true);
  }
  function leafVeins(L, W) {
    return `M0 ${F(-L / 2 + 6)} L0 ${F(L / 2)} ` +
      `M0 ${F(-L * 0.1)} L${F(W * 0.34)} ${F(-L * 0.24)} M0 ${F(-L * 0.1)} L${F(-W * 0.34)} ${F(-L * 0.24)} ` +
      `M0 ${F(L * 0.12)} L${F(W * 0.34)} ${F(L * 0.02)} M0 ${F(L * 0.12)} L${F(-W * 0.34)} ${F(L * 0.02)}`;
  }

  const GREENS = ['#2f6b2a', '#3a7831', '#4d8a3a', '#5d9a44', '#2a5c26'];
  const CLUSTERS = [
    [1010, 330, 150], [1300, 290, 170], [1560, 340, 150], [1620, 490, 120],
    [1150, 420, 140], [1400, 470, 130], [1230, 380, 120], [1500, 300, 110],
  ];
  const PAG = [[1180, 380], [1260, 350], [1340, 330], [1420, 360], [1500, 380], [1580, 430], [1620, 500], [1080, 380], [1140, 320], [1300, 420]];
  const BIK = [[1200, 400], [1360, 380], [1480, 410], [1560, 460], [1120, 360], [1300, 380]];
  const TEE = [[1240, 420], [1400, 400], [1520, 440], [1600, 500], [1160, 400], [1330, 360], [1460, 470], [1100, 420]];

  // young tree (Ch7): brighter greens, slimmer, pag on its branches
  const YOUNG_GREENS = ['#4d8a3a', '#5d9a44', '#6faf52', '#3a7831'];
  const YOUNG_CLUSTERS = [
    [980, 560, 170], [1150, 490, 200], [1320, 560, 170], [1070, 670, 155], [1230, 670, 155],
  ];
  const YOUNG_PAG = [[1080, 520], [1150, 480], [1230, 520], [1120, 600], [1200, 620], [1180, 440]];

  function fruit(x, y, rx, ry, body, neck) {
    const neckEl = neck ? `<ellipse cx="${x}" cy="${y - ry + 4}" rx="${F(rx * 0.55)}" ry="${F(ry * 0.3)}" fill="${neck}"/>` : '';
    return `<g>
      <path d="M${x} ${y - ry - 8} L${x} ${y - ry + 2}" stroke="#5d4a2e" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${body}"/>
      ${neckEl}
      <ellipse cx="${F(x - rx * 0.3)}" cy="${F(y - ry * 0.35)}" rx="${F(rx * 0.4)}" ry="${F(ry * 0.28)}" fill="#ffffff" opacity="0.18"/>
      <circle cx="${x}" cy="${F(y + ry - 3)}" r="2.5" fill="#c96a5a" opacity="0.8"/>
    </g>`;
  }

  // a palm frond lying on the road: central stem + leaflets, with its own shadow
  function palmFrond(r, x, y, ang, s) {
    let leaflets = '';
    for (let i = 0; i < 8; i++) {
      const px = 12 + i * 10;
      const len = 26 - Math.abs(i - 3.5) * 3;
      leaflets += `<path d="M${px},0 L${F(px + 6)},${F(-len)} M${px},0 L${F(px + 6)},${F(len)}" stroke="#4a7a35" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    }
    return `<g transform="translate(${F(x)} ${F(y)}) rotate(${ang}) scale(${F(s, 2)})">
      <ellipse cx="45" cy="8" rx="52" ry="10" fill="#3a2a1a" opacity="0.2" filter="url(#ft-blur)"/>
      <path d="M0,0 C30,-6 60,-4 92,2" stroke="#6b8a3a" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${leaflets}
    </g>`;
  }

  ART.figtree = {
    build(el) {
      const r = ART.rand(23);
      // ---- canopy: layered leaf masses (dark solid interior, NOT soft radial blobs),
      // detailed leaves on top, and a few light warm-green rim leaves on the sun side ----
      let canopy = '';
      CLUSTERS.forEach(([cx, cy, rad], ci) => {
        let leaves = `<ellipse cx="${cx}" cy="${cy}" rx="${F(rad * 0.75)}" ry="${F(rad * 0.58)}" fill="#1e4a1a"/>` +
          `<ellipse cx="${F(cx + rad * 0.32)}" cy="${F(cy - rad * 0.2)}" rx="${F(rad * 0.5)}" ry="${F(rad * 0.4)}" fill="#24521f"/>` +
          `<ellipse cx="${F(cx - rad * 0.3)}" cy="${F(cy + rad * 0.22)}" rx="${F(rad * 0.45)}" ry="${F(rad * 0.36)}" fill="#2a5c26"/>`;
        const n = 9 + Math.floor(r() * 3);
        for (let i = 0; i < n; i++) {
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * rad * 0.8;
          const lx = cx + Math.cos(a) * d;
          const ly = cy + Math.sin(a) * d * 0.75;
          const L = 58 + r() * 48;
          const W = L * (0.72 + r() * 0.2);
          const rot = Math.floor(r() * 360);
          const tone = GREENS[Math.floor(r() * GREENS.length)];
          leaves += `<g transform="translate(${F(lx)} ${F(ly)}) rotate(${rot})">` +
            `<path d="${leafPath(L, W)}" fill="${tone}"/>` +
            `<path d="${leafVeins(L, W)}" stroke="#cfe8a8" stroke-width="2" fill="none" opacity="0.5"/>` +
            `<path d="M0 ${F(L / 2)} L0 ${F(L / 2 + 14)}" stroke="#5d4a2e" stroke-width="3" stroke-linecap="round"/></g>`;
        }
        // sun-side rim leaves: light warm green, upper-right edge of the cluster
        [[0.55, -0.5, -40], [0.7, -0.2, -25]].forEach(([dx, dy, rot]) => {
          const L = 62 + r() * 30;
          const W = L * 0.8;
          leaves += `<g transform="translate(${F(cx + rad * dx)} ${F(cy + rad * dy)}) rotate(${rot})">` +
            `<path d="${leafPath(L, W)}" fill="#8aa84f" stroke="#ffd98a" stroke-width="1.5"/>` +
            `<path d="${leafVeins(L, W)}" stroke="#e8f5c8" stroke-width="2" fill="none" opacity="0.6"/></g>`;
        });
        canopy += `<g class="ft-cluster" data-cx="${cx}" data-cy="${cy}" data-ph="${F(ci * 0.9, 2)}">${leaves}</g>`;
      });
      // ---- fruit groups (wide shots) ----
      const pag = PAG.map(([x, y]) =>
        `<g class="ft-pag-one"><circle class="ft-pag-glow" cx="${x}" cy="${y}" r="30" fill="url(#ft-pag-glow)" opacity="0"/>${fruit(x, y, 11, 15, '#7fb069')}</g>`).join('');
      // bikkurah = first RIPE figs: warm gold body with a purple blush at the neck,
      // so ripening is visible — not the same bright green as pag
      const bik = BIK.map(([x, y]) => fruit(x, y, 16, 22, '#b5a05e', '#9a7a8a')).join('');
      const tee = TEE.map(([x, y]) => fruit(x, y, 25, 33, '#6b3355', '#7a8a3a')).join('');

      // ---- macro pag insert: a branch tip in clear sky, three big knobs ----
      const macroPag = `
        <path d="M-20,390 C180,360 420,320 700,300" stroke="#6b4a2e" stroke-width="26" fill="none" stroke-linecap="round"/>
        <g transform="translate(720 278) rotate(20)"><path d="${leafPath(120, 92)}" fill="#4d8a3a"/><path d="${leafVeins(120, 92)}" stroke="#cfe8a8" stroke-width="2" fill="none" opacity="0.5"/></g>
        ${[[620, 345], [680, 335], [560, 360]].map(([x, y]) =>
          `<g><circle class="ft-pag-glow" cx="${x}" cy="${y}" r="70" fill="url(#ft-pag-glow)" opacity="0"/>${fruit(x, y, 30, 42, '#7fb069')}</g>`).join('')}`;

      // ---- macro bikkurah insert: a branch tip in clear sky, three big first-ripe figs ----
      const macroBik = `
        <path d="M-20,60 C150,100 300,150 500,205" stroke="#7a6a3a" stroke-width="24" fill="none" stroke-linecap="round"/>
        <g transform="translate(545 168) rotate(-18)"><path d="${leafPath(120, 92)}" fill="#4d8a3a"/><path d="${leafVeins(120, 92)}" stroke="#cfe8a8" stroke-width="2" fill="none" opacity="0.5"/></g>
        ${[[450, 232], [520, 222], [580, 242]].map(([x, y]) => fruit(x, y, 28, 38, '#b5a05e', '#9a7a8a')).join('')}`;

      // ---- macro te'enah cluster: big dark-purple figs heavy on new wood ----
      const macroTee = `
        <path d="M1230,580 C1300,560 1380,545 1450,530" stroke="#8a7a44" stroke-width="28" fill="none" stroke-linecap="round"/>
        <g transform="translate(1260 540) rotate(-25)"><path d="${leafPath(120, 92)}" fill="#3a7831"/><path d="${leafVeins(120, 92)}" stroke="#cfe8a8" stroke-width="2" fill="none" opacity="0.5"/></g>
        <g transform="translate(1430 510) rotate(15)"><path d="${leafPath(110, 85)}" fill="#4d8a3a"/><path d="${leafVeins(110, 85)}" stroke="#cfe8a8" stroke-width="2" fill="none" opacity="0.5"/></g>
        ${[[1280, 575], [1340, 590], [1400, 570], [1370, 625], [1310, 640], [1430, 630]].map(([x, y]) => fruit(x, y, 42, 58, '#6b3355', '#7a8a3a')).join('')}`;

      // ---- young tree (Ch7): slimmer trunk, bright leaves, pag on its branches ----
      let young = '';
      YOUNG_CLUSTERS.forEach(([cx, cy, rad], ci) => {
        let leaves = `<ellipse cx="${cx}" cy="${cy}" rx="${F(rad * 0.72)}" ry="${F(rad * 0.55)}" fill="#2a5c26"/>` +
          `<ellipse cx="${F(cx + rad * 0.3)}" cy="${F(cy - rad * 0.18)}" rx="${F(rad * 0.48)}" ry="${F(rad * 0.38)}" fill="#3a7831"/>`;
        const n = 7 + Math.floor(r() * 3);
        for (let i = 0; i < n; i++) {
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * rad * 0.8;
          const lx = cx + Math.cos(a) * d;
          const ly = cy + Math.sin(a) * d * 0.75;
          const L = 70 + r() * 40;
          const W = L * (0.72 + r() * 0.2);
          const rot = Math.floor(r() * 360);
          const tone = YOUNG_GREENS[Math.floor(r() * YOUNG_GREENS.length)];
          leaves += `<g transform="translate(${F(lx)} ${F(ly)}) rotate(${rot})">` +
            `<path d="${leafPath(L, W)}" fill="${tone}"/>` +
            `<path d="${leafVeins(L, W)}" stroke="#e8f5c8" stroke-width="2" fill="none" opacity="0.55"/></g>`;
        }
        young += `<g class="ft-cluster" data-cx="${cx}" data-cy="${cy}" data-ph="${F(3 + ci * 0.7, 2)}">${leaves}</g>`;
      });
      const youngPag = YOUNG_PAG.map(([x, y]) =>
        `<g><circle class="ft-pag-glow" cx="${x}" cy="${y}" r="36" fill="url(#ft-pag-glow)" opacity="0"/>${fruit(x, y, 18, 24, '#7fb069')}</g>`).join('');

      // ---- palm fronds scattered on the road (Ch3) ----
      const palms = [
        palmFrond(r, 700, 950, -8, 1.0), palmFrond(r, 780, 980, 6, 1.15),
        palmFrond(r, 850, 940, -14, 0.9), palmFrond(r, 900, 1010, 10, 1.05),
        palmFrond(r, 760, 1020, -4, 0.85), palmFrond(r, 880, 960, 16, 0.95),
      ].join('');

      el.innerHTML = `
      <defs>
        <radialGradient id="ft-pag-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#b8e986" stop-opacity="0.9"/>
          <stop offset="1" stop-color="#b8e986" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ft-warm-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#ffd98a" stop-opacity="0.9"/>
          <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="ft-bark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#5d3f24"/>
          <stop offset="0.5" stop-color="#7a5636"/>
          <stop offset="1" stop-color="#4a3220"/>
        </linearGradient>
        <linearGradient id="ft-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b59a72"/>
          <stop offset="1" stop-color="#7d6547"/>
        </linearGradient>
        <linearGradient id="ft-warm-split" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ff9a3c" stop-opacity="0.85"/>
          <stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="ft-cool-split" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#46587e" stop-opacity="0"/>
          <stop offset="1" stop-color="#46587e" stop-opacity="0.85"/>
        </linearGradient>
        <linearGradient id="ft-shaft-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffd98a" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/>
        </linearGradient>
        <filter id="ft-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
      </defs>
      <g id="t-old" class="t-old">
        <g id="t-trunk">
          <path d="M1220,905 C1210,760 1225,640 1235,540 L1268,540 C1258,650 1252,770 1262,905 Z" fill="url(#ft-bark)"/>
          <path d="M1238,880 C1232,760 1238,650 1244,560 M1252,870 C1248,740 1250,640 1256,560" stroke="#4a3220" stroke-width="4" fill="none" opacity="0.6"/>
          <path d="M1226,850 C1224,720 1228,620 1234,560 M1260,850 C1258,730 1256,630 1258,560" stroke="#3a2a1a" stroke-width="3" fill="none" opacity="0.45"/>
          <ellipse cx="1245" cy="700" rx="10" ry="14" fill="#4a3220" opacity="0.5"/>
          <g stroke="#6b4a2e" stroke-linecap="round" fill="none">
            <path d="M1235,560 C1120,520 1000,480 880,440 C860,435 840,432 828,430" stroke-width="17"/>
            <path d="M1240,520 C1330,460 1440,400 1550,340" stroke-width="16"/>
            <path d="M1245,600 C1360,560 1500,520 1610,480" stroke-width="15"/>
            <path d="M1230,500 C1150,430 1080,380 1010,330" stroke-width="15"/>
            <path d="M1235,480 C1250,400 1270,340 1295,285" stroke-width="14"/>
            <path d="M1550,340 C1590,320 1620,300 1640,285 M1010,330 C980,310 950,295 925,285 M1295,285 C1305,250 1315,225 1330,200" stroke-width="8"/>
          </g>
        </g>
        <g id="t-empty">
          <g class="ft-shaft" opacity="0">
            <polygon points="920,170 1060,210 890,470 790,430" fill="url(#ft-shaft-warm)" filter="url(#ft-blur)"/>
            <circle cx="828" cy="430" r="62" fill="url(#ft-warm-glow)"/>
          </g>
        </g>
        <g id="t-canopy">${canopy}</g>
        <g class="ft-fruit-pag" opacity="0">${pag}</g>
        <g class="ft-fruit-bikkurah" opacity="0">${bik}</g>
        <g class="ft-fruit-teenah" opacity="0">${tee}</g>
        <g class="ft-macro-pag" opacity="0">${macroPag}</g>
        <g class="ft-macro-bik" opacity="0">${macroBik}</g>
        <g class="ft-macro-tee" opacity="0">${macroTee}</g>
        <g id="t-split" filter="url(#ft-blur)" transform="rotate(12 1250 540)">
          <rect class="ft-split-warm" x="800" y="150" width="450" height="760" fill="url(#ft-warm-split)" opacity="0"/>
          <rect class="ft-split-cool" x="1250" y="150" width="500" height="760" fill="url(#ft-cool-split)" opacity="0"/>
        </g>
      </g>
      <g id="t-young" class="t-young" opacity="0">
        <path d="M1138,950 C1132,820 1140,700 1148,600 L1172,600 C1164,700 1160,820 1166,950 Z" fill="#8a6a44"/>
        <path d="M1150,930 C1148,800 1150,700 1154,620" stroke="#6b4a2e" stroke-width="3" fill="none" opacity="0.5"/>
        <g stroke="#7a5a34" stroke-linecap="round" fill="none">
          <path d="M1152,640 C1080,600 1020,570 970,540" stroke-width="12"/>
          <path d="M1156,620 C1220,580 1290,550 1340,520" stroke-width="12"/>
          <path d="M1154,680 C1100,650 1050,630 1010,610" stroke-width="10"/>
        </g>
        ${young}
        <g class="ft-young-pag" opacity="0">${youngPag}</g>
      </g>
      <g class="ft-palms" opacity="0">${palms}</g>
      <g class="ft-stone" opacity="0">
        <ellipse cx="700" cy="868" rx="210" ry="20" fill="#3a2a1a" opacity="0.28" filter="url(#ft-blur)"/>
        <path d="M520,870 L530,782 Q542,716 622,700 Q700,686 782,708 Q858,728 872,788 L880,870 Z" fill="url(#ft-stone)" stroke="#8a6c48" stroke-width="3"/>
        <path d="M545,770 Q600,720 690,708 Q770,712 840,750" stroke="#d8c49a" stroke-width="5" fill="none" opacity="0.45"/>
        <text x="700" y="786" text-anchor="middle" font-family="Fraunces, 'Pretendard', serif" font-weight="600" font-size="48" letter-spacing="4" fill="#3a2a1a">BETHANY</text>
        <text x="700" y="828" text-anchor="middle" font-family="Inter, 'Pretendard', sans-serif" font-style="italic" font-weight="400" font-size="28" fill="#4a3826">house of figs</text>
      </g>
      <g id="t-hand" class="t-hand" opacity="0">
        <g fill="#4a3220">
          <path d="M500,820 C580,730 660,650 745,565 L785,585 C700,665 620,745 555,830 Z"/>
          <path d="M745,565 L785,585 L770,615 L730,595 Z" fill="#5d4023"/>
          <path d="M730,595 L770,615" stroke="#3a2a1a" stroke-width="3" fill="none" opacity="0.6"/>
          <path d="M752,562 C742,522 748,482 772,466 C796,450 822,460 832,486 C842,512 836,548 820,562 C804,574 764,574 752,562 Z"/>
          <g transform="translate(798 470) rotate(-24)"><rect x="-7" y="-58" width="14" height="88" rx="7"/></g>
          <g transform="translate(820 464) rotate(-12)"><rect x="-7.5" y="-64" width="15" height="96" rx="7.5"/></g>
          <g transform="translate(840 470) rotate(0)"><rect x="-7" y="-56" width="14" height="88" rx="7"/></g>
          <g transform="translate(854 484) rotate(12)"><rect x="-6" y="-44" width="12" height="72" rx="6"/></g>
          <g transform="translate(748 538) rotate(48)"><rect x="-7" y="-48" width="14" height="76" rx="7"/></g>
        </g>
      </g>
      <g id="t-fg" filter="url(#ft-blur)" opacity="0.85">
        <g transform="translate(-40 860) rotate(28)"><path d="${leafPath(200, 145)}" fill="#24521f"/></g>
        <g transform="translate(40 1040) rotate(-18)"><path d="${leafPath(230, 170)}" fill="#2a5c26"/></g>
        <g transform="translate(1920 1000) rotate(200)"><path d="${leafPath(210, 150)}" fill="#24521f"/></g>
        <g transform="translate(1900 780) rotate(150)"><path d="${leafPath(160, 120)}" fill="#2f6b2a"/></g>
      </g>`;

      const clusters = Array.from(el.querySelectorAll('.ft-cluster')).map((g) => ({
        el: g,
        cx: +g.dataset.cx,
        cy: +g.dataset.cy,
        ph: +g.dataset.ph,
      }));
      const glows = Array.from(el.querySelectorAll('.ft-pag-glow'));
      return {
        animate(t, state = {}) {
          // leaf sway: each cluster turns a degree or so around its own centre
          for (const c of clusters) {
            const a = 1.1 * Math.sin(t * 0.5 + c.ph);
            c.el.setAttribute('transform', `rotate(${F(a, 2)} ${c.cx} ${c.cy})`);
          }
          // pag glow breathes only while the story marks pag as "now"
          const g = state.pagGlow ? 0.5 + 0.3 * Math.sin(t * 1.4) : 0;
          for (const el2 of glows) el2.setAttribute('opacity', F(g, 3));
        },
      };
    },
  };
})();
