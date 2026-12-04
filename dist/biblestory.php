<?php $APP_VERSION = '20261109-41'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Bible Stories for Kids - A cheerful, responsive web app with 38 Bible stories, quizzes, and illustrations for children ages 4-10">
  <meta name="theme-color" content="#4A90D9">
  <title>Bible Story</title>
  <link rel="stylesheet" href="css/style.css?v=<?= $APP_VERSION ?>">
  <link rel="manifest" href="manifest.json?v=<?= $APP_VERSION ?>">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg?v=<?= $APP_VERSION ?>">
</head>
<body>
  <div class="map-viewport" id="map-viewport">
    <section class="map-wrap" id="map-wrap" tabindex="0" role="region" aria-label="Story map — scroll sideways to travel along the path">
      <div class="map" id="map">
        <img id="map-bg" src="assets/images/map/map-bg.jpg?v=<?= $APP_VERSION ?>" alt="" aria-hidden="true" draggable="false">
        <svg id="map-svg" aria-hidden="true" focusable="false"></svg>
        <div id="map-stops"></div>
        <div class="map-start" id="map-start">★ START</div>
        <div class="map-waymarker" id="map-waymarker">New Testament</div>
        <div class="map-end" id="map-end">🏁 FINISH</div>
      </div>
    </section>
    <div class="map-edge-fade left" aria-hidden="true"></div>
    <div class="map-edge-fade right" aria-hidden="true"></div>
    <div class="map-top-bar">
      <a href="../index.html" class="map-home-btn" aria-label="Back to WordWords home">← Home</a>
      <div class="map-level-switch" role="group" aria-label="Story level">
        <button id="level-lower-btn" class="level-btn" type="button" aria-pressed="false">Lower</button>
        <button id="level-upper-btn" class="level-btn" type="button" aria-pressed="true">Upper</button>
      </div>
    </div>
  </div>

  <!-- Reader overlay (owner, 2026-12-04): tapping a story opens its
       reader here, in fullscreen, instead of navigating away — a tap
       on this page is the gesture that enters fullscreen, and the
       level is already chosen above, so no version-choice screen. -->
  <div id="reader-overlay" class="reader-overlay" hidden>
    <iframe id="reader-frame" title="Bible story reader" allow="fullscreen"></iframe>
    <button id="reader-close-btn" class="reader-close-btn" type="button" aria-label="Close story">✕</button>
  </div>

  <script src="js/app.js?v=<?= $APP_VERSION ?>"></script>
</body>
</html>
