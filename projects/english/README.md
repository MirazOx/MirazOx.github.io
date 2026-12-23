# The English Lab

Interactive English trainers at <https://mirazhossain.com/projects/english/>. The aim is active command of English: the learner should be able to produce a form unaided, not merely recognise it.

Progression: Correctness → Automaticity → Naturalness → Precision → Eloquence → Mastery.

## Trainers

| Trainer | Path | Content |
|---|---|---|
| GRE Vocabulary | `projects/english/vocabulary/` | 500 words |
| Prepositions | `projects/english/prepositions/` | 500 items |
| Phrasal verbs | `projects/english/phrasal-verbs/` | 500 items |
| Idioms | `projects/english/idioms/` | 500 items |
| Collocations | `projects/english/collocations/` | 500 items |
| Confusables | `projects/english/confusables/` | 500 items |
| Articles | `projects/english/articles/` | 500 items |
| The Speaking Lab | `projects/my200/` | 210 frames, 420 questions, 1,050 examples |

A ninth trainer, the Critical Writing Lab, is planned but is not in this repository. See `DEVELOPMENT_STATUS.md`.

## Architecture

Plain HTML, CSS and JavaScript. No framework, build step, package install, server or paid API.

- `index.html` is the dashboard. Each card carries a `data-key` that `menu.js` uses to show progress.
- `lab.css` holds shared tokens and components. It loads after each trainer's own inline styles.
- `menu.js` runs on the dashboard and the seven trainers here. It provides Mixed practice, My errors, Reported items, the per-trainer extra drills and the daily counts. `data-subject` on its script tag names the page.
- `<trainer>/index.html` is self-contained: styles, question bank and engine are inline.
- `atlas.webp` is the 4 × 2 sheet of trainer illustrations. `lab.svg` is the logo and `gre.svg` the vocabulary icon.
- `../my200/` is separate: `data.js` (content), `studio.js` (app), `devices.js` (transfer and install), `style.css`, and `sw.js` (offline cache).

Three engines exist. Articles and Prepositions share one design. Collocations, Confusables, Idioms and Phrasal verbs share a second. Vocabulary has its own. The code is copied, not imported, so a fix in one file usually has to be repeated in its siblings.

## Data formats

- Articles, Prepositions: `const BANK=[…]` with `id, lv, c, p, q, a, x` (level, category, pattern, question with `___`, accepted answers, explanation).
- Collocations, Confusables, Idioms, Phrasal verbs: `const BANK=[…]` with `id, lv, ph, trap, accept, gap, mcq, note, pattern` plus fields such as `mean`, `reg`, `vs`, `vsmean`.
- Vocabulary: `const _D=[…]` with `word, pos, def, gre, ex, ipa, gap, fit, form` and optional `links`.
- Speaking: `cards` rows are `[frame, model, question, title, second question]`; `extraExamples` adds four examples per frame.

Banks must stay valid JSON and be followed by `const subject`, `const BY` or `const WORDS`. `getBank()` in `menu.js` reads them with a regular expression, and Mixed practice breaks otherwise.

## Storage (localStorage, this browser only)

| Key | Holds |
|---|---|
| `gre500_v1` | Vocabulary progress (numeric item index) |
| `preposition-drill-v1`, `phrasalverbs-500-v1`, `idioms-500-v1`, `collocations-500-v1`, `confusables-500-v1`, `articles-500-v2` | Trainer progress by item id |
| `my200-studio-1`, `my200-studio-1-challenges` | Speaking progress; challenges and personal corrections |
| `lab-revisit` | Mistakes shown in My errors |
| `lab-flags` | Reported items, which are paused in practice |
| `lab-daily-YYYY-MM-DD` | Attempts and correct answers that day |
| `english-lab-theme`, `english-lab-last` | Theme and last trainer opened. Trainers also keep their own theme keys |

Never rename a key, change an item id or reorder the vocabulary list without a migration. Learners would lose progress.

Review intervals: 3, 10, 30 days in the six 500-item engines; 1, 3, 7, 14 days in Vocabulary; 1, 3, 7, 14, 30 days in Speaking.

## Run and test

From the repository root:

```bash
python3 -m http.server 8931 --bind 127.0.0.1
```

Open <http://127.0.0.1:8931/projects/english/>. Then check the data and guidance:

```bash
node scripts/check-english-lab.mjs
```

The manual browser checklist is in `AGENTS.md`.

## Deploy

GitHub Pages publishes `main` automatically. When a shared file changes, raise its `?v=` number in every page that loads it. For the Speaking Lab, also raise `cacheName` in `projects/my200/sw.js`.
