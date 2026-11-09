# Bible Stories for Kids — Working Rules

Shared working notes for the people and Muses building this app.
Update this file whenever the way we work changes, a caution is learned,
or a piece of work lands. Keep it current — it is how TU and Mu stay in sync.
This file lives at the repo root, NOT in dist/, so it is never deployed to the website.

## The project
- Repo: grace39237-sys/bible-stories-for-kids (private, branch main)
- Live site: https://word.totalh.net/bible/biblestory.php
- Deploy: push to main → GitHub Actions → FTP to word.totalh.net/htdocs/bible/
- App: 38 Bible stories for kids, English + Ateso (planned). All texts,
  images, and audio are newly made. The original app is structure reference
  only — never reuse its files.
- `dist/` is the source of truth. Edit dist/ files directly.

## Who is working here
- **TU** — the main Muse (this chat). Home page / map, infrastructure, deploy.
- **Mu (뮤)** — another Muse. Story content: the two-version story texts
  (lower/upper grade) and story rebuilds.
- Owner: Amen. Speaks Korean; kid-facing app surfaces are fully English.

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
   Current version: **20261109-2** (2026-11-09).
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
5. **FTP deploy.** The workflow deploys dist/ to `word.totalh.net/htdocs/bible/`.
   The subdomain's web folder is `word.totalh.net/htdocs/` (NOT `htdocs/...`).
   One extra `htdocs/` in the path 404s the whole site.
6. **Art direction.** Soft watercolor storybook, warm greens and golds,
   gentle and child-friendly, with a very slight Pixar touch (rounded,
   expressive, warm light — just a touch, not full Pixar). Keep the mood
   consistent across all new images. Never copy the reference illustration
   or the original app's assets — draw new art in the same style.

## Two-version stories (lower / upper grade)
- Each story has 2 versions: younger kids (simpler, ages 4–7, "KG") and
  older kids (more detail, ages 8–12, "elementary").
- The story page shows the version choice instead of "Start the Story".
  The choice is saved in localStorage (`biblekids.storyVersion`) so the
  child is not asked every time.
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
- **Mu is writing the two-version texts** (see `stories-polished/`).
  TU builds the selector and wires Mu's text in — TU does not write the
  version texts. Mu: if your format differs from the contract above,
  update this file with the real format instead of working around it.

## Current state (2026-11-09)
- Story 1 rebuilt and live (interactive scenes, audio, activity, quiz).
  Stories 2–38 still use the old text-only reader (`story/story.html?id=N`).
- Home page is a board-game map: open-book frame, winding track with
  numbered stations, 4 watercolor scene vignettes (Creation, Ark, Red Sea,
  Nativity), START / FINISH markers. Version 20261109-2.
- Map vignettes: `dist/assets/images/map/vignette-{creation,ark,redsea,nativity}.jpg`
- Story images/audio stay in `assets/images/story-1/` and
  `assets/audio/story1/` — they could not be moved into `story/story1/`
  via the API (text-only pushes). Pages reference them via `../assets/...`.
- Mu's polished Story 1 text: `stories-polished/STORY01_creation.md`
  (KG + elementary versions with word mapping).

## Work log
- 2026-11-09 TU: restructure into story/ + map click fix + versioning (f838475).
- 2026-11-09 TU: deleted old dist/story1.html, story.html, js/story1.js,
  css/story1.css (6065028, dd45843, 0649ee1, c776665).
- 2026-11-09 Mu: polished Story 1, KG + elementary versions with word
  mapping (17201be, stories-polished/STORY01_creation.md).
- 2026-11-09 TU: board-game map redesign + Story 1 path fix
  (`../../` → `../`) + version selector (Younger/Older Kids, Mu's KG +
  elementary text wired in) + this file. Version 20261109-2.
  (commit TBD — batched with the map push.)

## Open questions / TODO
- Story 33 has 9 pages but the analysis describes 1 scene — check whether
  pages 2–7 reuse one scene before rebuilding it.
- Rebuild stories 2–38 one at a time (plan shown to owner 2026-11-09;
  awaiting go-ahead).
- Rabbit's blue vest + bear's gold cape: keep or swap to plain versions?
  (unanswered)
- Wire read-count stars (`biblekids.readCounts`) to the map tiles.
  (needs go-ahead)
- Ateso translation + narration; background music + new sound effects.
- Drive backup MU/Bible/app is stale (pre-restructure) — refresh after the
  map deploy is verified.
