# Capri CodeWorks v2 (Dec 8, 2026, by Claude)

## What changed and why
The v1 page stacked 8 CSS override layers (about 230 KB of CSS fighting itself). v2 replaces all of it with ONE stylesheet in `src/styles.css`.

Design direction: **warm editorial + atmosphere.** Dark gradient sections (hero, process, project) alternate with warm paper sections (services, studies, FAQ). This fixes both earlier complaints: cream-only felt plain, blue-only felt uniform.

Research-backed choices:
- **Bento grid services** (2026's most common pattern for scannable service pages). Each tile has its own color and a small CSS illustration of the result.
- **Warm, human feel** to stand apart from same-looking AI-generated sites: paper tones, film grain, serif italic accents.
- **Trust signals small-business owners look for:** clear process, pricing transparency (how pricing works, without inventing numbers), plain language.
- **"Made for" marquee** so visitors instantly see who it's for (business types, not fake client logos).
- **Floating glass pill nav**, oversized headline, sticker-style call to action on the demo.

## Kept exactly
Before/after demo, 3 design studies with dialog, service buttons that preselect a project type, local brief builder (validate, create, copy, download), mobile menu, Escape handling, focus restore, native FAQ, noscript fallback, reduced motion, strict offline CSP, noindex, every honesty disclosure.

## Removed
Desktop "stacking" process cards (they caused big empty gaps). Now a horizontal 3-step timeline. `CapriScroll.stackProgress` stays for test compatibility.

## How to edit
1. Edit files in `src/` (styles.css, index.template.html, app.js, studies.json).
2. Run `python3 build.py` to regenerate `index.html` (embeds fonts, images, CSS, JS).
3. Run the tests from README.

Previous version saved as `alternatives/Atmosphere_v1.html`.

## Verified
Widths 1440 / 1024 / 768 / 390 / 320: no horizontal overflow, 3 fonts loaded, zero network requests, zero JS errors. Demo, dialog + focus restore, service preselect, form validation, brief create / copy / download, mobile menu + Escape, reduced motion: all passed. 6 Python tests + 3 Node suites pass.
Not done: full accessibility audit, cross-browser (only Chromium), performance audit.

## v2.1 update (Dec 8, 2026): library-inspired effects + shaped bento
Inspired by Uiverse, 21st.dev, Aceternity UI and React Bits, rebuilt in plain CSS/JS (no React, still offline):
- **Shaped, gap-free bento** (services): big-corner, arch, capsule, leaf, chamfered and pill shapes. Explicit grid areas at desktop / tablet / mobile so no cell is ever empty.
- **Rotating hero word** (Flip Words / Rotating Text): business, café, salon, shop, studio. Screen readers get the full sentence once.
- **Blur-in headings** (Blur Text) on section titles.
- **Spotlight glow** following the mouse on cards (Card Spotlight / Glowing Effect).
- **Moving gradient border** on the main button (Moving Border).
- **Sliding knob switch** on the demo (Uiverse-style toggle).
- **Focus cards** on design studies: hovering one softens the others.
- **Travelling beam** across the process timeline.
- **Click sparks** on buttons (Click Spark).
- **Footer wordmark** lights up under the mouse (Text Hover Effect).
- **Aurora drift + dot grid** in dark sections. Tighter section spacing.
- Hero trust strip moved into bento tiles. FAQ left column now has a CTA card.
All animation stops under reduced-motion settings.

## v2.2 update: phone optimization + hosted preview
- Phones: design studies and process steps became swipeable rows; sticky "Plan your project" bar at the bottom; 44px tap targets; small text raised to 12px+; tighter spacing; background animation off on phones. The page is about 17% shorter.
- Safe-area padding for iPhone notches.
- Download button uses the Claude artifact downloads capability when hosted, and normal download otherwise.
