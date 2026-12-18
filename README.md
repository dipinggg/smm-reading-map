# SMM Reading Map

Lecture-prep reading map for **22MDM32 Social Media Marketing** (BGS College of Engineering & Technology). Design: Editorial Mono (Instrument Serif + Inter, black and white with one pink accent, soft pastel gradients per module).

The site has three kinds of page, all with the same menu and progress bar:

- **Index** — overall progress, the five modules, and the compulsory Q.8 case studies to tick off.
- **Module start pages** (`m1.html` … `m5.html`) — the module's past-paper question topics as primary readings, and its sessions in teaching order (pages show how much you have read; sessions without a page get a "covered" tick).
- **Topic pages** — an animated tier map of the six stops, then three tick lists:
  1. **Primary** — past-paper questions for that session (from the Dec 2024/Jan 2025, June/July 2025 and Dec 2025/Jan 2026 SEE papers);
  2. **Books** — syllabus-book pages (Tuten & Solomon; Zahay et al.);
  3. **Current** — recent sources.

Topic pages ready so far: S7, S9–S14, S17–S24.

The November 2026 redesign removed the skim guides, the glossary, the "Ask a doubt" button and the long explanations. They are still in this repository's history (commit `96aa899`) if they are ever needed again. Ticks made on the old skim guides still count.

## Updating the site

The pages are built from the files in `build/src/`: `catalog.js` (modules and sessions), `pyq.js` (past-paper questions), `topics/*.js` (one per topic page), and `common.js`, `hub.js`, `module.js`, `topic.js`, `site.css`.

```
python3 build/build.py . --full
```

run from the repository root rewrites every page here. Add a topic by writing `build/src/topics/<file>.js` and adding `file:"<page>.html"` to that session in `catalog.js`. Add a new paper's questions in `pyq.js`.

Ticks are saved in the viewer's own browser only.

## Recall flashcards

The `recall/` folder holds Recall, a separate mobile flashcard app for students (all five modules, with past-exam tags). It is one self-contained page plus an icon, a manifest and an offline helper (`sw.js`), so students can add it to their home screen. It is not built by `build/build.py`; update it by replacing `recall/index.html`. When you do, change `CACHE` in `recall/sw.js` (for example to `recall-v2`) so installed copies pick up the new version. Progress is saved in each student's own browser.
