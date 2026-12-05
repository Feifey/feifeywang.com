# CLAUDE.md: feifeywang.com

Portfolio site of Feifey Wang, Interaction Designer (MFA Interaction Design, SVA, graduating May 2026).
Plain HTML, CSS and JS, no build step. Served from this repo by GitHub Pages at https://feifeywang.com (see `CNAME`).

## Who the site is for

- Target roles: product designer / UX-UI designer, with a big tech company as the end goal (Google, Meta, Apple level).
- Readers are hiring managers, design directors and senior designers. They skim first, then read for depth.
- What they look for: craft (every detail considered), curiosity (explorations, current tools), fun (personality, side projects).
- The redesign is also Feifey's final project for her Designing for Digital Accessibility course, so accessibility is graded, not optional.

## Files

| File | What it is |
|---|---|
| `index.html` | Home |
| `work.html` | All projects |
| `creatives.html` | Work from other fields (explore page: each piece clickable, info under each) |
| `about.html` | About |
| `toiletdeliveryapp.html`, `industrious.html`, `wellcomecollection.html`, `budgie.html`, `taelor.html` | Case studies |
| `ds.css` | All styles. **The `:root` tokens here are the source of truth** for colour, type and motion |
| `pixel.js` | Everything that moves or reacts: doodle layer, cursor companion, section transitions, statements, Work dropdown, fun fact, image viewer, contents bar, footer game, line-break tidy |
| `old-site/` | The pre-2026 pages (with their `style.css`, `main.js`, `toc.js`), kept as a backup and hidden from search. Do not edit unless asked |
| `redesign-plan.md` | Notes from planning the 2026 redesign |
| `content.md` | Source of truth for copy. **Do not invent copy.** If text is missing, leave a clear placeholder and tell Feifey |
| `design-system.md` | Phase 1 notes from the old dark Webflow site. Out of date: where it disagrees with `ds.css`, `ds.css` wins |
| `assets/` | Images, docs, resume PDF (`assets/Feifey_Wang_Resume_Interaction.pdf`) |
| `code/` | Older copy of the site, not linked from the live pages. Do not edit unless asked |
| `重用/` | Feifey's raw source material, not part of the site. Do not edit |
| `setup-images.sh`, `optimise-images.py`, `README-images.md` | Image setup and compression helpers |

## Design rules (Feifey's decisions, keep them)

- **Multi-page, always.** Home, Work, Creatives, About, Resume (PDF). Never collapse into a single page.
- **2026 redesign (branch `redesign-pixel`, live before Dec 14, 2026).** Visual references: **yoyu.design** (main: 1-bit pixel characters, an interactive pixel background with an on/off switch, pixel transitions between sections, a cursor that turns into pixel shapes) and **havu.cc** (strong numbered grid, playable pixel footer game). Calm reading areas; at most one or two moving things on screen at a time. The redesign is now the live site (top-level pages); the old pages are in `old-site/`.
- **One design system for the whole site.** No per-project colours any more; every case study uses the same tokens. (The old `.c-case`, `.c-ind`, `.c-wc`, `.c-bud`, `.c-tae` classes go away with the redesign.)
- **Typefaces (picked Dec 4, 2026): Space Grotesk** (text and headings), **Geist Mono** (labels, numbers), **Geist Pixel** (logo, big numbers, game; 32px and up only). No other typefaces.
- **Background illustrations are Feifey's own drawings.** Each page has its own set tied to its project (Toilet Delivery: toilets and New York things); the home page shows all of them together. Like yoyu, they live on one fixed layer that travels with you down the page, bob slowly, and gather around the cursor when it moves. Section transitions are layered, like yoyu: the section you're reading pins in place and the next one slides up over it (dark sections carry her New York skyline on their top edge), and dark to light is a light opening that grows from the cursor and shows the same doodle layer. They are driven by scrolling, so they replay in both directions, and they only run under Motion on.
- **Every image and video opens larger** in the viewer. Design system pages are shown in full, never folded away.
- **Accent: cobalt `#3366FF`** (`--blue`, picked Dec 4, 2026), with ink and white. It replaced `#1A1AB8`, which was the Toilet Delivery project blue. The same cobalt is used on the dark sections (no more yellow). Contrast: 4.68:1 on white (fine for text); 4.01:1 on ink, so on dark sections use it only for big type, borders, icons and focus rings, and keep small text white.
- **Pixel doodles** drawn from her life and work: her face character, boba, film camera, sweets, the Budgie bird, a robot head, a navigation arrow. Decorative only.
- **No tilted / rotated elements.** None.
- **Cursor tracker runs on every page**, not just home.
- **Name on the home page is not oversized.** Type overall should be on the smaller side, still WCAG-compliant, with generous space between elements.
- **No "made just because" / creatives section on the home page.**
- **No tag filtering** on Work or Creatives.
- **Fun fact on home changes when you click the fact itself**, not a separate "next" button. One fact must read: "just follow the sound of my laugh then you'll find me".
- Project hover: a "view (project name)" style label and project info on hover. Case studies end with a "see next project" link. The footer is very clear.
- Case-study table of contents is consistent across all case studies (overview, problem, solution, research, reflection) and docks in the bottom bar, aligned with the top nav, not in a side menu.
- About page covers methodology, creative process, practice experience, and life lately outside design.

## Case studies

- **Scannable first, depth second.** Less text is better; lead with the point, use short sections, let images carry the story. Seniors still need to see her reasoning, so keep the "why" behind decisions.
- Credit honestly:
  - **Budgie**: group project (mid March to mid May 2026). Feifey designed the logo and brand guideline; the team did research, product and UX design together end to end.
  - **Cloudkeeper** (to be added): three-person group project for a course, entered in the Stanford Longevity Design Challenge. Everyone did the work together; Feifey's difference was acting as the team PM and bringing critical thinking.
  - Never claim sole ownership of team work.
- The Budgie team's shared Google Drive folder ("final") is **read and copy only**. Never edit anything in it.

## Accessibility (required)

This site is Feifey's final project for SVA's Designing for Digital Accessibility course (instructor: Elyse). Accessibility work has to satisfy **the course requirements as well as WCAG 2.2 AA**. When unsure, check the course syllabus and rubric with Feifey; they win over this summary.

### Course final: what the redesign must deliver
Final presentation in class: **Monday Dec 14, 2026** (Class 13). Class 12 on Dec 7 covers advocating for accessibility ("Make your case"), which is useful framing for the write-up and presentation.
- **1 user task flow** through the site (for example: Home → Work → open a case study → next project).
- **2+ high-fidelity full-page mockups** (for example Home and one case study).
- **2 interactive elements** that are fully accessible (keyboard, screen reader, reduced motion). Candidates on the site: the Work dropdown menu, the click-to-change fun fact, the image viewer, the case-study contents bar.
- **Style guide**: colour swatches with their contrast ratios, type styles H1 to body, button / link / chip states (default, hover, focus, active). It should match the tokens in `ds.css`.
- **Write-up**: what changed for screen readers, what changed on mobile, the alt text approach, and further improvements still to make. Each change should trace back to a midterm audit finding.

### Midterm audit findings the redesign should fix (and show as fixed)
The midterm audit of the old site found, among others: brand blue text failing contrast on the dark background, a Work dropdown that only opened on hover (not keyboard), missing focus styles, thin or repeated alt text, skipped heading levels, missing and unlabelled landmarks, no skip link, autoplaying GIFs with no pause, motion that ignored Reduce Motion, poor focus on the case-study side menu, and links opening new tabs without saying so. Don't reintroduce any of these.

### The checks the course grades on (run them on every page you change)
- **WAVE** scan: no errors; review alerts.
- **Contrast**: measure every text/background pair (including text on dark sections and on the cobalt), and check with a colour-blindness simulator.
- **Semantic structure**: one `h1` per page, no skipped heading levels, labelled landmarks (`header`, `nav`, `main`, `footer`).
- **Keyboard and focus**: every interaction works by keyboard, logical tab order, always-visible focus (`:focus-visible` blue outline), no keyboard traps, skip link works.
- **Forms** (if any are added): labels, clear entry and exit, accessible error messages.
- **Screen reader**: test with VoiceOver on Mac and iPhone; link text makes sense out of context; decorative things are hidden (`aria-hidden`), images have meaningful alt text.
- **Captions and transcripts** for any video or audio.
- **More than one device**: desktop and phone, including 200% zoom and reflow at 320px wide.

### Rules for code
- Minimum 44px touch targets.
- Anything that moves can be paused, and all motion respects Reduce Motion. Animations only run under `html.motion-on`; keep that pattern for anything new. No autoplaying motion without a pause control.
- Cursor effects (trail, label, eyes) are decoration only: they must never carry information or block content, and they are hidden from screen readers.
- Links that open a new tab say so (visually or in accessible text).

## Writing in Feifey's voice

- Plain, clear words she would actually say, still professional. No buzzwords.
- **No em dashes or en dashes** in site copy.
- Don't invent facts, metrics, quotes or results. Use `content.md`, or ask.

## Contact details used on the site

- Email: feifeywang@gmail.com
- LinkedIn: https://www.linkedin.com/in/feifeywang

## Working in this repo

- Preview locally before calling anything done; check desktop and mobile widths.
- Reuse the existing tokens and classes in `ds.css` instead of adding new one-off values.
- Ask before deleting files or large blocks of content.
- `main` is the live site. Commit with clear messages; for big changes, use a branch and let Feifey review before merging.
- Feifey wants design, UX and writing skills used on this work when available (for example ui-ux-pro-max, humanizer).
