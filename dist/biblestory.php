<?php $APP_VERSION = '20261109-4'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Bible Stories for Kids - A cheerful, responsive web app with 38 Bible stories, quizzes, and illustrations for children ages 4-10">
  <meta name="theme-color" content="#4A90D9">
  <title>Bible Stories for Kids</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css?v=<?= $APP_VERSION ?>">
  <link rel="manifest" href="manifest.json?v=<?= $APP_VERSION ?>">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg?v=<?= $APP_VERSION ?>">
</head>
<body>
  <main class="main" role="main">
    <section class="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" class="hero-title">Bible Story</h1>
      <p class="hero-subtitle">Follow the path from Creation to the new heaven and new earth. Tap a stop to read its story. Drag, or hold your mouse at either edge to travel.</p>
    </section>
  </main>

  <div class="map-viewport" id="map-viewport">
    <section class="map-wrap" id="map-wrap" tabindex="0" role="region" aria-label="Story map — scroll sideways to travel along the path">
      <div class="map" id="map">
        <img id="map-bg" src="assets/images/map/map-bg.jpg?v=<?= $APP_VERSION ?>" alt="" aria-hidden="true" draggable="false">
        <svg id="map-svg" aria-hidden="true" focusable="false"></svg>
        <div id="map-stops"></div>
        <div class="map-start" id="map-start">★ START</div>
        <div class="map-waymarker" id="map-waymarker">New Testament</div>
        <div class="map-end" id="map-end">
          <p class="map-end-title">🏁 FINISH</p>
          <p class="map-end-text">The journey ends in the new heaven and new earth. You walked the whole Bible, from the first day to forever.</p>
        </div>
      </div>
    </section>
    <div class="map-edge-fade left" aria-hidden="true"></div>
    <div class="map-edge-fade right" aria-hidden="true"></div>
  </div>

  <footer class="footer" role="contentinfo">
    <div class="footer-content">
      <p>Bible Stories for Kids — 38 Original Retellings for Children</p>
      <p>Built with love for young readers everywhere</p>
    </div>
  </footer>

  <script src="js/app.js?v=<?= $APP_VERSION ?>"></script>
</body>
</html>
