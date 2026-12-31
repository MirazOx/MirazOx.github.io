# Design system

The look is a calm, literary study space: paper background, deep green, illustrated motifs and a serif for headings. It is a serious learning tool, so avoid badges, confetti and game language.

## Tokens (`lab.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f8f4` | `#101e1b` | Page |
| `--card` | `#fff` | `#192b27` | Surfaces |
| `--ink` / `--ink2` | `#162f29` / `#506560` | `#eff6ef` / `#b6cec4` | Text / secondary text |
| `--line` | `#d7e2db` | `#36524a` | Borders |
| `--brand` | `#125549` | `#a0e0c5` | Actions and links |
| `--brand-bg` | `#e4f1ea` | `#1e4035` | Selected and hover |

Warnings and wrong answers use a `#c26a39` left border. Dark mode follows the system unless `data-theme` is set on `<html>`.

Type: Lora for headings and question sentences, DM Sans for everything else. The font files live in `../my200/`.

## Components

- `lab.svg` is the red TEL wordmark. Keep its 116 × 40 aspect ratio. Use `tel-icon.svg` for the square favicon.
- `.lab-nav`, `.lab-brand`, `.switch`: top bar, logo and "All trainers" menu.
- `.motif` with `.m0` to `.m7`: illustrations from `atlas.webp`.
- `.trainer` inside `.gallery`: dashboard cards.
- `.labCTA`, `.toolBtn`, `.labLink`: primary, secondary and text buttons.
- `.labBox`: shared dialog. `.labBar`: row of tools under the tabs.
- `.grePanel`: collapsible panel. `.labGuide`: guidance section, with `.guideWarn` for the "Worst way" line.

The Speaking Lab has its own `style.css` with matching colours under different names (`--p`, `--l`, `--mut`, `--line`). It reuses the `.labGuide` class name.

## Layout

Four card columns, two below 920px. Trainer content is at most 910px wide. Buttons are at least 40px high. Keep visible focus outlines, honour reduced motion and avoid sideways scrolling at 375px.

## Illustrated page headers

The dashboard, two hubs, writing page and nine practice pages use page-specific watercolours in `covers/`. In `lab.css`, match the existing `data-subject` on the menu script to set `--scene`, `--title` and `--wash`. Keep each image free of lettering and leave the left side quiet for live text. Use a different colour family for each topic. Preserve the GRE colour sequence. The five standalone grammar modules use `data-cover` with `covers/grammar.css`. Keep the embedded SVG fallback for standalone use. The website Speaking Lab keeps its own image and caches it in `../my200/sw.js`.
