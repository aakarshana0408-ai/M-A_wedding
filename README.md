# Murali krishnan & Archana · Wedding Invitation

A complete, mobile-first Tamil Hindu wedding invitation built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React. The opening is a layered portrait invitation with original SVG ornaments and independently generated transparent illustrations. The fonts and artwork are served locally; no remote image or music services are required. No backend, database, API keys, or runtime environment variables are needed.

## Run locally

Requires Node.js 20.19+ or 22.12+ (Node 24 is supported) and npm.

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. To create and inspect the production build:

```sh
npm run build
npm run preview
```

`dist/` is the deployable output. Do not edit it directly.

## Change wedding information

Edit **`src/config/wedding.js`**. This central file contains the names, qualifications, workplaces, parents, addresses, invitation messages, venue, event dates/times, theme palette, image paths, and music settings. The main sections are separate exports in `src/components/Sections.jsx`; the opening invitation lives in `src/components/hero/`. The countdown, music, and sharing dialog are separate components. The former separate cover and top navigation are no longer displayed.

For the opening artwork, exact asset paths, generation prompts, SVG ornaments, scoped palette and animation timeline, see **[docs/hero-artwork.md](docs/hero-artwork.md)**.

- Update `wedding.date`, its display labels, and the corresponding `events` start/end values together if dates change.
- Keep the explicit `+05:30` offset in event timestamps. The countdown uses the actual timestamp and displays time in `Asia/Kolkata`.
- Calendar downloads use UTC instants, which calendar applications display in their user's timezone. Reception is **7 February 2027, 6–9 PM IST**; muhurtham is **8 February 2027, 6–7 AM IST**.
- Venue navigation uses a Google Maps search for the complete name and address. No coordinates or place IDs are assumed.
- `wedding.theme` sets the main CSS colour variables; related subtle border/background shades can be refined in `src/styles.css`.

## Replace artwork and photographs

The replaceable assets live in `public/`:

```text
public/
  illustrations/  wedding-couple.svg, temple.svg, blessings.svg
  decorations/    kolam.svg, thoranam.svg
  images/         wedding-preview.png (1200 × 630)
    hero/         transparent jasmine, botanical and rear-view couple layers
  audio/          your optional licensed instrumental track
  fonts/          font licence notices or your replacement fonts
  favicon.svg
```

Set the matching `wedding.assets` paths after adding a new file. Optional `groomPortrait` and `bridePortrait` default to `null`, showing ornamental initial portraits; set them to `/images/your-file.webp` when approved portraits are available. The illustrated couple is decorative and does not claim to depict the couple's real appearance. The venue drawing represents South Indian temple architecture, not a photograph or rendering of the actual hall. The blessings panel uses respectful sacred symbols.

Fonts are bundled from the Fontsource packages (Cormorant Garamond, DM Sans, Noto Serif Tamil). Their imports are in `src/main.jsx`. Tamil text uses the Tamil font subset. If using custom fonts, add them in `public/fonts` and declare `@font-face` in the stylesheet.

## Optional background music

Music is initially disabled and no audio request is made. To enable it:

1. Add an instrumental you own or have permission to use, for example `public/audio/wedding-instrumental.mp3`.
2. Set `wedding.music` to `{ enabled: true, src: '/audio/wedding-instrumental.mp3', volume: 0.35 }`.
3. The guest must press the floating music button to play it. Opening the invitation does not start audio.

A missing or unplayable file disables the control gracefully. Guests can pause a playing track.

## Deploy on Vercel

1. Push this folder to a Git repository and import it into Vercel, or use the Vercel CLI from this directory.
2. Framework: **Vite**. Build command: **`npm run build`**. Output directory: **`dist`**. The included `vercel.json` supplies these values.
3. Deploy. For a custom domain, set the domain in Vercel and follow its DNS instructions.

No secrets or manually configured environment variables are required. Deployment is not performed by the local build.

## Production URL and WhatsApp preview

Set `wedding.site.url` to the final full address, for example `https://your-invitation-domain.com`, and rebuild. If it is blank, the build uses Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL` when available. This generates an absolute canonical URL, `og:url`, and absolute Open Graph/Twitter image URLs. Local builds can leave it blank.

The included `public/images/wedding-preview.png` is a real **1200 × 630 PNG** suitable for WhatsApp previews. Replace it with another image of the same size, or regenerate the original layout after changing names or dates:

```sh
npm run preview:image
```

This optional authoring script uses installed Chrome on Windows, or a Playwright Chromium installation elsewhere (`npx playwright install chromium`). It is not needed during Vercel builds. Review `scripts/generate-social-preview.mjs` when changing the preview's layout. Update the Open Graph image dimensions/alt text in `index.html` if needed. WhatsApp may cache previously shared previews; allow cache refresh or share a new URL after a preview change. The site needs a public HTTPS address for external social crawlers to access the image.

## Verification

```sh
npm test
npm run test:e2e
npm run build
```

Unit tests cover both real events' IST-to-UTC conversion, calendar text escaping and Unicode line folding, invalid intervals, the complete venue search, and production metadata. Browser tests cover the automatic portrait opening, widths from 320–1440px, unclipped names and details, image loading, calendar downloads, footer sharing/copy/manual fallbacks, countdown completion, reduced motion, animation interruption recovery, and serious accessibility violations. Chrome is used when installed at its standard Windows location; otherwise install Playwright Chromium with `npx playwright install chromium`. Browser output and failure traces are written to ignored `test-results/`.

Motion respects `prefers-reduced-motion`. The countdown never becomes negative. There is no RSVP form or guest tracking in this initial version.
