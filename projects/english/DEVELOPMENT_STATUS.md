# Development status

Last updated: 23 December 2026

## Working

- Dashboard with progress, resume link, Mixed practice, My errors and Reported items.
- Seven 500-item trainers with scheduled reviews and extra drills. Six have mock tests; GRE Vocabulary does not.
- The Speaking Lab with 210 frames, reviews, challenges, a weekly test, a corrections log, device transfer and offline use.
- Trainer-specific guidance in all eight trainers.
- `scripts/check-english-lab.mjs` for data and guidance.

## Missing: Critical Writing Lab

The handover of 23 December 2026 described this trainer as built: 300 patterns, 1,500 ordinary and 1,500 improved sentences, exercises, workshops, draft saving and error logging. An audit that day did not find it in this repository, on GitHub, on the live site, in the hosted Speaking Lab or in the local Codex folders and logs that were searched. It may survive only in the cloud workspace where it was made.

Next step: the owner exports the files from that workspace. If they cannot be recovered, agree a rebuild with the owner first.

When the files arrive, verify before publishing:

- The claimed counts, with no duplicate or templated sentences.
- Example quality across every rhetorical function and discipline.
- Pattern recognition, reconstruction, rewriting, transfer, paragraph and essay work.
- Draft saving and restoration, error log, phrase checks, model comparison and scheduled reviews.
- Dashboard card, menus, guidance section, mobile layout and console.

## Known limitations

- Typed answers are matched against a list, so a valid answer can be marked wrong. Learners can report it.
- Progress stays in one browser. Only the Speaking Lab can transfer it.
- The Speaking Lab with automatic sync is a separate copy hosted on `chatgpt.site`. It is not deployed from this repository, so changes here do not reach it.
- Trainer engines are duplicated across files.
- The Speaking Lab has no dark theme and is absent from `sitemap.xml`.
- Automated tests cover data and guidance only. Interaction tests are done by hand in a browser.
