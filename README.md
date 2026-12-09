# Capri CodeWorks

Website for an independent web studio offering website fixes, copy refreshes and one-page sites for local and small businesses.

**Live preview:** https://itzciel.github.io/capri-codeworks/

Private design preview: no contact form, payment or analytics is connected. Design studies are fictional concepts, not client work.

## How it works
- `index.html` is the whole site in one file (fonts, images, CSS and JS embedded). GitHub Pages serves it as-is.
- Edit files in `src/`, then run `python3 build.py` to regenerate `index.html`.
- Tests: `python3 -m unittest discover tests` and `node tests/test_brief.cjs` (also `test_motion.cjs`, `test_scroll.cjs`).

## Credits
Fonts: Bricolage Grotesque, Manrope, DM Serif Display (SIL Open Font License, see `assets/`). Photography: see `ASSET_CREDITS.md`.
