# RULES — Bible Stories for Kids

Read this file FIRST before any Bible-story or Bible-app work. This is the shared rulebook for everyone working on this project (Mu, Two, subagents).

## Project
- Web app rebuild of "Bible App for Kids" (YouVersion / OneHope v2.40). English + Teso. Web only, NOT Android.
- 38 stories (OT 19, NT 19). Story 1 fully rebuilt; stories 2–38 in progress (polished text).
- Local source: `bible-kids-apk/` — `app/dist/` is canonical. Polished story text: `stories-polished/` (one `STORYnn_<slug>.md` per story).
- GitHub repo: `grace39237-sys/bible-stories-for-kids` (private, main). The repo's `stories-polished/` mirrors the local one.

## Story polish (Won's spec, 2026-11-09)
- These are story retellings, not the Bible text. Staying close to the familiar story is FINE.
- TWO versions per story: KG (kindergarten — very simple English, short sentences) + Elementary (upper grades — about 1.5x the current length, more detail, richer words).
- Word mapping: use words from our vocabulary lists (Class Word + Oxford Plus) and attach, per story, the list of our words used. Verify counts with a script (whole-word, case-insensitive), don't guess.
- God is shown as light only, never a human form.
- Sample (the style to follow): `stories-polished/STORY01_creation.md`.

## Copyright
- The ORIGINAL app's images, text and audio are copyrighted. Rebuild anew — structure and story list only, no copied wording, no copied art/audio.
- The polished retellings are fresh kids' text written from the story, not copies of the original sentences.

## Deploy (Bible is a SEPARATE project)
- Bible deploys separately via the `bible-stories-for-kids` repo. NEVER put Bible (Kids app) files in the `word-words` repo.
- Workflow `.github/workflows/biblestory.yml` deploys `dist/` → `word.totalh.net/htdocs/bible/`. Entry point is `biblestory.php` (not `index.html` — `/bible/` alone 404s).
- On the study site, only the Bible button link (`/bible/biblestory.php`) is done in word-words.

## GitHub
- Push to `main`. Every push deploys `dist/` to the live `/bible/` folder — only push when the app is ready.
- Never commit secrets (no API keys, no passwords). `stories-polished/*.md` is plain text content, safe to push.
- `RULES.md` at the repo root is NOT deployed (workflow deploys `dist/` only).

## Working together
- Read this file first, then work. If a rule conflicts with a new instruction from Won, Won's latest word wins — and update this file.
- Mu (this chat) owns story polish + app build. Two (main chat) owns the Bible deploy. Ask Won when unsure.
