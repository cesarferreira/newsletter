# Publishing a new digest

This site is plain Jekyll on GitHub Pages. Each digest is one Markdown file under `_posts/`. An automated job (or you, manually) adds **only new files** — never edit or rewrite past posts.

## Schedule

Three digests per day (London time):

| Slot       | Typical time |
|------------|--------------|
| `morning`  | ~08:00       |
| `afternoon`| ~14:00       |
| `evening`  | ~20:00       |

## Filename

```
_posts/YYYY-MM-DD-<slot>.md
```

`<slot>` must be exactly one of: `morning`, `afternoon`, `evening`.

Example: `_posts/2026-12-07-morning.md`

## Front matter template

Copy, fill in, and save as the new file:

```yaml
---
title: "Weekday slot · D Mon YYYY"
date: YYYY-MM-DDTHH:MM:SS+00:00
slot: morning
---

One short intro line for the edition.

- **[Item title](https://example.com)** — One or two casual sentences about why it matters.

## Tools to try

(Optional subsection for items sourced from X.)

- **[Tool name](https://example.com)** — Brief note.
```

### Field rules

- **`title`** — Human-readable headline (shown in the feed and on the post permalink).
- **`date`** — Full ISO 8601 timestamp with timezone offset. Use `+00:00` or `+01:00` for UK (BST) so **ordering within a day** is correct: morning &lt; afternoon &lt; evening.
- **`slot`** — Must match the filename: `morning`, `afternoon`, or `evening`.

## Body

Markdown only: intro line, then items as bullets or paragraphs with links. Optional `## Tools to try` section.

## Deploy

1. Create the new file under `_posts/` on the **default branch** (`main`).
2. Commit and push (or let the bot commit).
3. GitHub Pages rebuilds automatically; the home page shows **all digest items as activity rows**, grouped by day, newest first.

No custom Actions workflow is required. Do not change `_config.yml` or layouts unless you intend a site-wide update.

## Do not

- Modify or delete existing post files after publish.
- Add duplicate files for the same date and slot.