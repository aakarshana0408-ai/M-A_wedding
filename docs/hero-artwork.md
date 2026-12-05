# Opening invitation artwork and animation

The opening follows the portrait reference supplied in chat. The file named in the brief (`public/references/hero-reference.webp`) was not present in the workspace. The implementation does not load the reference as an image or background: all text remains live HTML, with independent decorative layers.

Only the opening composition and its integration were changed. The existing `src/components/Sections.jsx`, `src/components/Countdown.jsx`, and `src/styles.css` were retained without changes. The previous cover and navigation components are no longer mounted. Sharing remains in the footer; the existing floating music control appears after leaving the hero.

## Latest refinement

The visible “WITH DIVINE BLESSINGS” heading and deity-name line have been removed. The sacred symbols now sit above the larger, horizontally centred monogram. The M/A remain custom animated SVG paths, with new interwoven loops; a separate transparent painted frame adds the temple bell, red hibiscus, jasmine, and gold botanical arch from the second reference.

The third reference's joined-hands motif is recreated as a faint background. Its brass lantern, wooden stand, banana plant, kuthuvilakku, flowers, and ceremonial pot form the bottom setting around the existing rear-view couple. The background is reused through two softly masked CSS windows, preserving the illustration's proportions rather than stretching it. Invitation text is still live HTML.

These two additional illustrations were created with the **built-in image_gen tool**. Their exact prompts are recorded in [hero-refinement-prompts.json](hero-refinement-prompts.json).

| Current additional layer | Website file | Editable source image |
| --- | --- | --- |
| Bell and floral monogram frame, transparent | `public/images/hero/monogram-frame-v2.webp` | `public/images/hero/monogram-frame-v2.png` |
| Joined hands and traditional setting, warm ivory background | `public/images/hero/wedding-background-v2.webp` | `public/images/hero/wedding-background-v2.png` |

Their paths are configured under `wedding.hero.assets.monogramFrame` and `wedding.hero.assets.background`. Together the two optimized files add about 332 KB. Re-encode just these assets with `node scripts/optimize-hero-assets.mjs wedding-background-v2 monogram-frame-v2`. The earlier separate botanical-corner artwork is retained as an alternative and is no longer rendered by the hero.

## Replaceable assets

The three illustrations were created using the **built-in image_gen tool**, with the attached reference as visual guidance. They are illustrative artwork, not photographs of the couple. No stock photos or baked-in invitation text are used.

| Layer | Website asset | Original generated PNG |
| --- | --- | --- |
| Hanging jasmine | `public/images/hero/jasmine-corner.webp` | `public/images/hero/jasmine-corner.png` |
| Bottom lotuses, jasmine, banana leaves | `public/images/hero/botanical-corner.webp` | `public/images/hero/botanical-corner.png` |
| Seated couple, rear view | `public/images/hero/couple-rear.webp` | `public/images/hero/couple-rear.png` |

All have real transparency. Corner illustrations are mirrored in CSS, with each corner animated separately. The optimized WebP files total approximately 510 KB. Edit `wedding.hero.assets` in `src/config/wedding.js` to replace them. The original PNGs are retained for future artwork refinements; only WebP files are requested by the page.

`node scripts/optimize-hero-assets.mjs` re-encodes the PNGs as transparent WebP using installed Chrome/Playwright, preserving the artwork. It does not need API keys. The generation itself used the built-in tool rather than the API/CLI fallback.

## Final generation prompt set

The following production prompts were used with the attached image as reference and `transparent_background: true`:

**Couple:** Create only the seated Tamil bride and groom at the reference's bottom, viewed from behind. Detailed premium Indian wedding stationery watercolor/gouache, realistic rich silk folds and fine jewellery, not cartoon/vector. Bride left in golden Kanchipuram silk saree, dark green blouse, gold jewellery, long black braid densely decorated with white jasmine and small orange flowers. Groom right with short dark hair, ivory veshti and white angavastram with maroon/gold borders. Match the reference's rear pose, attire, skin tones and painterly style. Seated together on a thin traditional mat, heads fully visible, naturally cropped lower seated bodies. Couple alone: no surrounding flowers, banana trees, text, border, symbols, or background. Actual transparent alpha, lightly feathered bottom edges, no watermark or baked-in checkerboard.

**Hanging jasmine:** A transparent top-left corner floral overlay matching the reference's premium watercolor/gouache botanical style. Dense small ivory-white jasmine with tiny warm yellow centres along top and left, olive green elliptical leaves, small gold highlights, two fine hanging tendrils with one longer, and one small red flower bud. Taper into transparent empty space towards bottom right. No text, people, monogram, border, religious symbols, paper, lotus or banana leaves. Fine botanical detail, warm light, no stock-photo or crude cartoon treatment, real transparent alpha, no watermark.

**Bottom botanicals:** A transparent bottom-left botanical corner overlay matching the reference's premium Indian wedding stationery watercolor/gouache. Two long arching textured olive green banana leaves rise from the left. Bottom-left layered bouquet of creamy jasmine, fine gold stems, small white flowers, a large soft pink open lotus, one smaller pink lotus, delicate buds and tiny ochre blossoms. Hug left/bottom edges and taper into transparent space at right to leave the couple's heads clear. Natural green veins, warm gold, jasmine ivory, lotus pink `#EBA6A0`. No text, people, borders, monograms, paper, containers or symbols. Actual transparent alpha, no watermark.

## Editable SVG and live typography

`src/components/hero/HeroOrnaments.jsx` contains the custom path-based intertwined M/A monogram and looping flourishes, temple arch/double border, three sacred medallions, lotus/diamond dividers, ampersand flourishes, and date outline. The monogram contains no SVG text elements. Religious symbols are respectful ornamental line art: Shiva Lingam with Trishul, Ganesha, and Murugan's Vel.

Names, Tamil welcome, blessing labels, tagline, date and location are HTML. Wedding information comes from the existing configuration. The opening palette is scoped to `wedding.hero.colors`, keeping the rest of the site's palette intact.

## Animation behavior

The single Framer Motion timeline in `WeddingHero.jsx` begins on mount, completing in about six seconds. The sacred symbols reveal at the top first, followed by the central monogram and its floral frame; Tamil text, names, event badge, and couple overlap gently. The monogram has separate M/A masks, drawn interwoven flourishes, and one shimmer. The text and couple remain stationary after revealing; only light botanical swaying and sparse petals continue.

The animation does not restart on scroll. Reduced-motion preference displays the completed composition immediately. Base HTML/CSS remains visible outside a running animation, with a recovery timer and CSS safeguards restoring the finished invitation if animations are interrupted. The layout scrolls naturally on mobile and remains a centred portrait canvas on desktop.
