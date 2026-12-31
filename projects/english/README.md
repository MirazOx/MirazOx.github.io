# The English Lab

Interactive English trainers at <https://mirazhossain.com/projects/english/>. The aim is active command of English: the learner should be able to produce a form unaided, not merely recognise it.

Progression: Correctness → Automaticity → Naturalness → Precision → Eloquence → Mastery.

## Trainers

| Trainer | Path | Content |
|---|---|---|
| Grammar practice | `projects/english/grammar/` | 70 rules and 1,764 exercises across four modules |
| Fieldnotes · History & Archaeology | `projects/english/fieldnotes/` | 500 terms in 14 topics |
| GRE Vocabulary | `projects/english/vocabulary/` | 500 words |
| Prepositions | `projects/english/prepositions/` | 500 items |
| Phrasal verbs | `projects/english/phrasal-verbs/` | 500 items |
| Idioms | `projects/english/idioms/` | 500 items |
| Collocations | `projects/english/collocations/` | 500 items |
| Confusables | `projects/english/confusables/` | 500 items |
| Articles | `projects/english/articles/` | 500 items |
| The Speaking Lab | `projects/my200/` | 210 frames, 1,050 examples, two original sentences per frame |
| The Critical Writing Lab | `projects/english/critical-writing/` | 300 structures, 1,500 paired examples, 60 essay prompts |

## Fieldnotes

Fieldnotes stores version 2 under the original localStorage key `fieldnotes-history-v1`. The old 200-term bank in `fieldnotes/words.js` is retained for ID checks. Keep the first 200 entries of `fieldnotes/course.js` in that order. Keep the batches array for legacy backups without saved groups or round IDs. New batches sample up to ten distinct remaining IDs at random and save the selection in round.ids. The seven sentence slots correspond to cards, quiz, typing and four scheduled reviews. Reading passages are in `fieldnotes/readings.js`. The word bank is reference only. Exploration has independent scores and sits outside English Lab Mixed practice.

## Shared vocabulary

The reviewed ID pairs in `shared-words.js` connect matching meanings. Keep the deck indices stable and run the vocabulary checks after editing any bank. Credit comes from the source deck on the same browser. A Fieldnotes backup preserves its completed groups and the IDs in the current batch. Keep the original deck backups too when transferring progress. External credit never creates invented answers, streak days or review dates.

## Architecture

Plain HTML, CSS and JavaScript. No framework, build step, package install, server or paid API.

- `index.html` is the dashboard. Each card carries a `data-key` that `menu.js` uses to show progress.
- `lab.css` holds shared tokens and components. It loads after each trainer's own inline styles.
- `menu.js` runs on the dashboard and the trainers here. Writing only uses its navigation and has its own mixed practice. It provides Mixed practice, My errors, Reported items, the per-trainer extra drills and the daily counts. `data-subject` on its script tag names the page.
- The grammar collection retains its four standalone HTML files and local progress backups. The dashboard reads the four records for attempts and reviews. Open the relevant module to practise mistakes. Mixed practice uses the original seven banks.
- Each of the seven 500-item trainers is self-contained. Its styles, question bank and engine are inline.
- `atlas.webp` is the 4 × 2 sheet of trainer illustrations. `lab.svg` is the logo and `gre.svg` the vocabulary icon.
- `../my200/` is separate: `data.js` (content), `studio.js` (app), `devices.js` (transfer and install), `style.css`, and `sw.js` (offline cache).

The seven question banks use three engines. Articles and Prepositions share one design. Collocations, Confusables, Idioms and Phrasal verbs share a second. Vocabulary has its own. The code is copied, not imported, so a fix in one file usually has to be repeated in its siblings.

The writing trainer runs directly in the browser. `cases.js` and `frames.js` contain the case notes and sentence patterns. `build.js` pairs a first draft with a revision across five fields. `workshop.js` supplies the essay prompts and short models. `app.js` handles the exercises, workshops and review schedule. Keep case and pattern order stable because saved drafts depend on both. The site does not send drafts to an AI service.

## Data formats

- Articles, Prepositions: `const BANK=[…]` with `id, lv, c, p, q, a, x` (level, category, pattern, question with `___`, accepted answers, explanation).
- Collocations, Confusables, Idioms, Phrasal verbs: `const BANK=[…]` with `id, lv, ph, trap, accept, gap, mcq, note, pattern` plus fields such as `mean`, `reg`, `vs`, `vsmean`.
- Vocabulary: `const _D=[…]` with `word, pos, def, gre, ex, ipa, gap, fit, form` and optional `links`.
- Speaking: `cards` rows are `[frame, model, question, title, second question]`; `extraExamples` adds four examples per frame.

Banks must stay valid JSON and be followed by `const subject`, `const BY` or `const WORDS`. `getBank()` in `menu.js` reads them with a regular expression, and Mixed practice breaks otherwise.

## Storage (localStorage, this browser only)

| Key | Holds |
|---|---|
| `english-lab.tense-practice.v1`, `english-lab.causatives.v1`, `english-lab.conditionals.v1`, `voice-practice-v1` | Grammar answers and review records |
| `critical-writing-v1` | Writing progress, outlines, drafts, self-reviews, corrections and bookmarks |
| `gre500_v1` | Vocabulary progress (numeric item index) |
| `preposition-drill-v1`, `phrasalverbs-500-v1`, `idioms-500-v1`, `collocations-500-v1`, `confusables-500-v1`, `articles-500-v2` | Trainer progress by item id |
| `my200-studio-1`, `my200-studio-1-challenges` | Speaking progress; challenges and personal corrections |
| `lab-revisit` | Mistakes shown in My errors |
| `lab-flags` | Reported items, which are paused in practice |
| `lab-daily-YYYY-MM-DD` | Attempts and correct answers that day |
| `english-lab-theme`, `english-lab-last` | Theme and last trainer opened. Trainers also keep their own theme keys |

Never rename a key, change an item id or reorder the vocabulary list without a migration. Learners would lose progress.

Review intervals: 3, 10, 30 days in the six 500-item engines; 1, 3, 7, 14 days in Vocabulary; legacy Speaking reviews keep their existing due dates. Each day starts with five shuffled patterns. Learned frames use `last=3` and `due=100000` and return only by explicit request.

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
