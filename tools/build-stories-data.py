#!/usr/bin/env python3
"""Build dist/story/stories-data.js from Mu's polished texts + app.js quizzes.

Sources (all already on TU's server, no network):
  - stories-polished/STORYnn_*.md  (Mu, commits 8829f4c + 39: 2461733/9541de5): KG + Elementary text.
    Text is used VERBATIM, keyed by story NUMBER (the number in the filename).
    WARNING: filenames for 7 and 9 are misleading (STORY07 file is Joseph in
    Egypt, STORY09 file is the Plagues) -- but the CONTENT in each numbered
    file matches the live map title for that number, so keying by number is
    correct. Verified 2026-11-10 against dist/js/app.js titles.
  - sync-fresh copy's dist/js/app.js (current main): titles, references,
    testament, and the 3 quiz questions per story. The polished md files
    contain NO quiz questions, so quizzes come from app.js verbatim.

Output: dist/story/stories-data.js  --  const STORIES_DATA = {2: {...}, ...}
  Each story: {id, title, reference, testament, cover, kg: [paragraphs],
               el: [paragraphs], quiz: [{q, options, answer}]}
  Paragraphs = blank-line-separated blocks of the polished version.
  Story 1 is NOT included: it keeps its bespoke reader (story1.html).
  Re-run after any Mu update:  python3 tools/build-stories-data.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POLISHED = ROOT / "stories-polished"
APPJS = ROOT / "dist/js/app.js"  # current main (39 stories after Mu 2026-11-10 push)
OUT = ROOT / "dist/story/stories-data.js"


def parse_polished(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"# Story (\d+) — (.+?)\n", text)
    assert m, f"no title header in {path}"
    num, title = int(m.group(1)), m.group(2).strip()
    ref = re.search(r"^- Bible reference: (.+?)$", text, re.M)
    reference = ref.group(1).strip() if ref else ""
    sections = {}
    for name in ("KG version", "Elementary version"):
        pat = re.compile(
            r"## " + re.escape(name) + r" \(.*?\)\n(.*?)(?=\n## |\Z)", re.S
        )
        sm = pat.search(text)
        assert sm, f"missing {name} section in {path}"
        body = sm.group(1).strip()
        paras = [p.strip().replace("\n", " ") for p in re.split(r"\n\s*\n", body)]
        paras = [re.sub(r"\s+", " ", p) for p in paras if p]
        sections[name] = paras
    return num, title, reference, sections["KG version"], sections["Elementary version"]


def load_appjs():
    s = APPJS.read_text(encoding="utf-8")
    m = re.search(r"const STORIES = (\[.*?\n\]);", s, re.S)
    assert m, "STORIES array not found in app.js"
    return {st["id"]: st for st in json.loads(m.group(1))}


def main():
    app = load_appjs()
    data, report = {}, []
    for path in sorted(POLISHED.glob("STORY*.md")):
        num, title, reference, kg, el = parse_polished(path)
        if num == 1:
            report.append("1: skipped (bespoke story1.html reader keeps it)")
            continue
        st = app[num]
        # Title: app.js wins. Mu's polished .md HEADER titles are stale at
        # 4 numbers (10, 33, 34, 37) -- the app.js title matches the
        # polished CONTENT in each case (checked 2026-11-10):
        #   10: md "Parting of the Red Sea" vs content incl. Sinai/Ten
        #       Commandments -> app.js "The Red Sea and the Ten Commandments"
        #   33: md "Jesus' Ascension" vs content = empty tomb + Jesus
        #       appearing -> app.js "Jesus Appears to His Disciples"
        #   34: md "Holy Spirit Comes..." vs content = 40 days, commission,
        #       wait in Jerusalem -> app.js "Jesus Goes to Heaven"
        #   37: md "Paul's Journey and Trials" vs content = Saul's
        #       conversion on the Damascus road -> app.js "Saul"
        # Using the app.js title also keeps the map tile and the reader
        # title page identical. The md title is only logged, never asserted.
        app_title = st["title"]
        title_note = "" if title.lower() == app_title.lower() else (
            f" | TITLE md={title!r} -> app.js={app_title!r} (app.js used)")
        ref_note = ""
        if st["reference"] != reference.replace("–", "-").replace("—", "-"):
            ref_note = f" (ref differs: app.js '{st['reference']}' vs polished '{reference}' -> polished used)"
        report.append(
            f"{num:2d}: {app_title} | KG {len(kg)} paras/{sum(len(p.split()) for p in kg)}w"
            f" | EL {len(el)} paras/{sum(len(p.split()) for p in el)}w"
            f" | quiz {len(st.get('quiz', []))}{title_note}{ref_note}"
        )
        assert len(st.get("quiz", [])) == 3, f"story {num}: expected 3 quiz, got {len(st.get('quiz', []))}"
        assert kg and el, f"story {num}: empty version"
        # Per-page scene illustrations: auto-detected from
        # dist/assets/images/story-{num}/scene-{i}.webp (i = 1..N, sequential).
        # A story with scenes shows one per story page (pageIdx-1) in the
        # shared reader; stories without scenes keep the cover backdrop.
        # The reader falls back to the cover for any page past the scenes.
        # When KG and EL have different paragraph counts, the older version
        # needs its own order: an optional scenes-el.json in the same folder
        # (JSON array of scene filenames, e.g. ["scene-1.webp", ...,
        # "scene-6.webp"]) becomes "scenesEl", used for the old version.
        # When KG skips a MIDDLE scene (an extra EL scene inserted
        # mid-story, e.g. story 7 scene 3, story 15/16 scene 2,
        # story 17 scene 3, story 21 scene 2), the sequential list is
        # wrong for KG: an optional scenes-kg.json in the same folder
        # overrides "scenes" with the KG order. When scenes-kg.json is
        # present, EL can no longer fall back to "scenes", so that story
        # MUST also have scenes-el.json (even if the EL order is
        # sequential). When the extra scenes are all at the END (e.g.
        # story 14 scene 7, story 27 scene 7), KG just uses the first
        # KG entries of the sequential list and no scenes-kg.json is
        # needed.
        scene_dir = ROOT / "dist" / "assets" / "images" / f"story-{num}"
        kg_map = scene_dir / "scenes-kg.json"
        if kg_map.exists():
            kg_files = json.loads(kg_map.read_text(encoding="utf-8"))
            scenes = [f"../assets/images/story-{num}/{fn}" for fn in kg_files]
        else:
            scenes = []
            i = 1
            while (scene_dir / f"scene-{i}.webp").exists():
                scenes.append(f"../assets/images/story-{num}/scene-{i}.webp")
                i += 1
        entry = {
            "id": num,
            "title": app_title,
            "reference": reference,
            "testament": st["testament"],
            "cover": f"../assets/images/story-{num}.svg",
            "kg": kg,
            "el": el,
            "quiz": st["quiz"],
        }
        if scenes:
            entry["scenes"] = scenes
            report[-1] += f" | scenes {len(scenes)}"
            if kg_map.exists():
                report[-1] += " (scenes-kg.json)"
        el_map = scene_dir / "scenes-el.json"
        if el_map.exists():
            el_files = json.loads(el_map.read_text(encoding="utf-8"))
            entry["scenesEl"] = [
                f"../assets/images/story-{num}/{fn}" for fn in el_files
            ]
            report[-1] += f" | scenesEl {len(el_files)}"
        # Cutouts (interactive overlays): an optional cutouts.json in the
        # same folder maps a background/scene filename to a list of
        # cutouts [{src, x, y, w, action}]. Emitted as "cutouts" parallel
        # to "scenes" and "cutoutsEl" parallel to "scenesEl" (when the
        # story has scenesEl). Positions are fractions of the stage
        # (responsive, Story 1 model). Only stories with cutouts get
        # these fields.
        cut_map = scene_dir / "cutouts.json"
        if cut_map.exists():
            cut_defs = json.loads(cut_map.read_text(encoding="utf-8"))
            def cutouts_for(file_list):
                out = []
                for fp in file_list:
                    fn = fp.rsplit("/", 1)[-1]
                    items = cut_defs.get(fn, [])
                    out.append([
                        {
                            "src": f"../assets/images/story-{num}/{c['src']}",
                            "x": c["x"], "y": c["y"], "w": c["w"],
                            "action": c["action"],
                        } for c in items
                    ])
                return out
            if scenes:
                entry["cutouts"] = cutouts_for(scenes)
                report[-1] += f" | cutouts {sum(len(c) for c in entry['cutouts'])}"
            if "scenesEl" in entry:
                entry["cutoutsEl"] = cutouts_for(entry["scenesEl"])
                report[-1] += f" | cutoutsEl {sum(len(c) for c in entry['cutoutsEl'])}"
        data[num] = entry
    assert sorted(data) == list(range(2, 40)), f"missing stories: {sorted(data)}"
    header = (
        "// Stories 2-39 data for the shared reader (story.html + story.js).\n"
        "// Generated by tools/build-stories-data.py from Mu's polished texts\n"
        "// (stories-polished/, verbatim, keyed by story number) and the 3 quiz\n"
        "// questions per story from dist/js/app.js (current main).\n"
        "// Story 1 is NOT here: it keeps its bespoke reader (story1.html).\n"
        "// Re-run the generator after any Mu text update; do NOT hand-edit.\n"
        "// Local-only build (owner: build on TU's server, deploy once, later).\n"
    )
    OUT.write_text(header + "const STORIES_DATA = " +
                   json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
                   encoding="utf-8")
    print("\n".join(report))
    print(f"\nWrote {OUT} ({OUT.stat().st_size} bytes, stories 2-39)")
    print(f"Totals: KG paras {sum(len(v['kg']) for v in data.values())}, "
          f"EL paras {sum(len(v['el']) for v in data.values())}, "
          f"quiz Qs {sum(len(v['quiz']) for v in data.values())}")


if __name__ == "__main__":
    sys.exit(main())
