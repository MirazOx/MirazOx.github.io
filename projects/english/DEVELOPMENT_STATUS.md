# Development status

Last updated: 1 January 2027

## Speaking on two devices

The synced app is at <https://speaking-lab.realchord257.chatgpt.site/>. The dashboard, local trainer, phone QR and copy button point there. The local app still uses the existing browser keys. Use Transfer for a one-time move, then sign in to the synced app on both devices. Local backups preserve bookmark changes. Cache v13 refreshes the phone dialog.

## The English Lab navigation and logo

The single English Lab listing in Projects leads to ten dashboard cards. The Speaking Lab is inside The English Lab. History & Archaeology is inside Vocabulary. Vocabulary includes all 2,337 distinct terms and their reviews. The TEL wordmark is shared by the hubs, trainers and grammar modules. Speaking Lab cache v12 includes it.

## Random Fieldnotes batches

Each new batch draws up to ten distinct terms at random from the full remaining pool. Completed and credited terms stay out. Saved batches retain their words on reload and through all three stages. Word bank stays alphabetical for lookup.

## Known words and mixed reviews

Fieldnotes requires the initial flashcards, quiz and typing. Reviews deal up to ten due terms across completed batches, one per batch per pass. The Known control starts on the day 3 review. Recovery and correction questions still require an answer. Marking a term Known draws another due term when available and preserves scores, completion and review stage. Restore via Word bank → Known. Exploration excludes Known and credited terms.

GRE and IELTS use their own intervals. Known is available from the first scheduled return after a scored success. Restore a locally marked word in Decks → Known. Known terms stay out of default, mock, mixed and error queues. The original due date remains stored for undo.

## Dashboard and Vocabulary hub

Cards show trainer names, counts and progress. Keep descriptions and promotional copy out of the cards. The Vocabulary hub retains its overall progress meter below the artwork.

## Shared vocabulary credit

There are 92 reviewed Fieldnotes links to IELTS and 18 to GRE, giving 2,337 distinct entries across five collections. Credit is read from the originating deck on this browser. Completed Fieldnotes words appear in Known and leave default, error and mock queues. A native Known or Mastered record in the other direction removes that term from new Fieldnotes work. Original scores and existing review records stay intact.

The IELTS header now features Cambridge. Oxford and Walden Pond remain on the dashboard, joined by new illustrations of Bengal, Kyoto and the Swiss Alps.

## Fieldnotes · History & Archaeology

The Vocabulary hub shows 500 History & Archaeology terms. Fieldnotes now has 50 ten-word batches, 14 topics and 3,500 contexts. Finish flashcards, quiz and typing in order. Missed terms return the following day. Scheduled recall is due on days 3, 7, 14 and 30. Exploration unlocks at 50 completed batches. Backups retain previous practice history, bookmarks and streak days.

Trainer controls and backgrounds now use individual palettes across GRE, IELTS, vocabulary, writing, speaking and grammar. Fieldnotes uses bronze and parchment. The Speaking Lab cache is v12.

## Illustrated covers

The English Lab dashboard, Vocabulary and Grammar hubs, and 16 website trainers have subject-specific watercolour covers. Each page loads only its own WebP artwork. The GRE sequence keeps its emerald, indigo and plum identities. Responsive rules place the trainer controls below the illustration on narrow screens. The website Speaking Lab includes its own illustration in offline cache v10. No question banks, attempts or review schedules have changed.

## Working

- Dashboard with progress, resume link, Mixed practice, My errors and Reported items.
- Seven 500-item trainers with scheduled reviews, extra drills and mock tests.
- The Speaking Lab with 210 frames, reviews, challenges, a weekly test, a corrections log, device transfer and offline use.
- Trainer-specific guidance in all ten dashboard trainers.
- `scripts/check-english-lab.mjs` for data and guidance.

## Vocabulary cluster (`vocab/`)

The Vocabulary hub (`/projects/english/vocab/`) mirrors the Grammar practice hub and links all four active trainers with live combined progress (**`1,947` words, zero overlap, `9,735` unique example sentences**):

- **IELTS Vocabulary (`ielts-vocabulary/`, warm amber, `ielts_vocab_v1`, `ielts.svg`):** 540 words distinct from GRE grounded in the 13 real topics of Cambridge IELTS Books 1–21 Reading (`/projects/ielts-reading-sources/`), led by **`History & archaeology` (100 words)**, with 2,700 unique examples, 540 IELTS paraphrase & reading tips, topic pills, topic filters in both Browse and Mock Test, and a **3-correct default target** (`+1, +3` days; `2` and `5` selectable).
- **GRE Vocabulary I (`vocabulary/`, emerald green, `gre500_v1`):** 500 core words, 5-correct default target (`+1, +3, +7, +14` days), 134 GRE trap notes (after a full 2-round sweep adding 17 unusual-use traps, refining 16 existing traps, upgrading 132 memory hooks, removing `*abate*` asterisks, fixing `analogous`'s biology example and harmonising 50 legacy fields to British spelling).
- **GRE Vocabulary II (`vocabulary-2/`, cobalt indigo, `gre2_v1`, `gre2.svg`):** 600 zero-overlap GregMat-core words, **3-correct recommended default** (`+1, +3` days; `2` and `5` selectable), 302 GRE trap notes (after a full 2-round sweep adding 31 new unusual-use traps, refining 14 existing traps and upgrading 180 memory hooks).
- **GRE Vocabulary III (`vocabulary-3/`, warm plum, `gre3_v1`, `gre3.svg`):** 307 zero-overlap missing GregMat-list words, **3-correct recommended default** (`+1, +3` days; `2` and `5` selectable), 185 GRE trap notes (after a full 2-round sweep adding 18 new unusual-use traps, refining 6 existing traps and upgrading 96 memory hooks).

All four share full `links`, `wordDepth` (4 extra examples + tailored memory hook per word), `writingTopics`, British-English `Listen` audio, strict `Mock` test tab, daily item cap (default on at `60/day`, synced with `Plan`), and the Finish-line calculator. Plus a planned card for General Frequent Vocabulary.

## GRE Vocabulary (I & II)

Each of the 500 headwords has two writing situations in `writingTopics`. The “Your turn” prompt alternates between them using the existing attempt count. Across six attempts learners write two sentences, two questions and two sentences of up to 15 words. A missed answer resets the streak but keeps the prompt rotation going.

Each headword also carries four additional example sentences (five distinct sentences total including `W.ex`) and one tailored memory hook in `wordDepth`, choosing the strongest anchor from `Root`, `Origin`, `Antonym`, `Confusable with`, `Typical use` or `Purpose`. Learn displays all five sentences and the memory hook on reveal; Browse shows the primary sentence and hook with a collapsible “More examples (4)” panel and includes the extra sentences and hooks in search. Existing numeric progress records and `localStorage` keys remain unchanged.

All 500 headwords now include `links` (related forms, common collocations and usage distinctions), powering both the card reveals and the 500-word “Word families” lookup dialog. Genuine secondary and easily misread GRE trap notes now cover 117 words (up from 55), with matching trap examples and seven precision refinements (`analgesia`, `axiom`, `crescendo`, `sanguine`, `prevaricate`, `iniquity`, `metaphor`). One-tap British-English pronunciation audio (`speechSynthesis`, no external APIs) appears on Learn (word front and revealed answer) and Browse cards.

The top header keeps four compact buttons (`Timer`, `Plan`, `Settings`, `Dark`/`Light`) so practice begins immediately beneath the tabs with no stacked panels or toolbar strip above the card. `Settings` opens a dialog containing study mode, mastery target, daily item cap, the trainer guide (`#guide`) and a link to the calculator; `Plan` opens the “Finish-line calculator” dialog (`#dlgPlanner`, also linked from Decks). The separate “Word families” modal button and “Report a question” bar are removed on GRE Vocabulary because word families appear on every card and in Browse search. Mixed practice lives on the English Lab dashboard rather than inside individual trainers. The calculator runs the exact `+1, +3, +7, +14`-day spaced-repetition simulation in the background (no chart) using daily new words, reading style, expected accuracy, mastery target, weekly schedule, skipped familiar words, an optional daily workload cap, and optional live progress from `STATE.stats`. A daily item cap setting in Settings (synced with the calculator) tracks today's attempts and notifies the learner upon reaching and going past the cap. A dedicated **Mock** tab (`#v-mock`) provides reshuffled strict exact-match quizzes (all words, GRE Traps, practised, or weak & missed; 10–50 questions; mixed, strict typing, or MCQ) with a full review breakdown, optional Error Log forwarding and saved recent history.

## Grammar practice

The tense guide and Quick reference group the twelve core forms by type. Simple, Continuous, Perfect and Perfect continuous each run from present through past to future. Time and meaning and Advanced uses follow. Use `lessonGroups` to change the display sequence. Preserve the original lesson IDs for saved progress and exercise links.

The new grammar collection includes tenses (500), causatives (200), conditionals (500), voice (564) and dangling modifiers (300) — 80 rules and 2,064 exercises in total. The dashboard and trainer menus link to the collection. Reviews and backups live inside each module.

In Causative verbs (`Causative-Verbs.html`), the four `have / had` and `get` lessons (doer and receiver patterns) animate each sample and example between doer and receiver forms, with individual flip controls and a Flip all toggle. Every `have / had` and `get` exercise across the 100-question mixed set, Have and had set and rule drills shows a one-line counterpart in the opposite form after answering.

In Dangling modifiers (`Dangling-Modifiers.html`), 10 rules cover participle openers, infinitives, prepositional/gerund openers, reduced clauses, adjectives/appositives, possessive/`it`/`there` traps, trailing/misplaced modifiers and natural exceptions. Each lesson provides 6 animated examples toggling between dangling, matching the subject (Fix A) and expanding the opener (Fix B), plus a 300-exercise bank across five practice formats with an alternative-fix line after each answer.

## Speaking Lab

The website starts with five random patterns each day, prioritising unseen frames. The next set appears automatically. Each frame shows five examples and two original sentence fields. Hide & practise toggles the reference without clearing drafts. Learned · Next retires the frame with one tap. Undo restores the previous screen. Surprise me offers a random learned frame without changing the daily set. The challenges and corrections log are on the Progress tab. Solo practice, bookmarks, bonus sets and custom shuffles are separate sessions.

The website and standalone HTML save in the current browser. Transfer exports a progress file. The signed-in version can import the file after a preview and merge learned patterns, ratings, history and bookmarks. Personal corrections and typed answers remain local. All 210 frames carry register labels (`Everyday`, `Discussion`, `Formal / Stage`) in `frameRegister` with a `Use:` cue, a Library register filter, and casual equivalents on formal frames. Frame 210 (`We agree on … Where we differ is on …`) and its five examples were aligned for parallel prepositions.

## Critical Writing Lab

The original workspace files were recovered and integrated into the dashboard, trainer menus and sitemap. The existing eight guidance notes are retained. Writing has a separate mixed round, an error log and five stages of spaced practice.

The 300 patterns use 15 recurring cases. Students see five pairs per pattern across literature, education, media, urban policy and technology. The working examples are illustrative. The 15 short annotated essays each address the first of four related prompts. Students assess original reasoning against a model and checklist. Automatic checks cover recognition, reconstruction and wording.

The Anthology tab (`#anthology`) includes 82 linked readings and eight further titles. The 38 additions cover everyday life, sport, health, cities, nature, work, the arts, psychology and writers around the world. Top 10 is the default view, with its own progress count. The order in anthology.js is the recommended sequence based on influence and teaching value. More readings covers ranks 11–90 in groups of ten. Search all 90 includes saved readings and the pair selector. The collection selector offers 17 subject collections, further reading and ten pairs. All 90 entries retain their ids across ranking changes. Reading status, bookmarks and short responses are stored under `reading` in the existing browser record. Keep reading ids stable.

The Walkthrough tab (`#walkthrough`) teaches a complete critical essay in nine steps using the existing library hours case and General academic question. The plan, five paragraphs and revision checklist live in `walkthrough` in the existing browser record. Only a learner’s paragraphs can transfer into the workshop. A different workshop draft is preserved. Three reusable essay skeletons are also available under Plan your essay.

The Essays tab (`#essays`) offers plain copy, copy with a review prompt, and device sharing of the essay where supported. The ChatGPT link opens a blank destination without sending the draft. The student chooses what to paste or share. Source links may change or be metered.

The data check verifies counts and duplicate strings. It cannot assess every sentence for meaning or naturalness.

## Known limitations

- Typed answers are matched against a list, so a valid answer can be marked wrong. Learners can report it.
- Progress stays in one browser. The Speaking Lab and the four grammar modules support transfer by file.
- The Speaking Lab with automatic sync is a separate copy hosted on `chatgpt.site`. It is not deployed from this repository, so changes here do not reach it.
- Trainer engines are duplicated across files.
- The Speaking Lab has no dark theme and is absent from `sitemap.xml`.
- Automated tests cover data and guidance only. Interaction tests are done by hand in a browser.
