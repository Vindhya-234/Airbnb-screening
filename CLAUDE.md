# Project: Airbnb Listing-Page Clone (Playpower take-home)

## Goal
Pixel-faithful desktop clone of the reference Airbnb listing page with three views:
Listing Page, Photo Tour (full-screen gallery), Lightbox (single-photo viewer).
The reference deployment is the single source of truth — match it visually and behaviorally.

## Ground rules for AI agents working in this repo
- All listing content lives in `src/data/listing.js`. Never hard-code copy, prices,
  or photo URLs inside components.
- Styling: plain CSS in `src/styles/global.css` using the design tokens at the top
  (`--rausch`, `--ink`, `--gray`, `--line`, radii, shadows). Do not introduce Tailwind
  or CSS-in-JS; do not invent new colors — derive from tokens.
- Desktop-only per the brief; do not add mobile breakpoints.
- Accessibility is a grading criterion: every interactive element must be a real
  `<button>`/`<a>`, overlays use `role="dialog" aria-modal="true"`, Escape closes,
  Lightbox supports ArrowLeft/ArrowRight and traps focus, `:focus-visible` stays visible.
- Animations must match Airbnb: photo tour slides up (~400ms ease-out), lightbox
  cross-fades (~250ms), hover dims photos ~15%. Respect `prefers-reduced-motion`.
- Keep components small and single-purpose; wire views together only in `App.jsx`.
- After any change, `npm run build` must pass with zero warnings.

## Commands
- `npm run dev` — local dev server
- `npm run build` — production build (must stay green)
