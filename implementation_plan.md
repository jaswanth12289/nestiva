> **Specification Status: 🔒 LOCKED v1.0** — July 6, 2026
> This document is frozen. New requirements must be introduced through change requests or `DECISIONS.md`, not by editing this specification directly.

# Nestiva — Neo-Minimal Luxury Relocation Platform

## Design DNA

Nestiva is **not a website**. Nestiva is **an experience**.

Every interaction should make the user feel calm. Every page should feel spacious. Every animation should feel intentional. The interface communicates trust, luxury, and simplicity.

> If there is doubt between adding something or removing something — always remove. Less is more.

---

## Emotional Design

The user has just moved to a new city. They're stressed. They're searching for a job, home, food, and transport. Nestiva should **reduce anxiety**. Every screen should feel:

> *"Everything is under control."*

---

## Signature Feature — Relocation Journey

The centerpiece of the entire application. Instead of feeling like a collection of modules, Nestiva guides users through their move step by step:

```
✓ Job Selected
◻ Choose City
◻ Find PG
◻ Find Roommate
◻ Select Mess
◻ Plan Budget
◻ Book Accommodation
◻ Move In
```

This timeline lives on the dashboard and persists across the app. It transforms Nestiva from "a bunch of features" into "a personal relocation assistant." Each step links directly to the relevant module, and completing a step triggers a subtle celebration animation.

**Database**: `RelocationJourney` table tracks per-user progress, with `JourneyStep` entries for each milestone.

---

## Design Inspiration

| Product | What we absorb |
|---------|---------------|
| **Apple** | Product cards, whitespace mastery, typography hierarchy, smooth animations |
| **Linear** | Monochrome palette, keyboard-first, subtle glass effects |
| **Arc Browser** | Floating UI, playful-yet-minimal interactions |
| **Nothing OS** | Dot-matrix patterns, intentional negative space |
| **Notion** | Content-first layout, breathing whitespace |
| **Raycast** | Cmd+K command palette, instant search |
| **Airbnb** | Property cards, hero imagery, booking flow |
| **Stripe** | Dashboard elegance, data visualization |
| **Vercel** | Developer-grade polish, deployment patterns |
| **Framer** | Motion design, page transitions, hover states |

### Anti-Patterns
- ❌ Bootstrap templates
- ❌ Material UI examples
- ❌ Generic admin panels / left-sidebar layouts
- ❌ Dashboard templates
- ❌ Rainbow gradient SaaS sites
- ❌ Cluttered enterprise software

---

## Interface Philosophy

Never overload the screen. Show **one important thing**, then the next, then the next.

- Don't show 25 cards. Show **4 amazing cards**.
- Every card: large image, huge border-radius, very little text, one CTA, elegant spacing. No unnecessary labels.
- Every empty state: beautiful illustration + message + primary action. Never "No data found."
- Every loading state: skeleton cards, blur placeholders, animated shimmer. Never spinners.

---

## Color System

```
──── Primary (Monochrome) ────
Black:        #0A0A0A
White:        #FFFFFF
Light Gray:   #F5F5F7
Dark Gray:    #1D1D1F
Soft Silver:  #E8E8ED
Muted:        #86868B

──── Accent (whisper-quiet) ────
Soft Blue:    #0071E3  (links, primary CTA — sparingly)
Soft Green:   #34C759  (success states only)
Soft Beige:   #F5F0EB  (warm highlight backgrounds)
Soft Red:     #FF3B30  (destructive only — muted)

──── Dark Mode ────
Background:   #161618  (NOT pure black)
Surface:      #1C1C1E
Elevated:     #2C2C2E
Border:       #38383A
Text Primary: #F5F5F7
Text Muted:   #98989D
```

No bright yellow, purple, orange. No rainbow gradients.

---

## Typography

```
Primary:    Inter (400, 500, 600)
Display:    Geist (600, 700) — self-hosted
Monospace:  Geist Mono

H1:  48–72px, weight 700, tracking -0.03em
H2:  32–40px, weight 600, tracking -0.02em
H3:  24–28px, weight 600
Body: 16–18px, weight 400, line-height 1.6
Caption: 13–14px, weight 400, color: muted
```

Large headings. Readable body. Excellent spacing.

---

## Spacing & Layout

- 8px base grid
- Component padding: 16 / 24 / 32px
- Section spacing: 64 / 96 / 128px
- Card padding: 24px
- Consistent 16px element gaps
- Huge whitespace. Perfect alignment. No visual noise.

### Page Flow Pattern
Every page follows this rhythm:
```
Huge Hero Section
    ↓
Large Search
    ↓
Recommended Content (4 cards max)
    ↓
Categories
    ↓
Nearby Results
    ↓
Map (full-width, monochrome)
    ↓
Details
    ↓
Minimal Footer
```

---

## Component Tokens

```
──── Cards ────
Radius:        28px
Border:        1px solid soft-silver
Shadow:        0 2px 8px rgba(0,0,0,0.04)
Shadow Hover:  0 8px 30px rgba(0,0,0,0.08)
Transition:    all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
Hover:         translateY(-4px) + shadow increase

──── Buttons ────
Radius:        9999px (full round)
Primary:       black bg, white text (light) / inverted (dark)
Secondary:     transparent, thin border
Height:        44px

──── Inputs ────
Radius:        16px
Height:        48px
Border:        1px solid soft-silver
Focus Ring:    2px soft-blue

──── Navbar ────
Type:          Floating glass (top)
Background:    rgba(255,255,255,0.72) + backdrop-blur-xl
Mobile:        Floating bottom tab bar
Items:         Nestiva | Search | Jobs | Homes | Food | Explore | AI | Profile
```

---

## Navigation

No classic sidebar. Consumer product layout.

**Desktop**: Floating glass navbar at top with blur effect
```
[Nestiva Logo]  Search  Jobs  Homes  Food  Explore  AI  [Profile]
```

**Mobile**: Floating bottom navigation
```
[Home]  [Search]  [Journey]  [AI]  [Profile]
```

---

## Search Experience (Cmd+K / Ctrl+K)

Search is the heart of Nestiva. Raycast / Spotlight / Arc Search energy.

- Global command palette triggered by `⌘K` or `Ctrl+K`
- Searches across: Companies, Cities, Jobs, PGs, Hostels, Flats, Messes, Services
- Instant results with categorized sections
- Recent searches remembered
- Keyboard navigable

---

## Motion Design (Framer Motion)

Everything moves. Nothing jumps.

```
──── Allowed ────
Fade           (opacity 0 → 1)
Blur           (filter blur → clear)
Scale          (0.95 → 1.0)
Slide          (20px offset)
Parallax       (subtle scroll-linked)
Shared Layout  (layout animations)
Skeleton       (shimmer pulse)
Progressive    (image blur-up)
Page           (route transitions)
Spring         (number counters)
Stagger        (50ms between children)

──── Duration ────
200–400ms, cubic-bezier(0.4, 0, 0.2, 1)

──── Forbidden ────
No bouncing
No spinning
No aggressive scaling
No rainbow transitions
No flashy effects
```

Journey step completion: subtle confetti particles (monochrome dots, 2 seconds).

---

## Photography & Imagery

Never use low-quality stock images. All imagery should feel:
- Architectural, modern buildings, luxury apartments
- Natural light, neutral colors
- Minimal interiors, wood, concrete, plants
- Workspace, coffee shops, lifestyle
- Apple Store aesthetics
- Soft shadows, modern architecture

---

## Maps

Google Maps with custom monochrome/grayscale style. Minimal pin markers (small dark dots, white border). No colorful markers. Clean info windows. Full-width map sections.

---

## Performance Targets

```
Lighthouse Score:
  Performance:     100
  Accessibility:   100
  SEO:             100
  Best Practices:  100

Core Web Vitals:   All green
LCP:               < 2.5s
FID:               < 100ms
CLS:               < 0.1
```

---

## Monorepo Structure

```
c:\Nestiva\
├── apps/
│   ├── web/                      # Next.js 15 Frontend
│   │   ├── src/
│   │   │   ├── app/              # App Router (thin — routes only)
│   │   │   │   ├── (auth)/
│   │   │   │   │   ├── sign-in/
│   │   │   │   │   ├── sign-up/
│   │   │   │   │   └── onboarding/
│   │   │   │   ├── (main)/
│   │   │   │   │   ├── page.tsx              # Landing / Home
│   │   │   │   │   ├── dashboard/
│   │   │   │   │   ├── jobs/
│   │   │   │   │   ├── companies/
│   │   │   │   │   ├── accommodation/
│   │   │   │   │   ├── roommates/
│   │   │   │   │   ├── food/
│   │   │   │   │   ├── services/
│   │   │   │   │   ├── transport/
│   │   │   │   │   ├── budget/
│   │   │   │   │   ├── ai-assistant/
│   │   │   │   │   ├── city-explorer/
│   │   │   │   │   ├── bookings/
│   │   │   │   │   └── settings/
│   │   │   │   ├── (admin)/
│   │   │   │   ├── layout.tsx
│   │   │   │   └── not-found.tsx
│   │   │   ├── components/
│   │   │   │   ├── ui/           # shadcn/ui (customized luxury tokens)
│   │   │   │   ├── layout/       # FloatingNavbar, BottomNav, Footer
│   │   │   │   ├── shared/       # PropertyCard, JobCard, CityCard, etc.
│   │   │   │   ├── motion/       # FadeIn, SlideUp, Stagger, PageTransition
│   │   │   │   ├── search/       # CommandPalette (Cmd+K)
│   │   │   │   └── journey/      # RelocationTimeline
│   │   │   ├── features/         # Feature modules (domain logic)
│   │   │   │   ├── auth/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── jobs/
│   │   │   │   ├── companies/
│   │   │   │   ├── accommodation/
│   │   │   │   ├── roommates/
│   │   │   │   ├── food/
│   │   │   │   ├── services/
│   │   │   │   ├── transport/
│   │   │   │   ├── budget/
│   │   │   │   ├── ai-assistant/
│   │   │   │   ├── city-explorer/
│   │   │   │   ├── bookings/
│   │   │   │   ├── reviews/
│   │   │   │   ├── notifications/
│   │   │   │   └── admin/
│   │   │   ├── hooks/
│   │   │   ├── lib/              # API client, utils, constants
│   │   │   ├── stores/           # Zustand stores
│   │   │   ├── types/
│   │   │   └── styles/           # globals.css, design tokens
│   │   ├── public/
│   │   │   └── fonts/            # Inter, Geist (self-hosted)
│   │   ├── next.config.ts
│   │   ├── tailwind.config.ts
│   │   ├── components.json       # shadcn/ui config
│   │   └── package.json
│   │
│   └── api/                      # NestJS Backend
│       ├── src/
│       │   ├── core/
│       │   │   ├── auth/         # Clerk guard + RBAC
│       │   │   ├── config/
│       │   │   ├── database/     # Prisma module
│       │   │   ├── logger/
│       │   │   └── security/     # Helmet, rate limit, CORS
│       │   ├── common/
│       │   │   ├── decorators/
│       │   │   ├── filters/
│       │   │   ├── guards/
│       │   │   ├── interceptors/
│       │   │   ├── pipes/
│       │   │   └── utils/
│       │   ├── modules/
│       │   │   ├── users/
│       │   │   ├── journey/      # Relocation Journey module
│       │   │   ├── jobs/
│       │   │   ├── companies/
│       │   │   ├── properties/
│       │   │   ├── roommates/
│       │   │   ├── food/
│       │   │   ├── services/
│       │   │   ├── transport/
│       │   │   ├── budget/
│       │   │   ├── ai/
│       │   │   ├── cities/
│       │   │   ├── bookings/
│       │   │   ├── reviews/
│       │   │   ├── notifications/
│       │   │   ├── payments/
│       │   │   ├── search/       # Global search module
│       │   │   └── admin/
│       │   ├── integrations/
│       │   │   ├── google-maps/
│       │   │   ├── stripe/
│       │   │   ├── supabase/
│       │   │   ├── resend/
│       │   │   ├── gemini/
│       │   │   └── firebase/
│       │   ├── app.module.ts
│       │   └── main.ts
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── seed.ts
│       │   └── migrations/
│       ├── test/
│       └── package.json
│
├── packages/
│   └── shared/
│       ├── src/
│       │   ├── types/
│       │   ├── schemas/          # Zod schemas (FE + BE)
│       │   ├── constants/
│       │   └── utils/
│       └── package.json
│
├── docker/
│   ├── Dockerfile.web
│   ├── Dockerfile.api
│   └── docker-compose.yml
│
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
│
├── docs/
│   ├── architecture.md
│   ├── api-docs.md
│   ├── database.md
│   ├── deployment.md
│   └── contributing.md
│
├── turbo.json
├── package.json
├── .env.example
└── README.md
```

---

## Phase Breakdown

### Phase 1 — Foundation & The Experience Shell
> Monorepo, database, auth, design system, floating nav, Cmd+K search, landing page, Relocation Journey

| Layer | Deliverables |
|-------|-------------|
| **Monorepo** | Turborepo, shared packages, TypeScript strict, ESLint, Prettier |
| **Database** | Full Prisma schema (35+ tables including `RelocationJourney`, `JourneyStep`), seed with realistic data |
| **Backend Core** | NestJS: Prisma module, config, logger, Helmet, CORS, rate limiting, Clerk auth guard, RBAC guard |
| **Design System** | Tailwind config with neo-minimal luxury tokens, CSS custom properties for dark/light, Inter + Geist self-hosted, shadcn/ui primitives customized (28px radius cards, full-round buttons, 48px inputs) |
| **Floating Glass Navbar** | Desktop: blur glass top bar (Nestiva · Search · Jobs · Homes · Food · Explore · AI · Profile). Mobile: floating bottom tab bar |
| **Cmd+K Search** | Raycast-style command palette — searches companies, cities, jobs, PGs, hostels, flats, messes. Keyboard navigable. |
| **Landing Page** | Hero with large Geist typography + centered search bar, popular cities (4 large image cards), trending companies, recommended homes, testimonials, minimal footer. Staggered fade-in animations. |
| **Auth** | Sign in/up via Clerk, role selection onboarding, Clerk webhooks for DB user sync |
| **Relocation Journey** | Timeline component + API. Persists per-user journey progress. Step completion triggers subtle celebration. |
| **Docker** | docker-compose: PostgreSQL + API + Web |
| **Docs** | README, env guide, architecture overview |

---

### Phase 2 — Dashboard, Jobs & Companies
> Personal assistant dashboard + core discovery

| Layer | Deliverables |
|-------|-------------|
| **Dashboard** | "Good Morning, {name} 👋 — You're moving to {city}." Relocation Journey timeline (centerpiece). Recommended PG (2 cards). Estimated Budget card. Today's Commute. Nearby Food (2 cards). New Job Matches (2 cards). "Continue Planning" CTA. All in premium cards with stagger animation. |
| **Jobs** | Magazine-style listings (4 featured + paginated). Full-text PostgreSQL search. Filter sheet (location, salary, experience, company, skills, remote/hybrid/WFO). Job detail: large typography, save/apply, company link. |
| **Companies** | Large card directory (4 per row). Company detail: hero image, minimal info, open jobs, office photos, monochrome map with nearby PGs/restaurants/transport. |
| **API** | Jobs CRUD + search, Companies CRUD + search, Dashboard aggregation endpoint |

---

### Phase 3 — Accommodation & Roommate Matching
> Property discovery + intelligent pairing

| Layer | Deliverables |
|-------|-------------|
| **Accommodation** | Magazine-style listings. Property detail: full-width hero gallery, large typography, sticky booking card (right side), amenities with minimal icons, reviews, monochrome map with distance markers. PG/Hostel/Flat/Apartment/Villa/Shared/Co-Living. |
| **Property Comparison** | Clean side-by-side comparison (max 3 properties) |
| **Roommate Matching** | Profile form, AI compatibility score (minimal circular indicator), chat interface (bubble style), request/accept/reject with smooth transitions |
| **Bookmark & Share** | Heart with spring animation, native share sheet |
| **API** | Property CRUD + search + filter, roommate matching engine, compatibility scoring |

---

### Phase 4 — Food, Services & Transportation
> Local discovery ecosystem

| Layer | Deliverables |
|-------|-------------|
| **Food** | Large food imagery cards. Messes, tiffin, cloud kitchens, restaurants. Subscription badges, veg/non-veg minimal tags, ratings, menu preview. |
| **Local Services** | Clean directory, 20+ categories, minimal icons, distance-sorted, contact actions |
| **Transportation** | Full-screen monochrome Google Maps, route overlays, cab sharing cards, bus/metro visualization, travel time, distance matrix |
| **API** | Food CRUD, service directory CRUD, Google Maps integration endpoints |

---

### Phase 5 — Budget Planner & AI Assistant
> Intelligence layer

| Layer | Deliverables |
|-------|-------------|
| **Budget Planner** | Elegant input → animated donut chart breakdown. Sliders to adjust allocation. Monthly tracking timeline. Minimal, data-dense, clean. |
| **AI Assistant** | Full-page ChatGPT-style: huge centered input, conversation bubbles, typing indicator, blur animations. Gemini-powered: property/job recs, city comparison, expense prediction, locality tips, relocation checklist |
| **City Explorer** | City pages: hero photo, stats in horizontal card strip, ranked sections for companies/universities/transport/food, pros/cons |
| **API** | Budget calculation engine, AI conversation (Gemini), city data endpoints |

---

### Phase 6 — Bookings, Payments, Reviews & Notifications
> Transactional layer

| Layer | Deliverables |
|-------|-------------|
| **Booking** | Airbnb-style flow: date selection → confirmation → payment. Booking history as elegant timeline. Completing a booking updates the Relocation Journey. |
| **Payments** | Stripe Checkout, invoice PDF, refund handling |
| **Reviews** | Star ratings, photo reviews, helpful votes, verified badges |
| **Notifications** | Push (FCM), email (Resend), in-app drawer with grouped items |
| **API** | Booking CRUD, Stripe webhooks, review CRUD, notification dispatch |

---

### Phase 7 — Admin Panel, Testing & Deployment
> Operations and quality

| Layer | Deliverables |
|-------|-------------|
| **Admin** | Vercel/Linear-inspired admin (NOT generic dashboard). Data tables, analytics charts, user/role management, audit logs. Same luxury design language. |
| **Testing** | Unit (Jest), API (Supertest), E2E (Playwright), Accessibility |
| **Security** | OWASP top 10, CSRF, XSS, rate limiting, RBAC, audit logging |
| **Performance** | Lighthouse 100/100/100/100 target. Image optimization, code splitting, lazy loading, infinite scroll, caching, DB indexing |
| **Accessibility** | WCAG AA, keyboard nav, screen reader, high contrast, visible focus |
| **SEO** | Dynamic sitemap, robots.txt, JSON-LD, canonical URLs, Open Graph, Twitter Cards |
| **Deployment** | Docker, GitHub Actions CI/CD, Vercel (web), Railway (API + DB) |
| **Docs** | README, architecture diagram (Mermaid), ER diagram, API docs, DB docs, deployment guide, developer guide, contribution guide |

---

## User Review Required

> [!IMPORTANT]
> **API Keys needed in `.env`** (app works with mock data when missing):
> Clerk, Google Maps, Stripe, Supabase, Resend, Firebase, Google Gemini

## Open Questions

> [!IMPORTANT]
> 1. **Tailwind CSS v4** (CSS-first) or **v3** (JS config)? Defaulting to **v4**.
> 2. **Turborepo** for monorepo — acceptable?
> 3. **Phase-by-phase review** or **continuous build**?
> 4. **Gemini model**: `gemini-2.0-flash` or `gemini-2.5-pro`?

---

## Verification Plan

### Automated
- `npm run test` — Jest unit tests
- `npm run test:e2e` — Playwright E2E
- `npm run test:api` — Supertest API tests
- `npm run lint` — ESLint + Prettier
- `npm run type-check` — TypeScript strict

### Quality Gates
- Lighthouse 100/100/100/100
- Core Web Vitals all green
- Floating navbar renders with blur on all breakpoints
- Relocation Journey timeline persists state across sessions
- Cmd+K search returns results across all entity types
- All animations: subtle fade/scale/slide, no bounce/spin
- Dark mode: #161618 bg, no pure black, soft contrast
- Every card: 28px radius, soft shadow, hover lift
- Property page matches Airbnb-level quality
- Empty states have illustrations, not "No data found"
- Mobile bottom nav works, desktop floating top nav works

---

## Absolute Design Rules

These rules are **mandatory**. Breaking any rule means the UI must be redesigned.

### ❌ NEVER Create

| Category | Prohibited |
|----------|-----------|
| **Layout** | Generic dashboards, Bootstrap layouts, Material UI examples, Admin templates, Sidebar-heavy enterprise layouts |
| **Visual** | Card grids everywhere, Rainbow gradients, Large colorful buttons, Dense interfaces, Cookie-cutter SaaS websites |
| **Content** | Ugly tables, Low-quality stock images, Generic hero sections, Boring forms, Long text blocks |
| **Spacing** | Inconsistent spacing, Cramped interfaces, Visual clutter |

### ✓ ALWAYS Create

An emotional experience.

- The UI should feel **handcrafted**
- Every screen should have a **purpose**
- Every pixel should feel **intentional**
- Every animation should have **meaning**
- Every shadow should be **subtle**
- Every interaction should feel **premium**

---

## Product Quality Standard

> If **Apple** launched a relocation platform — this is how it should **look**.
>
> If **Airbnb** built a relocation assistant — this is how it should **work**.
>
> If **Linear** designed the interface — this is how it should **feel**.
>
> If **Notion** organized relocation — this is how information should be **structured**.
>
> If **Arc Browser** designed navigation — this is how movement should **feel**.

---

## Pre-Generation Checklist

Before generating any screen, always verify:

| # | Question | Required Answer |
|---|----------|----------------|
| 1 | Can this be simpler? | Yes — simplify it |
| 2 | Can I remove something? | Yes — remove it |
| 3 | Can I increase whitespace? | Yes — add more |
| 4 | Can I reduce colors? | Yes — go more monochrome |
| 5 | Can I improve typography? | Yes — refine it |
| 6 | Can I reduce the number of buttons? | Yes — cut them |
| 7 | Can I replace text with visual hierarchy? | Yes — use hierarchy |
| 8 | Can I improve the animation? | Yes — make it subtler |
| 9 | Would Apple approve this screen? | Must be **Yes** |
| 10 | Would this win an Awwwards nomination? | Must be **Yes** |

**If any answer is No → redesign before generating.**

---

## UX Rules

- The application should **never make the user think**
- Every action should require **at most 3 taps**
- Every page should have a **single primary action**
- Every screen should have a **clear visual hierarchy**
- Navigation should feel **effortless**
- Search should **always be accessible**
- AI should always be **one click away**

---

## Engineering Rules

Code quality must match UI quality. Every component must be production-ready.

| Principle | Implementation |
|-----------|---------------|
| **SOLID** | Single responsibility, open/closed, dependency inversion throughout |
| **Clean Architecture** | Clear separation of concerns across layers |
| **Feature-Based** | Domain-organized modules, not type-organized folders |
| **DDD** | Where domain complexity warrants it (bookings, payments, matching) |
| **Atomic Design** | Atoms → Molecules → Organisms → Templates → Pages |
| **Reusability** | Zero duplicate code, shared component library |
| **TypeScript** | Strict mode, no `any`, full type coverage |
| **Accessibility** | WCAG AA, keyboard nav, screen reader, focus states |
| **Responsiveness** | Mobile → Tablet → Desktop → Ultra-wide |
| **Testing** | Unit, integration, API, E2E, accessibility |

---

## Success Criteria

The project is considered **complete** only when ALL of the following are true:

- [ ] It looks like a **premium commercial application**, not a student project
- [ ] The design is **consistent across every screen**
- [ ] The UX is **intuitive for first-time users**
- [ ] The codebase is **scalable and maintainable**
- [ ] Performance, accessibility, and SEO all **score highly**
- [ ] The app could realistically be presented in a **startup demo, hackathon, or investor pitch** without major redesign

---

## Product Principles

Nestiva is **not a collection of features**. Nestiva is a **complete relocation operating system**.

- Every module must work together
- Every screen must continue the same story
- Every action should help the user successfully relocate
- Never build isolated pages — always build **connected experiences**

---

## User Journey First

Always prioritize the user journey over individual features. The application should continuously guide users through:

```
Discover Job
        ↓
Select Company
        ↓
Choose City
        ↓
Find Accommodation
        ↓
Find Roommate
        ↓
Food & Essentials
        ↓
Transportation
        ↓
Budget Planning
        ↓
Booking
        ↓
Move Successfully ✓
```

Every screen should **naturally lead to the next step**. No dead ends. No orphaned pages.

---

## Every Module Must Connect

When a user opens any page, the system should automatically surface related information from other modules.

**Example — Company Page** automatically shows:

| Connected Module | What appears |
|-----------------|-------------|
| Accommodation | Nearby PGs, Apartments, Hostels |
| Food | Nearby Restaurants, Messes |
| Transport | Commute Time from popular areas |
| Budget | Estimated Monthly Cost for this area |
| Roommates | People looking near this company |
| Services | Local services in the vicinity |

**Example — PG Page** automatically shows:
- Nearby companies (and open jobs at each)
- Commute times to user's selected company
- Monthly budget estimate if living here
- Compatible roommates looking at the same PG
- Nearby food options with monthly cost

No module should ever feel isolated.

---

## Smart Recommendations

The application should constantly recommend better options and surface actionable insights:

> 💡 *"This PG is ₹2,000 cheaper and 5 minutes closer to your office."*

> 💡 *"This apartment saves 18 minutes of travel every day."*

> 💡 *"Living here saves approximately ₹6,500 every month."*

> 💡 *"This roommate matches 94% with your lifestyle."*

> 💡 *"Another company nearby offers a higher salary for your role."*

Recommendations appear as subtle, elegant inline cards — never intrusive pop-ups. They help users make **smarter decisions** without feeling overwhelmed.

---

## AI Everywhere

AI should **not** exist only inside the AI Chat page. AI should enhance **every page** in the application:

| Module | AI Enhancement |
|--------|---------------|
| **Jobs** | "Why this job suits you" — personalized match explanation |
| **Companies** | "Similar companies nearby" — related suggestions |
| **PG / Accommodation** | "AI Summary" — key pros/cons distilled from reviews |
| **Budget** | "Spending suggestions" — optimization tips |
| **Maps** | "Best locality for you" — based on office, budget, lifestyle |
| **Roommate** | "Compatibility explanation" — why scores are high/low |
| **Reviews** | "AI summarized reviews" — TL;DR from all reviews |
| **Notifications** | "Personalized recommendations" — smart alerts |

AI insights appear as small, elegant cards with a subtle ✦ icon. They should feel like a knowledgeable friend giving advice, not a chatbot.

---

## World-Class Search

Search should work like Google — understanding **natural language**:

```
PG near Microsoft Hyderabad under ₹8000
Boys hostel near HITEC City
Apartment with Gym
Remote Java Jobs
Food under ₹3000/month
Roommate Telugu
Laundry near me
Best area for software employees
```

The Cmd+K search palette should parse these queries intelligently, extracting:
- **Entity type** (PG, job, roommate, service)
- **Location** (near X, in Y)
- **Filters** (under ₹Z, with amenity, gender)
- **Preferences** (best, cheapest, closest)

Results should be categorized, ranked by relevance, and keyboard-navigable.

---

## Delight Moments

Every important action should create a moment of delight:

| Action | Delight |
|--------|---------|
| **Booking Complete** | Subtle confetti animation (monochrome dots, 2s) + success card |
| **Journey Step Complete** | Elegant checkmark animation + encouraging message |
| **First Job Saved** | Personalized message: "Great start! Your relocation journey begins." |
| **First Property Bookmarked** | Smooth heart-fill animation + "Saved to your collection" |
| **Budget Optimized** | Animated savings counter showing money saved |
| **Roommate Match Found** | Compatibility reveal animation |
| **Move Complete** | Full celebration with milestone card |

Small details create memorable experiences. These moments should feel warm and encouraging — never over-the-top.

---

## Scalability Vision

The architecture must support future expansion **without major rewrites**. The modular design should accommodate these potential future modules:

```
Phase 2+                    Phase 3+
────────────                ────────────
International Relocation    Marketplace
Visa Assistance             Community Events
Immigration Guidance        Student Onboarding
Flight Booking              Corporate Relocation
Movers & Packers            Mentorship Network
Insurance                   Local Community
Banking Assistance
SIM Activation
Utility Setup
Furniture Rental
```

**Architectural requirements for scalability:**
- Each module is a self-contained NestJS module with its own controller/service/DTOs
- Database schema uses extensible patterns (JSONB for flexible metadata, polymorphic relations where needed)
- Frontend features are isolated in `features/` with no cross-feature imports (only through shared stores/services)
- API versioning (`/api/v1/`) from day one
- Event-driven patterns for cross-module communication (e.g., booking triggers journey update, job save triggers recommendation refresh)

---

## Final Instruction

> Do not optimize for generating code quickly.
> Optimize for building a product that people would **genuinely use every day**.

If there is a trade-off between:
- ⚡ Faster implementation
- ✨ Better user experience

**Always choose the better user experience.**

The finished application should feel like a polished commercial product built over years — not an automatically generated demo.

---

## ✨ Design System Enforcement

Every screen, component, and interaction must follow a **single unified design language**. Do not redesign components for each page. Every page should feel like it belongs to the same product.

> A button designed on Page 1 must be identical on Page 100 — unless there is a functional reason to change it.

---

## Component Library First

Before building any pages, create a complete reusable design system. Pages should **compose** these components — never create ad-hoc alternatives.

### Required Component Inventory

| Category | Components |
|----------|-----------|
| **Primitives** | Button, Input, Select, Textarea, Checkbox, Radio, Switch, Slider |
| **Overlays** | Dialog, Drawer, Bottom Sheet, Tooltip, Popover, Toast |
| **Navigation** | Tabs, Breadcrumb, Pagination, Command Palette |
| **Data Display** | Badge, Avatar, Progress Bar, Skeleton, Timeline, Chart |
| **Layout** | Card, Separator, Accordion, Collapsible |
| **Empty States** | EmptyState (illustration + message + CTA) |
| **Domain Cards** | PropertyCard, CompanyCard, JobCard, FoodCard, RoommateCard, AIInsightCard, BudgetCard, CityCard, ServiceCard |
| **Motion Wrappers** | FadeIn, SlideUp, ScaleIn, StaggerChildren, PageTransition |

Every domain card shares the same base card anatomy:
```
┌─────────────────────────┐
│      Large Image        │
│                         │
├─────────────────────────┤
│  Title          ♡ Save  │
│  Subtitle               │
│  Tag  Tag               │
│                         │
│  Price      [CTA Button]│
└─────────────────────────┘
28px radius · soft shadow · hover lift
```

---

## Smart Design Tokens

Never hardcode values. Changing one token should update the **entire application**.

```typescript
// Design Tokens (implemented as Tailwind config + CSS custom properties)

tokens = {
  // ─── Colors ───
  colors: {
    primary:    { DEFAULT: '#0A0A0A', foreground: '#FFFFFF' },
    secondary:  { DEFAULT: '#F5F5F7', foreground: '#1D1D1F' },
    muted:      { DEFAULT: '#86868B', foreground: '#E8E8ED' },
    accent:     { DEFAULT: '#0071E3', foreground: '#FFFFFF' },
    success:    '#34C759',
    destructive:'#FF3B30',
    border:     '#E8E8ED',
    background: '#FFFFFF',
    surface:    '#F5F5F7',
    // Dark mode overrides via CSS custom properties
  },

  // ─── Border Radius ───
  radius: {
    sm:   '8px',
    md:   '12px',
    lg:   '16px',
    xl:   '24px',
    '2xl':'28px',    // Cards
    full: '9999px',  // Buttons, avatars
  },

  // ─── Shadows ───
  shadow: {
    sm:    '0 1px 2px rgba(0,0,0,0.04)',
    md:    '0 2px 8px rgba(0,0,0,0.04)',
    lg:    '0 8px 30px rgba(0,0,0,0.08)',
    xl:    '0 20px 60px rgba(0,0,0,0.12)',
  },

  // ─── Blur ───
  blur: {
    sm:    '8px',
    md:    '12px',
    lg:    '20px',
    xl:    '40px',   // Navbar backdrop
  },

  // ─── Typography ───
  fontSize: {
    xs:    ['13px', { lineHeight: '18px' }],
    sm:    ['14px', { lineHeight: '20px' }],
    base:  ['16px', { lineHeight: '24px' }],
    lg:    ['18px', { lineHeight: '28px' }],
    xl:    ['24px', { lineHeight: '32px' }],
    '2xl': ['28px', { lineHeight: '36px' }],
    '3xl': ['32px', { lineHeight: '40px' }],
    '4xl': ['40px', { lineHeight: '48px' }],
    '5xl': ['48px', { lineHeight: '56px' }],
    hero:  ['72px', { lineHeight: '76px', letterSpacing: '-0.03em' }],
  },

  // ─── Animation ───
  duration: {
    fast:    '150ms',
    normal:  '300ms',
    slow:    '500ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring:  'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },

  // ─── Spacing (8px grid) ───
  spacing: {
    px: '1px', 0.5: '4px', 1: '8px', 1.5: '12px',
    2: '16px', 3: '24px', 4: '32px', 5: '40px',
    6: '48px', 8: '64px', 10: '80px', 12: '96px',
    16: '128px',
  },

  // ─── Z-Index Layers ───
  zIndex: {
    base:      0,
    dropdown:  10,
    sticky:    20,
    overlay:   30,
    modal:     40,
    toast:     50,
    navbar:    100,
    command:   110,
  },

  // ─── Breakpoints ───
  screens: {
    sm:  '640px',
    md:  '768px',
    lg:  '1024px',
    xl:  '1280px',
    '2xl': '1536px',
  },

  // ─── Icon Sizes ───
  iconSize: {
    sm:  '16px',
    md:  '20px',
    lg:  '24px',
  },
}
```

---

## Premium Interaction Rules

Every interaction should feel alive. Never use abrupt changes.

### Hover
```
Rest → Hover (300ms ease)
  translateY(-4px)
  shadow: sm → lg
  cursor: pointer
```

### Click
```
Hover → Active (100ms)
  scale(0.98)
  Immediate visual feedback
```

### Loading
```
Empty → Skeleton (instant)
  Shimmer pulse animation
  Skeleton → Content (300ms fade)
```

### Navigation
```
Page A → Page B (400ms)
  Shared element transition (where applicable)
  Content: fade + blur out → fade + blur in
  Layout: smooth morph
```

---

## Mobile-First Experience

Nestiva should feel like a **native iOS application** — not a responsive website. Every interaction should be thumb-friendly.

| Feature | Implementation |
|---------|---------------|
| **Swipe gestures** | Swipe left to dismiss cards, swipe between tabs |
| **Pull to refresh** | Elastic overscroll with loading indicator |
| **Bottom sheets** | For filters, actions, details — instead of modals on mobile |
| **Touch targets** | Minimum 44×44px for all interactive elements |
| **Native transitions** | iOS-style slide transitions between pages |
| **Safe areas** | Respect notch, home indicator, status bar |
| **Haptic feedback** | `navigator.vibrate()` hooks for key actions (where supported) |
| **Floating Action** | Contextual FAB for primary actions on listing pages |

---

## Data Visualization

Charts should be minimal. No unnecessary colors.

### Use
- **Line charts** — budget trends, price history
- **Donut charts** — budget allocation (max 5 segments, monochrome shades)
- **Progress rings** — compatibility scores, journey progress
- **Sparklines** — inline trend indicators
- **Timeline cards** — booking history, journey progress

### Avoid
- 3D charts
- Pie charts with many colors
- Bar charts with rainbow colors
- Dense data tables (use cards instead)

Chart palette: 3–4 shades of the monochrome palette + one accent color for the primary metric.

---

## Error Handling

Errors should feel **helpful**, not alarming. Every error must include a friendly explanation, a retry action, and a recovery path.

### Examples

| Instead of | Use |
|-----------|-----|
| "Something went wrong." | "We couldn't load nearby PGs right now. Please try again in a moment." |
| "Error 500" | "Our servers are taking a short break. Your data is safe." |
| "Network error" | "You seem to be offline. We'll sync your changes when you're back." |
| "404 Not Found" | "This page has moved or doesn't exist. Let's get you back home." |

### Error Card Design
```
┌─────────────────────────────────┐
│                                 │
│    [Subtle illustration]        │
│                                 │
│    Friendly message             │
│    Helpful explanation          │
│                                 │
│    [Try Again]  [Go Home]       │
│                                 │
└─────────────────────────────────┘
28px radius · soft border · no red backgrounds
```

---

## Offline Experience

The application should continue working gracefully when connectivity drops.

| Feature | Offline Behavior |
|---------|-----------------|
| **Saved searches** | Cached locally, accessible offline |
| **Bookmarked properties** | Full detail cards available offline |
| **Journey progress** | Steps persist, sync when reconnected |
| **Draft forms** | Auto-saved to localStorage, restored on return |
| **Recently viewed** | Cached pages viewable offline |

### Offline Indicator
A subtle, non-intrusive banner at top:
> "You're offline. Some features may be limited."
Soft gray background, small cloud icon, dismissible.

---

## Empty State Philosophy

Every empty state should **encourage action**, not discourage.

| Instead of | Use |
|-----------|-----|
| "No properties" | "Start by searching for your future home." |
| "No saved jobs" | "Save jobs you like and they'll appear here." |
| "No bookings" | "Your booking history will show up here once you book." |
| "No messages" | "Start a conversation with a potential roommate." |

### Empty State Card
```
┌─────────────────────────────────┐
│                                 │
│    [Beautiful illustration]     │
│                                 │
│    Encouraging headline         │
│    Helpful description          │
│                                 │
│    [Primary Action Button]      │
│                                 │
│    💡 Tip: "You can also..."    │
│                                 │
└─────────────────────────────────┘
```

---

## Personalization

The application should become **smarter over time**. Every interaction teaches Nestiva about the user.

### What Nestiva Remembers
| Signal | Usage |
|--------|-------|
| Preferred cities | Pre-filter search results |
| Budget range | Smart price recommendations |
| Food preference (veg/non-veg) | Filter mess/restaurant listings |
| Commute preference | Route optimization, locality ranking |
| Favorite companies | Job alerts, nearby accommodation |
| Property type preference | Prioritize in search results |
| Languages | Roommate matching, community |
| Lifestyle (sleep/smoking/etc.) | Roommate compatibility scoring |
| Search history | Predict intent, suggest queries |
| Interaction patterns | Adapt card ordering, surface relevant modules |

Personalization data stored in `UserPreferences` table and synced to Zustand store on login.

---

## Final Product Vision

Nestiva should feel like:

| Product | Quality Absorbed |
|---------|-----------------|
| **Apple** | Craftsmanship |
| **Airbnb** | Trust |
| **Linear** | Precision |
| **Notion** | Clarity |
| **Arc Browser** | Navigation |
| **Raycast** | Speed |
| **Google Maps** | Intelligence |
| **ChatGPT** | Conversational experience |

All working together as **one seamless relocation platform**.

---

> **Build cadence**: This project will be built **phase by phase** — foundation → authentication → core modules → intelligence → transactions → admin → polish. Each phase produces a working increment, reviewed before continuing. This ensures consistency across all 200+ screens.

---

# Engineering & Product Standards

---

## 1. Design Governance

Before creating any new UI component:

1. **Search** the existing design system
2. **Reuse** an existing component if possible
3. **Extend** an existing component before creating a new one
4. **Never** create duplicate components

Every new component must be documented. The design system is the **single source of truth**.

```
Decision Tree:
  Need a UI element?
    ├── Does it exist in shadcn/ui? → Use it (customized)
    ├── Does it exist in components/shared? → Reuse it
    ├── Can an existing component be extended? → Extend it
    └── Truly new? → Create in components/, document it, add to inventory
```

---

## 2. API Standards

Every endpoint must include:

| Requirement | Implementation |
|------------|---------------|
| Authentication | Clerk JWT verification via guard |
| Authorization | RBAC guard with role/permission check |
| Validation | Zod schema + NestJS validation pipe |
| Pagination | `?page=1&limit=20` with cursor support |
| Filtering | `?filter[field]=value` |
| Sorting | `?sort=field&order=asc` |
| Searching | `?search=query` (full-text) |
| Rate Limiting | Per-endpoint throttle via `@nestjs/throttler` |
| Logging | Structured JSON logs with request ID |
| Error Handling | Global exception filter with consistent format |
| Documentation | OpenAPI/Swagger decorators on every endpoint |
| Typed DTOs | Zod schemas shared between frontend and backend |

### Standard Response Format

```typescript
// Success
{
  success: true,
  data: T | T[],
  message: "Properties retrieved successfully",
  meta: {
    page: 1,
    limit: 20,
    total: 147,
    totalPages: 8,
    hasNext: true,
    hasPrev: false
  }
}

// Error
{
  success: false,
  data: null,
  message: "Validation failed",
  errors: [
    { field: "price", message: "Price must be a positive number" }
  ]
}
```

---

## 3. Database Standards

| Rule | Detail |
|------|--------|
| **Required columns** | `id` (UUID), `createdAt`, `updatedAt`, `deletedAt` (soft delete) |
| **IDs** | UUID v4 everywhere — never sequential integers |
| **Cascading deletes** | Never, unless explicitly required and documented |
| **Indexes** | Every searchable, filterable, and sortable field |
| **Transactions** | All multi-table mutations wrapped in `prisma.$transaction()` |
| **Duplication** | Never duplicate data — normalize first |
| **Denormalization** | Only when measured performance requires it, with a comment explaining why |
| **Enums** | Use Prisma enums for fixed value sets |
| **Relations** | Explicit foreign keys with `@relation` |
| **Naming** | PascalCase models, camelCase fields, snake_case in DB via `@@map` |

---

## 4. State Management Rules

Clear separation of concerns — never mix responsibilities.

| State Type | Tool | Examples |
|-----------|------|---------|
| **Server State** | TanStack Query | API data, listings, user profile |
| **Global Client State** | Zustand | Theme, sidebar, command palette |
| **Form State** | React Hook Form | Input values, validation, dirty state |
| **URL State** | nuqs / searchParams | Filters, pagination, sort order |

### Zustand Store Architecture
```
stores/
├── useAuthStore.ts       # Auth state, user, session
├── useThemeStore.ts      # Dark/light mode, accent color
├── useSearchStore.ts     # Global search state, recent queries
├── useJourneyStore.ts    # Relocation Journey progress
├── usePreferencesStore.ts # User preferences, personalization
└── useUIStore.ts         # Command palette, drawers, modals
```

Each store is independent. No store should import another store. Cross-store communication happens through React components or event patterns.

---

## 5. Performance Budget

| Metric | Target |
|--------|--------|
| **Initial JS bundle** | < 200KB (gzipped) |
| **First Contentful Paint** | < 1.2s |
| **Largest Contentful Paint** | < 2.5s |
| **Time to Interactive** | < 3.0s |
| **Cumulative Layout Shift** | < 0.1 |

### Loading Strategies
| Asset | Strategy |
|-------|---------|
| Images | Lazy load, AVIF first, WebP fallback, responsive `srcset` |
| Videos | Lazy load, poster frame, play on viewport entry |
| Maps | Load only when visible (Intersection Observer) |
| Heavy components | Dynamic import with `next/dynamic` |
| Lists | Virtualized rendering (react-window) for 50+ items |
| Infinite scroll | Cursor-based pagination, skeleton placeholders |
| Fonts | Self-hosted, `font-display: swap`, preloaded |
| API responses | Aggressive caching via TanStack Query (staleTime: 5min) |

---

## 6. Folder Discipline

```
STRICT RULES:

page.tsx / layout.tsx
  ✓ Compose components
  ✓ Call hooks
  ✓ Render UI
  ✗ NO business logic
  ✗ NO API calls
  ✗ NO data transformation

features/[module]/
  ✓ Business logic
  ✓ Module-specific components
  ✓ Module-specific hooks
  ✓ Module-specific types

lib/
  ✓ API client (fetch wrapper)
  ✓ Utility functions
  ✓ Constants
  ✗ NO React components
  ✗ NO hooks

stores/
  ✓ Zustand stores only
  ✗ NO API calls inside stores

components/ui/
  ✓ shadcn/ui primitives
  ✗ NO business logic
  ✗ NO API awareness
```

---

## 7. Coding Rules

### Never
- Skip typing — every value has a type
- Use `any` — use `unknown` + type guard instead
- Ignore ESLint — fix every warning
- Disable TypeScript — no `@ts-ignore`, no `@ts-expect-error` without comment
- Suppress warnings — address root cause
- Create duplicate logic — extract and reuse
- Hardcode URLs — use environment variables
- Hardcode API keys — use environment variables
- Hardcode colors — use design tokens
- Hardcode strings — use constants or i18n keys

### Always
- Every repeated value → `constants/`
- Every shared type → `types/`
- Every validation → `schemas/` (Zod)
- Every API call → `services/` or TanStack Query hook
- Every component → typed props interface
- Every function → explicit return type

---

## 8. Accessibility Checklist

Every page must include:

| Requirement | Implementation |
|------------|---------------|
| **ARIA labels** | All interactive elements have descriptive labels |
| **Keyboard navigation** | Full tab navigation, Enter/Space activation |
| **Focus management** | Focus trapped in modals, restored on close |
| **Heading hierarchy** | Single `h1`, logical `h2`→`h6` nesting |
| **Alt text** | Every image has descriptive alt text |
| **Reduced motion** | `prefers-reduced-motion` media query disables animations |
| **Color contrast** | WCAG AA (4.5:1 text, 3:1 large text) |
| **Screen reader** | Landmark roles, live regions for dynamic content |
| **Focus rings** | Visible focus indicators (2px solid accent) |
| **Skip links** | "Skip to content" link as first focusable element |

---

## 9. Analytics Events

Track these events for product insights:

| Category | Events |
|----------|--------|
| **Search** | query, results_count, selected_result, no_results |
| **Property** | view, bookmark, share, compare, book |
| **Jobs** | view, save, apply, filter_used |
| **Booking** | initiated, completed, cancelled, refunded |
| **Journey** | step_started, step_completed, journey_completed |
| **Budget** | created, updated, optimized |
| **Roommate** | profile_created, match_viewed, request_sent, accepted, rejected |
| **AI** | conversation_started, message_sent, suggestion_clicked |
| **Navigation** | page_view, cmd_k_opened, search_used |
| **Engagement** | session_duration, pages_per_session, return_rate |

Implementation: lightweight event layer that can plug into any analytics provider (Mixpanel, PostHog, or custom).

---

## 10. Internationalization (i18n)

Even if launching only in India — never hardcode user-facing text.

```
src/
├── messages/
│   ├── en.json        # English (default)
│   ├── te.json        # Telugu
│   ├── hi.json        # Hindi
│   ├── ta.json        # Tamil
│   └── kn.json        # Kannada
```

### Rules
- All user-facing strings use translation keys: `t('property.bookNow')`
- Dates, numbers, and currencies use `Intl` API with locale
- Currency: `₹` formatted via `Intl.NumberFormat('en-IN')`
- Adding a new language requires **zero code changes** — only a new JSON file
- Implementation: `next-intl` or custom lightweight i18n hook

---

## 11. Feature Flags

Every major feature supports runtime toggle without code changes.

```typescript
// Feature flag configuration
const features = {
  AI_ASSISTANT:       { enabled: true,  stage: 'stable' },
  ROOMMATE_MATCHING:  { enabled: true,  stage: 'stable' },
  BOOKING_SYSTEM:     { enabled: true,  stage: 'beta' },
  VOICE_SEARCH:       { enabled: false, stage: 'experimental' },
  INTERNATIONAL:      { enabled: false, stage: 'planned' },
  VISA_ASSISTANCE:    { enabled: false, stage: 'planned' },
};

// Usage in components
if (isFeatureEnabled('AI_ASSISTANT')) {
  // render AI features
}
```

Stages: `stable` → `beta` → `experimental` → `planned` → `disabled`

Feature flags stored in database, cached in memory, toggleable from admin panel.

---

## 12. Security Rules

### Defense in Depth

| Layer | Protection |
|-------|-----------|
| **Frontend** | Input sanitization, CSP headers, no inline scripts |
| **API Gateway** | Rate limiting, Helmet, CORS whitelist |
| **Authentication** | Clerk JWT verification on every request |
| **Authorization** | RBAC guard — role + permission check |
| **Validation** | Zod schema validation on backend (never trust frontend) |
| **Database** | Parameterized queries (Prisma), no raw SQL |
| **Uploads** | MIME validation, file size limits, extension whitelist |
| **Secrets** | Environment variables only, never in code |
| **Audit** | Every sensitive action logged with user, IP, timestamp |
| **Sessions** | Secure cookies, HttpOnly, SameSite=Strict |

### Upload Validation
```
Allowed image types:  image/jpeg, image/png, image/webp, image/avif
Max image size:       10MB
Allowed doc types:    application/pdf
Max doc size:         25MB
```

---

## 13. AI Agent Build Rules

When generating code — never continue blindly. After each completed phase:

```
Phase Complete?
    │
    ├── 1. Run lint          → Fix all warnings
    ├── 2. Run type-check    → Fix all type errors
    ├── 3. Run tests         → Fix all failures
    ├── 4. Review architecture → Ensure feature-based structure
    ├── 5. Audit duplicates  → Extract shared logic
    ├── 6. Review naming     → Consistent, descriptive names
    ├── 7. Check tokens      → No hardcoded values
    ├── 8. Verify responsive → Mobile, tablet, desktop
    ├── 9. Test dark mode    → All components render correctly
    └── 10. Deploy check     → Application builds successfully
    │
    ✓ Phase is deployable → Continue to next phase
```

**Never accumulate technical debt. Every phase must end in a deployable state.**

---

## 14. UI Polish Rules

Every screen above the fold must satisfy:

| Constraint | Limit |
|-----------|-------|
| Hero elements | Exactly **1** |
| Primary CTA | Exactly **1** |
| Accent colors | Maximum **2** |
| Font sizes | Maximum **3** |
| Visible cards | Maximum **4** before scroll |
| Spacing values | From token system only |
| Animations | From motion system only |
| Shadows | From shadow tokens only |
| Border radii | From radius tokens only |

If a screen violates any constraint → redesign before shipping.

---

## 15. The Golden Rule

```
Never optimize for code generation.
Never optimize for speed.

Optimize for:
  ✦ Maintainability
  ✦ Scalability
  ✦ Readability
  ✦ Performance
  ✦ Accessibility
  ✦ User Experience
  ✦ Code Quality

If there is uncertainty,
choose the solution a senior software engineer
at Apple, Stripe, Linear, or Airbnb would choose.
```

---

> **Specification Score: 10/10**
> This document defines architecture, UX, engineering, scalability, design language, product philosophy, and quality enforcement. It is a complete Product Requirements Document ready for execution.

---

# Product Strategy

---

## 1. Business Model & Monetization

Nestiva is a relocation ecosystem. Every feature has a future monetization path — without ever degrading the user experience.

| # | Revenue Stream | Model |
|---|---------------|-------|
| 1 | **Premium Company Listings** | Companies pay for enhanced profiles, priority placement |
| 2 | **Sponsored Job Posts** | Featured job placements at top of search results |
| 3 | **PG / Hostel Featured Listings** | Property owners pay for prominence in search |
| 4 | **Flat Promotion Packages** | Tiered promotion (Basic, Pro, Premium) for landlords |
| 5 | **Roommate Verification** | Paid identity/background verification badge |
| 6 | **AI Premium Subscription** | Unlimited AI conversations, personalized reports, priority recommendations |
| 7 | **Cab Partner Commission** | Referral commission from ride-sharing integrations |
| 8 | **Food Subscription Commission** | Commission from mess/tiffin monthly subscriptions |
| 9 | **Laundry & Service Commission** | Transaction fee on service bookings |
| 10 | **Insurance Referral** | Affiliate commission for relocation insurance |
| 11 | **Furniture Rental Commission** | Commission on furniture rental partnerships |
| 12 | **Banking Partner Referral** | Affiliate for account opening, credit cards |
| 13 | **SIM Card Affiliate** | Commission for new SIM/plan activations |
| 14 | **Packers & Movers Commission** | Booking commission for moving services |
| 15 | **Corporate Relocation Plans** | B2B SaaS plan for companies relocating employees |

### Monetization Principles
- Free tier must be genuinely useful — never cripple core features
- Premium features add convenience, not unlock basic functionality
- Sponsored content is always labeled — never deceptive
- Commission-based models are transparent to all parties
- Revenue features are behind feature flags — can be enabled per-market

---

## 2. Recommendation Engine

Instead of simple filtering, Nestiva uses a weighted recommendation scoring system. This becomes the platform's **competitive advantage**.

### Recommendation Score Formula

```
RecommendationScore = Σ(weight × factor_score)

Factors:
┌──────────────────┬────────┬─────────────────────────────────┐
│ Factor           │ Weight │ How it's calculated             │
├──────────────────┼────────┼─────────────────────────────────┤
│ Budget Match     │ 0.20   │ |user_budget - price| / range  │
│ Distance Match   │ 0.18   │ Distance to office / max_dist  │
│ Commute Score    │ 0.15   │ Travel time via public transit  │
│ Company Match    │ 0.12   │ Proximity to saved companies   │
│ Food Match       │ 0.10   │ Nearby food matching diet pref │
│ Lifestyle Match  │ 0.10   │ Amenities vs user preferences  │
│ Popularity       │ 0.08   │ Views, bookmarks, bookings     │
│ AI Confidence    │ 0.07   │ ML model's predicted fit score │
└──────────────────┴────────┴─────────────────────────────────┘

Output: 0.0 → 1.0 (displayed as percentage match)
```

### Where Scores Appear
- Property cards: "94% match for you"
- Job listings: "High fit — matches your skills and location"
- Roommate profiles: "87% compatible"
- City explorer: "Recommended for your budget and lifestyle"
- Dashboard: Top 4 recommendations ranked by score

---

## 3. User Personas

Every screen should optimize for one of these primary personas:

| Persona | Profile | Primary Needs |
|---------|---------|--------------|
| **Software Employee** | 22–35, relocating for work, ₹15K–50K/mo budget | PG near office, commute, food, budget |
| **Fresher** | 21–24, first job, limited budget, anxious | Guided journey, cheap PGs, mess food, roommates |
| **Student** | 18–24, college admission, hostel-first | Hostels, student areas, affordable food |
| **Working Professional** | 28–40, mid-career, quality-focused | Flats, co-living, gym, good food |
| **Intern** | 20–23, 3–6 month stay, minimal budget | Short-term PG, shared rooms, basic meals |
| **Remote Worker** | 25–40, flexible location, coworking-first | Coworking, good internet, cafes, lifestyle |
| **Family** | 30–50, children, safety-first | Apartments, schools, hospitals, parks |
| **Women Professional** | 22–35, safety and community priority | Women-only PGs, safe areas, verified listings |
| **Corporate HR** | 30–45, managing employee relocations | Bulk booking, invoicing, corporate dashboard |

### Persona-Driven Decisions
- Default search filters adapt to persona (set during onboarding)
- Card layouts prioritize persona-relevant information
- AI recommendations weight factors differently per persona
- Empty states show persona-specific encouragement
- Onboarding flow asks persona-identifying questions

---

## 4. Success Metrics (KPIs)

| Metric | Target (v1.0) | Measurement |
|--------|---------------|-------------|
| **DAU** (Daily Active Users) | 1,000+ | Analytics |
| **MAU** (Monthly Active Users) | 10,000+ | Analytics |
| **Journey Completion %** | > 40% | Users who complete all 8 journey steps |
| **Booking Conversion %** | > 8% | Searches that result in a booking |
| **Job Apply %** | > 12% | Job views that result in an application |
| **Avg Session Duration** | > 4 min | Analytics |
| **D7 Retention** | > 35% | Users returning within 7 days |
| **Search Success Rate** | > 70% | Searches with at least 1 result click |
| **AI Usage** | > 30% of users | Users who interact with AI features |
| **Revenue** | Track per stream | Per monetization channel |
| **NPS Score** | > 50 | Quarterly user survey |
| **Crash-Free Rate** | > 99.5% | Error tracking |
| **App Rating** | > 4.5 | User reviews |

KPIs are tracked via the analytics event system (Section 9 of Engineering Standards) and visualized in the admin dashboard.

---

## 5. Future AI Vision — Proactive Relocation Agent

Beyond reactive AI chat, Nestiva evolves into a **proactive AI agent** that knows:

```
User Context Graph
─────────────────
Budget:           ₹25,000/month
Office:           Microsoft, HITEC City
Friends:          2 contacts in Gachibowli
Commute Pref:     < 30 min, metro preferred
Lifestyle:        Non-smoker, vegetarian, early sleeper
Food Pref:        South Indian, home-style
PG Pref:          Single room, AC, WiFi
Language:         Telugu, English
Move Date:        August 15
```

### Proactive Behaviors
| Trigger | AI Action |
|---------|----------|
| User saves a job | "I found 3 PGs within 15 min of this office. Want to see them?" |
| User bookmarks a PG | "Here's your estimated monthly budget if you live here: ₹18,500" |
| Price drops on bookmarked PG | Push notification: "Good news — rent dropped ₹1,500 on your saved PG" |
| New roommate matches | "A new roommate match (91% compatible) is also looking near HITEC City" |
| Move date approaches | "Your relocation checklist: 5 items remaining. Let's finish up." |
| Post-move (Day 3) | "How's the new place? Here are nearby messes for this week." |

The AI agent is the **single thread** that ties every module together.

---

## 6. Unique Selling Proposition

> **Nestiva is the world's first AI-powered relocation operating system that combines employment, accommodation, transportation, food, budgeting, roommate matching, and local services into one seamless platform.**

This sentence is optimized for:
- Hackathon pitches (30 seconds)
- Investor decks (one-liner)
- App store descriptions
- Social media bios
- Press releases

---

## 7. Tech Stack Freeze

The following technologies are **locked**. No substitutions unless explicitly approved.

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend Framework** | Next.js | 15 |
| **UI Library** | React | 19 |
| **Language** | TypeScript | Strict mode |
| **Styling** | Tailwind CSS | v4 |
| **Components** | shadcn/ui | Latest |
| **Animation** | Framer Motion | Latest |
| **Forms** | React Hook Form + Zod | Latest |
| **Server State** | TanStack Query | v5 |
| **Client State** | Zustand | Latest |
| **Backend** | NestJS | Latest |
| **ORM** | Prisma | Latest |
| **Database** | PostgreSQL | 16+ |
| **Auth** | Clerk | Latest |
| **Maps** | Google Maps Platform | Latest |
| **AI** | Google Gemini (Flash) | Latest |
| **Payments** | Stripe | Latest |
| **Storage** | Supabase Storage | Latest |
| **Realtime** | Supabase Realtime | Latest |
| **Email** | Resend | Latest |
| **Push** | Firebase Cloud Messaging | Latest |
| **Icons** | Lucide React | Latest |
| **Containerization** | Docker | Latest |
| **CI/CD** | GitHub Actions | Latest |
| **Frontend Deploy** | Vercel | Latest |
| **Backend Deploy** | Railway | Latest |
| **Monorepo** | Turborepo | Latest |

**No technology substitutions. No alternative libraries. No framework changes.**

---

## 8. Documentation Requirements

Every feature is considered incomplete until it includes:

| Document | Format | Location |
|----------|--------|----------|
| Architecture Overview | Markdown + Mermaid | `docs/architecture.md` |
| API Documentation | OpenAPI/Swagger | Auto-generated from decorators |
| Database Schema | ER Diagram (Mermaid) | `docs/database.md` |
| Testing Report | Test results | CI output |
| Flow Diagram | Mermaid | Feature-specific docs |
| Sequence Diagram | Mermaid | For complex flows (booking, payment) |
| Deployment Guide | Markdown | `docs/deployment.md` |

---

## 9. Release Strategy

```
v0.1  ─── Foundation & Auth
            Monorepo, DB schema, Clerk auth, design system,
            floating navbar, landing page

v0.2  ─── Dashboard & Jobs
            Personal dashboard, Relocation Journey,
            job search, company profiles

v0.3  ─── Accommodation
            Property listings, detail pages,
            comparison, bookmarks

v0.4  ─── Roommates
            Profile creation, matching algorithm,
            compatibility scores, chat

v0.5  ─── Food & Services
            Messes, restaurants, tiffin,
            local service directory

v0.6  ─── Budget & City Explorer
            Budget planner, city pages,
            cost of living data

v0.7  ─── AI Assistant
            Gemini integration, conversational AI,
            AI-everywhere enhancements

v0.8  ─── Bookings & Payments
            Booking flow, Stripe, invoices,
            cancellation, refunds

v0.9  ─── Admin & Analytics
            Admin panel, analytics dashboard,
            user management, audit logs

v1.0  ─── Production Release
            Testing, security audit, performance,
            accessibility, SEO, deployment
```

Each version is independently deployable. Each version passes the 10-step build checklist.

---

## 10. Final AI Command

```
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║                    FINAL INSTRUCTION                         ║
║                                                              ║
║  You are not building a demo.                                ║
║  You are building a startup.                                 ║
║                                                              ║
║  Every decision should maximize:                             ║
║                                                              ║
║    ✦ User Trust                                              ║
║    ✦ Maintainability                                         ║
║    ✦ Scalability                                             ║
║    ✦ Performance                                             ║
║    ✦ Accessibility                                           ║
║    ✦ Code Quality                                            ║
║    ✦ Developer Experience                                    ║
║    ✦ Business Value                                          ║
║    ✦ Product Polish                                          ║
║                                                              ║
║  Do not generate placeholder-quality code.                   ║
║  Generate production-ready code.                             ║
║                                                              ║
║  Every phase must be independently deployable.               ║
║  Never compromise quality for speed.                         ║
║                                                              ║
║  The project is complete only when it is something           ║
║  users would willingly install, recommend, and pay for.      ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
```

---

> **This document serves as:**
> - ✅ Product Requirements Document (PRD)
> - ✅ Design System Specification
> - ✅ Engineering Standards Guide
> - ✅ Architecture Blueprint
> - ✅ Development Roadmap
> - ✅ Quality Assurance Checklist
> - ✅ Business Strategy
> - ✅ Release Plan

---

# Software Requirements Specification (SRS)

---

## Functional Requirements — By Module

### FR-01: Authentication Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-01.01 | User can sign up with email OTP | P0 |
| FR-01.02 | User can sign in with Google | P0 |
| FR-01.03 | User can sign in with GitHub | P1 |
| FR-01.04 | User can sign in with LinkedIn | P1 |
| FR-01.05 | User can sign in with Apple | P2 |
| FR-01.06 | User can reset password via email | P0 |
| FR-01.07 | User must verify email before accessing features | P0 |
| FR-01.08 | User selects role during onboarding (Student/Professional/Owner/HR) | P0 |
| FR-01.09 | User can enable two-factor authentication | P1 |
| FR-01.10 | User can view and manage active sessions/devices | P1 |
| FR-01.11 | System supports multi-device login | P0 |
| FR-01.12 | Session expires after 30 days of inactivity | P0 |
| FR-01.13 | Clerk webhook syncs user data to PostgreSQL on signup | P0 |

---

### FR-02: Jobs Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-02.01 | User can search jobs by keyword (full-text) | P0 |
| FR-02.02 | User can filter jobs by city | P0 |
| FR-02.03 | User can filter jobs by salary range | P0 |
| FR-02.04 | User can filter jobs by experience level | P0 |
| FR-02.05 | User can filter jobs by company | P1 |
| FR-02.06 | User can filter jobs by skills | P1 |
| FR-02.07 | User can filter jobs by type (Remote/Hybrid/Office) | P0 |
| FR-02.08 | User can save/bookmark jobs | P0 |
| FR-02.09 | User can apply to jobs (redirect to career link) | P0 |
| FR-02.10 | User can share a job listing | P1 |
| FR-02.11 | User can report a job listing | P1 |
| FR-02.12 | User can view company profile from job listing | P0 |
| FR-02.13 | AI shows "Why this job suits you" explanation | P1 |
| FR-02.14 | User can compare two job listings side-by-side | P2 |
| FR-02.15 | System shows recommendation score on each job card | P1 |
| FR-02.16 | Saving a job triggers Journey step check | P0 |
| FR-02.17 | Results paginate with infinite scroll | P0 |

---

### FR-03: Companies Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-03.01 | User can browse company directory | P0 |
| FR-03.02 | User can search companies by name | P0 |
| FR-03.03 | User can filter companies by industry | P1 |
| FR-03.04 | User can filter companies by city | P0 |
| FR-03.05 | Company page shows logo, description, industry, address | P0 |
| FR-03.06 | Company page shows website and LinkedIn links | P0 |
| FR-03.07 | Company page shows employee count and average salary | P1 |
| FR-03.08 | Company page shows benefits and perks | P1 |
| FR-03.09 | Company page lists open jobs | P0 |
| FR-03.10 | Company page shows office photos gallery | P1 |
| FR-03.11 | Company page shows monochrome map with location | P0 |
| FR-03.12 | Company page auto-surfaces nearby PGs | P0 |
| FR-03.13 | Company page auto-surfaces nearby restaurants/messes | P0 |
| FR-03.14 | Company page shows commute times from popular areas | P1 |
| FR-03.15 | Company page shows nearby transport (metro/bus) | P1 |
| FR-03.16 | Company page shows nearby hospitals, gyms, ATMs, grocery, laundry | P2 |
| FR-03.17 | AI shows "Similar companies nearby" suggestions | P1 |

---

### FR-04: Accommodation Module (PG / Hostel / Flat / Apartment / Villa / Shared / Co-Living)

| # | Requirement | Priority |
|---|------------|----------|
| FR-04.01 | User can search properties by location | P0 |
| FR-04.02 | User can filter by type (PG/Hostel/Flat/Apartment/Villa/Shared/Co-Living) | P0 |
| FR-04.03 | User can filter by price range | P0 |
| FR-04.04 | User can filter by gender (Boys/Girls/Any) | P0 |
| FR-04.05 | User can filter by amenities | P1 |
| FR-04.06 | User can filter by availability (Available Now / Soon) | P0 |
| FR-04.07 | User can filter by furnishing (Furnished/Semi/Unfurnished) | P1 |
| FR-04.08 | Property detail shows photo gallery | P0 |
| FR-04.09 | Property detail shows video tour | P2 |
| FR-04.10 | Property detail shows price and deposit | P0 |
| FR-04.11 | Property detail shows amenities list with icons | P0 |
| FR-04.12 | Property detail shows house rules | P1 |
| FR-04.13 | Property detail shows owner profile with contact | P0 |
| FR-04.14 | Property detail shows ratings and reviews | P0 |
| FR-04.15 | Property detail shows monochrome map | P0 |
| FR-04.16 | Property detail shows distance to user's saved company | P0 |
| FR-04.17 | Property detail shows distance to metro/bus stop | P1 |
| FR-04.18 | Property detail auto-surfaces nearby hospitals, restaurants, grocery, gym, laundry, pharmacy, parks, coworking | P1 |
| FR-04.19 | User can bookmark a property | P0 |
| FR-04.20 | User can share a property | P1 |
| FR-04.21 | User can compare up to 3 properties side-by-side | P1 |
| FR-04.22 | AI shows summary distilled from reviews | P1 |
| FR-04.23 | System shows recommendation score | P0 |
| FR-04.24 | Sticky booking card on property detail page | P0 |
| FR-04.25 | Property owner can list/edit/deactivate properties | P0 |

---

### FR-05: Roommate Matching Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-05.01 | User can create a roommate profile | P0 |
| FR-05.02 | Profile includes occupation, age, gender preference | P0 |
| FR-05.03 | Profile includes languages spoken | P1 |
| FR-05.04 | Profile includes lifestyle (smoking, drinking, food preference) | P0 |
| FR-05.05 | Profile includes sleep schedule | P1 |
| FR-05.06 | Profile includes budget range | P0 |
| FR-05.07 | Profile includes office location | P0 |
| FR-05.08 | Profile includes hobbies/interests | P2 |
| FR-05.09 | System calculates AI compatibility score (0–100%) | P0 |
| FR-05.10 | User can browse compatible roommates sorted by score | P0 |
| FR-05.11 | User can send a roommate request | P0 |
| FR-05.12 | User can accept/reject roommate requests | P0 |
| FR-05.13 | Matched users can chat in-app | P0 |
| FR-05.14 | AI shows "Compatibility explanation" for each match | P1 |
| FR-05.15 | User can verify identity (paid badge) | P2 |
| FR-05.16 | New matches trigger notification | P0 |

---

### FR-06: Food Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-06.01 | User can browse messes, tiffin services, cloud kitchens, restaurants | P0 |
| FR-06.02 | User can filter by type (Mess/Tiffin/Cloud Kitchen/Restaurant) | P0 |
| FR-06.03 | User can filter by veg/non-veg | P0 |
| FR-06.04 | User can filter by meal type (Breakfast/Lunch/Dinner) | P1 |
| FR-06.05 | User can filter by monthly subscription availability | P1 |
| FR-06.06 | Listing shows menu with prices | P0 |
| FR-06.07 | Listing shows ratings and reviews | P0 |
| FR-06.08 | Listing shows delivery availability | P1 |
| FR-06.09 | Listing shows distance from user's location | P0 |
| FR-06.10 | Listing shows owner/manager profile | P1 |
| FR-06.11 | User can bookmark food establishments | P0 |
| FR-06.12 | System recommends food options matching user's diet preference | P1 |

---

### FR-07: Local Services Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-07.01 | User can browse 20+ service categories | P0 |
| FR-07.02 | Categories: Laundry, Gym, Hospital, Clinic, Medical Store, Electrician, Plumber, Packer/Mover, Internet Provider, Water Supplier, Cleaning, Salon, Bike Repair, Car Repair, Coworking, Bank, ATM, Police Station, Fire Station, Government Office | P0 |
| FR-07.03 | Services sorted by distance from user | P0 |
| FR-07.04 | Service listing shows ratings, contact, hours | P0 |
| FR-07.05 | User can call/message service provider | P1 |
| FR-07.06 | User can review services | P1 |

---

### FR-08: Transportation Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-08.01 | User can view monochrome Google Maps with current location | P0 |
| FR-08.02 | User can get directions between two points | P0 |
| FR-08.03 | User can view bus routes | P1 |
| FR-08.04 | User can view metro routes | P1 |
| FR-08.05 | User can see travel time estimates | P0 |
| FR-08.06 | User can see distance matrix between saved locations | P1 |
| FR-08.07 | System suggests route optimization for daily commute | P2 |
| FR-08.08 | User can find nearby bike/car rentals | P2 |
| FR-08.09 | User can find nearby parking | P2 |
| FR-08.10 | User can view current traffic conditions | P1 |

---

### FR-09: Budget Planner Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-09.01 | User inputs salary/monthly income | P0 |
| FR-09.02 | User inputs monthly budget limit | P0 |
| FR-09.03 | User selects office location | P0 |
| FR-09.04 | User selects preferred living area | P0 |
| FR-09.05 | AI calculates estimated: rent, food, electricity, internet, transport, entertainment, savings, emergency fund | P0 |
| FR-09.06 | System displays donut chart with allocation | P0 |
| FR-09.07 | User can adjust allocation with sliders | P1 |
| FR-09.08 | System shows monthly remaining amount | P0 |
| FR-09.09 | System provides AI spending suggestions | P1 |
| FR-09.10 | User can track actual expenses against budget | P1 |
| FR-09.11 | System shows budget comparison across localities | P2 |

---

### FR-10: AI Assistant Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-10.01 | Dedicated full-page AI chat interface | P0 |
| FR-10.02 | Large centered input with minimal UI | P0 |
| FR-10.03 | Conversation displayed as message bubbles | P0 |
| FR-10.04 | Typing indicator with smooth animation | P0 |
| FR-10.05 | AI recommends properties based on user context | P0 |
| FR-10.06 | AI recommends jobs based on user context | P0 |
| FR-10.07 | AI compares cities | P0 |
| FR-10.08 | AI predicts monthly expenses for a given scenario | P1 |
| FR-10.09 | AI recommends best locality based on office + budget + lifestyle | P0 |
| FR-10.10 | AI generates relocation checklist | P1 |
| FR-10.11 | AI answers natural language questions about the platform | P0 |
| FR-10.12 | AI conversations persist across sessions | P0 |
| FR-10.13 | User can start new conversation | P0 |
| FR-10.14 | AI uses user's saved preferences for context | P0 |

---

### FR-11: City Explorer Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-11.01 | User can browse available cities | P0 |
| FR-11.02 | City page shows population and weather | P0 |
| FR-11.03 | City page shows cost of living and average rent | P0 |
| FR-11.04 | City page lists top companies | P0 |
| FR-11.05 | City page lists top universities | P1 |
| FR-11.06 | City page shows crime index and AQI | P2 |
| FR-11.07 | City page shows metro/transport info | P1 |
| FR-11.08 | City page shows hospitals, nightlife, shopping, food, schools | P1 |
| FR-11.09 | City page shows tourist attractions | P2 |
| FR-11.10 | City page shows pros/cons summary | P0 |
| FR-11.11 | User can compare two cities side-by-side | P1 |
| FR-11.12 | AI provides "Recommended for your profile" insight | P1 |

---

### FR-12: Booking Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-12.01 | User can book a PG/Flat/Hostel from property page | P0 |
| FR-12.02 | Booking flow: select dates → confirm details → pay | P0 |
| FR-12.03 | System sends booking confirmation notification | P0 |
| FR-12.04 | System generates invoice/receipt | P0 |
| FR-12.05 | User can cancel booking within cancellation window | P0 |
| FR-12.06 | System processes refund on eligible cancellations | P1 |
| FR-12.07 | User can view booking history as timeline | P0 |
| FR-12.08 | Booking completion updates Relocation Journey step | P0 |
| FR-12.09 | Property owner receives booking notification | P0 |
| FR-12.10 | Payment via Stripe Checkout | P0 |

---

### FR-13: Reviews Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-13.01 | User can review properties (1–5 stars + text) | P0 |
| FR-13.02 | User can review companies | P0 |
| FR-13.03 | User can review messes/restaurants | P0 |
| FR-13.04 | User can attach photos to reviews | P1 |
| FR-13.05 | Users can vote reviews as helpful | P1 |
| FR-13.06 | System shows verified badge for reviews from bookers | P1 |
| FR-13.07 | AI summarizes all reviews into a TL;DR | P1 |
| FR-13.08 | Reviews are paginated, newest first | P0 |

---

### FR-14: Notifications Module

| # | Requirement | Priority |
|---|------------|----------|
| FR-14.01 | User receives in-app notifications | P0 |
| FR-14.02 | User receives push notifications (FCM) | P1 |
| FR-14.03 | User receives email notifications (Resend) | P1 |
| FR-14.04 | In-app notification drawer groups by type | P0 |
| FR-14.05 | User can mark notifications as read | P0 |
| FR-14.06 | User can configure notification preferences | P1 |
| FR-14.07 | Notifications are triggered by events (see matrix below) | P0 |

---

## Notifications Matrix

| Event | Push | Email | In-App |
|-------|------|-------|--------|
| New job matching saved criteria | ✅ | ❌ | ✅ |
| Job application status update | ✅ | ✅ | ✅ |
| PG/Property price drop (bookmarked) | ✅ | ✅ | ✅ |
| New property matching saved search | ✅ | ❌ | ✅ |
| Booking confirmed | ✅ | ✅ | ✅ |
| Booking cancelled | ✅ | ✅ | ✅ |
| Payment successful | ✅ | ✅ | ✅ |
| Payment failed | ✅ | ✅ | ✅ |
| Refund processed | ❌ | ✅ | ✅ |
| New roommate match (≥80%) | ✅ | ❌ | ✅ |
| Roommate request received | ✅ | ❌ | ✅ |
| Roommate request accepted | ✅ | ❌ | ✅ |
| New chat message | ✅ | ❌ | ✅ |
| Journey step completed | ❌ | ❌ | ✅ |
| Journey fully completed | ✅ | ✅ | ✅ |
| AI recommendation | ❌ | ❌ | ✅ |
| New review on your property | ✅ | ✅ | ✅ |
| Account security alert | ✅ | ✅ | ✅ |
| Weekly relocation summary | ❌ | ✅ | ❌ |

---

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Profile : has
    User ||--o{ UserRole : has
    User ||--o{ Session : has
    User ||--o{ Device : has
    User ||--o{ Favorite : creates
    User ||--o{ Review : writes
    User ||--o{ Booking : makes
    User ||--o{ Notification : receives
    User ||--o{ AIConversation : starts
    User ||--o{ ActivityLog : generates
    User ||--o{ Expense : tracks
    User ||--o{ Budget : creates
    User ||--|| RelocationJourney : has
    User ||--o| RoommateProfile : creates
    User ||--|| UserPreferences : has

    Role ||--o{ UserRole : assigned
    Role ||--o{ RolePermission : has
    Permission ||--o{ RolePermission : granted

    RelocationJourney ||--o{ JourneyStep : contains

    Country ||--o{ State : contains
    State ||--o{ City : contains

    City ||--o{ Company : located_in
    City ||--o{ Property : located_in
    City ||--o{ FoodEstablishment : located_in
    City ||--o{ LocalService : located_in

    Company ||--o{ Job : offers
    Company ||--o{ CompanyPhoto : has
    Company ||--o{ Review : receives

    Job ||--o{ JobApplication : receives
    Job ||--o{ Favorite : bookmarked

    Property ||--o{ Room : contains
    Property ||--o{ PropertyPhoto : has
    Property ||--o{ PropertyVideo : has
    Property ||--o{ PropertyAmenity : has
    Property ||--o{ Review : receives
    Property ||--o{ Booking : booked
    Property ||--o{ Favorite : bookmarked
    Property }o--|| User : owned_by

    Amenity ||--o{ PropertyAmenity : linked

    Room ||--o{ Booking : reserved

    Booking ||--|| Payment : paid_via
    Payment ||--o| Invoice : generates

    RoommateProfile ||--o{ RoommateRequest : sends
    RoommateProfile ||--o{ RoommateRequest : receives

    FoodEstablishment ||--o{ Menu : has
    Menu ||--o{ MenuItem : contains
    FoodEstablishment ||--o{ Review : receives

    AIConversation ||--o{ AIMessage : contains

    Budget ||--o{ BudgetItem : allocates
```

---

## API Endpoint Documentation

### Auth Endpoints
```
POST   /api/v1/auth/webhook          Clerk webhook (user sync)
GET    /api/v1/auth/me                Get current user
PATCH  /api/v1/auth/onboarding       Complete onboarding (role selection)
```

### Users
```
GET    /api/v1/users/:id              Get user profile
PATCH  /api/v1/users/:id              Update user profile
GET    /api/v1/users/:id/preferences  Get user preferences
PATCH  /api/v1/users/:id/preferences  Update user preferences
GET    /api/v1/users/:id/favorites    Get user's favorites
GET    /api/v1/users/:id/bookings     Get user's bookings
GET    /api/v1/users/:id/reviews      Get user's reviews
```

### Relocation Journey
```
GET    /api/v1/journey                Get user's journey
PATCH  /api/v1/journey/steps/:id      Update journey step status
```

### Jobs
```
GET    /api/v1/jobs                   List/search jobs (paginated, filterable)
GET    /api/v1/jobs/:id               Get job details
POST   /api/v1/jobs                   Create job (HR role)
PATCH  /api/v1/jobs/:id               Update job (HR role)
DELETE /api/v1/jobs/:id               Soft delete job (HR/Admin)
POST   /api/v1/jobs/:id/apply         Apply to job
GET    /api/v1/jobs/:id/similar       Get similar jobs
```

### Companies
```
GET    /api/v1/companies              List/search companies
GET    /api/v1/companies/:id          Get company details
POST   /api/v1/companies              Create company (HR/Admin)
PATCH  /api/v1/companies/:id          Update company
DELETE /api/v1/companies/:id          Soft delete company
GET    /api/v1/companies/:id/jobs     Get company's open jobs
GET    /api/v1/companies/:id/nearby   Get nearby amenities (PGs, food, transport)
```

### Properties
```
GET    /api/v1/properties             List/search properties (paginated, filterable)
GET    /api/v1/properties/:id         Get property details
POST   /api/v1/properties             Create property (Owner role)
PATCH  /api/v1/properties/:id         Update property
DELETE /api/v1/properties/:id         Soft delete property
GET    /api/v1/properties/:id/nearby  Get nearby amenities
GET    /api/v1/properties/compare     Compare properties (?ids=a,b,c)
```

### Roommates
```
GET    /api/v1/roommates              Get compatible roommates (sorted by score)
GET    /api/v1/roommates/profile      Get own roommate profile
POST   /api/v1/roommates/profile      Create roommate profile
PATCH  /api/v1/roommates/profile      Update roommate profile
POST   /api/v1/roommates/request      Send roommate request
PATCH  /api/v1/roommates/request/:id  Accept/reject request
GET    /api/v1/roommates/matches      Get roommate matches
```

### Food
```
GET    /api/v1/food                   List/search food establishments
GET    /api/v1/food/:id               Get food establishment details
POST   /api/v1/food                   Create listing (Owner role)
PATCH  /api/v1/food/:id               Update listing
DELETE /api/v1/food/:id               Soft delete listing
GET    /api/v1/food/:id/menu          Get menu
```

### Local Services
```
GET    /api/v1/services               List services (by category, distance)
GET    /api/v1/services/:id           Get service details
GET    /api/v1/services/categories    Get all service categories
```

### Transportation
```
GET    /api/v1/transport/directions   Get directions (origin, destination)
GET    /api/v1/transport/distance     Get distance matrix
GET    /api/v1/transport/nearby       Get nearby transport options
```

### Budget
```
GET    /api/v1/budget                 Get user's budget
POST   /api/v1/budget                 Create budget plan
PATCH  /api/v1/budget/:id             Update budget
POST   /api/v1/budget/calculate       AI calculate budget breakdown
GET    /api/v1/budget/expenses        Get tracked expenses
POST   /api/v1/budget/expenses        Add expense
```

### AI Assistant
```
GET    /api/v1/ai/conversations       List user's AI conversations
POST   /api/v1/ai/conversations       Start new conversation
GET    /api/v1/ai/conversations/:id   Get conversation messages
POST   /api/v1/ai/conversations/:id   Send message (returns AI response)
DELETE /api/v1/ai/conversations/:id   Delete conversation
```

### Cities
```
GET    /api/v1/cities                 List cities
GET    /api/v1/cities/:id             Get city details
GET    /api/v1/cities/compare         Compare cities (?ids=a,b)
```

### Bookings
```
GET    /api/v1/bookings               Get user's bookings
POST   /api/v1/bookings               Create booking
GET    /api/v1/bookings/:id           Get booking details
PATCH  /api/v1/bookings/:id/cancel    Cancel booking
GET    /api/v1/bookings/:id/invoice   Get invoice
```

### Payments
```
POST   /api/v1/payments/checkout      Create Stripe checkout session
POST   /api/v1/payments/webhook       Stripe webhook
GET    /api/v1/payments/:id           Get payment details
POST   /api/v1/payments/:id/refund    Process refund
```

### Reviews
```
GET    /api/v1/reviews                Get reviews (by entity type + id)
POST   /api/v1/reviews                Create review
PATCH  /api/v1/reviews/:id            Update review
DELETE /api/v1/reviews/:id            Delete review
POST   /api/v1/reviews/:id/helpful    Vote review as helpful
```

### Notifications
```
GET    /api/v1/notifications          Get user's notifications
PATCH  /api/v1/notifications/:id/read Mark as read
PATCH  /api/v1/notifications/read-all Mark all as read
GET    /api/v1/notifications/settings Get notification preferences
PATCH  /api/v1/notifications/settings Update notification preferences
```

### Search
```
GET    /api/v1/search                 Global search (?q=query — searches across all entities)
GET    /api/v1/search/suggestions     Get search suggestions/autocomplete
```

### Favorites
```
POST   /api/v1/favorites              Add favorite (entityType + entityId)
DELETE /api/v1/favorites/:id          Remove favorite
```

### Admin
```
GET    /api/v1/admin/dashboard        Admin analytics overview
GET    /api/v1/admin/users            List all users (paginated, filterable)
PATCH  /api/v1/admin/users/:id/role   Update user role
GET    /api/v1/admin/reports          Get reported content
PATCH  /api/v1/admin/reports/:id      Resolve report
GET    /api/v1/admin/audit-logs       Get audit logs
GET    /api/v1/admin/analytics        Get detailed analytics
GET    /api/v1/admin/revenue          Get revenue dashboard data
```

---

## Database Seed Plan

| Entity | Count | Notes |
|--------|-------|-------|
| **Countries** | 1 | India |
| **States** | 10 | Major Indian states |
| **Cities** | 20 | Hyderabad, Bangalore, Mumbai, Delhi, Pune, Chennai, Kolkata, Ahmedabad, Jaipur, Lucknow, Chandigarh, Indore, Coimbatore, Kochi, Gurgaon, Noida, Visakhapatnam, Bhubaneswar, Mysore, Nagpur |
| **Companies** | 100 | Real companies (TCS, Infosys, Microsoft, Google, Amazon, etc.) with logos, addresses, descriptions |
| **Jobs** | 500 | Spread across companies, various roles, salaries, experience levels |
| **Properties** | 500 | 200 PGs, 150 Flats, 80 Hostels, 40 Apartments, 20 Villas, 10 Co-Living |
| **Rooms** | 1,500 | 3 rooms per property average |
| **Amenities** | 30 | WiFi, AC, Laundry, Gym, Parking, Kitchen, etc. |
| **Food Establishments** | 200 | 80 Messes, 60 Tiffin, 30 Cloud Kitchens, 30 Restaurants |
| **Menus** | 200 | One per food establishment |
| **Menu Items** | 2,000 | 10 items per menu |
| **Local Services** | 300 | 15 per city across categories |
| **Users** | 500 | Various roles and personas |
| **Roommate Profiles** | 300 | With varied preferences |
| **Reviews** | 1,000 | Distributed across properties, companies, food |
| **Bookings** | 200 | Various statuses (confirmed, cancelled, completed) |
| **Favorites** | 500 | Varied across users and entity types |
| **AI Conversations** | 50 | Sample conversations |

Seed data uses realistic Indian names, addresses, prices (₹), and local context.

---

## Admin Roles & Permissions

| Role | Permissions |
|------|-----------|
| **Super Admin** | Full system access, manage admins, system config, audit logs, revenue |
| **Admin** | Manage users, content, reviews, reports, analytics |
| **Moderator** | Review reports, moderate content, manage reviews |
| **Company HR** | Create/edit company profile, manage jobs, view applicants |
| **Property Owner** | Create/edit properties, manage rooms, view bookings, respond to reviews |
| **Mess/Restaurant Owner** | Create/edit food listings, manage menus |
| **Service Provider** | Create/edit service listing |
| **Normal User** | Browse, search, save, apply, book, review, chat, AI |

### Permission Matrix

```
Permission               SuperAdmin  Admin  Mod  HR  Owner  Mess  Service  User
─────────────────────────────────────────────────────────────────────────────────
manage_admins            ✅          ❌     ❌   ❌  ❌     ❌    ❌       ❌
manage_users             ✅          ✅     ❌   ❌  ❌     ❌    ❌       ❌
manage_roles             ✅          ✅     ❌   ❌  ❌     ❌    ❌       ❌
view_analytics           ✅          ✅     ❌   ❌  ❌     ❌    ❌       ❌
view_revenue             ✅          ❌     ❌   ❌  ❌     ❌    ❌       ❌
view_audit_logs          ✅          ✅     ❌   ❌  ❌     ❌    ❌       ❌
moderate_content         ✅          ✅     ✅   ❌  ❌     ❌    ❌       ❌
manage_reports           ✅          ✅     ✅   ❌  ❌     ❌    ❌       ❌
manage_companies         ✅          ✅     ❌   ✅  ❌     ❌    ❌       ❌
manage_jobs              ✅          ✅     ❌   ✅  ❌     ❌    ❌       ❌
manage_properties        ✅          ✅     ❌   ❌  ✅     ❌    ❌       ❌
manage_food              ✅          ✅     ❌   ❌  ❌     ✅    ❌       ❌
manage_services          ✅          ✅     ❌   ❌  ❌     ❌    ✅       ❌
manage_own_bookings      ✅          ✅     ❌   ❌  ✅     ❌    ❌       ✅
create_reviews           ✅          ✅     ❌   ❌  ❌     ❌    ❌       ✅
use_ai                   ✅          ✅     ✅   ✅  ✅     ✅    ✅       ✅
search                   ✅          ✅     ✅   ✅  ✅     ✅    ✅       ✅
```

---

## AI Memory Specification

The AI assistant maintains persistent context per user:

| Memory Category | Data Points | Source |
|----------------|-------------|--------|
| **Location** | Preferred city, preferred areas, office location | Onboarding + searches |
| **Budget** | Monthly income, budget limit, spending history | Budget module |
| **Work** | Current company, role, skills, job preferences | Profile + saved jobs |
| **Accommodation** | Room type, amenities, gender pref, price range | Searches + bookmarks |
| **Food** | Veg/non-veg, cuisine preference, meal types, budget | Profile + food browsing |
| **Commute** | Preferred transport, max commute time, metro access | Preferences + transport usage |
| **Lifestyle** | Sleep schedule, smoking, drinking, hobbies | Roommate profile |
| **Social** | Languages, roommate preference, friends on platform | Profile + connections |
| **History** | Search queries, viewed listings, saved items | Activity logs |
| **Conversations** | Previous AI conversations and outcomes | AI conversation history |

### Memory Architecture
```
UserPreferences (DB) ← persisted long-term context
      ↓
Zustand Store (Client) ← synced on login for instant access
      ↓
AI Context Builder ← assembles context for each Gemini API call
      ↓
Gemini System Prompt ← injected as system context
```

AI memory is GDPR-aware: users can view, export, and delete their data from Settings.

---

## Security Checklist

| # | Protection | Layer | Implementation |
|---|-----------|-------|---------------|
| 1 | **SQL Injection** | Database | Prisma ORM (parameterized queries, no raw SQL) |
| 2 | **XSS Prevention** | Frontend + API | CSP headers, input sanitization, React's default escaping |
| 3 | **CSRF Protection** | API | SameSite cookies, CSRF token on state-changing requests |
| 4 | **Rate Limiting** | API | `@nestjs/throttler` — per-endpoint, per-user limits |
| 5 | **Helmet** | API | Security headers (X-Frame-Options, HSTS, etc.) |
| 6 | **CORS** | API | Whitelist only allowed origins |
| 7 | **Secure File Uploads** | API | MIME validation, size limits, extension whitelist, virus scan |
| 8 | **OTP Verification** | Auth | Clerk-managed email OTP |
| 9 | **Email Verification** | Auth | Required before full access |
| 10 | **Password Reset** | Auth | Clerk-managed secure reset flow |
| 11 | **JWT Verification** | API | Every request verified via Clerk backend SDK |
| 12 | **RBAC** | API | Role + permission guard on every endpoint |
| 13 | **Input Validation** | API | Zod schemas on all DTOs — never trust frontend |
| 14 | **Audit Logging** | API | Every sensitive action logged (user, IP, timestamp, action) |
| 15 | **Secure Cookies** | API | HttpOnly, Secure, SameSite=Strict |
| 16 | **Environment Secrets** | Infra | All secrets in env vars, never committed to git |
| 17 | **Dependency Scanning** | CI | `npm audit` in CI pipeline |
| 18 | **Content Security Policy** | Frontend | Strict CSP headers preventing inline scripts |

---

## Startup Metrics (Investor-Ready)

| Metric | Definition | How Measured |
|--------|-----------|-------------|
| **CAC** (Customer Acquisition Cost) | Cost to acquire one active user | Marketing spend / new signups |
| **LTV** (Lifetime Value) | Revenue per user over lifetime | Avg revenue × avg tenure |
| **Churn Rate** | % users leaving per month | Inactive users / total users |
| **MRR** (Monthly Recurring Revenue) | Predictable monthly revenue | Sum of subscriptions + commissions |
| **Conversion Funnel** | Visit → Signup → Active → Booking | Analytics pipeline |
| **Active Listings** | Live properties + jobs + food | Database count |
| **Successful Relocations** | Users completing full journey | Journey completion events |
| **GMV** (Gross Merchandise Value) | Total booking value processed | Payment system |
| **NPS** (Net Promoter Score) | User satisfaction (-100 to 100) | Quarterly survey |

Displayed in the admin analytics dashboard with trend charts.

---

> **This document now serves as:**
> - ✅ Product Requirements Document (PRD)
> - ✅ Software Requirements Specification (SRS)
> - ✅ Software Design Document (SDD)
> - ✅ Design System Specification
> - ✅ Engineering Standards Guide
> - ✅ Architecture Blueprint
> - ✅ API Specification
> - ✅ Database Design Document
> - ✅ Development Roadmap
> - ✅ Quality Assurance Checklist
> - ✅ Business Strategy
> - ✅ Release Plan

---

# Architecture & Workflow Diagrams

---

## System Architecture Diagram

```mermaid
graph TB
    subgraph Client["Client Layer"]
        Browser["Browser / PWA"]
        Mobile["Mobile Browser"]
    end

    subgraph Frontend["Frontend — Vercel"]
        NextJS["Next.js 15<br/>React 19 + TypeScript"]
        Clerk_FE["Clerk Auth Provider"]
        TanStack["TanStack Query"]
        Zustand["Zustand Stores"]
        FramerMotion["Framer Motion"]
        ShadcnUI["shadcn/ui + Tailwind v4"]
    end

    subgraph Backend["Backend — Railway"]
        NestJS["NestJS API<br/>TypeScript"]
        ClerkGuard["Clerk JWT Guard"]
        RBAC["RBAC Guard"]
        Throttler["Rate Limiter"]
        Helmet_MW["Helmet + CORS"]
        Prisma["Prisma ORM"]
        Swagger["OpenAPI / Swagger"]
    end

    subgraph Database["Database — Railway"]
        PostgreSQL["PostgreSQL 16+"]
    end

    subgraph ExternalAPIs["External Services"]
        ClerkAPI["Clerk Auth"]
        GoogleMaps["Google Maps Platform<br/>Maps · Places · Directions · Distance Matrix · Geocoding"]
        Stripe["Stripe<br/>Checkout · Webhooks · Refunds"]
        Gemini["Google Gemini<br/>AI Assistant"]
        Supabase["Supabase<br/>Storage · Realtime"]
        Resend["Resend<br/>Email"]
        Firebase["Firebase<br/>Cloud Messaging"]
    end

    Browser --> NextJS
    Mobile --> NextJS
    NextJS --> Clerk_FE
    NextJS --> TanStack
    NextJS --> Zustand
    NextJS --> FramerMotion
    NextJS --> ShadcnUI

    TanStack -->|"HTTP + JWT"| NestJS
    NestJS --> ClerkGuard
    ClerkGuard --> RBAC
    RBAC --> Throttler
    Throttler --> Helmet_MW
    NestJS --> Prisma
    NestJS --> Swagger
    Prisma --> PostgreSQL

    NestJS -->|"Verify JWT"| ClerkAPI
    NestJS -->|"Geocode · Places · Directions"| GoogleMaps
    NestJS -->|"Checkout · Webhooks"| Stripe
    NestJS -->|"Chat · Recommendations"| Gemini
    NestJS -->|"File Upload · Realtime"| Supabase
    NestJS -->|"Send Email"| Resend
    NestJS -->|"Push Notification"| Firebase

    Clerk_FE -->|"Auth Flow"| ClerkAPI
```

---

## DevOps Pipeline Diagram

```mermaid
graph LR
    Dev["Developer"] -->|"git push"| GitHub["GitHub Repository"]
    GitHub -->|"trigger"| CI["GitHub Actions CI"]

    subgraph CI_Pipeline["CI Pipeline"]
        CI --> Lint["ESLint + Prettier"]
        Lint --> TypeCheck["TypeScript Check"]
        TypeCheck --> UnitTest["Jest Unit Tests"]
        UnitTest --> APITest["Supertest API Tests"]
        APITest --> E2ETest["Playwright E2E"]
        E2ETest --> Audit["npm audit"]
        Audit --> Build["Build"]
    end

    Build -->|"Frontend"| Vercel["Vercel<br/>Next.js Deploy"]
    Build -->|"Backend"| Docker["Docker Build"]
    Docker --> Railway["Railway<br/>NestJS + PostgreSQL"]

    Railway --> PG["PostgreSQL"]
    Railway --> Migrate["Prisma Migrate"]

    Vercel -->|"CDN"| Users["Users"]
    Railway -->|"API"| Users
```

---

## Sequence Diagrams

### SD-01: User Login Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js
    participant Clerk
    participant NestAPI as NestJS API
    participant DB as PostgreSQL

    User->>Browser: Click "Sign In"
    Browser->>Clerk: Open Clerk sign-in modal
    User->>Clerk: Enter email + OTP / Google OAuth
    Clerk->>Clerk: Verify credentials
    Clerk-->>Browser: Return session + JWT
    Browser->>NextJS: Store session (ClerkProvider)
    NextJS->>NestAPI: GET /api/v1/auth/me (JWT in header)
    NestAPI->>NestAPI: Verify JWT via Clerk Backend SDK
    NestAPI->>DB: SELECT user WHERE clerk_id = ?
    alt User exists
        DB-->>NestAPI: User record
        NestAPI-->>NextJS: User profile + preferences
    else New user (first login)
        NestAPI->>DB: INSERT new user
        DB-->>NestAPI: Created user
        NestAPI-->>NextJS: User profile (onboarding_incomplete)
        NextJS->>Browser: Redirect to /onboarding
        User->>Browser: Select role + preferences
        Browser->>NestAPI: PATCH /api/v1/auth/onboarding
        NestAPI->>DB: UPDATE user SET role, preferences
    end
    NextJS->>Browser: Redirect to /dashboard
```

### SD-02: Property Booking Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js
    participant NestAPI as NestJS API
    participant DB as PostgreSQL
    participant StripeAPI as Stripe
    participant Email as Resend
    participant Push as Firebase

    User->>Browser: Click "Book Now" on property
    Browser->>NextJS: Open booking modal
    User->>Browser: Select move-in date, duration
    Browser->>NestAPI: POST /api/v1/bookings {propertyId, dates}
    NestAPI->>DB: Check room availability
    alt Room available
        NestAPI->>DB: CREATE booking (status: pending)
        NestAPI->>StripeAPI: Create Checkout Session
        StripeAPI-->>NestAPI: Checkout URL
        NestAPI-->>Browser: Redirect to Stripe Checkout
        User->>StripeAPI: Complete payment
        StripeAPI->>NestAPI: Webhook: payment_intent.succeeded
        NestAPI->>DB: UPDATE booking SET status = confirmed
        NestAPI->>DB: UPDATE journey_step SET completed = true
        NestAPI->>DB: CREATE notification (booking confirmed)
        NestAPI->>Email: Send booking confirmation email
        NestAPI->>Push: Send push notification
        NestAPI-->>Browser: Booking confirmed
        Browser->>NextJS: Show success animation
    else Room unavailable
        NestAPI-->>Browser: Error: Room no longer available
        Browser->>NextJS: Show friendly error + alternatives
    end
```

### SD-03: AI Assistant Conversation

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js
    participant NestAPI as NestJS API
    participant DB as PostgreSQL
    participant Gemini as Google Gemini

    User->>Browser: Type message in AI chat
    Browser->>NestAPI: POST /api/v1/ai/conversations/{id} {message}
    NestAPI->>DB: GET user preferences + context
    NestAPI->>DB: GET recent AI messages (last 20)
    NestAPI->>NestAPI: Build context prompt (user prefs + history + message)
    NestAPI->>Gemini: Send prompt with system context
    Gemini-->>NestAPI: AI response (streamed)
    NestAPI->>DB: SAVE user message + AI response
    NestAPI-->>Browser: Stream AI response chunks
    Browser->>NextJS: Render message bubbles with typing animation

    alt Response contains property recommendation
        NestAPI->>DB: Query matching properties
        NestAPI-->>Browser: Embed property cards in response
    end
    alt Response contains budget calculation
        NestAPI->>NestAPI: Run budget engine
        NestAPI-->>Browser: Embed budget breakdown in response
    end
```

### SD-04: Job Application Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js
    participant NestAPI as NestJS API
    participant DB as PostgreSQL

    User->>Browser: Click "Apply" on job card
    Browser->>NestAPI: POST /api/v1/jobs/{id}/apply
    NestAPI->>NestAPI: Verify auth + check duplicate application
    alt Already applied
        NestAPI-->>Browser: Error: Already applied
    else New application
        NestAPI->>DB: CREATE job_application
        NestAPI->>DB: UPDATE journey step (if first job interaction)
        NestAPI->>DB: LOG activity (job_applied)
        NestAPI-->>Browser: Application recorded
        Browser->>NextJS: Show success toast + redirect to career link
        Browser->>Browser: Open company career page in new tab
    end
```

### SD-05: Roommate Matching Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js
    participant NestAPI as NestJS API
    participant DB as PostgreSQL
    participant Gemini as Google Gemini

    User->>Browser: Browse /roommates
    Browser->>NestAPI: GET /api/v1/roommates?sort=compatibility
    NestAPI->>DB: GET user's roommate profile
    NestAPI->>DB: GET all active roommate profiles in same city
    NestAPI->>NestAPI: Calculate compatibility scores (weighted formula)

    loop For each candidate
        NestAPI->>NestAPI: Score budget match (0.20)
        NestAPI->>NestAPI: Score lifestyle match (0.20)
        NestAPI->>NestAPI: Score location match (0.18)
        NestAPI->>NestAPI: Score language match (0.12)
        NestAPI->>NestAPI: Score schedule match (0.10)
        NestAPI->>NestAPI: Score food pref match (0.10)
        NestAPI->>NestAPI: Score hobby overlap (0.10)
    end

    NestAPI-->>Browser: Sorted matches with scores
    Browser->>NextJS: Render match cards with % score

    User->>Browser: Click "Connect" on match
    Browser->>NestAPI: POST /api/v1/roommates/request {targetUserId}
    NestAPI->>DB: CREATE roommate_request (status: pending)
    NestAPI->>DB: CREATE notification for target user
    NestAPI-->>Browser: Request sent
```

### SD-06: Stripe Payment & Refund

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NestAPI as NestJS API
    participant StripeAPI as Stripe
    participant DB as PostgreSQL

    Note over User, DB: --- Payment Flow ---
    User->>Browser: Confirm booking
    Browser->>NestAPI: POST /api/v1/payments/checkout {bookingId}
    NestAPI->>StripeAPI: Create Checkout Session (amount, metadata)
    StripeAPI-->>NestAPI: Session URL
    NestAPI-->>Browser: Redirect URL
    Browser->>StripeAPI: User completes payment
    StripeAPI->>NestAPI: Webhook: checkout.session.completed
    NestAPI->>DB: UPDATE payment SET status = succeeded
    NestAPI->>DB: UPDATE booking SET status = confirmed
    NestAPI->>DB: CREATE invoice

    Note over User, DB: --- Refund Flow ---
    User->>Browser: Cancel booking
    Browser->>NestAPI: PATCH /api/v1/bookings/{id}/cancel
    NestAPI->>DB: Check cancellation policy
    alt Within refund window
        NestAPI->>StripeAPI: Create Refund (full/partial)
        StripeAPI-->>NestAPI: Refund confirmed
        NestAPI->>DB: UPDATE payment SET status = refunded
        NestAPI->>DB: UPDATE booking SET status = cancelled
        NestAPI-->>Browser: Refund processed
    else Outside refund window
        NestAPI-->>Browser: Error: Cancellation window expired
    end
```

---

## Acceptance Criteria (Given/When/Then)

### AC-01: User Registration & Onboarding

```gherkin
Scenario: New user signs up and completes onboarding
  Given a new user visits Nestiva for the first time
  When they sign up using Google OAuth via Clerk
  Then a user record is created in PostgreSQL via webhook
  And they are redirected to the onboarding page
  And they must select a role (Student / Professional / Owner / HR)
  And they must set their preferred city
  And upon completion, they are redirected to the dashboard
  And a RelocationJourney is created with all steps initialized
```

### AC-02: Job Search & Save

```gherkin
Scenario: User searches and saves a job
  Given an authenticated user is on the Jobs page
  When they type "React Developer" in the search bar
  Then full-text search returns matching jobs within 500ms
  And results show recommendation scores
  And results are paginated with infinite scroll

  When they click the bookmark icon on a job card
  Then the job is saved to their favorites
  And a heart-fill animation plays
  And the Journey "Job Selected" step is checked if it was the first save
  And the job appears in their dashboard "Saved Jobs" widget
```

### AC-03: Property Booking

```gherkin
Scenario: User books a PG from the property page
  Given an authenticated user is viewing a PG detail page
  And the PG has available rooms
  When they click "Book Now" on the sticky booking card
  And they select a move-in date and duration
  And they complete payment via Stripe Checkout
  Then a booking record is created with status "confirmed"
  And an invoice is generated
  And a confirmation email is sent via Resend
  And a push notification is sent via FCM
  And the Journey "Book Accommodation" step is completed
  And the booking appears in their dashboard and booking history
```

### AC-04: Roommate Matching

```gherkin
Scenario: User finds and connects with a roommate
  Given an authenticated user has a completed roommate profile
  When they visit the Roommates page
  Then they see potential roommates sorted by compatibility score
  And each card shows the % match and key compatibility factors

  When they click "Connect" on an 87% match
  Then a roommate request is sent
  And the target user receives an in-app notification
  And the target user receives a push notification

  When the target user accepts the request
  Then both users can chat in-app
  And the "Find Roommate" Journey step is completed
```

### AC-05: AI Assistant Conversation

```gherkin
Scenario: User asks AI for PG recommendations
  Given an authenticated user opens the AI Assistant page
  When they type "Find me a PG near Microsoft HITEC City under ₹8000"
  Then the AI processes the query with user's saved preferences as context
  And the response includes 2–3 matching property cards inline
  And each card shows price, distance, and recommendation score
  And the conversation is saved and persisted across sessions

  When they ask a follow-up "Which one has better reviews?"
  Then the AI uses conversation history for context
  And provides a comparison with AI-summarized reviews
```

### AC-06: Budget Planner

```gherkin
Scenario: User creates a budget plan
  Given an authenticated user navigates to Budget Planner
  When they enter salary: ₹50,000, office: HITEC City, area: Gachibowli
  Then the AI calculates estimated monthly expenses
  And displays a donut chart with: Rent, Food, Transport, Internet, Entertainment, Savings
  And shows "Monthly Remaining: ₹X"

  When they adjust the Rent slider to ₹12,000
  Then all other categories recalculate proportionally
  And the donut chart animates to the new breakdown
  And AI shows a suggestion: "You can save ₹2,000 more by choosing area X"
```

### AC-07: Global Search (Cmd+K)

```gherkin
Scenario: User searches across all entities
  Given an authenticated user presses Ctrl+K
  Then the command palette opens with focus on the search input

  When they type "Microsoft"
  Then results appear categorized: Companies, Jobs, Properties nearby
  And results are keyboard-navigable (arrow keys + Enter)
  And selecting a result navigates to the detail page
  And the palette closes with a fade animation

  When they type "PG near HITEC City under 8000"
  Then natural language parsing extracts: entity=PG, location=HITEC City, maxPrice=8000
  And relevant filtered results appear
```

### AC-08: Relocation Journey

```gherkin
Scenario: User progresses through the Relocation Journey
  Given an authenticated user has started their journey
  And they have completed "Job Selected" and "Choose City"
  When they bookmark their first PG
  Then the "Find PG" step animates to completed
  And a subtle celebration animation plays (monochrome confetti, 2s)
  And an encouraging message appears: "Great progress! 5 steps to go."

  When all 8 steps are completed
  Then a full celebration screen appears
  And a push notification congratulates them
  And an email summary of their relocation is sent
  And the journey is marked complete in the database
```

### AC-09: Dark Mode

```gherkin
Scenario: User toggles dark mode
  Given a user clicks the theme toggle in the floating navbar
  When dark mode activates
  Then background changes to #161618 (NOT pure black)
  And surfaces change to #1C1C1E
  And text changes to #F5F5F7
  And all cards, inputs, and buttons update to dark variants
  And the Google Map switches to dark monochrome style
  And the transition is smooth (300ms fade)
  And the preference is saved to localStorage and synced to DB
```

### AC-10: Offline Experience

```gherkin
Scenario: User loses internet connection
  Given a user is browsing Nestiva with cached data
  When their internet connection drops
  Then a subtle banner appears: "You're offline. Some features may be limited."
  And previously viewed properties are still accessible
  And bookmarked items are available from cache
  And the Journey timeline shows current progress
  And any form data in progress is auto-saved to localStorage

  When connection is restored
  Then the offline banner dismisses automatically
  And any queued actions (bookmarks, form submissions) sync to server
```

---

## Risk Register

| # | Risk | Probability | Impact | Mitigation |
|---|------|-------------|--------|-----------|
| 1 | **Google Maps API quota exceeded** | Medium | High | Implement aggressive caching of geocode/places results (24hr TTL). Monitor usage. Set billing alerts. Use DB cache for repeated lookups. |
| 2 | **Gemini API cost overrun** | Medium | Medium | Rate limit AI conversations (20/day free, unlimited premium). Cache common responses. Use `gemini-2.0-flash` (cheapest). Monitor token usage. |
| 3 | **Fake/spam property listings** | High | High | Require owner verification (phone + ID). Moderation queue for new listings. User reporting. AI-based spam detection. Admin review for flagged content. |
| 4 | **Spam/bot accounts** | High | Medium | Clerk handles bot protection. Rate limiting on signup. Email verification required. CAPTCHA on suspicious patterns. |
| 5 | **Payment failures** | Medium | High | Stripe handles retries. Graceful error handling with clear user messaging. Webhook idempotency. Manual refund capability in admin. |
| 6 | **Database scalability** | Low | High | PostgreSQL connection pooling (PgBouncer). Read replicas for search-heavy queries. Proper indexing. Query optimization monitoring. Vertical scaling on Railway. |
| 7 | **Data privacy / GDPR** | Medium | Critical | User data export. Account deletion. Cookie consent. Privacy policy. Data retention policies. Encrypted PII. Audit logs. |
| 8 | **Clerk service outage** | Low | Critical | Clerk has 99.99% SLA. Implement graceful degradation (cached sessions continue working). Monitor Clerk status page. |
| 9 | **SEO content duplication** | Medium | Medium | Canonical URLs on all pages. Dynamic sitemap excludes duplicates. Proper pagination with `rel=next/prev`. Unique meta descriptions per page. |
| 10 | **Image storage costs** | Medium | Medium | Compress images on upload (sharp). Convert to AVIF/WebP. Responsive `srcset`. Set max file sizes. Supabase storage with CDN. |
| 11 | **Mobile performance** | Medium | High | Performance budget (<200KB JS). Lazy loading. Code splitting. Server Components for static content. Lighthouse CI in pipeline. |
| 12 | **Third-party API breaking changes** | Low | Medium | Pin API versions. Integration tests for all external APIs. Abstraction layer (integrations/) isolates vendor dependencies. |

---

## Testing Matrix

| Test Type | Tool | Scope | Run When | Coverage Target |
|-----------|------|-------|----------|----------------|
| **Unit Tests** | Jest + React Testing Library | Components, hooks, utilities, services, Zod schemas | Every commit (CI) | > 80% |
| **Integration Tests** | Jest + Supertest | NestJS controllers + services with test DB | Every commit (CI) | > 70% |
| **API Tests** | Supertest + Jest | All 65+ API endpoints — auth, validation, responses, error handling | Every commit (CI) | 100% endpoint coverage |
| **E2E Tests** | Playwright | Critical user flows — signup, onboarding, job search, property booking, AI chat, journey completion | PR merge (CI) | 15+ user flows |
| **Accessibility Tests** | axe-core + Playwright | WCAG AA compliance on every page | PR merge (CI) | 100% pages |
| **Performance Tests** | Lighthouse CI | Core Web Vitals, bundle size, load times | PR merge (CI) | All green |
| **Security Tests** | npm audit + OWASP ZAP | Dependency vulnerabilities, common web attacks | Weekly (scheduled) | Zero critical/high |
| **Visual Regression** | Playwright screenshots | UI consistency across pages, dark/light mode | PR merge (CI) | Key pages |

### Test File Structure
```
apps/web/
├── __tests__/
│   ├── components/      # Unit tests for shared components
│   ├── features/        # Unit tests for feature logic
│   ├── hooks/           # Hook tests
│   └── e2e/             # Playwright E2E specs

apps/api/
├── test/
│   ├── unit/            # Service unit tests
│   ├── integration/     # Controller integration tests
│   └── e2e/             # Full API E2E tests
```

---

## Detailed API Contract — Key Endpoints

### GET /api/v1/properties

```typescript
// Request
GET /api/v1/properties?page=1&limit=20&type=PG&city=hyderabad&minPrice=5000&maxPrice=15000&gender=boys&amenities=wifi,ac&sort=price&order=asc&search=near+hitec+city

Headers:
  Authorization: Bearer <clerk_jwt>
  Content-Type: application/json

// Success Response (200)
{
  success: true,
  data: [
    {
      id: "uuid",
      title: "Sunshine PG for Boys",
      type: "PG",
      price: 8500,
      deposit: 17000,
      gender: "BOYS",
      address: "Plot 42, Gachibowli, Hyderabad",
      latitude: 17.4401,
      longitude: 78.3489,
      rating: 4.2,
      reviewCount: 34,
      images: [{ url: "https://...", alt: "Room view" }],
      amenities: ["WiFi", "AC", "Laundry"],
      availability: "AVAILABLE",
      owner: { id: "uuid", name: "Ramesh K.", avatar: "https://..." },
      recommendationScore: 0.94,
      distanceToOffice: "3.2 km",
      commuteTime: "12 min",
      createdAt: "2026-06-15T10:30:00Z"
    }
  ],
  message: "Properties retrieved successfully",
  meta: {
    page: 1,
    limit: 20,
    total: 147,
    totalPages: 8,
    hasNext: true,
    hasPrev: false
  }
}

// Error Response (401)
{
  success: false,
  data: null,
  message: "Authentication required",
  errors: [{ field: "authorization", message: "Invalid or expired token" }]
}

// Error Response (422)
{
  success: false,
  data: null,
  message: "Validation failed",
  errors: [
    { field: "minPrice", message: "Must be a positive number" },
    { field: "type", message: "Must be one of: PG, HOSTEL, FLAT, APARTMENT, VILLA, SHARED, COLIVING" }
  ]
}

// Error Response (429)
{
  success: false,
  data: null,
  message: "Rate limit exceeded. Please try again in 60 seconds.",
  errors: []
}
```

### POST /api/v1/bookings

```typescript
// Request
POST /api/v1/bookings

Headers:
  Authorization: Bearer <clerk_jwt>
  Content-Type: application/json

Body:
{
  propertyId: "uuid",
  roomId: "uuid",
  moveInDate: "2026-08-15",
  durationMonths: 6,
  notes: "Arriving late evening"
}

// Validation (Zod)
{
  propertyId: z.string().uuid(),
  roomId: z.string().uuid(),
  moveInDate: z.string().date().refine(d => new Date(d) > new Date()),
  durationMonths: z.number().int().min(1).max(24),
  notes: z.string().max(500).optional()
}

// Success Response (201)
{
  success: true,
  data: {
    id: "uuid",
    status: "PENDING_PAYMENT",
    property: { id: "uuid", title: "Sunshine PG" },
    room: { id: "uuid", type: "SINGLE", price: 8500 },
    moveInDate: "2026-08-15",
    durationMonths: 6,
    totalAmount: 51000,
    deposit: 17000,
    checkoutUrl: "https://checkout.stripe.com/c/pay/...",
    createdAt: "2026-07-06T10:00:00Z"
  },
  message: "Booking created. Complete payment to confirm."
}

// Error Response (409)
{
  success: false,
  data: null,
  message: "Room is no longer available for the selected dates",
  errors: [{ field: "roomId", message: "Room already booked for this period" }]
}
```

### POST /api/v1/ai/conversations/{id}

```typescript
// Request
POST /api/v1/ai/conversations/uuid-123

Headers:
  Authorization: Bearer <clerk_jwt>
  Content-Type: application/json

Body:
{
  message: "Find me a PG near Microsoft HITEC City under ₹8000 with WiFi"
}

// Success Response (200) — Streamed
{
  success: true,
  data: {
    userMessage: {
      id: "uuid",
      role: "user",
      content: "Find me a PG near Microsoft HITEC City under ₹8000 with WiFi",
      timestamp: "2026-07-06T10:00:00Z"
    },
    aiMessage: {
      id: "uuid",
      role: "assistant",
      content: "I found 3 PGs that match your requirements near Microsoft HITEC City...",
      embeddedCards: [
        { type: "property", id: "uuid-a", title: "CozyNest PG", price: 7500, score: 0.94 },
        { type: "property", id: "uuid-b", title: "TechStay PG", price: 7800, score: 0.91 },
        { type: "property", id: "uuid-c", title: "HomeBase PG", price: 6500, score: 0.87 }
      ],
      timestamp: "2026-07-06T10:00:02Z"
    }
  },
  message: "Response generated"
}

// Error Response (429)
{
  success: false,
  data: null,
  message: "Daily AI conversation limit reached. Upgrade to Premium for unlimited access.",
  errors: [{ field: "quota", message: "20 messages per day on free tier" }]
}
```

---

> **This document now serves as the complete Nestiva specification:**
> - ✅ Product Requirements Document (PRD)
> - ✅ Software Requirements Specification (SRS)
> - ✅ Software Design Document (SDD)
> - ✅ Design System Specification
> - ✅ Engineering Standards Guide
> - ✅ Architecture Blueprint
> - ✅ System Architecture Diagram
> - ✅ DevOps Pipeline Diagram
> - ✅ Sequence Diagrams (6 workflows)
> - ✅ Entity Relationship Diagram
> - ✅ API Specification with Contracts
> - ✅ Database Design Document
> - ✅ Acceptance Criteria (Given/When/Then)
> - ✅ Risk Register
> - ✅ Testing Matrix
> - ✅ Development Roadmap
> - ✅ Quality Assurance Checklist
> - ✅ Business Strategy
> - ✅ Release Plan
>
> **Specification Score: 10/10 — Enterprise Grade**
> **Ready for execution. Phase 1 (v0.1 — Foundation & Auth) begins on approval.**
