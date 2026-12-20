# JIT Design Studio - Agent Instructions

## Project Overview
JIT Design Studio is a contemporary Indian interior design studio based in Pune, Maharashtra. This is a TanStack Start (React 19 + TanStack Router v1) application built with TypeScript, Tailwind CSS v4, and Framer Motion for cinematic animations.

## Tech Stack
- **Framework**: TanStack Start (React 19 + TanStack Router v1)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Animation**: Framer Motion for cinematic transitions
- **UI Components**: Radix Slot + CVA + Embla Carousel (only used primitives kept)
- **Forms**: React Hook Form + Zod validation
- **Email Delivery**: Resend (server functions in `src/server/`) with `mailto:` / WhatsApp fallback
- **Deployment**: Cloudflare Workers (via Wrangler, worker name `jit`)
- **Build**: Vite 7

## Project Structure
```text
docs/                         # Consolidated guides & plans (DEPLOYMENT, PERFORMANCE_OPTIMIZATIONS, FAVICON_INSTRUCTIONS, plan.md)
public/                       # favicon.png, robots.txt, sitemap.xml, _headers
raw-assets/                   # Archived raw originals (gitignored, not bundled)
src/
├── assets/
│   ├── brand/                # jit-owl.webp
│   └── projects/             # Optimized project WebP images (image_01..32, full & thumb variants)
├── components/
│   ├── layout/               # Navbar, Footer, Logo, StudioSidebar, WhatsAppFloat
│   ├── motion/               # Reveal (scroll-triggered Framer Motion wrapper)
│   ├── portfolio/            # ProjectLightbox (full-screen gallery with keyboard nav)
│   ├── quote/                # QuoteProgress, QuoteStep1..3, QuoteSuccess
│   └── ui/                   # Used UI primitives only (button, carousel)
├── data/
│   └── studio.ts             # Single source of truth for studio contact/address/map metadata
├── hooks/
│   └── useQuoteForm.ts       # Multi-step quote form state & validation
├── lib/
│   ├── estimate.ts           # Quote calculation engine & formatters
│   ├── images.ts             # Curated Unsplash URLs + local project WebP imports
│   └── utils.ts              # cn() Tailwind class helper
├── routes/                   # File-based routing (TanStack Router)
├── server/
│   ├── contact.ts            # createServerFn: Resend contact form handler
│   ├── quote.ts              # createServerFn: Resend quote form handler
│   ├── email-templates.ts    # Quote email HTML & plain-text templates
│   ├── error-capture.ts      # Out-of-band SSR error capture
│   └── error-page.ts         # Branded fallback 500 HTML page
├── styles.css                # Global styles + design tokens
├── router.tsx                # Router configuration
├── start.ts                  # App entry point & error middleware
└── server.ts                 # Cloudflare Workers server entry
```

## Design System
**Brand Colors** (defined in `src/styles.css`):
- `--midnight`: #0c141e (primary dark)
- `--royal`: charcoal indigo
- `--gold`: #e9c176 (antique gold - primary accent)
- `--gold-deep`: darker gold variant
- `--ivory`: warm ivory (background)
- `--champagne`: lighter warm neutral
- `--charcoal`: text color

**Typography** (intentional system serif/sans fallback stack, no thin Google Fonts loaded over photography):
- Display: `font-display` (classic serif fallback)
- UI: `font-sans` (system sans-serif fallback)

**Motion Language**:
- Easing: `[0.16, 0.84, 0.24, 1]` (cinematic ease-out)
- Duration: 1.25s base for reveals
- Parallax, marquee, shimmer animations

## Key Routes
| Route | Description |
|-------|-------------|
| `/` | Home - Hero, manifesto, featured work, studio notes carousel, CTA |
| `/studio` | Studio story, values, workspace |
| `/services` | 4 service chapters, 6-step process, engagement tiers |
| `/portfolio` | Project gallery with full-screen lightbox |
| `/faq` | FAQ accordions |
| `/contact` | Enquiry form (Resend + mailto fallback) + studio sidebar & map |
| `/quote` | 3-step interactive quote estimator (Resend + email/WhatsApp fallback) |

## Development Commands
```bash
npm run dev          # Dev server (Vite)
npm run build        # Production build & prerender
npm run build:dev    # Development build
npm run preview      # Preview production build
npm run lint         # ESLint
npm run format       # Prettier
```

## Deployment
- Target: Cloudflare Workers via Wrangler
- Config: `wrangler.jsonc` (`"name": "jit"` — do NOT rename; matches live Worker)
- Build output: `dist/`
- Required secrets in production: `RESEND_API_KEY`, `STUDIO_NOTIFICATION_EMAIL`

## Conventions
- **File naming**: PascalCase for components, kebab-case for routes & utilities
- **Imports**: `@/` alias maps to `src/`
- **Server functions**: Keep `createServerFn` modules in `src/server/*.ts` (NOT `*.server.ts`) so TanStack Start transforms client-side imports properly
- **Studio metadata**: Always import from `@/data/studio` rather than duplicating contact info or map URLs
- **Images**: Curated Unsplash CDN URLs (intentional for atmospheric imagery) + optimized local WebP project photos in `src/assets/projects/`, centralized in `src/lib/images.ts`
- **Styling**: Tailwind utilities + CSS custom properties for brand tokens (`--midnight`, `--gold`, `--ivory`, `--royal`, `--champagne`, `--charcoal`, `--ember`)
- **Animation**: `Reveal` (`@/components/motion/Reveal`) for scroll reveals; Framer Motion for interactions

## Environment
- Copy `.env.example` to `.env` for local email testing (`RESEND_API_KEY`, `STUDIO_NOTIFICATION_EMAIL`)
- Production: set secrets via `wrangler secret put`

## Testing
No test suite configured. Verify changes with `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

## Architectural Guardrails

### UI Stability
- **Image changes must not cause layout shifts.** Preserve the existing wrapper's aspect ratio, `object-fit`, and explicit width/height attributes. Never remove `loading="lazy"` or dimension constraints from image elements.
- **Keep curated Unsplash stock photography intact unless explicitly asked to replace it.**
- **Backend and form logic changes must be UI-isolated.** Modifications to form handlers, validation schemas (Zod), submission logic, or server/Worker code must not alter the visual layout of form components.
- **Verify no unintended regressions after any change.** Confirm spacing, typography, animation triggers, and responsive breakpoints remain consistent.

### Design Consistency
- **All UI additions must conform to the existing design system.** Use only the brand tokens defined in `src/styles.css` — never introduce raw hex/rgb values or ad-hoc colors in app components.
- **Typography must use established font roles.** Headings and display text use `font-display` (Bodoni Moda). Body and UI text use `font-sans` (Montserrat).
- **Use existing utility classes before writing new CSS.** Reach for `.eyebrow`, `.gold-rule`, `.grain`, `.ambient-glow`, `.shimmer-text`, `.hover-rise`, `.link-underline`, `.marquee-track`, and `.mask-reveal` before authoring custom styles.
- **Motion must follow the established language.** Use `Reveal` for scroll-triggered reveals, easing `[0.16, 0.84, 0.24, 1]`, and ~1.25s base duration.
- **Spacing and layout must stay on the established scale.** Follow the existing section padding rhythm (`py-24 md:py-32`) and max-width containers (`max-w-[1400px]`).
