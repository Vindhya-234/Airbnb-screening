# Airbnb Listing-Page Clone — Playpower Labs Take-Home

A pixel-faithful, desktop-only clone of an Airbnb listing page with the three
required views, built with React + Vite and plain token-driven CSS.

## The three views

| View | Where it opens from | Behaviour |
|---|---|---|
| **Listing Page** | base route | Sticky header, title + Share/Save, hero photo grid (1+4), overview with Superhost badge, highlights, description with **"About this space" modal**, sleeping card, amenities with **"Show all 32 amenities" grouped modal**, sticky booking card with live price breakdown and guest stepper, review bars + reviews with **"Show all reviews" modal**, footer |
| **Photo Tour** | "Show all photos" **or any hero photo** — URL-synced to `?modal=PHOTO_TOUR_SCROLLABLE`, browser back/forward opens and closes it | Slides up full-screen (Airbnb-style ~400ms), room thumbnail quick-nav, photos grouped by room with sticky headings, Share/Save, Escape or back-chevron closes with slide-down |
| **Lightbox** | any photo (grid or tour) | Black single-photo viewer at the correct index, `n / total` counter, prev/next arrows, **← / → / Esc** keyboard navigation, focus trap, neighbour preloading, cross-fade |

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (verified green)
npm run preview  # serve the production build
```

Deploys as-is to Vercel (framework preset: Vite).

## Project structure

```
src/
  data/listing.js        ← ALL content: copy, prices, photos grouped by room.
                            To match the reference exactly, edit only this file.
  styles/global.css      ← Airbnb design tokens + all styles
  components/
    Header.jsx             sticky nav + search pill
    TitleAndGrid.jsx       title row, hero photo grid
    ListingBody.jsx        overview, highlights, description, amenities
    BookingCard.jsx        sticky card, dates, guest stepper, fees
    ReviewsAndFooter.jsx   rating bars, reviews, footer
    Modal.jsx              centered dialog (amenities / reviews / about)
    PhotoTour.jsx          view 2 (full-screen gallery, URL-synced)
    Lightbox.jsx           view 3 (single-photo viewer)
  App.jsx                ← wires the three views; lightbox layers over the tour
.claude/                 ← CLAUDE.md rules + 3 sub-agent configs (fidelity, a11y,
                            code quality) used during AI-assisted development
architecture/            ← production architecture diagram (svg / pdf / png)
PROMPTS.md               ← sequence of AI prompts used
```

## Fidelity notes

- Design tokens measured from the production Airbnb site: `#FF385C`, `#222222`,
  `#717171`, `#DDDDDD`, 12px card radius, `0 6px 16px rgba(0,0,0,.12)` card shadow,
  the Reserve-button gradient, 1120px shell, 58/42 body split.
- Photos use seeded placeholder URLs so the app runs anywhere; swap the URLs in
  `src/data/listing.js` for the reference listing's images for exact parity.
- Accessibility: native buttons throughout, dialog semantics on both overlays,
  scroll locking, focus management + trap, aria-live counter, visible
  `:focus-visible`, `prefers-reduced-motion` respected.
- Desktop-only per the brief; no mobile breakpoints were added.

## Architecture (summary)

See `architecture/architecture-diagram.pdf`. Headlines: Next.js ISR listing pages
cached at the CDN edge and invalidated by listing-update events; stateless domain
services (listings, search, booking, payments, reviews, media, notifications) on
Kubernetes with horizontal autoscaling; Postgres primary + read replicas for
transactional data; OpenSearch for geo/facet search fed by Kafka change events;
S3 + edge image resizing for media; booking correctness via availability row locks
and a saga with the payment service; canary CI/CD, OpenTelemetry tracing and
Prometheus/Grafana for operations.
