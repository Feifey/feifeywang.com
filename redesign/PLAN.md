# Redesign plan: Dec 4 to Dec 14, 2026

Branch `redesign-pixel`. Everything is built in `redesign/` and swapped into the live pages on Dec 13.
Prototype to review first: `redesign/toiletdeliveryapp.html`.

| Day | What gets built | Needs from Feifey |
|---|---|---|
| **Fri Dec 4** | Prototype review. Lock the typeface (A, B or C) and the case-study grid. | Font pick + grid feedback |
| **Sat Dec 5** | Port Industrious and Wellcome Collection onto the story template (At a glance, 01 to 05 sections). | Check each "At a glance" line reads right |
| **Sun Dec 6** | Port Budgie and Taelor. Budgie credits: logo and brand guideline are hers, the rest is team work. | Captions for the Budgie film (or a transcript) |
| **Mon Dec 7** | Home: interactive pixel background with her face character, click-to-change fun fact, project list with "view (project)" hover. Class 12 ("Make your case"). | |
| **Tue Dec 8** | Work, About, Creatives on the same system. | Creatives titles, places and one-line descriptions (now `[Title]` / `[Place]`) |
| **Wed Dec 9** | Playable footer game (keyboard playable, Play button, Esc to exit, contact links never gated, off under Motion off). | |
| **Thu Dec 10** | Pixel page transitions between pages, image viewer (the zoom images become buttons), remaining audit items: fun fact announced, footer headings, malformed `</li`, unused `toc.js`. | WC YouTube demo: confirm captions are on |
| **Fri Dec 11** | Full course check on every page: WAVE, contrast, headings and landmarks, keyboard, VoiceOver (Mac + iPhone), 200% zoom, 320px. | 20 min on her iPhone with VoiceOver |
| **Sat Dec 12** | Course deliverables: style guide page (swatches with contrast ratios, H1 to body, button / link / chip states), 2 full-page mockups, the user task flow (Home → Work → case study → next project). | |
| **Sun Dec 13** | Write-up (screen reader changes, mobile changes, alt text approach, what's next; each change traced to a midterm finding). Swap `redesign/` into the live pages, review, merge to `main`. | Final review before merge |
| **Mon Dec 14** | Present. | |

## The two accessible interactive elements for the course
1. **Motion and Doodles toggles** (`aria-pressed`, saved choice, respects Reduce Motion by default).
2. **Case-study contents bar** (real links, `aria-current` follows the section you're reading, before `main` in the tab order).

Backups if she prefers others: the click-to-change fun fact, the image viewer, the footer game.

## Buffer
Dec 10 and Dec 12 are the lightest days. If anything slips, the footer game and page transitions move there; the course checks on Dec 11 do not move.

## Drawings from Feifey (drop-in, no code needed beyond one line)
- **Background doodles per page:** put each drawing in `assets/doodles/` (PNG or SVG, square, transparent background, lines in `#E6E6EC`, the very light grey the placeholders use; they float behind text, so keep them that light) and add it to `ART` at the top of `redesign/pixel.js`, e.g. `toilet: '../assets/doodles/toilet.png'`. Each page lists its set on `<body data-doodles="...">`; the home page lists all of them.
- **Toilet Delivery set:** toilets plus New York things. Placeholders now: toilet, taxi, hydrant, pizza, hot dog, map pin.
- **New York skyline transition:** a wide PNG, about 2400 × 96 px, ink `#111118` on transparent. Use it with `<div class="edge" data-art="../assets/doodles/skyline-nyc.png">`.
