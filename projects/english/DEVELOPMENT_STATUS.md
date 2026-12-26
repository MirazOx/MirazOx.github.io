# Development status

Last updated: 26 December 2026

## Working

- Dashboard with progress, resume link, Mixed practice, My errors and Reported items.
- Seven 500-item trainers with scheduled reviews and extra drills. Six have mock tests; GRE Vocabulary does not.
- The Speaking Lab with 210 frames, reviews, challenges, a weekly test, a corrections log, device transfer and offline use.
- Trainer-specific guidance in all nine trainers.
- `scripts/check-english-lab.mjs` for data and guidance.

## Critical Writing Lab

The original workspace files were recovered and integrated into the dashboard, trainer menus and sitemap. The existing eight guidance notes are retained. Writing has a separate mixed round, an error log and five stages of spaced practice.

The 300 patterns use 15 recurring cases. Students see five pairs per pattern across literature, education, media, urban policy and technology. The working examples are illustrative. The 15 short annotated essays each address the first of four related prompts. Students assess original reasoning against a model and checklist. Automatic checks cover recognition, reconstruction and wording.

The data check verifies counts and duplicate strings. It cannot assess every sentence for meaning or naturalness.

## Known limitations

- Typed answers are matched against a list, so a valid answer can be marked wrong. Learners can report it.
- Progress stays in one browser. Only the Speaking Lab can transfer it.
- The Speaking Lab with automatic sync is a separate copy hosted on `chatgpt.site`. It is not deployed from this repository, so changes here do not reach it.
- Trainer engines are duplicated across files.
- The Speaking Lab has no dark theme and is absent from `sitemap.xml`.
- Automated tests cover data and guidance only. Interaction tests are done by hand in a browser.
