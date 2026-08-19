# Raj Kumar Mahto — Portfolio

A single-page portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

The visual direction is a restrained Harry Potter *vibe* — floating Great Hall candles, hanging house banners, struck-gold Cinzel lettering, and a wand for a cursor — kept in an editorial, professional register rather than a cartoon one.

## The magic

- **Floating candles** — a fixed layer of ~20 suspended tapers at three depths, each bobbing and flickering on its own cycle. Pure CSS animation, no JS per frame. Dimmed on phones and in the parchment theme so copy always wins.
- **Wand cursor** — the native cursor is replaced by a wand whose lit tip tracks the pointer with a slight lag, tilts with your movement, and trails embers.
- **Casting** — clicking anywhere fires a burst of sparks (canvas, additive blending) and blooms a rune sigil SVG that expands and rotates away.
- **House banners** — every section title hangs on a cloth banner with a gold rod, rings, soft folds and a notched hem, dyed by house: Gryffindor, Slytherin, Ravenclaw, Hufflepuff.

The wand and its sparks stand down completely on touch devices and when `prefers-reduced-motion` is set, leaving the native cursor in place.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

```
src/
  app/
    layout.tsx      fonts, metadata, no-flash theme script
    page.tsx        section composition + JSON-LD Person schema
    globals.css     design tokens (Nox / Lumos), utilities, animations
    icon.svg        favicon crest
  components/
    Nav.tsx         sticky nav, scroll spy, progress bar, mobile drawer
    Hero.tsx        name, role, CTAs, stat ledger, crest medallion
    About.tsx       summary with illuminated drop cap + four pillars
    Experience.tsx  timeline of roles
    Work.tsx        six selected projects
    Skills.tsx      grouped toolkit + ambient marquee
    Education.tsx   schooling
    Contact.tsx     CTA + contact channels
    Footer.tsx
    Candles.tsx     floating Great Hall candles (fixed layer)
    WandCursor.tsx  wand pointer, ember trail, click sparks + rune sigil
    Starfield.tsx   canvas dust motes (night theme only)
    Reveal.tsx      IntersectionObserver scroll-in
    SpotlightCard.tsx  cursor-tracking border glow
    Crest.tsx       RM monogram shield
    ThemeToggle.tsx Nox ⇄ Lumos
  lib/
    data.ts         ALL content lives here
public/
  Raj_Kumar_Mahto_Resume.pdf
```

## Editing content

Everything on the page is driven by [`src/lib/data.ts`](src/lib/data.ts) — profile, stats, experience, projects, skills, education, and nav. No copy is hardcoded in components.

**Before deploying, update these placeholders in `data.ts`:**

- `github` — currently `https://github.com/rajkumarmahto`
- `linkedin` — currently `https://linkedin.com/in/rajkumarmahto`

Also set your real domain in `metadataBase` inside [`src/app/layout.tsx`](src/app/layout.tsx) so Open Graph URLs resolve.

## Theming

Two themes, defined as CSS custom properties in `globals.css`:

- **Nox** (default) — candlelit midnight, drifting golden motes
- **Lumos** — aged parchment for daylight reading

The choice persists in `localStorage` under `rkm-theme` and is applied by a blocking inline script in `<head>`, so there is no flash on load.

To recolour the whole site, change the token values under `:root` and `:root.lumos`. Everything else — borders, glows, gradients, the scrollbar — derives from them.

## Notes

- Fonts, all self-hosted via `next/font`: **Cinzel Decorative** (the carved wordmark — the name, the closing call), **Cinzel** (section titles and headings), **Cormorant Garamond** (prose and italics), **Inter** (body), **JetBrains Mono** (labels).
- Banner cloth colours live in `CLOTH` in [`SectionHeading.tsx`](src/components/SectionHeading.tsx); each section picks one via its `house` prop.
- Fully static — `next build` prerenders the single route.
- Respects `prefers-reduced-motion`: reveals, drifting motes, and the marquee all stand down.

## Deploy

Push to GitHub and import on [Vercel](https://vercel.com/new) — no configuration needed.
