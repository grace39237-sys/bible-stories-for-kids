/* Stage frame (v43): keeps the painting and the characters locked together.
 *
 * The scene painting is 3:2 (stories 2-39) or 16:9 (Story 1) but the stage
 * can be any shape. When the stage is much taller or wider than the painting
 * (a phone held upright, or sideways), `background-size: cover` crops the
 * painting while the characters are still placed in % of the stage, so they
 * drift off the ground. In that case we add `.framed` to the stage: the
 * painting, the characters and the Story 1 layers share one frame with the
 * painting's own ratio, and the leftover space is filled with a blurred copy
 * of the same painting.
 *
 * On ordinary desktop shapes (stage ratio within 30% of the painting's)
 * nothing changes: `.framed` is never added and the stage looks as before.
 * Only the stage's own ratio is read; nothing else on the page is touched. */
(function () {
  var stage = document.querySelector('.stage');
  var bg = stage && stage.querySelector('.stage-bg');
  if (!stage || !bg) return;
  var AR = parseFloat(stage.getAttribute('data-ar')) || 1.5;
  var TOL = 1.3;

  var fill = document.createElement('div');
  fill.className = 'stage-bgfill';
  fill.setAttribute('aria-hidden', 'true');
  stage.insertBefore(fill, bg);
  function syncFill() { fill.style.backgroundImage = bg.style.backgroundImage || ''; }
  if (window.MutationObserver) {
    new MutationObserver(syncFill).observe(bg, { attributes: true, attributeFilter: ['style'] });
  }
  syncFill();

  function layout() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var r = w / h;
    var framed = r / AR > TOL || r / AR < 1 / TOL;
    stage.classList.toggle('framed', framed);
    if (!framed) {
      ['--fw', '--fh', '--ft'].forEach(function (k) { stage.style.removeProperty(k); });
      return;
    }
    var fw, fh;
    if (r < AR) { fw = w; fh = w / AR; } else { fh = h; fw = h * AR; }
    // Upright phone: sit a little above the middle so the caption at the
    // bottom does not cover the painting.
    stage.style.setProperty('--fw', Math.round(fw) + 'px');
    stage.style.setProperty('--fh', Math.round(fh) + 'px');
    stage.style.setProperty('--ft', Math.round((h - fh) * 0.42) + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(layout).observe(stage);
  window.addEventListener('resize', layout);
  layout();
})();
