# AI-Assisted Development — Prompt Sequence

Tooling used: Claude (Anthropic) as the primary coding agent, with the sub-agent
configs in `.claude/agents/` (pixel-fidelity-reviewer, a11y-auditor, code-quality)
and repo-wide rules in `CLAUDE.md`.

The prompts below are the actual sequence used to drive the build, in order.

---

**1 — Task framing (assignment shared as context)**
> Here is the Playpower take-home brief [screenshots attached]. Build a pixel-perfect
> desktop clone of the reference Airbnb listing page with three views: Listing Page,
> Photo Tour, and Lightbox. It must be functional, bug-free, and follow every
> instruction, including the architecture diagram and sub-agent configs.

**2 — Project scaffolding**
> Scaffold a Vite + React project. Plain CSS with a design-token block matching
> Airbnb's real values (#FF385C, #222, #717171, #DDD, 12px card radius, Circular
> font stack, 1120px shell). No Tailwind. Put ALL listing content in a single
> `src/data/listing.js` so the copy/photos can be swapped to match the reference
> in one place.

**3 — Listing page**
> Build the listing page: sticky header with search pill; title row with Share/Save
> (Save toggles a filled heart); hero photo grid (1 large + 4, hover dim, "Show all
> photos" button); overview + Superhost badge; three highlights; description with
> Show more/less; "Where you'll sleep" card; amenities 2-col grid with "Show all"
> outline button; reviews with rating bars and 2-col review grid; footer.

**4 — Booking card**
> Add a sticky booking card: price/night with rating, check-in/checkout date inputs,
> a guests dropdown with +/- steppers (min 1 adult, max 4 guests, disabled states,
> outside-click and Escape close), gradient Reserve button, "You won't be charged
> yet", and a live fee breakdown (nightly x nights, cleaning, service fee, total)
> that recomputes from the selected dates.

**5 — Photo Tour view**
> Build the full-screen Photo Tour: slides up over the page (~400ms ease-out,
> slide-down on close), back-chevron + Share/Save top bar, horizontal room
> thumbnail nav that smooth-scrolls to each section, photos grouped by room with
> the first photo of each room full-width, sticky room headings, scroll lock,
> Escape to close, dialog semantics.

**6 — Lightbox view**
> Build the Lightbox: black full-screen viewer openable from any photo (grid or
> tour) at the correct index, "n / total" counter with aria-live, circular prev/next
> arrows, ArrowLeft/ArrowRight + Escape keyboard support, focus trap, neighbour
> image preloading, subtle cross-fade on photo change.

**7 — Review pass (sub-agents)**
> Run pixel-fidelity-reviewer, a11y-auditor, and code-quality over the repo.
> Fix everything they flag, then confirm `npm run build` is clean.

**8 — Architecture diagram**
> Produce a production-scale architecture diagram for a vacation-rental marketplace
> covering frontend (Next.js ISR at the edge + CDN + WAF), backend (API gateway/BFF,
> domain microservices on Kubernetes with HPA), storage (Postgres + replicas, Redis,
> S3, ledger DB), search (OpenSearch fed by Kafka events), async messaging, and
> deployment/observability (CI/CD canaries, OTel, Prometheus/Grafana). Export
> SVG + PDF + PNG.

**9 — Packaging**
> Write the README (run instructions, structure, fidelity notes, scaling summary)
> and zip the repo (source, architecture diagram, `.claude/` configs, this prompt
> log) excluding node_modules/dist.
