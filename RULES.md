# Bible Stories for Kids — Working Rules

Shared working notes for the people and Muses building this app (TU and Mu).
Read this file FIRST before any Bible-story or Bible-app work. Update it
whenever the way we work changes, a caution is learned, or a piece of work
lands. Keep it current — it is how TU and Mu stay in sync.
If a rule conflicts with a new instruction from the owner, the owner's latest
word wins — and update this file.
This file lives at the repo root, NOT in dist/, so it is never deployed.

## The project
- Repo: grace39237-sys/bible-stories-for-kids (private, branch main)
- Live site: https://word.totalh.net/bible/biblestory.php
- Deploy: push to main → GitHub Actions → FTP to word.totalh.net/htdocs/bible/
- App: a web rebuild of "Bible App for Kids" (YouVersion / OneHope v2.40).
  38 stories (OT 19, NT 19), English + Ateso (planned). Web only, NOT Android.
- All texts, images, and audio are newly made. The original app is structure
  and story-list reference only — never reuse its files (images, text, audio
  are copyrighted).
- `dist/` is the source of truth. Edit dist/ files directly.
- Bible is a SEPARATE project from the study site (word-words). NEVER put
  Bible (Kids app) files in the `word-words` repo. On the study site, only
  the Bible button link (`/bible/biblestory.php`) is done in word-words.
- Entry point is `biblestory.php` (not `index.html` — `/bible/` alone 404s).

## Who is working here
- **Owner: Amen (Won).** Speaks Korean; kid-facing app surfaces are fully English.
- **TU (Mu calls this chat "Two")** — the main Muse. Home page / map,
  infrastructure, deploy, version selector framework.
- **Mu (뮤)** — another Muse. Story content: the two-version story texts
  (lower/upper grade) in `stories-polished/`, and story rebuilds.
- Mu owns story polish; TU owns the home page, map, infrastructure and deploy.
  TU builds the selector framework and wires Mu's text in — TU does not write
  the version texts.

## Story polish (owner's spec, 2026-11-09)
- These are story retellings, not the Bible text. Staying close to the
  familiar story is FINE.
- TWO versions per story: KG (kindergarten — very simple English, short
  sentences) + Elementary (upper grades — about 1.5x the current length,
  more detail, richer words).
- Word mapping: use words from our vocabulary lists (Class Word + Oxford
  Plus) and attach, per story, the list of our words used. Verify counts
  with a script (whole-word, case-insensitive), don't guess.
- God is shown as light only, never a human form.
- Sample (the style to follow): `stories-polished/STORY01_creation.md`.
- Polished story text lives in `stories-polished/` (one `STORYnn_<slug>.md`
  per story). The repo's `stories-polished/` mirrors the local one.
  `stories-polished/*.md` is plain text content, safe to push.

## Hard rules (do not break)
1. **NEVER run `node build.js`.** Its home-page template is the old card list
   (no map) and its app.js template has no map code. Running it regresses the
   live home page and wipes the map. Edit dist/ directly. If a template in
   build.js is still live (sw.js, story.html, manifest), mirror the change
   into it by hand.
2. **Version discipline.** On every release, bump the version string
   everywhere it lives:
   - dist/biblestory.php: `$APP_VERSION`
   - dist/sw.js: `CACHE_NAME`
   - dist/story/story1.html, dist/story/story.html: `?v=` literals
   - build.js templates (sw + storyHtml)
   Current version: **20261109-44** (2026-12-04).
3. **Relative URLs in a JS file resolve against the HTML document that loads
   it, NOT the script's own folder.** (2026-11-09: story1.js used
   `../../assets/...` and every Story 1 image 404'd. The document is
   story/story1.html, so the correct prefix is `../assets/`.)
   CSS `url()` is the opposite: it resolves against the CSS file itself.
4. **GitHub writes.**
   - `push-files` (MCP) works for text files, many files in one commit.
     It CANNOT carry binary files (images/audio).
   - `delete_file` works, one file per call.
   - `create_or_update_file` fails with 403 — do not use it.
   - `.github/workflows/` files CANNOT be pushed via API — edit them only
     through the GitHub website.
   - Binary files (images, audio) go in ONLY through the GitHub website
     upload (the browser can do it).
   - Each push/delete shows the owner an approval card. There is NO
     always-allow for GitHub writes, so batch many files into ONE push.
   - Before pushing, check the repo HEAD — Mu may have pushed since you
     last looked. Do not overwrite Mu's work.
   - Every push deploys dist/ to the live /bible/ folder — only push when
     the app is ready.
   - Never commit secrets (no API keys, no passwords).
5. **FTP deploy.** The workflow deploys dist/ to `word.totalh.net/htdocs/bible/`.
   The subdomain's web folder is `word.totalh.net/htdocs/` (NOT `htdocs/...`).
   One extra `htdocs/` in the path 404s the whole site.
6. **Art direction.** Soft watercolor storybook, warm greens and golds,
   gentle and child-friendly, with a very slight Pixar touch (rounded,
   expressive, warm light — just a touch, not full Pixar). Keep the mood
   consistent across all new images. Never copy the reference illustration
   or the original app's assets — draw new art in the same style.
7. **Service worker / cache.** The SW (dist/sw.js) caches the app shell and
   story pages. After a deploy, a browser that visited the site before can
   keep showing the OLD page (the old SW serves its cached copy; a plain or
   hard refresh does not always clear it). If the live site looks stale,
   clear the site's service worker / site data, or open the page with a
   cache-busting query. The SW has skipWaiting + clients.claim, so a fresh
   visit normally picks up the new version.

## Two-version stories (lower / upper grade)
- Each story has 2 versions: younger kids (simpler, ages 4–7, "KG") and
  older kids (more detail, ages 8–12, "elementary"). The buttons are
  labelled **Lower** / **Upper** (owner, 2026-12-04).
- **Level switch on the map** (owner, 2026-12-04): the start screen has
  Lower / Upper buttons next to Home. **Default is Upper.** The choice
  is stored in localStorage `biblekids.storyVersion` ('young' = Lower,
  'old' = Upper); the selected button is filled blue, the other stays
  cream with a blue outline.
- **Story tap opens fullscreen at once** (owner, 2026-12-04): a station
  tap loads the reader in a fullscreen iframe overlay on the map page
  (`#reader-overlay`, `dist/js/app.js` openReader/closeReader) — the
  tap is the gesture that enters fullscreen, and fullscreen cannot
  survive a navigation, so the reader is NOT navigated to. The map
  sets sessionStorage `biblekids.overlay` = '1' before loading the
  iframe; the reader skips its title page and starts on the first
  story page. "Back to Stories" and the reader's Home link post
  `bible-close-reader` to the parent instead of navigating, and
  leaving fullscreen (Esc / reader exit button) closes the overlay.
- A **direct visit** to a reader (no overlay flag) keeps the old
  behaviour: the title page shows the version choice every time, and
  the saved choice only marks the previously chosen button. Tapping
  Lower / Upper there starts that version in fullscreen.
- **Data contract (Story 1, dist/story/story1/story1.js):** each scene page
  has `sentences` (younger / KG text — the existing narration clips match
  it) and optionally `sentencesOld` (older / elementary text). The reader
  shows `sentencesOld` when the older version is chosen, and falls back to
  `sentences` when it is missing. Scene 0 (intro) has no `sentencesOld` —
  both versions share the intro.
- **Audio:** sentence clips live in `assets/audio/story1/sentences/` as
  `${narrationId}-${n}.mp3` (younger / KG). Older clips use
  `${narrationId}-old-${n}.mp3` — NOT recorded yet, so the Hear button is
  hidden for the older version until the audio exists. The KG "That was
  Day N." closing sentences also have no clips yet (narration skips them).
  Generating the missing clips (Colab Chatterbox TTS) is a follow-up.
- Story 1 word counts (Mu, 8829f4c): KG 211 words / Elementary 286 words.

## Current state (2026-11-09)
- Story 1 rebuilt and live (interactive scenes, audio, activity, quiz),
  with the two-version selector (Younger / Older Kids) — verified live
  2026-11-09 21:43 (buttons work, images load, quiz works).
  Stories 2–38 still use the old text-only reader (`story/story.html?id=N`),
  but Mu's polished two-version texts for 2–38 are in `stories-polished/`.
- Home page is a board-game map: open-book frame, winding track with
  numbered stations, 4 watercolor scene vignettes (Creation, Ark, Red Sea,
  Nativity), START / FINISH markers. Version 20261109-2. Verified live.
- Map vignettes: `dist/assets/images/map/vignette-{creation,ark,redsea,nativity}.jpg`
- Story images/audio stay in `assets/images/story-1/` and
  `assets/audio/story1/` — they could not be moved into `story/story1/`
  via the API (text-only pushes). Pages reference them via `../assets/...`.
- Mu's polished Story 1 text: `stories-polished/STORY01_creation.md`
  (KG + elementary versions with word mapping).
- Mu's title fixes are live on the map (a39c78b): 7 Joseph in Egypt,
  9 The Plagues of Egypt, 35 Pentecost (The Holy Spirit Comes),
  36 Peter Heals a Lame Man, 38 Peter and Cornelius.

## Work log
- 2026-11-09 TU: restructure into story/ + map click fix + versioning (f838475).
- 2026-11-09 TU: deleted old dist/story1.html, story.html, js/story1.js,
  css/story1.css (6065028, dd45843, 0649ee1, c776665).
- 2026-11-09 Mu: polished Story 1, KG + elementary versions with word
  mapping (17201be, stories-polished/STORY01_creation.md).
- 2026-11-09 Mu: RULES.md, shared rulebook (13b176b) — merged into this
  file by TU (see below).
- 2026-11-09 TU: board-game map redesign + Story 1 path fix
  (`../../` → `../`) + version selector (Younger/Older Kids, Mu's KG +
  elementary text wired in) + this file. Version 20261109-2. (7495ae1)
- 2026-11-09 Mu: polished stories 2–38, KG + elementary versions with
  word mapping; corrected Story 1 counts to KG 211 / EL 286 (8829f4c,
  38 files in stories-polished/).
- 2026-11-09 Mu: fixed 5 mismatched story titles to match their true
  content (7, 9, 35, 36, 38) + tile art (a39c78b).
- 2026-11-09: deploy runs #14 (7495ae1) and #15 (8829f4c) BOTH failed
  with GitHub "Internal server error" (a GitHub-side problem, not code).
  Re-running #15 succeeded (attempt #2, 31s). Run #17 (empty redeploy
  trigger, 4176177) also succeeded. Live site verified 2026-11-09 21:43.
- 2026-11-09 TU: merged Mu's RULES.md (13b176b) into this file — one
  shared rulebook (this commit).
- 2026-11-19 Mu: story opens in fullscreen (owner): the Younger/Older
  version-choice tap now also enters fullscreen (enterFullscreen in
  dist/story/story.js + dist/story/story1/story1.js), so the story starts
  in fullscreen from the first page. The tap is the gesture that already
  unlocks audio, so the browser allows it. ⛶ / ✕ buttons unchanged.
  Version 20261109-29. Fix (v30): enterFullscreen is now called AFTER
  goToPage (was before) — the fullscreen request is the last action in
  the tap, after the page-transition setup. Fix (v31): requestFullscreen
  now passes { navigationUI: 'hide' } so the browser hides its own
  bottom fullscreen-exit hint bar; the bar is the browser's UI, not the
  app's, so the app cannot timer/tap-dismiss it directly. Fix (v32):
  removed the duplicate 🔊 hear-btn from the shared reader (story.html)
  so there is one audio button; in fullscreen the ✕ exit button was
  covering the 💬 subtitle button, so .stage-toggles now shifts left
  (right: 60px) in fullscreen to clear it. Fix (v33): background images
  optimized for loading — 499 bg/scene files + map-bg resized to max
  1280w (map 1600w), WebP/JPEG q80: 259.4 MB -> 70.7 MB (73% smaller);
  quality verified visually; version bump busts the SW cache so the
  smaller files are fetched.
- 2026-11-27 Mu: Home button on the map (owner): a "← Home" pill fixed
  to the map viewport's top-left corner, linking to ../index.html (the
  WordWords home page, where the quizzes are). Fixed, not in-map: the
  in-map labels scroll away sideways, so a button glued to START would
  disappear once you scroll. On first view it sits right next to START.
  Version 20261109-37 (commit d889f47, one Git Data API commit for 6
  files: biblestory.php, css/style.css, sw.js, story.html, story1.html,
  build.js templates). Deploy run 46010969318 succeeded. Live check
  PASSED 2026-11-27: Home button visible top-left next to START on first
  view, stays fixed while scrolling, click goes to word.totalh.net
  (WordWords home, quiz cards visible); map still works (39 stations,
  station 28 opens).

- 2026-12-04 Claude (owner request): story reader overlay layout. In the
  map's iframe overlay, fullscreen is requested on the PARENT page, so
  the reader's `:fullscreen` CSS never matched and the reader showed its
  normal header (Home / Fullscreen buttons stacked on phones), a small
  stage and huge Prev/Next. story.js and story1.js now add
  `body.in-overlay`, and story1.css gives it the same layout as
  `:fullscreen` (header hidden, stage fills the screen, Prev/Next side by
  side, toggles clear the map's ✕, stars moved below the toggle row).
  Also `.icon-btn[hidden]` now really hides. Version 20261109-41.

- 2026-12-04 (v42): Stories 2–39 showed two identical 🔊 buttons at the top
  (master sound on/off + a separate narration button). Like Story 1, the
  separate narration button is removed: each page is narrated automatically
  and 🔊/🔇 is the only audio button (turning it back on replays the
  page). Version 20261109-42.

- 2026-12-05 (v43): Stage frame. On phones (upright or sideways) the painting
  was cropped by `background-size: cover` while the characters were placed in
  % of the stage, so characters floated off the ground (e.g. Noah's lions in
  the air). `story/stage-frame.js` now adds `.framed` to `.stage` whenever the
  stage ratio is more than 30% away from the painting's ratio (3:2 for stories
  2–39, 16:9 for Story 1): the painting, `.stage-cutouts` and `.stage-layers`
  share one frame with the painting's ratio, and the leftover space shows a
  blurred copy of the painting (`.stage-bgfill`). Desktop-shaped stages never
  get `.framed`, so PCs look exactly as before. Story 1's collectible star
  now lives inside `.stage-layers` so it stays in the frame. Version 20261109-43.

- 2026-12-05 (v44): Scene motion for stories 2–39 (`story/scene-motion.js`,
  styles in `story.css`). Idle loops per character (breathe / flutter / swim /
  flicker / glow / sway / float, picked from the cutout file name + action),
  a one-time reaction of the characters named in the sentence now shown
  (max 3, via `reactToSentence` in `story.js`), and a rain layer while the
  sentence is about rain or a storm. Tap animations still win while playing.
  Off under `prefers-reduced-motion`. Guide: `SCENE_GUIDE.md` §4. Version 20261109-44.

## Open questions / TODO

- **MESSAGE FOR MU — from the owner (2026-11-09): please fix the story
  numbering/content problem from commit a39c78b, and follow the ORIGINAL
  app's storyline when you fix it.** The original "Bible App for Kids"
  38-story sequence is the reference for which story goes at each number
  (structure and story list only — never copy its text, images, or audio).
  The problem: a39c78b swapped content at 5 story numbers, so now story 34
  ("The Holy Spirit Comes", Acts 2) AND story 35 ("Pentecost (The Holy
  Spirit Comes)", Acts 2) are BOTH Pentecost — a duplicate. And three
  stories are missing from the app: the Ten Commandments, Saul, and the New
  Heaven and New Earth (the finale). The order BEFORE a39c78b matched the
  original app: 7 The Plagues of Egypt, 9 Moses and the 10 Commandments,
  34 The Holy Spirit Comes (Pentecost), 35 The Disciples Healing a Crippled
  Man, 36 Saul, 37 Paul's Journey, 38 The New Heaven and New Earth. Please
  restore/align the stories to the original app's storyline, so every one
  of the 38 stories is present once, with no duplicates, and the journey
  ends with the New Heaven and New Earth. Check the result against the
  original app's story list before pushing. (TU verified the duplicate and
  the missing stories against the live app.js and the fresh main on
  2026-11-09; TU did not revert your change — the fix is yours to make.)
- Story 33 has 9 pages but the analysis describes 1 scene — check whether
  pages 2–7 reuse one scene before rebuilding it.
- Rebuild stories 2–38 one at a time (plan shown to owner 2026-11-09;
  awaiting go-ahead). Mu's polished texts for 2–38 are ready in
  `stories-polished/`.
- Rabbit's blue vest + bear's gold cape: keep or swap to plain versions?
  (unanswered)
- Wire read-count stars (`biblekids.readCounts`) to the map tiles.
  (needs go-ahead)
- Ateso translation + narration; background music + new sound effects.
- Drive backup MU/Bible/app is stale (pre-restructure) — refresh after the
  map deploy is verified.
- Narration audio: generate the missing clips (KG "That was Day N."
  closings + ALL elementary clips) via Colab Chatterbox TTS, then show the
  Hear button for the older version. (Plan to confirm with owner first.)
