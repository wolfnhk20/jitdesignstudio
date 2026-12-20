# JIT Design Studio — Complete Implementation Plan

---

## Execution Order

| Phase | Work | Order |
|-------|------|-------|
| **A** | Domain, Email & DNS Setup | **1st** |
| **B** | Quotation Form Engine (complex logic) | **2nd** |
| **C** | FAQ Reduction (content only) | **3rd** (parallel with B) |
| **D** | Client Image Swap | **4th — VERY LAST** |

---

## Part A — Domain, Email & Production Access ⭐ DO FIRST

### Step A.1 — Register Domain
- Choose registrar: Cloudflare (wholesale pricing, free WHOIS), Namecheap, or Porkbun.
- Register: `jitdesignstudio.com` + `jitdesignstudio.in` (both).
- Enable auto-renew + 2FA on registrar account.

### Step A.2 — Configure DNS on Cloudflare
- Add domain to Cloudflare (free plan).
- Set nameservers at registrar to Cloudflare's.
- DNS records:
  - `A` / `@` → Cloudflare Pages/Workers IP (or `CNAME` → `*.pages.dev`)
  - `CNAME` / `www` → `@`
  - `MX` → email provider (see A.3)
  - `TXT` → SPF, DKIM, DMARC (values from email provider)
  - `TXT` / `_dmarc` → `v=DMARC1; p=quarantine; rua=mailto:dmarc@jitdesignstudio.com`

### Step A.3 — Provision Domain Email

**Options:**
- Google Workspace (₹136/user/mo) — familiar UI, best deliverability
- Zoho Mail (free up to 5 users / ₹90/user/mo) — cost-effective
- Microsoft 365 Business Basic (₹165/user/mo) — if they use Office

**Create accounts:**
- `contact@jitdesignstudio.com` (general enquiries)
- `studio@jitdesignstudio.com` (project coordination)
- `accounts@jitdesignstudio.com` (invoices/contracts)
- `principal@jitdesignstudio.com` (founder direct)

**Aliases:** `hello@`, `enquiries@` → `contact@`

**Configure:** SPF/DKIM/DMARC in Cloudflare DNS (provider gives exact values). Test send/receive from each.

### Step A.4 — Deploy to Cloudflare Workers/Pages
- Connect GitHub repo to Cloudflare Pages **or** use `wrangler deploy` for Workers.
- Add custom domain `jitdesignstudio.com` in Cloudflare Pages/Workers dashboard.
- Verify TLS/SSL (automatic).
- Set environment variables in Cloudflare dashboard:
  - `RESEND_API_KEY` (if using Resend)
  - `WHATSAPP_WEBHOOK_URL` (if using n8n/Make)
  - Any other secrets.

### Step A.5 — Client Handoff Package
Prepare secure handoff (1Password / Bitwarden / Notion page with restricted access):
- Registrar login (or Cloudflare account access if you manage DNS)
- Email admin console credentials
- DNS record screenshot
- Email aliases & forwarding rules
- "How to add a new user" steps
- Billing renewal dates + payment method
- Support contacts (registrar, email provider, Cloudflare)

---

## Part B — Quotation Form Engine (Core Complex Logic)

### Step B.1 — Define Data Model & Estimate Logic

**Fields to collect:**
- Personal: name, email, phone, project location
- Project: type (full-home, single-room, kitchen, bath, workspace, consultation), BHK, carpet area, timeline, scope (turnkey/design-only/partial), existing furniture handling, vastu requirement
- Budget band
- Free-text vision/requirements

**Write pure TypeScript function:**

```ts
calculateEstimate(formData) → {
  range: "₹ 42 L – ₹ 54 L",
  breakdown: [
    { item: "Design & Planning", amount: 650000 },
    { item: "Civil & Structural", amount: 900000 },
    // ...
  ],
  referenceId: "JIT-20260715-A1B2"
}
```

- Base rates per sq ft by project type
- Multipliers for scope, furniture, vastu
- Rounded to nearest lakh

### Step B.2 — Build Multi-Step Form UI (React Hook Form + Zod)
- **Step 1:** Personal Details
- **Step 2:** Project Specs (dynamic fields based on project type)
- **Step 3:** Budget & Vision — **shows live estimate range**
- Progress indicator, prev/next, validation per step.

### Step B.3 — Submission Actions (Zero-Backend First Iteration)

On final submit:
1. Generate reference ID (`JIT-YYYYMMDD-XXXX`)
2. Compose rich `mailto:` body with all data + estimate
3. Compose concise WhatsApp deep-link message
4. Open both in new tabs (`window.open`)
5. Copy full text to clipboard as fallback
6. Show branded success screen:
   - Animated checkmark
   - "Your estimate: ₹ X L – ₹ Y L"
   - Reference ID
   - Buttons: "Copy to Clipboard", "Open Email", "Open WhatsApp"
   - Subtle CTA: "Explore Portfolio" → `/portfolio`

### Step B.4 — Accessibility & UX Polish
- ARIA labels, focus management between steps, keyboard navigation
- Loading state on submit; toast on copy success
- Mobile-first responsive; test iOS Safari + Android Chrome

### Step B.5 — Regression Lock
Verify **unchanged**: Navbar, Footer, WhatsApp Float, Reveal animations, Portfolio lightbox, Studio/Service pages.
- No layout shift
- No new colours
- No new fonts

---

## Part C — FAQ Reduction to 7 Questions (Content Only — Parallel with B)

### Step C.1 — Approved 7 Questions
1. What does a typical project look like — from first chat to move-in?
2. What is the investment range, and how does the preliminary estimate work?
3. How do we begin — and what happens after I submit the enquiry?
4. Do you charge for the first consultation?
5. Are you involved on-site, or only in design?
6. Can we use our existing furniture / heirloom pieces?
7. What warranty and after-care do you provide?

### Step C.2 — Write 7 Answers
- Warm, literary voice; 3–5 sentences each; jargon-free.
- Weave in all critical info from dropped 10 questions:
  - Pricing floor (₹15–18 L+) → Q2
  - Pune-based, select Mumbai/Goa → Q3
  - Fee milestones (3 stages) → Q2
  - Turnkey + weekly visits + single contact → Q5
  - Vastu consultant integration → Q5
  - 3D renders before cutting → Q1
  - Budget overrun policy → Q2
  - Materials palette (brass, stone, lime plaster) → Q1
  - Lighting/styling included → Q1

### Step C.3 — Update `src/routes/faq.tsx` Constant Only
- Replace `FAQS` array with 7 new items.
- **Zero JSX/CSS/animation changes.** Keep exact same `Reveal`, accordion, `Plus`/`Minus`, CTA, layout classes.

### Step C.4 — Visual Check
- Open `/faq` desktop + mobile.
- Accordion timing unchanged (0.5s, ease `[0.22, 1, 0.36, 1]`).
- Typography, dividers, gold borders, CTA button identical.
- No layout shift, no new colours, no new fonts.

---

## Part D — Client Image Swap (Visual Fidelity — VERY LAST)

### Step D.1 — Audit & Map
- List every key in `src/lib/images.ts` + gallery arrays.
- Match each to a client photo from `images/` folder.

### Step D.2 — Convert & Optimize
- HEIC → WebP (primary) + JPEG (fallback)
- Target widths:
  - Hero/full-screen: 2200 px
  - Project cards (4:5): 1200 px
  - Gallery lightbox: 1800 px
  - Blur placeholder: 400 px
- Quality 80–85%; consistent naming: `hero.webp`, `bedroom.webp`, `gallery/arched/1.webp`

### Step D.3 — Place in `public/images/`
- Mirror folder structure exactly.

### Step D.4 — Update `src/lib/images.ts` Paths
- Point every key to new local path.
- Keep export shape (`IMG`, `GALLERY`) identical — zero route changes.

### Step D.5 — Zero-Layout-Shift Verification
- Every page: aspect-ratio wrappers intact, `loading="lazy"`, explicit `width`/`height` present.
- Slow scroll — no content jump on image load.
- Portfolio lightbox galleries complete.

---

## Deployment Checkpoints

| Deploy | After | Contains |
|--------|-------|----------|
| **v1.0** | A | Live domain, TLS, working email |
| **v1.1** | A + B + C | Quotation form + 7-question FAQ |
| **v1.2** | A + B + C + D | Client images (final polish) |

---

## Go / No-Go Per Deploy

### v1.1 (after B + C)
- Domain resolves, TLS green
- `contact@` sends/receives
- Form submits → email + WhatsApp open correctly
- Estimate calculates for all 6 project types
- FAQ shows 7 questions, animations smooth
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, CLS < 0.1

### v1.2 (after D)
- All images load from `public/images/`
- Zero layout shift on fresh load + reload
- Portfolio lightbox galleries complete
- Lighthouse CLS still < 0.1

---

## Final Client Handoff Artifacts

1. **Credentials Vault** (1Password / Bitwarden / Notion)
2. **DNS & Email Management Guide** (1-page PDF)
3. **Form Lead Flow Diagram** (FigJam / Excalidraw)
4. **Quotation Template** (Google Doc / Notion page they can duplicate)
5. **Analytics Access** (Plausible / GA4 / Cloudflare Web Analytics)
6. **Support Escalation List** (you → Cloudflare → registrar → email provider)

---

## Guardrails (Apply to All Parts)

- **No new colours, fonts, spacing, or easing curves.** Use only tokens/classes in `styles.css`.
- **No layout shifts.** Every image wrapper keeps its aspect ratio and dimensions.
- **Logic ≠ UI.** Form calculation/submission code lives in hooks/utils; JSX stays identical unless a new field is visibly added.
- **Reveal animations unchanged.** Keep `Reveal` delays, `viewport.margin`, and transition duration exactly as today.
- **Component library only.** Build from `src/components/ui/` and `src/components/site/` — no net-new components unless absolutely necessary.
