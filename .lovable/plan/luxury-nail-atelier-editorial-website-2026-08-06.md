# Luxury Nail Atelier — Editorial Website

An editorial, fashion-house experience for a premium nail studio. Ivory/champagne/espresso palette, serif display type, full-bleed imagery, cinematic scroll. No pink, no flower icons, no generic service cards.

## Design system (locked)

- Palette: Ivory `#F8F7F5`, Sand `#E8E1D8`, Champagne `#D8C7B3`, Espresso `#2A241F`, Charcoal `#1A1A1A`, accent rose-gold gradient.
- Type: Cormorant Garamond (display headings, wide tracking, large scale) + Inter (body, tight, small caps labels). Loaded via Google Fonts link in the root head.
- Sharp corners, hairline 1px borders, generous whitespace, uppercase micro-labels with numbering (01 / 02 / …).
- Tokens defined in `src/styles.css` as semantic variables — no hardcoded color classes in components.

## Phase 1 — Homepage (this build)

Single scrolling homepage at `/`, mobile-first, with these sections in order:

1. **Cinematic hero** — split screen. Left: "Nail Art, Redefined." + subline + "Book Experience →" magnetic button. Right: full-height editorial hand/marble image with subtle mouse-parallax.
2. **Featured Collections** — 4 large editorial tiles (Bridal, Chrome, Minimal, Luxury French) with image-mask hover and slow zoom.
3. **Signature Services** — magazine layout, alternating image left/right rows (Luxury Manicure, Gel Art, Japanese Gel, Acrylic Sculpture, Bridal Nails, Pedicure Ritual).
4. **The Atelier Experience** — numbered vertical timeline 01–06 (Consultation → After Care), progressive line reveal on scroll.
5. **Meet the Artists** — 3 tall portraits, minimal bio/specialty/experience, hover reveals portfolio thumbnails.
6. **Before / After** — interactive drag/cursor reveal slider.
7. **Editorial Gallery** — masonry grid with filter chips (Minimal, Luxury, Wedding, Chrome, 3D, Editorial), hover zoom.
8. **Client Stories** — large centered pull-quote testimonials, ★★★★★, no cards.
9. **Booking CTA** — full-bleed espresso band, oversized "Ready for your next masterpiece?" + button.
10. **Footer** — minimal, hairline dividers, hours, address, social.

Motion: Lenis smooth scroll, split-text heading reveals, scroll-triggered masks and parallax, magnetic buttons, custom cursor glow, brief luxury intro loader. Motion for React + GSAP-style scroll triggers via the existing animation stack.

Imagery: all editorial photography generated as assets (hands, marble, jewelry, portraits, gallery art) — no stock placeholders, no placeholder divs shipped.

## Later phases (not in this build)

Deferred so phase 1 lands as a polished, complete homepage: real booking flow with a database, AI nail design preview / virtual try-on, saved-favorites moodboard, membership & loyalty, client dashboard, live Instagram feed, artist portfolio subpages. These need Lovable Cloud (accounts, data) and AI generation — worth doing as a second step once the visual foundation is approved.

## Technical notes

- `src/routes/index.tsx` replaces the placeholder and becomes the homepage; sections extracted as focused components under `src/components/atelier/`.
- Fonts via `<link>` in `src/routes/__root.tsx` head (never `@import` a URL in CSS).
- Route `head()` gets studio-specific title, description, og/twitter tags.
- Generated images imported as ES modules from `src/assets/`.
- Smooth scroll and cursor effects mount client-side only to keep SSR clean; motion respects `prefers-reduced-motion`.
