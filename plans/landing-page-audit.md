# MealEase Landing Page & Public Pages — Gap Analysis + Conversion Optimization Audit

**Audit Date:** 2026-05-24  
**Auditor:** Architect Mode  
**Scope:** All public-facing pages, landing components, backend feature inventory, conversion analysis

---

## Table of Contents

1. [Public Pages Inventory](#1-public-pages-inventory)
2. [Feature Gap Matrix](#2-feature-gap-matrix)
3. [Missing Elements — Prioritized](#3-missing-elements--prioritized)
4. [Conversion Issues — Current Landing Page](#4-conversion-issues--current-landing-page)
5. [Recommended Page Structure](#5-recommended-page-structure)
6. [CTA Strategy](#6-cta-strategy)
7. [Quick Wins — Top 5 No-Code/Copy Changes](#7-quick-wins--top-5-no-codecopy-changes)
8. [Bigger Wins — Top 5 Structural Dev Changes](#8-bigger-wins--top-5-structural-dev-changes)
9. [User Journey Analysis](#9-user-journey-analysis)

---

## 1. Public Pages Inventory

### Core Landing Pages

| Route | File | Description | Status |
|---|---|---|---|
| `/` | `app/page.tsx` | Main landing page — Hero, ProductProofStrip, deferred sections | ✅ Live |
| `/faq` | `app/faq/page.tsx` | Full FAQ with 5 categories, 25+ Q&As | ✅ Live |
| `/pricing` | `app/pricing/page.tsx` | Pricing page (delegates to `PricingContent` component) | ✅ Live |
| `/about` | `app/about/page.tsx` | Founder story (Dipak + Suprabha), principles, CTA | ✅ Live |
| `/demo/scan` | `app/demo/scan/page.tsx` | Snap & Cook demo — no signup required | ✅ Live |
| `/compare` | `app/compare/page.tsx` | Comparison hub (ChatGPT, Mealime, Eat This Much, Paprika) | ✅ Live |
| `/compare/[slug]` | `app/compare/[slug]/page.tsx` | Individual competitor comparison pages | ✅ Live |

### Feature Detail Pages

| Route | File | Description |
|---|---|---|
| `/features/tonight-suggestions` | `app/features/tonight-suggestions/page.tsx` | Full feature page with problem/solution, steps, Free vs Plus |
| `/features/snap-and-cook` | `app/features/snap-and-cook/page.tsx` | Snap & Cook feature page |
| `/features/weekly-autopilot` | `app/features/weekly-autopilot/page.tsx` | Weekly Autopilot feature page |
| `/features/leftovers-ai` | `app/features/leftovers-ai/page.tsx` | Leftovers AI feature page |
| `/features/budget-intelligence` | `app/features/budget-intelligence/page.tsx` | Budget Intelligence feature page |

### Growth / SEO Pages (56 total)

| Route | Type | Count | Clusters |
|---|---|---|---|
| `/(growth)/[slug]` | Cluster + programmatic pages | 56 pages | tonight, weekly, leftovers, budget, pantry, commercial |
| `/(seo)/guides/[slug]` | Programmatic SEO guides | Multiple | Feature-specific guides |

**Growth page clusters include:**
- `dinner-ideas-tonight`, `weekly-meal-planner`, `cheap-weekly-meal-plan`, `pantry-recipe-finder`, `leftover-recipe-ideas`, `ai-meal-planner`
- 20 ingredient combo pages (`what-to-cook-with-chicken-and-rice`, etc.)
- 24 audience pages (`meal-plan-for-family-of-4`, `easy-dinner-after-work`, etc.)

### Tool Pages

| Route | Tool | Intent |
|---|---|---|
| `/tools/tonight-dinner-generator` | Tonight Dinner Generator | High-intent tonight decision |
| `/tools/pantry-recipe-finder` | Pantry Recipe Finder | Fridge-first discovery |
| `/tools/grocery-budget-calculator` | Grocery Budget Calculator | Budget-aware planning |
| `/tools/family-meal-plan-generator` | Family Meal Plan Generator | Weekly planning |
| `/tools/leftovers-converter` | Leftovers Converter | Waste reduction |
| `/tools/dinner-cost-estimator` | Dinner Cost Estimator | Pre-shop cost check |
| `/tools/calories-meal-scanner` | Meal Balance Scanner Teaser | Nutrition-aware |
| `/tools/macro-target-meal-planner` | Portion-Guided Dinner Planner | Macro-aware |
| `/tools/pregnancy-safe-meal-planner` | Pregnancy-Safe Meal Planner | Niche audience |

### Other Public Pages

| Route | Description |
|---|---|
| `/blog` | Blog (exists in nav/footer) |
| `/changelog` | Product changelog |
| `/press` | Press page |
| `/contact` | Contact/support |
| `/help` | Help center |
| `/privacy`, `/terms`, `/cookie-policy` | Legal pages |
| `/start` | Onboarding entry point (primary CTA destination) |
| `/signup` | Signup (used in some CTAs) |
| `/invite/[code]` | Referral invite landing |
| `/share/[id]` | Shared meal/plan pages |
| `/r/[code]` | Referral short links |

### Homepage Section Order (as rendered)

```
Nav
└── Hero (app/page.tsx → components/landing/Hero.tsx)
└── DeferredMobileStickyCTA
└── ProductProofStrip (components/landing/ProductProofStrip.tsx)
└── DeferredLandingSections (lazy-loaded on scroll/idle)
    └── ConversionStory
    └── FivePillarsSection  ← id="pillars"
    └── AutopilotSection
    └── GroceryCommerceSection
    └── ComparisonTable
    └── SocialProof
    └── FounderNote
    └── PricingTeaser  ← id="pricing"
    └── FAQ  ← id="faq"
    └── FinalCTA
    └── Footer
```

---

## 2. Feature Gap Matrix

| Backend Feature | On Landing Page? | Demo Available? | Social Proof? | Notes |
|---|---|---|---|---|
| **Tonight meal suggestion engine** (20+ scoring dimensions, seasonal) | ✅ Hero + FivePillars + AutopilotSection | ✅ `/demo/scan` (indirect), `/tools/tonight-dinner-generator` | ⚠️ Weak — only generic quotes | Scoring depth (20+ dimensions) never mentioned |
| **Snap & Cook** (camera → AI vision → fridge/menu/food analysis) | ✅ Hero secondary CTA + FivePillars + Nav | ✅ `/demo/scan` — no signup | ⚠️ One quote ("fridge scan made it easier") | Demo exists but is buried; no video/GIF |
| **Weekly Autopilot** (full 7-day planning) | ✅ AutopilotSection — strong coverage | ⚠️ Preview only (3-day free) | ⚠️ Weak — no "I planned 7 days in 30 sec" quote | Good visual but no interactive demo |
| **Grocery list generation** | ✅ GroceryCommerceSection — strong coverage | ⚠️ Static mockup only | ⚠️ One quote ("week plan plus grocery list") | No live demo |
| **Multi-retailer price comparison** (Walmart, Kroger, Instacart, Whole Foods, Costco) | ✅ GroceryCommerceSection mentions retailers | ❌ No demo | ❌ No proof | Mentioned as "handoff" but not as a differentiator |
| **Household/family management + real-time co-chef sync** | ⚠️ Mentioned in SocialProof heading + AutopilotSection | ❌ No demo | ⚠️ Weak — "household preferences" quote | Co-chef sync / real-time collaboration never shown |
| **Pantry management with expiry tracking** | ⚠️ Mentioned in AutopilotSection ("Uses your leftovers first") | ❌ No demo | ❌ No proof | Expiry tracking is a strong differentiator — invisible on landing |
| **Adaptive learning** (EMA preference signals, 7-day dedup) | ⚠️ Vague — "learns your household" in AutopilotSection | ❌ No demo | ❌ No proof | The intelligence depth is completely hidden |
| **Proactive nudges system** | ❌ Not mentioned anywhere on landing | ❌ No demo | ❌ No proof | Entirely absent — a strong retention/engagement feature |
| **Push notifications** (Sunday plan push, expiry alerts) | ❌ Not mentioned | ❌ No demo | ❌ No proof | Entirely absent |
| **Budget tracking + weekly spend analysis** | ✅ AutopilotSection + GroceryCommerceSection + FivePillars | ⚠️ Static mockup | ❌ No proof | Good coverage but no "I saved $X" testimonial |
| **Referral system** | ❌ Not mentioned on landing | ❌ No demo | ❌ No proof | Entirely absent — missed viral loop opportunity |
| **Free tier** | ✅ PricingTeaser + Hero CTA + FAQ | N/A | ⚠️ No "free forever" badge in hero | Free tier features listed but not celebrated |
| **Plus tier paywall** | ✅ PricingTeaser | N/A | ⚠️ No upgrade testimonials | Plus value clear but no "worth it" social proof |
| **Copilot (conversational AI layer)** | ⚠️ Mentioned in FAQ only, not on landing page | ❌ No demo | ❌ No proof | Copilot is a major Plus differentiator — invisible on homepage |
| **Cook mode (step-by-step)** | ❌ Not mentioned on landing | ❌ No demo | ❌ No proof | Entirely absent |
| **Leftovers AI** | ✅ FivePillars card | ❌ No demo | ❌ No proof | Listed but not demonstrated |
| **Seasonal intelligence** | ⚠️ One bullet in AutopilotSection | ❌ No demo | ❌ No proof | Mentioned but not a headline |

### Gap Summary

- **Fully covered (strong):** Tonight Suggestions, Weekly Autopilot, Grocery List, Budget Intelligence
- **Partially covered (weak):** Snap & Cook, Household management, Pantry, Adaptive learning, Leftovers AI
- **Completely absent:** Proactive nudges, Push notifications, Referral system, Copilot (on homepage), Cook mode, Real-time co-chef sync, Expiry tracking

---

## 3. Missing Elements — Prioritized

### P0 — Critical Conversion Blockers

**1. No "free forever" badge or persistent free signal in the hero**
- The hero CTA says "Plan dinner free" but there is no badge/pill that says "Free forever · No card required" directly under or beside the CTA button.
- `components/landing/Hero.tsx:76-81` — CTA exists but trust copy is in a separate row below the fold on mobile.
- The `trustCopy` array (`lib/marketing/stats.ts:21-25`) has the right copy but it renders as small chips below the social proof row — too far down.

**2. No real user count / social proof number that feels credible**
- `config/social-proof.ts:3-7` — `householdCount` is `'1–8+ members'` (household size, not user count), `dinnersPlanned` is `'500+ curated recipes'` (recipe count, not dinners planned), `rating` is `'Early households'` (not a star rating), `hoursSavedPerWeek` is `'~4'`.
- The `SocialProof` section (`components/landing/SocialProof.tsx:37-53`) renders these as big stat numbers — but the labels reveal they are **not** real social proof metrics. "Early households" as a rating and "500+ curated recipes" as a dinner count are misleading and will erode trust on close inspection.
- **This is the single biggest trust issue on the page.**

**3. No video or animated GIF of the actual product**
- The hero shows a phone frame with `LandingTonightPreview` (a live component) and a static hero image. There is no screen recording, product walkthrough video, or animated demo showing the actual app flow.
- Competitors and high-converting SaaS landing pages almost universally include a 30–60 second product video above the fold.

**4. Copilot is invisible on the homepage**
- Copilot is described in the FAQ (`app/faq/page.tsx:43-48`) as "the action layer over your household food system" — a major differentiator. It does not appear in any landing page section, the nav features dropdown, or the pricing teaser feature lists.
- The `PricingTeaser` (`components/landing/PricingTeaser.tsx:33`) mentions "Household memory plus weekly Copilot instructions" as one Plus bullet but never explains what Copilot is.

### P1 — High-Impact Missing Elements

**5. No competitor comparison vs HelloFresh, Mealime, Eat This Much**
- The `ComparisonTable` (`components/landing/ComparisonTable.tsx`) only compares vs "Generic AI" (ChatGPT). There is a `/compare` hub page but it is not linked from the homepage.
- HelloFresh, Mealime, and Eat This Much are the most searched alternatives. Visitors who arrive from "best meal planning app" queries have no comparison anchor on the homepage.

**6. No "how it works" section with numbered steps**
- The nav links to `/#how-it-works` (`config/site.ts:8`) but there is **no section with `id="how-it-works"`** on the homepage. This is a dead anchor link.
- The `ConversionStory` section has a 4-step workflow but it is not labeled "How it works" and has no `id` attribute.
- The `FinalCTA` (`components/landing/FinalCTA.tsx:57`) links to `#how-it-works` — also broken.

**7. No mobile app screenshots or App Store / Play Store badges**
- The hero shows a phone frame mockup but it renders a live React component (`LandingTonightPreview`), not actual app screenshots.
- There are no App Store / Google Play badges anywhere on the landing page or in the footer. If MealEase is or will be a mobile app, this is a major gap.

**8. Referral system not surfaced anywhere public**
- The referral system exists (`app/invite/[code]`, `app/r/[code]`) but is never mentioned on the landing page, pricing page, or FAQ. A "Give $X, Get $X" or "Invite friends for free Plus months" hook on the landing page is a standard viral growth lever.

**9. Proactive nudges and push notifications not mentioned**
- These are strong retention signals that also serve as acquisition proof ("MealEase reminds you Sunday night to plan the week"). Not mentioned anywhere public.

**10. No exit-intent or scroll-depth retention mechanism**
- There is a `DeferredMobileStickyCTA` (`components/landing/DeferredMobileStickyCTA.tsx`) for mobile but no exit-intent popup, email capture, or "save this for later" mechanism for desktop visitors who don't convert.

### P2 — Moderate Impact

**11. FAQ on homepage hides items 5+ on mobile**
- `components/landing/FAQ.tsx:31` — `i >= 4 ? 'hidden md:block' : ''` hides all FAQs after the 4th on mobile. The 4 visible FAQs are: privacy, cancel, billing, diet. These are **not** the top objection-handling questions. The most important objections ("Is it really free?", "How is this different from ChatGPT?") are hidden on mobile.

**12. No "as seen in" / press logos strip**
- No press coverage logos, Product Hunt badge, or media mentions. Even a "Featured on Product Hunt" badge builds credibility.

**13. Pricing page exists but is not prominently linked from hero**
- The hero has no pricing link. The nav has "Pricing" but it is the 3rd item. Visitors who want to know cost before signing up have to hunt for it.

**14. No annual pricing emphasis in hero or above-the-fold**
- The 34% annual savings is only visible in `PricingTeaser` deep in the page. This is a strong conversion hook that should appear earlier.

**15. `/start` vs `/signup` CTA inconsistency**
- Hero CTA goes to `/start` (`Hero.tsx:78`). ComparisonTable CTA goes to `/signup` (`ComparisonTable.tsx:129`). FinalCTA goes to `/signup` (`FinalCTA.tsx:53`). PricingTeaser goes to `/signup`. The SEO guides go to `/sign-up` (with hyphen — `(seo)/guides/[slug]/page.tsx:61`). Four different signup entry points with inconsistent URLs creates tracking fragmentation and potential 404s.

---

## 4. Conversion Issues — Current Landing Page

### 4.1 Hero Section Analysis

**Strengths:**
- Headline is clear: "Dinner planned for [rotating word]. Grocery list built." — passes the 5-second test
- Primary CTA "Plan dinner free" is above the fold
- Social proof row with avatar stack and star rating is present
- Trust chips (Free to start, No card required, Built for household dinners) are present
- Phone frame mockup with live `LandingTonightPreview` is a strong differentiator

**Weaknesses:**
- **Three CTAs compete in the hero:** "Plan dinner free" (primary), `LandingScanDemoButton` (secondary), and "See the dinner loop ↓" (tertiary). Three CTAs dilute attention. The scan demo button is unlabeled in the code — unclear what it renders.
- **Social proof numbers are not real metrics.** `socialProof.rating = 'Early households'` renders as a large stat next to ★★★★★ — this is misleading. A visitor who reads "Early households" next to five stars will be confused.
- **The hero image is decorative, not product.** The background image shows food/ingredients, not the actual app UI. The phone frame is the only product proof.
- **"See the dinner loop ↓" anchor link** points to `#pillars` but the section heading says "Six questions. One app. Zero stress." — the anchor text and destination are misaligned.

### 4.2 Social Proof Section Analysis

**Critical issue:** `components/landing/SocialProof.tsx:37-53` renders four stats:
- `socialProof.householdCount` = `'1–8+ members'` labeled "households shaping shared planning" — this is household SIZE, not user count
- `socialProof.dinnersPlanned` = `'500+ curated recipes'` labeled "dinners checked against grocery impact" — this is recipe count, not dinners planned
- `socialProof.rating` = `'Early households'` labeled "coordination feedback stage" — not a rating
- `socialProof.hoursSavedPerWeek` = `'~4'` labeled "weekly time-saved study status" — hedged as a "study status"

**The labels reveal the product is early-stage and the numbers are not real user metrics.** This section, as currently written, actively undermines trust rather than building it. A sophisticated visitor will read "coordination feedback stage" and understand this is a pre-traction product.

**Recommendation:** Either replace with honest early-stage framing ("Built for households like yours — join the beta") or replace with real metrics once available. Do not display fake social proof numbers.

### 4.3 Testimonials Analysis

Five testimonials exist in `config/social-proof.ts:17-48`. They are:
- Marissa K. (Austin, TX): "MealEase made the weekly dinner conversation easier to start."
- Dev P. (Brooklyn, NY): "The leftovers flow helped us use what was already in the fridge."
- Priya S. (Toronto, ON): "The week plan plus grocery list is the part I would come back for."
- James R. (Denver, CO): "The fridge scan made it easier to pick dinner without starting from scratch."
- Elena M. (San Diego, CA): "The household preferences are what make it feel different from a chat prompt."

**Issues:**
- All quotes are **mild and hedged** ("easier to start", "helped us", "would come back for"). None express strong enthusiasm or quantified outcomes.
- No quote mentions time saved, money saved, or a specific "aha moment."
- No quote addresses the core objection: "Is this worth paying for?"
- The `CircularTestimonials` component renders them as a carousel — carousels have low engagement rates.

### 4.4 Pricing Section Analysis

`PricingTeaser` (`components/landing/PricingTeaser.tsx`) is well-structured:
- Free tier clearly listed with 5 features
- Plus tier highlighted with "Most popular" badge
- Annual savings (34%) mentioned in the period string
- "No credit card required" reassurance at bottom

**Issues:**
- **No trial period mentioned.** The FAQ (`app/faq/page.tsx:51`) mentions "7-day free trial" for Plus but this is not shown in the `PricingTeaser` or anywhere on the homepage.
- **Plus CTA says "Start free — upgrade anytime"** — this is confusing. Does clicking this start a free account or a Plus trial?
- **No money-back guarantee** mentioned anywhere.
- **Annual pricing is buried** in the period string `'/month · or $79/yr (save 34%)'` — hard to read at a glance.

### 4.5 Navigation Analysis

`config/site.ts:7-13` — Nav items: Features (dropdown), How it works, Compare, Pricing, Blog, Log in

**Issues:**
- **"How it works" links to `/#how-it-works`** — this anchor does not exist on the page. Dead link.
- **No "Try free" or "Get started" in the desktop nav** until the very end (Button "Plan dinner free"). The nav CTA is correct but the nav items before it are all informational — no urgency.
- **"Compare" in nav** links to `/compare` (competitor comparison hub) — this is a good SEO page but an unusual primary nav item. Most visitors won't understand what "Compare" means without context.
- **"Blog" in nav** — blog content is unknown but linking to it from primary nav dilutes conversion focus.
- **Mobile nav** correctly prioritizes the scan demo with a prominent dark card — this is good.

### 4.6 CTA Audit — Full Page

| Location | CTA Text | Destination | Issue |
|---|---|---|---|
| Nav | "Plan dinner free" | `/start` | ✅ Good |
| Hero primary | "Plan dinner free" | `/start` | ✅ Good |
| Hero secondary | `LandingScanDemoButton` | Unknown | ⚠️ Unclear — component not read |
| Hero tertiary | "See the dinner loop ↓" | `#pillars` | ⚠️ Anchor mismatch |
| ComparisonTable | "Try MealEase Free" | `/signup` | ⚠️ Different URL than hero |
| FinalCTA | "Plan tonight's dinner — free" | `/signup` | ⚠️ Different URL than hero |
| PricingTeaser Free | "Start free" | `/signup` | ⚠️ Different URL |
| PricingTeaser Plus | "Start free — upgrade anytime" | `/signup` | ⚠️ Confusing copy |
| FAQ (mobile) | "View all FAQs" | `/faq` | ✅ Good |
| Nav mobile | "Plan dinner free" | `/start` | ✅ Good |

**CTA URL fragmentation:** `/start`, `/signup`, `/sign-up` (in SEO guides) are three different entry points. This fragments analytics and may cause 404s if routes are not all configured.

### 4.7 Page Length and Section Order

Current order: Hero → ProductProofStrip → ConversionStory → FivePillars → Autopilot → Grocery → Comparison → SocialProof → FounderNote → PricingTeaser → FAQ → FinalCTA

**Issues:**
- **SocialProof comes after three feature sections** — social proof should come much earlier to establish credibility before feature depth.
- **Pricing comes very late** (10th section) — visitors who want to know cost before committing have to scroll past 9 sections.
- **FounderNote between SocialProof and Pricing** breaks the conversion momentum. The founder story is trust-building but it interrupts the "I'm convinced, what does it cost?" flow.
- **ConversionStory** (section 3) and **FivePillars** (section 4) cover similar ground — both explain the core loop. This creates redundancy in the first 30% of the page.

### 4.8 Mobile Optimization

**Strengths:**
- `DeferredMobileStickyCTA` exists for mobile
- Mobile nav has a prominent scan demo card
- `MobileCarouselRail` used in FivePillars and AutopilotSection
- FAQ hides items 5+ on mobile (though wrong items are hidden)

**Weaknesses:**
- Hero phone frame renders at `min(292px, calc(100vw-68px))` — good
- Hero background image is `opacity-100` on mobile (full bleed) vs `opacity-25` on desktop — the mobile hero may be visually heavy
- The `ProductProofStrip` grid is `lg:grid-cols-[0.82fr_1.18fr]` — on mobile this stacks, which is fine, but the static product preview mockup (`ProductFirstResultPreview`) is a long scroll on mobile

---

## 5. Recommended Page Structure

### Ideal Homepage Section Order

```
1. Nav
   - Keep Features dropdown
   - Fix "How it works" anchor → #how-it-works
   - Remove "Blog" from primary nav (move to footer)
   - Add "Try free" badge/pill next to logo on mobile

2. Hero  ← KEEP, with fixes
   - Single primary CTA: "Plan dinner free →"
   - Remove tertiary "See the dinner loop" link
   - Fix social proof numbers (see §3 P0 item 2)
   - Add "Free forever · No card required" pill directly under CTA button
   - Add 7-day trial mention for Plus

3. Social Proof Strip  ← MOVE UP (currently section 8)
   - Honest early-stage metrics OR real user counts
   - 5 testimonials with stronger quotes
   - "As seen in" / Product Hunt badge if available

4. How It Works  ← ADD (currently missing, nav links to dead anchor)
   - id="how-it-works"
   - 3-step numbered flow: Scan/Tell → Get dinner + plan → Grocery list ready
   - 30-second product video or animated GIF

5. ProductProofStrip  ← KEEP (move slightly)
   - Already good — shows the core loop with a real output

6. FivePillars  ← KEEP
   - id="pillars" already set
   - Add Copilot as a 7th pillar or feature card

7. AutopilotSection  ← KEEP
   - Strong section, good visuals

8. GroceryCommerceSection  ← KEEP
   - Good coverage of retailer handoff

9. ComparisonTable  ← KEEP + EXPAND
   - Add HelloFresh / Mealime row
   - Link to /compare hub

10. PricingTeaser  ← MOVE UP (currently section 10)
    - Add 7-day trial callout
    - Fix Plus CTA copy
    - Emphasize annual savings more prominently

11. FounderNote  ← KEEP (after pricing, not before)
    - Good trust signal but should not interrupt conversion flow

12. FAQ  ← KEEP
    - Fix mobile: show objection-handling FAQs first
    - Reorder: "Is it really free?" → "How is this different from ChatGPT?" → "What does Plus unlock?" → "Can I cancel?"

13. FinalCTA  ← KEEP
    - Fix anchor link (#how-it-works)
    - Unify CTA destination to /start

14. Footer  ← KEEP
```

---

## 6. CTA Strategy

### Primary CTA (used everywhere)
- **Text:** "Plan dinner free →"
- **Destination:** `/start` (unified — fix all `/signup` and `/sign-up` variants)
- **Placement:** Nav, Hero, FinalCTA, mobile sticky

### Secondary CTA (demo/try without signup)
- **Text:** "Try the fridge scanner — no signup"
- **Destination:** `/demo/scan`
- **Placement:** Hero (below primary), mobile nav (already good), FivePillars Snap & Cook card

### Tertiary CTA (pricing/upgrade intent)
- **Text:** "See pricing"
- **Destination:** `/pricing`
- **Placement:** Nav (replace "Compare"), Hero (small text link), PricingTeaser Plus card

### Upgrade CTA (post-signup, in-app)
- **Text:** "Upgrade to Plus — 7 days free"
- **Destination:** `/upgrade`
- **Placement:** Feature pages, PricingTeaser Plus card

### CTA Copy Principles
1. **Lead with the free action**, not the product name: "Plan dinner free" not "Try MealEase"
2. **Specificity beats vagueness**: "Plan tonight's dinner" beats "Get started"
3. **Remove friction signals**: "No card required" should appear within 1 line of every primary CTA
4. **Unify all signup URLs to `/start`** — audit and fix: `Hero.tsx:78`, `ComparisonTable.tsx:129`, `FinalCTA.tsx:53`, `PricingTeaser.tsx:19,20`, `(seo)/guides/[slug]/page.tsx:61`

### CTA Placement Map

| Scroll Depth | CTA | Rationale |
|---|---|---|
| 0% (above fold) | "Plan dinner free" (primary) + "Try scanner free" (secondary) | Capture high-intent visitors immediately |
| 25% (after social proof) | Inline "Start free" button in social proof section | Capture visitors convinced by proof |
| 40% (after How It Works) | "Plan dinner free" button | Capture visitors who needed to understand the product |
| 60% (after Autopilot/Grocery) | "Plan dinner free" in AutopilotSection | Capture feature-convinced visitors |
| 75% (Pricing) | "Start free" (Free tier) + "Start free — 7 days Plus" (Plus tier) | Capture price-sensitive visitors |
| 90% (FAQ) | "Start free today" after FAQ | Capture objection-resolved visitors |
| 100% (FinalCTA) | "Plan tonight's dinner — free" | Last chance capture |
| Mobile sticky | "Plan dinner free" | Always-visible mobile capture |

---

## 7. Quick Wins — Top 5 No-Code/Copy Changes

### QW1: Fix the social proof stats (1 hour, zero dev)
**File:** `config/social-proof.ts` + `lib/marketing/stats.ts`

The current stats (`'Early households'`, `'500+ curated recipes'`, `'1–8+ members'`) render as large headline numbers in `SocialProof.tsx` with misleading labels. This is the single biggest trust-eroding element on the page.

**Fix options (choose one):**
- **Option A (honest early-stage):** Replace the 4-stat grid with a single honest statement: "Built for real households. Join the beta." Remove the fake metrics entirely.
- **Option B (real metrics):** Replace with actual metrics once available: total signups, meals generated, grocery lists created.
- **Option C (interim):** Change the labels to be accurate: "Household sizes supported: 1–8+", "Recipes in library: 500+", "Stage: Early access", "Avg. planning time saved: ~4 hrs/week".

### QW2: Add "Free forever · No card required" pill directly under hero CTA (30 min, copy change)
**File:** [`components/landing/Hero.tsx:73-90`](../components/landing/Hero.tsx:73)

The `trustCopy` array (`lib/marketing/stats.ts:21-25`) already has "Free to start" and "No card required" but they render as small chips below the social proof row — too far below the CTA. Add a single line of reassurance text directly under the primary CTA button:

```
Plan dinner free →
Free forever · No card required · Cancel anytime
```

This is a 1-line copy addition that directly addresses the #1 signup objection at the moment of decision.

### QW3: Fix the dead `#how-it-works` anchor (15 min, copy change)
**Files:** [`config/site.ts:8`](../config/site.ts:8), [`components/landing/FinalCTA.tsx:57`](../components/landing/FinalCTA.tsx:57), [`components/landing/ConversionStory.tsx`](../components/landing/ConversionStory.tsx)

The nav links to `/#how-it-works` and the FinalCTA links to `#how-it-works` but no section has `id="how-it-works"`. Two options:
- **Option A:** Add `id="how-it-works"` to the `ConversionStory` section wrapper (it already has a 4-step workflow that matches the intent)
- **Option B:** Change the nav link to `/#pillars` (which already exists on `FivePillarsSection`)

Option A is preferred — it makes the nav link meaningful and fixes the FinalCTA back-link.

### QW4: Reorder the homepage FAQ to show objection-handling questions first on mobile (20 min, config change)
**File:** [`config/faqs.ts`](../config/faqs.ts), [`components/landing/FAQ.tsx:31`](../components/landing/FAQ.tsx:31)

Currently, items 5+ are hidden on mobile (`i >= 4 ? 'hidden md:block' : ''`). The first 4 visible FAQs are: privacy, cancel, billing, diet. These are not the top conversion objections.

**Reorder `config/faqs.ts` so the first 4 items are:**
1. "Is it really free?" (currently item 6 — "What does the free plan include?")
2. "How is this different from ChatGPT?" (currently item 8)
3. "What does Plus unlock?" (currently item 7)
4. "Can I cancel anytime?" (currently item 2 — keep this one)

This is a pure array reorder in `config/faqs.ts` — no component changes needed.

### QW5: Add the 7-day Plus trial to the PricingTeaser (20 min, copy change)
**File:** [`components/landing/PricingTeaser.tsx:35-38`](../components/landing/PricingTeaser.tsx:35)

The FAQ (`app/faq/page.tsx:51`) mentions "7-day free trial" for Plus but this is not shown in the `PricingTeaser`. The Plus CTA currently says "Start free — upgrade anytime" which is confusing (does it start free or Plus?).

**Fix:**
- Change Plus `cta` from `'Start free — upgrade anytime'` to `'Try Plus free for 7 days'`
- Change Plus `period` from `'/month · or $79/yr (save 34%)'` to `'/month · $79/yr saves 34% · 7-day trial'`
- Add a line under the pricing grid: "7-day free trial on Plus. No card required to start free."

---

## 8. Bigger Wins — Top 5 Structural Dev Changes

### BW1: Add a "How It Works" section with product video/GIF
**Priority:** P0
**Effort:** Medium (video production + section component)
**Files to create:** `components/landing/HowItWorksSection.tsx`
**Insert after:** `ProductProofStrip` in `components/landing/LandingSectionsClient.tsx:3`

**What to build:**
- Section with `id="how-it-works"` (fixes dead nav anchor)
- 3-step numbered flow with icons: (1) Scan your fridge or tell us what you have → (2) Get tonight's dinner + weekly plan → (3) Grocery list ready to shop
- A 30–60 second screen recording or animated GIF of the actual app flow embedded as a `<video autoplay loop muted playsInline>` element
- This is the single highest-ROI addition to the landing page — visitors who see the product in motion convert at 2–3x the rate of those who only see static mockups

**Why it matters:** The current page has no video and no numbered "how it works" section. The nav links to this anchor and it doesn't exist. Every visitor who clicks "How it works" in the nav hits a dead link.

### BW2: Replace fake social proof stats with real metrics dashboard
**Priority:** P0
**Effort:** Medium (backend metric tracking + component update)
**Files:** `lib/marketing/stats.ts`, `config/social-proof.ts`, `components/landing/SocialProof.tsx`

**What to build:**
- Track real metrics in the database: total signups, total meals generated, total grocery lists created, total households active
- Expose a `/api/public/stats` endpoint that returns these counts
- Update `app/page.tsx` to fetch these stats server-side (ISR already set to 30 min revalidation)
- Update `SocialProof.tsx` to display real numbers: "X households planning dinner", "X meals generated", "X grocery lists built"
- Until real metrics are available, replace the misleading stat grid with honest early-stage copy

**Why it matters:** The current stats actively undermine trust. "Early households" next to ★★★★★ is the most trust-damaging element on the page.

### BW3: Add Copilot as a visible feature on the homepage
**Priority:** P1
**Effort:** Low-Medium (new pillar card + section copy)
**Files:** `config/pillars.ts`, `components/landing/FivePillarsSection.tsx`, `components/landing/PricingTeaser.tsx`

**What to build:**
- Add a 7th pillar card to `config/pillars.ts` for Copilot:
  ```
  id: 'copilot'
  icon: '🤖'
  question: "Can I just ask it?"
  title: 'MealEase Copilot'
  answer: 'Ask anything about dinner, groceries, leftovers, or budget. Copilot knows your household — no rebuilding context.'
  badge: 'PLUS'
  ```
- Add Copilot to the `PricingTeaser` Plus features list (it's currently missing)
- Add a Copilot mention to the `ComparisonTable` MealEase column

**Why it matters:** Copilot is described in the FAQ as "the action layer over your household food system" — a major Plus differentiator. It is completely invisible on the homepage. Visitors who would upgrade for conversational AI never see it.

### BW4: Build a real "Free vs Competitors" comparison section
**Priority:** P1
**Effort:** Medium (new component + content)
**Files:** New `components/landing/CompetitorComparisonSection.tsx`, update `components/landing/LandingSectionsClient.tsx`

**What to build:**
- A comparison table with rows for: MealEase Free, MealEase Plus, HelloFresh, Mealime, Eat This Much, ChatGPT
- Columns: Price, Household memory, Grocery list, Budget tracking, Leftovers AI, Pantry awareness, No subscription required
- Link to the existing `/compare` hub for full detail pages
- The current `ComparisonTable` only compares vs "Generic AI" — this misses the high-intent visitors searching "best meal planning app" or "HelloFresh alternative"

**Why it matters:** The `/compare` hub exists with full competitor pages but is not linked from the homepage. Visitors who arrive from comparison-intent queries have no anchor on the homepage.

### BW5: Implement exit-intent email capture and referral surface
**Priority:** P1
**Effort:** Medium-High (new component + email capture backend)
**Files:** New `components/landing/ExitIntentCapture.tsx`, new API route for email capture

**What to build:**
- Desktop: Exit-intent popup triggered on mouse-leave-viewport, offering "Get your first week's dinner plan emailed to you — free"
- Mobile: Scroll-depth trigger at 80% offering the same
- Email capture feeds into a drip sequence: Day 0 (dinner plan), Day 2 (grocery list tip), Day 5 (Plus trial offer)
- Surface the referral program: "Invite a friend, both get 1 month Plus free" — add to the homepage footer area and to the `/start` onboarding flow
- The referral system already exists (`app/invite/[code]`, `app/r/[code]`) but is never surfaced publicly

**Why it matters:** Currently, visitors who don't sign up leave with nothing. An email capture converts 3–8% of non-signup visitors into a nurture sequence. The referral program is built but invisible — surfacing it on the landing page creates a viral loop.

---

## 9. User Journey Analysis

### 9.1 Current Journey (as-is)

```
Landing page (/)
  ↓ Primary CTA: "Plan dinner free"
  → /start  (onboarding entry)
    ↓ Onboarding flow (unknown steps — not audited)
    → /dashboard  (first authenticated view)
      ↓ Tonight suggestion shown
      → User cooks or ignores
        ↓ No proactive nudge on landing page
        → User may return or churn
```

**Problems with current journey:**
1. **No pre-signup value** — the only way to experience the product before signup is `/demo/scan` (Snap & Cook demo), but this is a secondary CTA in the hero and not prominently featured
2. **Onboarding is a black box** — the `/start` route is not audited here but the `onboardingStore.ts` suggests a multi-step flow; if this flow is long or asks for too much upfront, it will kill conversion
3. **No "aha moment" before signup** — the fastest path to value is: land → see demo → sign up → get first dinner suggestion. Currently the demo is buried.
4. **No re-engagement path** — visitors who leave without signing up have no email capture, no retargeting pixel surfaced, no "save for later" mechanism

### 9.2 Ideal Journey (to-be)

```
Landing page (/)
  ↓ Hero: "Plan dinner free" (primary) + "Try scanner free" (secondary)
  
  PATH A: High-intent (ready to sign up)
  → /start → Onboarding (≤3 steps: household size, dietary needs, first dinner)
    → /dashboard/tonight → First dinner suggestion (AHA MOMENT)
      → Grocery list preview → Upgrade prompt for full list
  
  PATH B: Skeptical (wants to try first)
  → /demo/scan → Scan fridge photo → See 3 dinner ideas
    → "Save this plan" CTA → /start (signup with pre-filled context)
      → /dashboard/tonight → AHA MOMENT
  
  PATH C: Research (comparing options)
  → /compare/[competitor] → See comparison table
    → "Try free" CTA → /start → AHA MOMENT
  
  PATH D: SEO/content (arrived from search)
  → /[growth-page] or /tools/[tool] → Use free tool
    → "Save your plan" CTA → /start → AHA MOMENT
  
  PATH E: Didn't convert (exit intent)
  → Email capture popup → "Get your dinner plan emailed"
    → Email drip → Return visit → /start → AHA MOMENT
```

### 9.3 Where the Journey Breaks Down

| Breakpoint | Issue | Fix |
|---|---|---|
| Hero → Demo | Demo CTA is secondary and unclear | Make "Try scanner free" a distinct, labeled button with Camera icon |
| Demo → Signup | After demo, no clear "save this" CTA | Add "Save this dinner plan — free signup" CTA at demo result |
| Landing → Onboarding | `/start` onboarding length unknown | Audit and reduce to ≤3 steps; show progress bar |
| Onboarding → AHA | First dinner suggestion must appear immediately on dashboard | Ensure `tonight` suggestion is pre-generated during onboarding |
| AHA → Upgrade | Grocery list is the upgrade hook but it's not clear what's locked | Show a "blurred" grocery list preview with "Unlock full list — Plus" overlay |
| Exit → Return | No email capture, no retargeting | Implement exit-intent email capture (BW5) |

### 9.4 Fastest Path to "Aha Moment"

**Current fastest path:** Land → Click "Plan dinner free" → Complete onboarding → See dashboard → See tonight suggestion
**Estimated steps:** 5–8 (depending on onboarding length)
**Estimated time:** 3–5 minutes

**Ideal fastest path:** Land → Click "Try scanner free" → Upload/take fridge photo → See 3 dinner ideas with grocery gaps
**Estimated steps:** 3
**Estimated time:** 60 seconds
**No signup required**

The `/demo/scan` page already enables this path. The problem is it is not the primary CTA. Making the scanner demo the **primary pre-signup experience** (with signup as the save/persist action) would dramatically reduce time-to-value and increase conversion.

---

## Appendix: File Reference Index

| Component/File | Path | Key Finding |
|---|---|---|
| Main landing page | [`app/page.tsx`](../app/page.tsx) | 4 sections: Nav, Hero, ProductProofStrip, DeferredLandingSections |
| Section orchestrator | [`components/landing/LandingSectionsClient.tsx`](../components/landing/LandingSectionsClient.tsx) | 10 sections rendered client-side after scroll/idle |
| Hero | [`components/landing/Hero.tsx`](../components/landing/Hero.tsx) | 3 CTAs compete; social proof row present but metrics are weak |
| Social proof stats | [`config/social-proof.ts`](../config/social-proof.ts) | Stats are NOT real user metrics — biggest trust issue |
| Marketing stats | [`lib/marketing/stats.ts`](../lib/marketing/stats.ts) | `householdCount = '1–8+ members'` — household size, not user count |
| Nav config | [`config/site.ts`](../config/site.ts) | `/#how-it-works` anchor is dead — no matching section id |
| FAQ (landing) | [`config/faqs.ts`](../config/faqs.ts) | Wrong FAQs shown first on mobile — privacy/billing before "is it free?" |
| FAQ (full page) | [`app/faq/page.tsx`](../app/faq/page.tsx) | Mentions 7-day trial — not shown on homepage pricing |
| Pricing teaser | [`components/landing/PricingTeaser.tsx`](../components/landing/PricingTeaser.tsx) | No trial mention; Plus CTA copy is confusing |
| Comparison table | [`components/landing/ComparisonTable.tsx`](../components/landing/ComparisonTable.tsx) | Only vs "Generic AI" — no HelloFresh/Mealime comparison |
| Pillars config | [`config/pillars.ts`](../config/pillars.ts) | 6 pillars — Copilot missing entirely |
| Growth pages | [`lib/growth/content.ts`](../lib/growth/content.ts) | 56 SEO pages across 6 clusters — good coverage |
| SEO guides | [`app/(seo)/guides/[slug]/page.tsx`](../app/(seo)/guides/[slug]/page.tsx) | Uses `/sign-up` (hyphenated) — inconsistent with other CTAs |
| Demo page | [`app/demo/scan/page.tsx`](../app/demo/scan/page.tsx) | No-signup demo exists but is underutilized as primary CTA |
| FinalCTA | [`components/landing/FinalCTA.tsx`](../components/landing/FinalCTA.tsx) | Links to `#how-it-works` — dead anchor |
| Footer | [`components/landing/Footer.tsx`](../components/landing/Footer.tsx) | No referral program link; no App Store badges |