# Bundled fonts and photographs

## Typeface choices
- **Bricolage Grotesque**: headlines, brand and card titles. React Bits' live Masonry documentation page loads this family among its Google Fonts options. The site's computed default body/heading family was Geist; Bricolage was a deliberate selection from the loaded families, not a claim that it is React Bits' default.
- **Manrope**: body copy, navigation and form controls.
- **DM Serif Display Italic**: editorial accents, including “better”.

Fonts were downloaded from Google Fonts and embedded in `index.html` as WOFF2 data URLs. Nothing was installed as a system font or project package. Original font files, source URLs, hashes and full SIL Open Font License notices are retained under `assets/`. Distribute those license notices with the website. Latin subsets cover the current English copy; adding other scripts may require additional licensed subsets and renewed checks.

## Image presentation
Reference: https://reactbits.dev/components/masonry — live browser documentation inspected after extractor timeouts. Observed features included variable tile dimensions, responsive columns, explicit image width/height, captions and hover zoom. https://reactbits.dev/components/tilted-card was also inspected, but a stronger 3D gallery treatment was deliberately not added.

The implementation is original HTML/CSS inspired by those ideas, **not the React Bits component source**. It uses staggered card heights on desktop, one wide photo and two detail photos on mobile, persistent captions, gentle hover zoom on fine-pointer devices and no hover motion when reduced motion is requested. It does not implement a lightbox, dragging or a cursor trail.

## Photography provenance
Images are illustrative, not Capri CodeWorks offices, client sites or completed work. They were visually inspected and given literal alt text. No photographer identity has been guessed.

| Asset | Source |
|---|---|
| `workspace.jpg` | https://images.unsplash.com/photo-1497366811353-6870744d04b2 |
| `writing.jpg` | https://images.unsplash.com/photo-1455390582262-044cdead277a |
| `laptop.jpg` | https://images.unsplash.com/photo-1496181133206-80ce9b88a853 |

License checked at https://unsplash.com/license: images may be downloaded, copied, modified and used commercially or non-commercially without permission or required attribution. Standalone image resale without significant modification and compiling a competing image service are excluded. Other rights, if applicable, are not automatically cleared by this copyright license. The site uses illustrative photographs within an original business-page composition, not an image-resale offering.

Fetched image variants, exact source URLs, response MIME types, byte counts and hashes: `assets/sources.json`. Bricolage source details: `assets/bricolage-sources.json`.

## Adding or replacing images
- For the present design, replace the image bytes in the three `img` data URLs, retain accurate `alt`, `width` and `height`, and update the matching files and source records in `assets/`. Do not simply rename an image while leaving the embedded HTML unchanged.
- Additional gallery images can use the same `figure.photo-card` / `.photo-frame` / `figcaption` structure. Supply accurate aspect ratios, compressed images and clear captions. Recheck the mobile grid and image cropping after each addition.
- Good next assets are owner-approved business photography, process close-ups and screenshots of real authorized work. Keep them separate from illustrative stock imagery; never label stock photos as client results.
- Reuse or replace fonts only with an appropriate web-embedding license. Embed local bytes to preserve offline operation. Keep the preview CSP restricted to `font-src data:` and `img-src data:` unless separately approving a hosting change.

## Performance trade-off
Embedding everything makes the HTML portable and prevents runtime third-party requests, but adds base64 overhead and means image bytes travel with the HTML even with `loading="lazy"`. Lazy loading defers decoding/display; it does not save initial HTML transfer bytes. A future authorized public deployment can split same-origin fonts/images into cacheable files and add responsive image variants.
