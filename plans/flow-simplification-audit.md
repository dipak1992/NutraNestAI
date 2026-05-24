# MealEase AI — Flow Simplification Audit

**Date:** 2026-05-24  
**Scope:** Backend logic issues, feature flow complexity, UI simplification opportunities  
**Goal:** User opens app → immediately sees value → one tap to act on it

---

## 1. Backend Issues Found

### 1.1 Redundant Dashboard Data Fetching (Critical)

**File:** [`app/api/dashboard/route.ts`](app/api/dashboard/route.ts:36)  
**Lines:** 36–200

The `getDashboardPayload()` function makes **12+ sequential/parallel Supabase queries** on every load:
- `profiles` table
- `auth.getUser()` (called **twice** — lines 22 and 48)
- `pantry_items`
- `grocery_lists` + `grocery_items`
- `household_memory_items`
- `meal_signals`
- `meal_plans` + `meal_plan_days`
- `leftovers` (with household fallback)
- `scans`
- `household_autonomous_actions`
- `budgets` (via `loadBudgetPayload`)

**Issue:** `supabase.auth.getUser()` is called at line 22 AND again at line 48 via `emailRes`. This is a redundant network call.

**Fix:** Pass the user object from line 22 into the payload builder instead of re-fetching.

---

### 1.2 Proactive Nudges Queries Duplicate Dashboard Queries

**File:** [`lib/nudges/proactive.ts`](lib/nudges/proactive.ts:17)  
**Lines:** 17–113

The `generateProactiveNudges()` function queries:
- `pantry_items` (expiring)
- `meal_plans` (this week)
- `budgets` (weekly limit)

**Issue:** The dashboard API already loads ALL of this data. The nudges API at [`app/api/dashboard/nudges/route.ts`](app/api/dashboard/nudges/route.ts:5) is called as a **separate client-side fetch** from `ProactiveNudges.tsx` (line 23), meaning the same data is fetched twice — once server-side for the dashboard payload, once client-side for nudges.

**Fix:** Include nudges in the dashboard payload (it already has `nudge` field). Remove the separate `/api/dashboard/nudges` endpoint and generate proactive nudges server-side as part of `getDashboardPayload()`.

---

### 1.3 Price Comparison Uses Fake Data

**File:** [`app/api/grocery/compare/route.ts`](app/api/grocery/compare/route.ts:26)  
**Lines:** 26–59

The `buildComparisons()` function uses hardcoded multipliers (`0.85`, `0.95`, `0.90`) and a flat `$4.50/item` estimate. No real price API is called.

**Issue:** This presents fake price data to users as if it were real. The "BEST PRICE" badge in [`PriceComparison.tsx`](components/grocery/PriceComparison.tsx:72) is misleading since prices are fabricated.

**Fix:** Either:
1. Remove the feature until real price APIs are integrated
2. Add a clear "Estimated" disclaimer badge
3. Connect to actual retailer APIs (Instacart, Kroger, etc.)

---

### 1.4 Onboarding Store Has Unused Fields

**File:** [`stores/onboardingStore.ts`](stores/onboardingStore.ts:6)  
**Lines:** 6–17

The `OnboardingData` type defines 10 fields:
```
householdSize, cookingGoal, dietary, cuisinePreferences,
spiceTolerance, budgetStyle, pickyEaterMode, dislikes, skillLevel, weeklyBudget
```

But the actual onboarding flow at [`app/onboarding/onboarding-client.tsx`](app/onboarding/onboarding-client.tsx:11) only has **3 steps**: `household`, `dietary`, `goal`.

**Issue:** Fields like `cuisinePreferences`, `spiceTolerance`, `budgetStyle`, `pickyEaterMode`, `dislikes`, `skillLevel`, and `weeklyBudget` are defined in the store but never collected during onboarding. They ship as defaults.

**Fix:** Either remove unused fields or add progressive collection post-onboarding.

---

### 1.5 Household Realtime Hook Creates New Channel Per Broadcast

**File:** [`lib/household/realtime.ts`](lib/household/realtime.ts:53)  
**Lines:** 53–67

The `broadcast` callback creates a **new channel instance** on every call:
```ts
const supabase = createClient()
const channel = supabase.channel(`household:${householdId}`)
```

**Issue:** This creates a new WebSocket subscription each time `broadcast()` is called, without cleaning up. The subscription in the `useEffect` (line 37) is separate from the one used for broadcasting.

**Fix:** Reuse the channel from the subscription effect, or use `supabase.channel()` with the same reference and call `.send()` on it.

---

### 1.6 Tonight Engine Calls `applyHardFilters` Twice

**File:** [`lib/tonight/engine.ts`](lib/tonight/engine.ts:321)  
**Lines:** 321–325

```ts
const safePool = applyHardFilters(pool, context).length > 0
  ? applyHardFilters(pool, context)  // Called AGAIN
  : pool
```

**Issue:** `applyHardFilters()` is called twice with the same arguments — once to check length, once to get the result. This iterates the entire pool twice unnecessarily.

**Fix:** Store the result in a variable:
```ts
const filtered = applyHardFilters(pool, context)
const safePool = filtered.length > 0 ? filtered : pool
```

---

### 1.7 Smart Meal Engine Uses `Math.random()` — Non-Deterministic

**File:** [`lib/engine/engine.ts`](lib/engine/engine.ts:357)  
**Lines:** 357–364

```ts
let rand = Math.random() * totalWeight
```

**Issue:** The engine uses `Math.random()` for weighted selection, making results non-reproducible across server restarts or for debugging. The Tonight engine uses deterministic hashing (`dailyHash`), but the Smart Meal engine does not.

**Fix:** Use a seeded PRNG based on userId + date for reproducible results, or accept this as intentional variety.

---

### 1.8 `expiresWithinDays` Function Defined But Only Used Internally

**File:** [`lib/tonight/engine.ts`](lib/tonight/engine.ts:612)  
**Lines:** 612–617

The function `expiresWithinDays` is defined at module level but only used within `loadPersonalizationContext`. It could be inlined or moved closer to its usage.

---

### 1.9 Dashboard Store `setData` Is a Redundant Alias

**File:** [`stores/dashboardStore.ts`](stores/dashboardStore.ts:86)  
**Line:** 86

```ts
setData: (payload) => get().hydrate(payload),
```

**Issue:** `setData` is just an alias for `hydrate`. Having two names for the same action adds confusion. The comment says "spec uses setData" but this creates maintenance burden.

**Fix:** Remove one and standardize on a single name.

---

## 2. Flow Complexity Problems

### 2.1 Tonight Page: Empty State Requires User Action

**File:** [`app/(app)/dashboard/tonight/page.tsx`](app/(app)/dashboard/tonight/page.tsx:426)

**Current flow:**
1. User navigates to Tonight page
2. Sees empty state: "Tap a chip above to get a meal idea"
3. Must tap a chip OR the "Get a fast meal" button
4. Sees loading animation (4 steps, ~1.8s)
5. Finally sees meal suggestion

**Problem:** The user already expressed intent by navigating to the Tonight page. Requiring them to tap again is unnecessary friction. The loading animation with 4 progressive messages adds artificial delay.

**Recommended flow:**
1. User navigates to Tonight → immediately starts fetching "fast" mode
2. Show skeleton/shimmer (not multi-step animation)
3. Meal appears in <1s

---

### 2.2 Cook Page: No Mode Pre-Selected

**File:** [`app/(app)/dashboard/cook/page.tsx`](app/(app)/dashboard/cook/page.tsx:331)

**Current flow:**
1. User navigates to Cook page
2. Sees empty state: "Choose a mode above"
3. Must tap "Snap & Cook" chip
4. Camera/upload UI appears
5. User takes photo
6. Processing
7. Results

**Problem:** 7 steps to value. The most common action (Snap & Cook) should auto-activate.

**Recommended flow:**
1. User navigates to Cook → camera immediately opens
2. User takes photo → results appear

---

### 2.3 Dashboard Is Overwhelming (13 Components)

**File:** [`app/(app)/dashboard/new-dashboard-client.tsx`](app/(app)/dashboard/new-dashboard-client.tsx:106)

The dashboard renders **13 distinct sections** in order:
1. Error banner
2. GreetingHeader
3. ProactiveNudges
4. DashboardSupportLine
5. TonightCard + LeftoversCard (grid)
6. NextBestActionCard
7. FoodOsSetupCard (conditional)
8. WeeklyImpactCard
9. PredictiveIntelligenceCard
10. AutonomousActionsCard
11. LeftoversCard (mobile duplicate)
12. WeekPlanStrip
13. WeeklyReminderNudge
14. BudgetBar
15. QuickActions

**Problem:** Information overload. A new user sees too many cards competing for attention. The "Next Best Action" card (item 6) is buried below the fold on mobile.

**Recommended:** Collapse to 3-4 visible sections max. Move intelligence cards behind a "See more" expansion.

---

### 2.4 Scan Modal: 6-Step Flow

**File:** [`components/scan/ScanModal.tsx`](components/scan/ScanModal.tsx:18)

**Current flow:**
1. Open modal
2. Camera view (choose mode: fridge/menu/food)
3. Capture image
4. Classifying (AI determines type)
5. Mode picker (if ambiguous)
6. Processing
7. Results

**Problem:** Steps 4-5 (classify → pick mode) add friction. If the user opened the scan from a specific context (e.g., "Cook" page), the mode should be pre-determined.

**Fix:** Skip mode picker when context is clear. Auto-classify and proceed directly to processing.

---

### 2.5 Mobile Tab Bar Doesn't Include Dashboard/Home

**File:** [`components/layout/MobileTabBar.tsx`](components/layout/MobileTabBar.tsx:9)

The tab bar has: Tonight, Cook, Plan, Leftovers, Budget

**Problem:** No way to get back to the dashboard (home) from the tab bar. Users must use the browser back button or the "Back" link in sub-pages. The dashboard IS the home but has no persistent nav entry.

**Fix:** Replace one low-priority tab (Budget or Leftovers) with a Home/Dashboard tab, or add a centered home icon.

---

### 2.6 Onboarding Collects Too Little, Then Dashboard Feels Empty

**File:** [`lib/onboarding/steps.ts`](lib/onboarding/steps.ts:1)

Onboarding has only 3 steps: Household size, Dietary, Goal.

**Problem:** After onboarding, the dashboard shows `FoodOsSetupCard` because there's no data to power intelligence features. The user gets a "set up your food OS" card instead of immediate value. The onboarding doesn't collect enough to personalize the Tonight suggestion.

**Fix:** Either:
1. Add 1-2 more onboarding steps (cuisine preferences, budget) to enable personalization immediately
2. OR show a pre-personalized Tonight suggestion immediately (the free engine already does this) and collect preferences progressively

---

## 3. UI Simplification Recommendations

### 3.1 Make Tonight the Default Dashboard View

**Current:** Dashboard shows greeting + 13 cards + nudges  
**Proposed:** Dashboard IS the Tonight suggestion

```
┌─────────────────────────────┐
│ Good evening, Dipak         │
│                             │
│ ┌─────────────────────────┐ │
│ │ 🌙 Tonight's Suggestion │ │
│ │                         │ │
│ │ Honey Garlic Chicken    │ │
│ │ 25 min · Easy · $12     │ │
│ │                         │ │
│ │ [Cook This] [Try Another]│ │
│ └─────────────────────────┘ │
│                             │
│ 💡 Use your leftover rice   │
│    before it expires        │
│                             │
│ ─── Quick Actions ───       │
│ [Scan] [Plan Week] [Budget] │
└─────────────────────────────┘
```

**Benefit:** User opens app → sees dinner suggestion → one tap to start cooking. Value in <3 seconds.

---

### 3.2 Auto-Trigger Tonight Fetch on Page Load

**File:** [`app/(app)/dashboard/tonight/page.tsx`](app/(app)/dashboard/tonight/page.tsx:179)

Add `useEffect` to auto-fetch on mount:
```ts
useEffect(() => {
  fetchMeal('fast')
}, [])
```

Remove the empty state entirely. The page should always show either a loading state or a meal.

---

### 3.3 Simplify Loading Animation

**File:** [`app/(app)/dashboard/tonight/page.tsx`](app/(app)/dashboard/tonight/page.tsx:44)

Replace the 4-step progressive loading (1.8s minimum) with a simple skeleton shimmer. The artificial delay makes the app feel slower than it is.

---

### 3.4 Collapse Dashboard Intelligence Cards

Move these behind a "Your Week" expandable section:
- WeeklyImpactCard
- PredictiveIntelligenceCard
- AutonomousActionsCard
- WeekPlanStrip

Keep above the fold:
1. Tonight suggestion (hero)
2. One proactive nudge (most important only)
3. Quick actions row

---

### 3.5 Add Home Tab to Mobile Navigation

**File:** [`components/layout/MobileTabBar.tsx`](components/layout/MobileTabBar.tsx:9)

Change from 5 tabs to:
```ts
const TABS = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/dashboard/tonight', label: 'Tonight', icon: Utensils },
  { href: '/dashboard/cook', label: 'Scan', icon: Camera },
  { href: '/planner', label: 'Plan', icon: CalendarDays },
  { href: '/budget', label: 'Budget', icon: DollarSign },
]
```

Leftovers can be accessed from the dashboard or Tonight page contextually.

---

### 3.6 Auto-Open Camera on Cook Page

**File:** [`app/(app)/dashboard/cook/page.tsx`](app/(app)/dashboard/cook/page.tsx:111)

Set `activeChip` to `'snap'` by default and immediately show the camera capture UI. Remove the empty state.

---

### 3.7 Merge Proactive Nudges Into Dashboard Payload

**File:** [`components/dashboard/ProactiveNudges.tsx`](components/dashboard/ProactiveNudges.tsx:22)

Instead of a separate client-side fetch to `/api/dashboard/nudges`, include nudges in the server-rendered dashboard payload. This eliminates:
- An extra API call
- A loading flash
- Duplicate data fetching

---

### 3.8 Progressive Onboarding Instead of Blocking

Instead of 3 blocking steps before the app, show the app immediately with a generic Tonight suggestion, then collect preferences via:
- Inline prompts ("What cuisines do you like?" as a chip row on the Tonight card)
- Learning from interactions (likes, swaps, cook completions)
- A "Personalize" nudge after 2nd visit

---

### 3.9 Remove Budget Guardrail Dismiss Without Action

**File:** [`components/grocery/BudgetGuardrail.tsx`](components/grocery/BudgetGuardrail.tsx:48)

The "Dismiss" button lets users ignore budget warnings without consequence. This defeats the purpose of a guardrail.

**Fix:** Replace "Dismiss" with "Remind me later" (snooze for 24h) or remove it entirely — the guardrail should persist until the user takes action.

---

### 3.10 Consolidate Duplicate API Patterns

The codebase has overlapping API routes for similar functionality:
- `/api/decide` and `/api/smart-meal` — both generate meals
- `/api/generate-plan` and `/api/plan/autopilot` — both create plans
- `/api/start-plan` and `/api/weekly-plan` — both handle weekly plans

**Fix:** Audit and consolidate into canonical endpoints. Use query params or body fields to differentiate modes.

---

## 4. Priority Implementation List

### P0 — Immediate Impact (Ship This Week)

| # | Change | Files |
|---|--------|-------|
| 1 | Auto-fetch Tonight meal on page load (remove empty state) | `tonight/page.tsx` |
| 2 | Replace 4-step loading animation with skeleton shimmer | `tonight/page.tsx` |
| 3 | Add Home tab to MobileTabBar | `MobileTabBar.tsx` |
| 4 | Auto-select "Snap" mode on Cook page load | `cook/page.tsx` |
| 5 | Fix duplicate `auth.getUser()` call in dashboard API | `api/dashboard/route.ts` |
| 6 | Fix `applyHardFilters` double-call in tonight engine | `lib/tonight/engine.ts` |

### P1 — High Impact (Ship This Sprint)

| # | Change | Files |
|---|--------|-------|
| 7 | Merge nudges into dashboard payload (remove separate API call) | `ProactiveNudges.tsx`, `api/dashboard/route.ts` |
| 8 | Collapse dashboard to 3-4 above-fold sections | `new-dashboard-client.tsx` |
| 9 | Make Tonight suggestion the hero of dashboard | `new-dashboard-client.tsx`, `TonightCard.tsx` |
| 10 | Skip scan mode picker when context is clear | `ScanModal.tsx`, `scanStore.ts` |
| 11 | Fix household realtime broadcast channel leak | `lib/household/realtime.ts` |
| 12 | Add "Estimated" disclaimer to price comparison | `PriceComparison.tsx` |

### P2 — Medium Impact (Next Sprint)

| # | Change | Files |
|---|--------|-------|
| 13 | Progressive onboarding (show app immediately, collect later) | `onboarding-client.tsx`, `stores/onboardingStore.ts` |
| 14 | Remove unused onboarding store fields OR add progressive collection | `stores/onboardingStore.ts` |
| 15 | Consolidate duplicate meal generation APIs | `api/decide/`, `api/smart-meal/` |
| 16 | Consolidate duplicate plan APIs | `api/generate-plan/`, `api/plan/autopilot/`, `api/weekly-plan/` |
| 17 | Replace Math.random in engine with seeded PRNG | `lib/engine/engine.ts` |
| 18 | Remove `setData` alias from dashboard store | `stores/dashboardStore.ts` |

### P3 — Polish (Backlog)

| # | Change | Files |
|---|--------|-------|
| 19 | Connect real retailer price APIs or remove feature | `api/grocery/compare/route.ts` |
| 20 | Replace Budget Guardrail "Dismiss" with "Snooze" | `BudgetGuardrail.tsx` |
| 21 | Add seasonal ingredient badges to Tonight suggestions | `TonightCard.tsx`, `lib/engine/seasonal.ts` |
| 22 | Inline leftover nudge into Tonight card when relevant | `TonightCard.tsx`, `LeftoversCard.tsx` |

---

## 5. Architecture Diagram — Simplified User Flow

```mermaid
flowchart TD
    A[User Opens App] --> B{Authenticated?}
    B -->|No| C[Landing Page with Demo Scan]
    B -->|Yes| D[Dashboard = Tonight Hero]
    
    D --> E[Tonight Suggestion - Auto-loaded]
    D --> F[One Proactive Nudge]
    D --> G[Quick Actions Row]
    
    E -->|Tap Cook This| H[Recipe View]
    E -->|Tap Try Another| I[New Suggestion - Instant]
    
    G -->|Scan| J[Camera Opens Immediately]
    G -->|Plan| K[Weekly Planner]
    G -->|Budget| L[Budget View]
    
    J --> M[Photo Taken]
    M --> N[Results - No Mode Picker]
    
    C -->|Sign Up| O[3-Step Onboarding]
    O --> D
```

---

## 6. Key Metrics to Track

After implementing these changes, measure:

1. **Time to first value** — seconds from app open to seeing a meal suggestion
2. **Tonight engagement rate** — % of sessions that interact with Tonight card
3. **Scan completion rate** — % of scan initiations that reach results
4. **Onboarding completion rate** — should stay >90% with 3 steps
5. **Dashboard scroll depth** — how far users scroll (target: most value above fold)
6. **API response time** — dashboard payload should be <500ms after deduplication fixes

---

## Summary

The core product value (Tonight suggestion) is buried under 5+ UI layers and requires 3+ taps to reach. The dashboard tries to show everything at once, overwhelming users. Backend has redundant queries and fake data being presented as real.

**The #1 change:** Make the Tonight meal suggestion the HERO of the dashboard, auto-loaded, zero taps required. Everything else is secondary.
