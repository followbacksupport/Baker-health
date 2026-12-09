# ACF review screenshots (staging, 2026-12-09)

Fresh Playwright screenshots of the 12 design-page layouts after they were made editable with ACF.
Every field is pre-filled with the previous content, so the pages should look the same as before.

`NN-page-{design|staging}-{1440|390}.jpg`: the live staging page next to the matching design render (full page).

Changes since the first review round (`review/`):
- In The Press: each "Baker Health talks" card now has its own video thumbnail.
- Contact Us and In The Press: the form's checkbox/radio options are styled as the design's pill chips (selected = filled).

## repeater-tests/

Taken during testing, before the real content was restored. Each page had one repeater set to a single item (`1-item`), then to the current count plus two (`plus-2`).
The `1-item` shots also have one heading emptied and one section switched off, to show that empty fields hide cleanly.

| Page | Repeater tested | Hidden in `1-item` |
|---|---|---|
| 01 Homepage | hero states (14) + chat conversations (5) | "We don't have patients" heading, last section |
| 02 Locations index | "Why Baker" items (8) | "Our Locations" heading, Book section |
| 23 Women's HRT | "What's covered" items (8) | "What it treats" heading, last section |
| 24 Our Story | beliefs (6) | chapters heading, closing CTA |
| 25 Membership | FAQ (10) | "Your Complete Care" heading, closing CTA |
| 26 Workplace Wellness | FAQ (7) | "Traditional corporate…" heading, proposal section |
| 27 Contact Us | location phone list (8) | message heading, closing CTA |
| 28 Careers | "A day at Baker" (6) | "We are not the right place" heading, apply section |
| 29 In The Press | coverage list (9) | coverage heading, media section |
| 30 Baker Studio | instructors (6) | classes heading, last section |
| 31 Studio Edgewater | schedule days (7) | schedule heading, "New to Baker Studio" |
| 32 Events | events (6) | list switched off, which shows the empty state |

Note: the `plus-2` shots keep the hidden heading and section from the `1-item` round. On Events, `plus-2` was re-taken with the list on, showing 8 events.
