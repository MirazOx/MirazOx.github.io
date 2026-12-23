# Instructions for coding agents

Read `DEVELOPMENT_STATUS.md` first, then `README.md`. Scope is `projects/english/` and `projects/my200/`. Leave the rest of the website alone unless asked.

## Before editing

1. Run `git fetch origin main:refs/remotes/origin/main`, then compare with `origin/main`. Use that full command: the owner's clone has no fetch refspec, so a plain `git fetch origin` leaves `origin/main` stale. Work has been pushed from more than one machine, so a clean checkout may still be out of date.
2. Preserve uncommitted work. Never reset, force-push or rewrite history.
3. Check that reported work exists before building on it.

## Ask the owner before

- Changing the teaching approach, architecture, branding or scope.
- Adding a paid API, external service or dependency.
- Recreating the Critical Writing Lab dataset.

## Rules

- Keep plain HTML, CSS and JavaScript. Keep existing URLs.
- Preserve localStorage keys, item ids and vocabulary order.
- Production comes before recognition: ask for an answer before showing one.
- Teach every pattern with real sentences, never with X, Y and Z alone. Pair an ordinary sentence with an improved one and explain what changed.
- Sophistication comes from precision and logic, not ornament. Use British spelling.
- Every trainer has a `<details id="guide">` titled "How to get the most out of this trainer" with three steps, a routine, recall advice, transfer advice and a line starting "Worst way to use it:". Write it for that trainer, and name only controls that exist in its default mode or say which mode they need.
- Repeat an engine fix in sibling trainers (see README, Architecture).
- Never commit tokens, keys or personal data. This repository is public.

## Adding a trainer

1. Create the page in its own folder with the shared nav, `lab.css` and `menu.js`.
2. Add a card with a `data-key` to `index.html`, and a link to the "All trainers" menu in all seven trainer pages.
3. Register it in `keys` and `names` in `menu.js`. `src`, `status()` and `dashboard()` assume 500-item gap-fill banks, so exclude or special-case anything else, as `speaking` is.
4. Update the dashboard counts, `sitemap.xml`, `scripts/check-english-lab.mjs` and these documents.

## Test before pushing

Run `node scripts/check-english-lab.mjs`, then in a browser, for each affected trainer:

- Answer one item wrongly. It should appear in Fix and still be there after a reload.
- Set a stored `due` to a past time. The item should come up for review, and a correct answer should move it to the next interval. Rechecks may show a variant sentence with a different answer (`cur.a`).
- Open the extra drill, Mixed practice, My errors and a mock test.
- Check 375px width for sideways scrolling, both themes, keyboard use and the console.

After pushing, repeat the key checks on the live site. Do not report something as deployed until you have seen it there. Update `DEVELOPMENT_STATUS.md` after each substantial change.
