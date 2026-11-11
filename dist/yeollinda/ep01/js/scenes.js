/*
 * scenes.js — Open Bible Plant 1: Why did Jesus curse the fig tree?
 * One persistent world (art/world.js + art/figtree.js), one fig tree, never leaves the screen.
 * The camera walks the road: a different shot per chapter — Ch1 dolly-in to the empty
 * branch, Ch2 a true wide pull-back, Ch3 low road-level, Ch4 a pan across the split,
 * Ch5 three macro/wide inserts (pag, bikkurah, te'enah) plus a macro close-up for the
 * answer, Ch6 a close on the empty branch then a rise, Ch7 a low wide that pushes into
 * the young tree's pag knobs. Light is a system: the sun throws a long shadow and
 * dappled light, the cold cools Ch2, the split is painted on the tree itself in Ch4
 * (diagonal seam), the seasons warm Ch5 (June, August) and Ch6–Ch7 warm fully. Words
 * are made of the world's material (carved stones, dust letters, plain stone-cut type)
 * — no cards, no pills.
 * Everything is anchored to narration cues (op01–op47), so a re-take re-times the visuals.
 *
 * Rules: no Math.random / Date / setTimeout / standalone gsap.to() — see references/player-api.md.
 * Labels: every cue id is a timeline label, plus <id>_end.
 */
Video.define(({ tl, cue, cues, scene, onFrame, rand, fitCanvas, stage, W, H, gsap, data }) => {
  // ---- build the world (deterministic art modules) ----
  const worldAnim = ART.world.build(document.getElementById('world-g'));
  const treeAnim = ART.figtree.build(document.getElementById('tree-g'));

  // ---- camera: one <g id="cam">, svgOrigin fixed once, never changed (player-api.md §4) ----
  const cam = document.getElementById('cam');
  gsap.set(cam, { svgOrigin: '960 540', scale: 1.0, x: -1.0 * (1200 - 960), y: -1.0 * (520 - 540) });
  // centre world point (cx, cy) on screen at the given scale
  function camTo(scale, cx, cy, dur, pos, ease = 'power1.inOut') {
    tl.to(cam, { scale, x: -scale * (cx - 960), y: -scale * (cy - 540), duration: dur, ease }, pos);
  }

  // ---- hero-word helpers (explicit fromTo — immediateRender hides them at build) ----
  function inn(sel, pos, dur = 0.9) {
    tl.fromTo(sel, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: dur, ease: 'expo.out' }, pos);
  }
  function out(sel, pos, dur = 0.5) {
    tl.to(sel, { autoAlpha: 0, y: -24, duration: dur, ease: 'power2.in' }, pos);
  }
  function fade(sel, to, pos, dur = 1.2) {
    tl.to(sel, { opacity: to, duration: dur, ease: 'power1.inOut' }, pos);
  }

  // ---- SplitText heroes (fonts are ready inside define) ----
  const notteeSplit = SplitText.create('#h-nottee', { type: 'words,chars', mask: 'chars' });
  const faithSplit = SplitText.create('#h-faith', { type: 'lines', mask: 'lines' });

  // ---- scene windows (small overlaps so exits can cross-fade entrances) ----
  scene('#s01', 0, cue('op07').start + 0.4);
  scene('#s02', cue('op07').start - 0.2, cue('op12').start + 0.4);
  scene('#s03', cue('op12').start - 0.2, cue('op18').start + 0.4);
  scene('#s04', cue('op18').start - 0.2, cue('op25').start + 0.4);
  scene('#s05', cue('op25').start - 0.2, cue('op34').start + 0.4);
  scene('#s06', cue('op34').start - 0.2, cue('op43').start + 0.4);
  scene('#s07', cue('op43').start - 0.2, null);

  // ---- pag glow: a proxy tweened on tl, read every frame (count-up recipe) ----
  const pagGlow = { v: 0 };
  onFrame((t) => {
    worldAnim.animate(t);
    treeAnim.animate(t, { pagGlow: pagGlow.v });
  });

  // ================= Ch 1 — Hook / contradiction (op01–op06) =================
  // Dolly in from a wide on the road toward the empty branch; a hand reaches for it.
  // The reference is carved on a roadside stone; the sun shines through the leaves.
  camTo(1.3, 1050, 460, cue('op06').end - cue('op01').start, 'op01', 'power1.inOut');
  fade('.w-shaft', 0.25, 'op01', 2);
  fade('.w-shaft', 0.12, 'op07', 2);
  fade('.t-hand', 1, 'op02', 1.5);
  fade('.t-hand', 0, 'op07', 1);
  fade('.w-refstone', 1, 'op03', 1);
  fade('.w-refstone', 0, 'op05-=0.3', 0.8);
  inn('#h-q', 'op05+=0.1');
  out('#h-q', 'op07-=0.3');
  // the confusing sentence brings the fog in — it only lifts in Ch 6
  fade('#ov-fog', 0.15, 'op04', 2);

  // ================= Ch 2 — Why it matters (op07–op11) =================
  // Pull back hard: the tree goes small under a big grey sky; the light cools hard.
  camTo(0.80, 960, 540, 12, 'op07');
  fade('#ov-cold', 0.45, 'op07', 2);
  fade('#ov-cold', 0, 'op12', 2);
  // the book title is laid on the stone road, not floated over the ground
  fade('.w-book', 1, 'op09+=0.1', 1);
  fade('.w-book', 0, 'op12-=0.3', 0.8);

  // ================= Ch 3 — Two clues (op12–op17) =================
  // Low, road-level: the camera walks the stones toward the walls; the light warms.
  // 1.0 (not 1.15) so the whole canopy clears the frame top — at 1.15 the crown
  // was sliced mid-leaf while the trunk stood fully visible.
  camTo(1.0, 950, 650, 20, 'op12');
  fade('#ov-warm', 0.08, 'op12', 2);
  // the two carved stones on the road, glow spilling onto the slabs
  fade('#prop-hungry', 1, 'op13', 1);
  fade('#prop-hungry-halo', 0.6, 'op13', 1);
  fade('#prop-nextday', 1, 'op14', 1);
  fade('#prop-nextday-halo', 0.6, 'op14', 1);
  // Palm Sunday: palm branches scattered on the stones, letters in the dust,
  // and a wooden cross at the roadside, four days ahead
  fade('.ft-palms', 1, 'op15', 1.5);
  fade('.w-cross', 0.85, 'op16', 1.5);
  fade('.w-palmsunday', 1, 'op15+=0.1', 1);
  fade('.w-palmsunday', 0, 'op18-=0.3', 0.8);
  // "keep those two details in mind" — both stones glow brighter for a beat
  tl.to(['#prop-hungry-halo', '#prop-nextday-halo'], { opacity: 0.75, duration: 0.6, ease: 'power1.inOut' }, 'op17');
  tl.to(['#prop-hungry-halo', '#prop-nextday-halo'], { opacity: 0.6, duration: 0.8, ease: 'power1.inOut' }, 'op17+=1');
  fade('#prop-hungry', 0, 'op18', 1);
  fade('#prop-hungry-halo', 0, 'op18', 1);
  fade('#prop-nextday', 0, 'op18', 1);
  fade('#prop-nextday-halo', 0, 'op18', 1);
  fade('.ft-palms', 0, 'op18', 1);
  fade('.w-cross', 0, 'op18', 1);

  // ================= Ch 4 — Two wrong answers (op18–op24) =================
  // The same tree lit two ways at once — the split is painted ON the tree,
  // warm rim on the left half, cold shadow falling across the right half.
  camTo(1.10, 880, 540, 10, 'op18');
  camTo(1.10, 1040, 540, 10, 'op20');
  fade('#ov-split', 0.5, 'op18', 2);
  fade('#ov-split', 0, 'op25', 2);
  fade('.ft-split-warm', 0.4, 'op18', 2);
  fade('.ft-split-cool', 0.45, 'op18', 2);
  fade('.ft-split-warm', 0, 'op25', 1.5);
  fade('.ft-split-cool', 0, 'op25', 1.5);
  inn('#h-hot', 'op19+=0.1');
  inn('#h-stress', 'op22+=0.1');
  out('#h-hot', 'op24+=1.5');
  out('#h-stress', 'op24+=1.5');
  // Schweitzer's answer deepens the cold half; then the camera recentres on the tree itself
  fade('#ov-split', 0.5, 'op21', 1.5);
  fade('.ft-split-cool', 0.45, 'op21', 1.5);
  camTo(1.12, 960, 540, 4, 'op23');

  // ================= Ch 5 — Key: pag, bikkurah, te'enah (op25–op33) =================
  // Three different shots on the one tree: a macro insert for pag, a medium for
  // bikkurah, a low wide for the laden te'enah tree. The seasons flow past it.
  camTo(0.88, 1150, 480, 14, 'op25');
  // "here is the key" — the light begins to warm
  fade('#ov-warm', 0.12, 'op27', 2);
  // pag: cut to the branch-tip insert — three big green knobs, glowing
  camTo(2.4, 700, 300, 2, 'op28');
  fade('.ft-macro-pag', 1, 'op28', 1.2);
  fade('.ft-fruit-pag', 1, 'op28', 1.2);
  tl.to(pagGlow, { v: 1, duration: 1, ease: 'none' }, 'op28');
  tl.fromTo('#h-pag', { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'expo.out' }, 'op28+=0.1');
  inn('#h-pag-def', 'op28+=0.5');
  out('#h-pag', 'op29-=0.3');
  out('#h-pag-def', 'op29-=0.3');
  // bikkurah: cut to a macro insert like pag — three big first-ripe figs on a
  // branch tip in the clear sky at the top-left, June light, so the season
  // change is visible and the word sits in clear sky
  camTo(2.0, 500, 200, 2, 'op29');
  fade('.ft-macro-pag', 0, 'op29', 1);
  fade('.ft-macro-bik', 1, 'op29', 1.2);
  fade('.ft-fruit-bikkurah', 1, 'op29', 1.2);
  tl.fromTo('#h-bik', { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'expo.out' }, 'op29+=0.1');
  inn('#h-bik-def', 'op29+=0.5');
  out('#h-bik', 'op30-=0.3');
  out('#h-bik-def', 'op30-=0.3');
  // te'enah: a low wide of the laden tree — late summer, warmer light
  camTo(1.0, 1300, 620, 2, 'op30');
  fade('#ov-warm', 0.22, 'op30', 2);
  fade('.ft-macro-bik', 0, 'op30', 1);
  fade('.ft-macro-tee', 1, 'op30', 1.2);
  fade('.ft-fruit-teenah', 1, 'op30', 1.2);
  tl.fromTo('#h-tee', { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'expo.out' }, 'op30+=0.1');
  inn('#h-tee-def', 'op30+=0.5');
  out('#h-tee', 'op31-=0.3');
  out('#h-tee-def', 'op31-=0.3');
  inn('#h-order', 'op31+=0.1');
  out('#h-order', 'op33-=0.3');
  // "which fruit should have been on the tree?" — slow push-in toward the answer
  camTo(1.15, 1250, 450, 8, 'op32');
  // "Not te'enah. Pag." — cut to the pag macro close-up, the other fruit dims,
  // pag stays and glows, and the light lifts for the peak of the chapter.
  camTo(1.8, 700, 320, 1.5, 'op33');
  fade('#ov-warm', 0.25, 'op33', 1.5);
  fade('.ft-macro-pag', 1, 'op33', 1);
  fade('.ft-fruit-bikkurah', 0.15, 'op33', 0.8);
  fade('.ft-fruit-teenah', 0.15, 'op33', 0.8);
  // the macro inserts go fully out at the answer — at 0.15 the macro-bik
  // branch + knobs read as a ghost duplicate behind the answer text
  fade('.ft-macro-tee', 0, 'op33', 0.8);
  fade('.ft-macro-bik', 0, 'op33', 0.8);
  tl.from(notteeSplit.chars, { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.04 }, 'op33+=0.1');
  tl.to('#h-nottee', { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in' }, 'op34-=0.3');

  // ================= Ch 6 — Re-read (op34–op42) =================
  // Close on the empty branch (the tree is leafy but has no pag), then rise to the whole
  // tree and the road to Bethany. The fog lifts; the light warms fully.
  fade('.ft-fruit-pag', 0, 'op34', 1);
  fade('.ft-fruit-bikkurah', 0, 'op34', 1);
  fade('.ft-fruit-teenah', 0, 'op34', 1);
  fade('.ft-macro-tee', 0, 'op34', 1);
  fade('.ft-macro-bik', 0, 'op34', 1);
  fade('.ft-macro-pag', 0, 'op34', 1);
  tl.to(pagGlow, { v: 0, duration: 1, ease: 'none' }, 'op34');
  // close on the empty branch; centred (880,430) not (828,430) so the sun disc
  // stays fully inside the frame at the quote (at 828 it was half-cropped)
  camTo(1.35, 880, 430, 8, 'op34');
  // a shaft of warm light falls on the empty branch tip (no diagram rings)
  fade('.ft-shaft', 0.9, 'op36', 1);
  inn('#h-quote', 'op37+=0.1');
  out('#h-quote', 'op39-=0.3');
  // the English "love" example: one word for a mother's love and a friend's love
  inn('#h-love', cue('op38').about('love'));
  out('#h-love', 'op39-=0.3');
  fade('#ov-fog', 0, 'op39', 2);
  fade('#ov-warm', 0.22, 'op39', 2);
  inn('#h-fog', 'op39+=0.3');
  out('#h-fog', 'op42-=0.3');
  fade('.ft-stone', 1, 'op40', 1.5);
  camTo(1.02, 935, 575, 4, 'op40');
  fade('.ft-shaft', 0, 'op43-=0.5', 1);
  fade('.ft-stone', 0, 'op43', 1.5);   /* Ch7 dollies away from Bethany; the stone leaves with the chapter */

  // ================= Ch 7 — Conclusion (op43–op47) =================
  // The old tree dissolves into a young tree in full sun; slow dolly forward
  // into warm light, ending on the pag knobs glowing light-green.
  fade('.t-old', 0, 'op43', 2);
  fade('.t-young', 1, 'op43', 2);
  camTo(0.95, 1100, 650, 12, 'op43');
  fade('#ov-warm', 0.18, 'op43', 2);
  fade('.ft-young-pag', 1, 'op45', 1.5);
  tl.to(pagGlow, { v: 1, duration: 1, ease: 'none' }, 'op45');
  tl.from(faithSplit.lines, { yPercent: 105, duration: 1.0, ease: 'power4.out', stagger: 0.12 }, 'op46+=0.1');
  // the final beat pushes into the young tree's pag knobs — the lesson lands on
  // fruit the viewer can see, glowing light-green under the closing line
  // centred (950,700) not (1150,550): the young trunk's base now clears the
  // caption bar (it read as a floating bush) and "in season." clears the canopy
  camTo(1.5, 950, 700, 4, 'op46');
});
