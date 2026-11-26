# Luxury Wedding Invitation Template

A bespoke, editorial flagship wedding invitation experience built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Architecture

- **Centralized Theme Engine**: [src/themes/luxuryThemes.ts](src/themes/luxuryThemes.ts) and [src/themes/ThemeProvider.tsx](src/themes/ThemeProvider.tsx) control every surface, text, border, contrast, and ornamental style via CSS custom properties (`--luxury-*`).
- **6 Built-In Luxury Palettes**:
  1. `emerald-gold` — Royal Emerald & Gold *(Default)*
  2. `black-champagne` — Obsidian & Champagne Gold
  3. `burgundy-gold` — Imperial Burgundy & Antique Gold
  4. `royal-blue-silver` — Sapphire & Sterling Silver
  5. `ivory-rose-gold` — Alabaster Ivory & Rose Gold
  6. `maroon-cream` — Royal Sindoor Maroon & Cream
- **Dynamic Client Configuration**: All copy, events, story milestones, media, SEO metadata, and theme tokens are decoupled in [src/types/wedding.ts](src/types/wedding.ts) and [src/config/sampleWeddings.ts](src/config/sampleWeddings.ts).
- **Modular Sections** (`src/components/luxury/`):
  - `OpeningCurtain` — Full-screen monogram entrance with SVG draw-in, personalized `?guest=` support, and optional sound preference.
  - `HeroSection` — Parallax photograph or video hero with editorial scrim and masked calligraphic typography.
  - `FamilyInvitation` — High-contrast editorial invitation spread with alternating light/dark stationery balance.
  - `OurStorySection` — Asymmetric magazine chronicle with clip-path image reveals and pull-quotes.
  - `CountdownSection` — Animated tabular countdown with graceful completed state.
  - `EventsSection` — Adaptive grid supporting 1, 2, 3, or 4+ events with dress codes and Google Maps links.
  - `GallerySection` — Category-filtered editorial gallery, keyboard-accessible lightbox, and optional film reel modal.
  - `VenueSection` — Full-bleed palace showcase with hospitality notes, coordinates, copy-address, and Google Maps directions.
  - `ClosingSection` — Atmospheric closing message, WhatsApp sharing, and smooth scroll-to-top.

## URL Query Parameters for Personalization

- `?guest=Lady+Ananya+Singh` — Personalizes the opening curtain greeting.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```
