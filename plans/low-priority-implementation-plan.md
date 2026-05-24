# MealEase — Low-Priority & Future Considerations Implementation Plan

> Generated: 2026-05-24 | Based on audit-response-action-plan.md + ai-architecture-audit.md findings

---

## TABLE OF CONTENTS

1. [Low-Priority Items from Audit Response](#low-priority-items-from-audit-response)
2. [Future Considerations (Audit-Identified)](#future-considerations-audit-identified)
3. [Categorization Matrix](#categorization-matrix)
4. [Recommended Sprint Plan](#recommended-sprint-plan)
5. [Technical Dependencies Graph](#technical-dependencies-graph)

---

## LOW-PRIORITY ITEMS FROM AUDIT RESPONSE

### LP-1: Public Recipe Detail Pages for SEO

**What it is:** Indexable `/meals/[slug]` pages with Recipe JSON-LD schema that Google can surface as rich recipe results in search.

**Why it matters:** Organic discovery is the cheapest acquisition channel. Recipe-rich results get 2-3x CTR vs plain blue links. Currently, MealEase has zero recipe-level structured data visible to search engines.

**Current state:**
- ✅ Public meal pages exist at `app/meals/[slug]/page.tsx` with `getPublicMealBySlug()` loader
- ✅ Sitemap includes `/meals` routes via `getPublicMeals()` in `app/sitemap.ts`
- ✅ OpenGraph metadata is generated per-meal
- ❌ No `https://schema.org/Recipe` JSON-LD on meal pages
- ❌ No `recipeIngredient`, `recipeInstructions`, `nutrition` structured data
- ❌ No `cookTime`/`prepTime` in ISO 8601 duration format
- ❌ No aggregate rating schema (even if placeholder)

**Implementation steps:**

1. Create `lib/schema/recipe.ts`:
   ```typescript
   export function buildRecipeSchema(meal: PublicMeal) {
     return {
       '@context': 'https://schema.org',
       '@type': 'Recipe',
       name: meal.meal_data.title,
       description: meal.description ?? meal.meal_data.tagline,
       cookTime: `PT${meal.meal_data.totalTime}M`,
       recipeCategory: meal.meal_data.cuisineType,
       recipeIngredient: meal.meal_data.ingredients?.map(i => i.name),
       recipeInstructions: meal.meal_data.steps?.map((s, i) => ({
         '@type': 'HowToStep',
         position: i + 1,
         text: s,
       })),
       recipeYield: `${meal.meal_data.servings} servings`,
       keywords: meal.meal_data.tags?.join(', '),
     }
   }
   ```

2. Modify `app/meals/[slug]/page.tsx` — inject JSON-LD script tag in the page component using the existing pattern from `app/layout.tsx`

3. Add `generateStaticParams()` to pre-render top meals at build time

4. Extend `app/sitemap.ts` to set `priority: 0.8` and `changeFrequency: 'weekly'` for meal pages

**Effort:** 4-6 hours  
**Dependencies:** None — `getPublicMealBySlug()` already returns all needed data  
**Priority within tier:** #1 (highest ROI, lowest effort)

---

### LP-2: Financial Impact Dashboard UI

**What it is:** A user-facing dashboard card showing "You saved $X this month" by tracking waste reduction, takeout avoidance, and budget adherence.

**Why it matters:** Concrete dollar savings are the #1 retention driver for subscription apps. Users who see ROI quantified are 3x less likely to churn.

**Current state:**
- ✅ `household_financial_impact` table exists in schema (migration 031) with columns: `estimated_waste_saved_usd`, `estimated_budget_saved_usd`, `takeout_avoided_count`, `leftovers_reused_count`
- ✅ Dashboard page exists at `app/(app)/dashboard/page.tsx`
- ❌ No UI component reads from `household_financial_impact`
- ❌ No API route to aggregate financial impact data
- ❌ No logic to populate the table (it's schema-only, like behavior patterns)

**Implementation steps:**

1. Create `lib/dashboard/financial-impact.ts`:
   ```typescript
   export async function getFinancialImpact(supabase: SupabaseClient, userId: string) {
     // Query household_financial_impact for current month
     // Compute running totals: waste saved, budget saved, takeout avoided
     // Return formatted summary with month-over-month delta
   }
   ```

2. Create `app/api/insights/financial-impact/route.ts` — authenticated GET endpoint

3. Create `components/dashboard/FinancialImpactCard.tsx`:
   - Show total savings this month (animated counter)
   - Breakdown: waste prevented, takeout avoided, budget adherence
   - Month-over-month trend arrow
   - "Equivalent to X coffees" framing for relatability

4. Create `lib/food-os/impact-tracker.ts` — background logic to populate the table:
   - On `meal_cooked` signal → estimate $12-18 takeout avoided
   - On leftover reuse → estimate $5-8 waste prevented
   - On weekly budget under-spend → record savings

5. Wire impact tracker into `lib/learning/learn.ts` `onSignal()` — after recording a `cooked` signal, also update financial impact

6. Add `FinancialImpactCard` to dashboard layout

**Effort:** 1.5-2 days  
**Dependencies:** Requires `household_financial_impact` table to be populated (step 4 above)  
**Priority within tier:** #2 (high retention impact)

---

### LP-3: SMS Relay for Non-App Household Members

**What it is:** Allow household members who don't have the app to receive meal plan updates, grocery list changes, and "dinner's ready" notifications via SMS.

**Why it matters:** In a 4-person household, typically only 1-2 members install the app. SMS relay keeps the whole family in the loop without requiring app adoption, increasing household stickiness.

**Current state:**
- ✅ `household_workspace_events` table supports `sms_relay` event type (schema exists)
- ✅ Household invite system exists with role-based access
- ✅ Realtime sync via `lib/household/realtime.ts` (Supabase broadcast channels)
- ❌ No Twilio/SMS provider integration
- ❌ No phone number collection in household member profiles
- ❌ No SMS template system
- ❌ No opt-in/opt-out flow for SMS recipients

**Implementation steps:**

1. Add Twilio SDK: `npm install twilio`

2. Create `lib/sms/client.ts`:
   ```typescript
   import twilio from 'twilio'
   const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN)
   export async function sendSMS(to: string, body: string) { ... }
   ```

3. Create `lib/sms/templates.ts` — message templates:
   - `meal_plan_ready`: "🍽️ This week's plan is ready! Tonight: {meal}. Reply STOP to opt out."
   - `grocery_list`: "🛒 Grocery list updated ({count} items). Top 3: {items}"
   - `dinner_ready`: "🔔 {name} says dinner's ready: {meal}"

4. Create `app/api/sms/relay/route.ts` — triggered by household events

5. Modify `app/(app)/family/` — add phone number field for non-app members

6. Create `app/api/sms/webhook/route.ts` — handle STOP/START replies from Twilio

7. Add SMS preference toggle in household settings

**Effort:** 2-3 days  
**Dependencies:** Twilio account + verified phone number, household member profiles  
**Priority within tier:** #3 (good retention, moderate complexity)

---

### LP-4: Recommendation History Deduplication (Cross-Session)

**What it is:** Prevent showing the same meal within a configurable window (e.g., 7 days) across sessions, not just within a single swap chain.

**Why it matters:** After 2-3 weeks of daily use, users start seeing repeats. This creates "the app is dumb" perception even though the engine has 200+ meals.

**Current state:**
- ✅ `recently_shown_meals` table exists (migration 019)
- ✅ Tonight engine uses `excludeIds` for within-session swap deduplication
- ✅ Cross-feature intelligence in `lib/ai/cross-feature.ts` tracks `recentlyCooked` meals (last 7 days)
- ❌ `recently_shown_meals` table doesn't appear to be read by the Tonight engine
- ❌ No configurable dedup window (hardcoded to session-only)
- ❌ No write to `recently_shown_meals` when a meal is shown

**Implementation steps:**

1. Modify `lib/tonight/engine.ts` — in the Plus suggestion path:
   ```typescript
   // After loading cross-feature signals, also load recently shown
   const { data: recentlyShown } = await supabase
     .from('recently_shown_meals')
     .select('meal_id')
     .eq('user_id', userId)
     .gte('shown_at', sevenDaysAgo.toISOString())
   
   // Add to exclusion list
   const excludeIds = [
     ...crossFeatureSignals.avoidMeals,
     ...(recentlyShown?.map(r => r.meal_id) ?? []),
   ]
   ```

2. Add write-on-show: After selecting a meal, insert into `recently_shown_meals`

3. Add cleanup cron to `app/api/cron/autonomous-actions/route.ts` — delete rows older than 14 days

4. Make window configurable via user preferences (default 7 days, Plus users can set 3-14)

**Effort:** 4-6 hours  
**Dependencies:** None — table and engine both exist  
**Priority within tier:** #4 (quality-of-life improvement)

---

### LP-5: Copilot Weekly Instructions Expiry Cleanup

**What it is:** A scheduled job that removes expired weekly instructions from the database to prevent table bloat and stale data.

**Why it matters:** Without cleanup, the `copilot_weekly_instructions` table grows indefinitely. Stale rows could cause bugs if expiry checks are missed.

**Current state:**
- ✅ Weekly instructions have `expiresAt` field (see `lib/copilot/weekly-instructions.ts`)
- ✅ `getCentralWeekStart()` computes week boundaries
- ✅ Cron infrastructure exists (`app/api/cron/` with auth pattern)
- ❌ No cleanup job for expired instructions
- ❌ No TTL or auto-delete policy on the table

**Implementation steps:**

1. Add cleanup logic to existing `app/api/cron/autonomous-actions/route.ts` (piggyback on daily cron):
   ```typescript
   // ─── Cleanup: expired weekly instructions ─────────────────────
   const { count: cleanedInstructions } = await supabase
     .from('copilot_weekly_instructions')
     .delete()
     .lt('expires_at', new Date().toISOString())
   ```

2. Alternatively, add a Supabase database function with `pg_cron` for server-side cleanup

**Effort:** 1-2 hours  
**Dependencies:** None  
**Priority within tier:** #5 (maintenance hygiene)

---

## FUTURE CONSIDERATIONS (AUDIT-IDENTIFIED)

### FC-1: Predictive Grocery Ordering (Auto-Draft Instacart Orders)

**What it is:** Based on the weekly meal plan, automatically draft an Instacart/Walmart cart with the exact items needed, pre-filled and ready for one-tap checkout.

**Why it matters:** Reduces the "plan to plate" friction from 5 steps to 1. This is the ultimate monetization inflection — affiliate revenue per auto-order could be $2-5.

**Current state:**
- ✅ `lib/grocery/instacart-api.ts` exists with full type definitions for `CreateCartRequest` and `InstacartCartResponse`
- ✅ Cart handoff system in `lib/grocery/handoff.ts` with `GroceryHandoffResult` type
- ✅ Provider registry with 7 providers in `lib/grocery/providers/`
- ✅ `cartHandoffMode: 'cart_api'` type exists but is unused (all providers set `cartBuilderSupported: false`)
- ❌ Instacart Connect API not yet integrated (client exists but no active API key)
- ❌ No predictive ordering logic (when to auto-draft based on patterns)
- ❌ No user consent flow for auto-ordering

**Implementation steps:**

1. Apply for Instacart Developer Platform access (Connect API)
2. Implement `lib/grocery/instacart-api.ts` `createCart()` function (skeleton exists)
3. Create `lib/grocery/predictive-order.ts`:
   - Analyze `household_behavior_patterns` for `store_preference` pattern
   - Detect "Sunday plan → Monday order" pattern
   - Auto-draft cart on Monday AM if pattern confidence > 0.8
4. Create `app/api/grocery/auto-draft/route.ts` — cron-triggered
5. Create consent UI: "Would you like MealEase to prepare your grocery cart each week?"
6. Add `grocery_auto_draft_enabled` preference flag

**Effort:** 1-2 weeks (includes API approval wait)  
**Dependencies:** Instacart Connect API approval, behavior pattern population (LP-related)  
**Category:** **Build Later** — good ROI but requires external API approval

---

### FC-2: Push-to-Pull Model Transition (Proactive vs Reactive)

**What it is:** Transform MealEase from "user opens app → gets suggestion" to "app reaches out → user acts." The system should initiate 80% of interactions.

**Why it matters:** Proactive apps have 3-5x higher DAU/MAU ratios. The audit specifically called this out as the key differentiator between "tool" and "OS."

**Current state:**
- ✅ Web Push infrastructure exists (`lib/push/` with VAPID, subscribe, send)
- ✅ Pantry expiry push works (`app/api/push/pantry-expiry/route.ts`)
- ✅ Sunday plan push works (`app/api/cron/sunday-plan-push/route.ts`)
- ✅ Autonomous actions cron generates proactive suggestions (`app/api/cron/autonomous-actions/route.ts`)
- ✅ Copilot nudges system (`lib/copilot/nudges.ts`) with 5 nudge types
- ❌ No "dinner time" push (e.g., 4:30 PM: "Tonight's suggestion is ready")
- ❌ No "leftover rescue" push (expiring item + recipe suggestion)
- ❌ No "budget alert" push (approaching weekly limit)
- ❌ No smart timing (send at user's optimal engagement hour)

**Implementation steps:**

1. Create `app/api/cron/dinner-nudge/route.ts`:
   - Run at 4:30 PM user-local time (batch by timezone)
   - Generate tonight suggestion + push notification
   - Include meal name + cook time in push body

2. Create `lib/push/smart-timing.ts`:
   - Track push open rates by hour
   - Compute per-user optimal send time
   - Shift cron delivery to personalized windows

3. Extend `app/api/cron/autonomous-actions/route.ts`:
   - After creating action, also send push notification
   - Rate-limit to max 1 push/day per user

4. Create `app/api/cron/budget-alert/route.ts`:
   - Check `budget_weekly_spend` vs `budgets.weekly_limit`
   - If spend > 80% of limit by Wednesday, send alert with swap suggestions

5. Add notification preference granularity in settings:
   - `dinner_nudge_enabled`, `budget_alert_enabled`, `leftover_rescue_enabled`
   - `quiet_hours_start`, `quiet_hours_end`

**Effort:** 3-5 days  
**Dependencies:** Push infrastructure (exists), autonomous actions (exists)  
**Category:** **Build Next** — high ROI, infrastructure already exists

---

### FC-3: Advanced RAG for Recipe Hallucination Prevention

**What it is:** Use Retrieval-Augmented Generation to ground LLM recipe outputs in a verified recipe database, preventing hallucinated ingredients or unsafe cooking instructions.

**Why it matters:** A hallucinated allergen in a recipe could cause a medical emergency. RAG ensures every generated recipe is grounded in verified data.

**Current state:**
- ✅ Vision prompts have strict guardrails: "Do NOT invent meat, dairy, or allergens"
- ✅ Zod schema validation on all AI outputs (`lib/ai/schemas.ts`)
- ✅ Curated meal catalog (`lib/tonight/catalog.ts`, 520 lines) with verified recipes
- ✅ Extended meals database (`lib/engine/meals-extended.ts`, `meals.ts`)
- ❌ No vector database or embeddings for recipe retrieval
- ❌ No RAG pipeline (retrieve → augment → generate)
- ❌ No post-generation safety validation against known allergen databases
- ❌ No recipe source attribution

**Implementation steps:**

1. Generate embeddings for all 200+ curated meals:
   - Use OpenAI `text-embedding-3-small` ($0.02/1M tokens)
   - Store in Supabase `pgvector` extension

2. Create `lib/ai/rag/recipe-retriever.ts`:
   ```typescript
   export async function retrieveSimilarRecipes(query: string, limit = 5) {
     // Embed query → cosine similarity search → return top-k recipes
   }
   ```

3. Create `lib/ai/rag/grounded-generator.ts`:
   - Retrieve 3-5 similar verified recipes
   - Include them as context in the generation prompt
   - Instruct LLM: "Base your recipe on these verified examples. Do not invent new ingredient combinations."

4. Create `lib/ai/rag/safety-validator.ts`:
   - Post-generation check: verify all ingredients exist in a known food database
   - Flag any ingredient not in the verified list
   - Cross-reference against user's allergen profile

5. Add `pgvector` extension to Supabase project
6. Create migration for `recipe_embeddings` table

**Effort:** 1-2 weeks  
**Dependencies:** Supabase pgvector extension, embedding generation pipeline  
**Category:** **Build Later** — important for safety but current guardrails are adequate for now

---

### FC-4: Walmart Marketplace API Integration

**What it is:** Direct cart-building integration with Walmart's Affiliate/Marketplace API for pre-filled grocery carts with real pricing.

**Why it matters:** Walmart is the #1 grocery retailer in the US. Direct cart API means real prices, real availability, and higher affiliate conversion rates.

**Current state:**
- ✅ Walmart provider defined in `lib/grocery/providers/walmart.ts`
- ✅ `cartBuilderSupported: false` — currently search-URL-only
- ✅ `CartHandoffMode` type includes `'cart_api'` as a valid mode
- ✅ Affiliate params wired (`affiliates_ad_id` in URL)
- ❌ No Walmart API client
- ❌ No product search/matching
- ❌ No real-time pricing

**Implementation steps:**

1. Apply for Walmart Affiliate API access (Impact Radius partner program)
2. Create `lib/grocery/walmart-api.ts`:
   ```typescript
   export async function searchWalmartProducts(query: string, postalCode: string) { ... }
   export async function buildWalmartCart(items: CartItem[]) { ... }
   ```
3. Modify `lib/grocery/providers/walmart.ts` — set `cartBuilderSupported: true` when API key present
4. Modify `lib/grocery/handoff.ts` — add `cart_api` path that calls Walmart API
5. Create `app/api/grocery/walmart/search/route.ts` — product search endpoint
6. Add real-time price display in grocery list UI

**Effort:** 1-2 weeks (includes API approval)  
**Dependencies:** Walmart Affiliate API approval  
**Category:** **Build Later** — high revenue potential but external dependency

---

### FC-5: Multi-Retailer Price Comparison UI

**What it is:** Show users estimated prices across 3-4 retailers side-by-side for their grocery list, highlighting the cheapest option.

**Why it matters:** Price comparison is a strong conversion driver. "Save $12 by shopping at Walmart instead of Instacart" creates urgency and demonstrates value.

**Current state:**
- ✅ `lib/grocery/comparison.ts` (253 lines) has `buildProviderCartItems()` and comparison logic
- ✅ `ProviderEstimate` type exists with price fields
- ✅ `getProvidersForRegion()` returns available providers per user location
- ✅ `use-grocery-commerce.ts` hook exists for client-side provider selection
- ❌ No real pricing data (estimates are category-based averages)
- ❌ No comparison UI component
- ❌ No price caching layer

**Implementation steps:**

1. Create `components/grocery/PriceComparisonCard.tsx`:
   - Table layout: Provider | Est. Total | Delivery Fee | Savings
   - Highlight cheapest option with green badge
   - "Shop here" CTA per provider

2. Create `lib/grocery/price-estimator.ts`:
   - Category-based price estimates (produce: $3-5/lb, protein: $5-12/lb)
   - Apply provider markup percentages from provider definitions
   - Cache estimates for 24 hours

3. Modify `app/(app)/grocery-list/` — add comparison toggle

4. Future: Replace estimates with real API prices when Walmart/Instacart APIs are live

**Effort:** 2-3 days  
**Dependencies:** None for estimated version; real prices require FC-1/FC-4  
**Category:** **Build Next** — high perceived value even with estimates

---

### FC-6: Seasonal Pricing Intelligence

**What it is:** Adjust meal suggestions and grocery estimates based on seasonal produce availability and pricing patterns.

**Why it matters:** Suggesting strawberries in December (expensive, poor quality) or butternut squash in July (unavailable) makes the app feel unintelligent.

**Current state:**
- ✅ Engine has `tags` on meals (could include seasonal tags)
- ✅ Tonight catalog has `weekdayTheme` system (could extend to seasonal themes)
- ❌ No seasonal data in meal metadata
- ❌ No month-based scoring boost in `lib/engine/engine.ts`
- ❌ No seasonal ingredient database

**Implementation steps:**

1. Create `lib/engine/seasonal.ts`:
   ```typescript
   export const SEASONAL_PRODUCE: Record<Month, string[]> = {
     january: ['citrus', 'kale', 'sweet potato', 'cabbage'],
     february: ['beets', 'turnips', 'leeks'],
     // ... all 12 months
   }
   export function getSeasonalBoost(ingredients: string[], month: number): number { ... }
   ```

2. Modify `lib/engine/engine.ts` — add seasonal scoring dimension:
   - +50 points if meal uses 2+ in-season ingredients
   - -20 points if meal requires out-of-season produce

3. Add `seasonal` tag to meals in `lib/engine/meals.ts` and `meals-extended.ts`

4. Create `lib/grocery/seasonal-pricing.ts` — adjust cost estimates by season

**Effort:** 1-2 days  
**Dependencies:** None  
**Category:** **Build Next** — low effort, noticeable quality improvement

---

### FC-7: Advanced Household Memory Graph Queries

**What it is:** Complex graph traversal queries on the household memory system — e.g., "What meals does the whole family agree on?" or "What's our most wasted ingredient?"

**Why it matters:** The memory graph is the #1 moat. Making it queryable turns passive data into active intelligence that users can interact with.

**Current state:**
- ✅ `household_memory_items` table with 10 memory types + strength/decay
- ✅ `loadHouseholdMemory()` in `lib/ai/stateful-memory.ts` loads memories for context
- ✅ Copilot can read/write memories via `lib/copilot/learning.ts`
- ❌ No complex aggregation queries (e.g., "most common dislikes across household")
- ❌ No memory visualization UI
- ❌ No "household taste profile" summary generation

**Implementation steps:**

1. Create `lib/household/memory-queries.ts`:
   ```typescript
   export async function getHouseholdTasteProfile(householdId: string) { ... }
   export async function getMostWastedIngredients(householdId: string, days: number) { ... }
   export async function getUnanimousLikes(householdId: string) { ... }
   export async function getConflictingPreferences(householdId: string) { ... }
   ```

2. Create `app/api/household/insights/route.ts` — expose aggregated insights

3. Create `components/household/MemoryInsightsCard.tsx`:
   - "Your family loves: Italian, Mexican, Stir-fry"
   - "Conflict zone: Dad likes spicy, kids don't"
   - "Most wasted: Lettuce (3x this month)"

4. Wire into Copilot: allow natural language queries about household patterns

**Effort:** 2-3 days  
**Dependencies:** Household memory population (already working via Copilot)  
**Category:** **Build Next** — deepens moat, high user delight

---

### FC-8: Gamification of Snap & Cook (Streaks, Badges)

**What it is:** Add cooking streaks, achievement badges, and progress tracking to encourage daily engagement with the Snap & Cook and Tonight features.

**Why it matters:** Gamification increases DAU by 20-40% in consumer apps. Streaks create loss aversion ("don't break your 14-day streak!").

**Current state:**
- ✅ `lib/engine/badges.ts` exists with badge computation logic (kid-friendly, quick-win, etc.)
- ✅ Meal signals track `cooked` events with timestamps
- ✅ `cook_sessions` table tracks active cooking sessions
- ❌ No streak tracking (consecutive days cooked)
- ❌ No achievement system beyond meal badges
- ❌ No progress visualization
- ❌ No streak-break notifications

**Implementation steps:**

1. Create migration for `user_achievements` table:
   ```sql
   CREATE TABLE user_achievements (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id uuid REFERENCES auth.users NOT NULL,
     achievement_type text NOT NULL, -- 'streak_7', 'meals_cooked_50', 'cuisines_tried_10'
     achieved_at timestamptz DEFAULT now(),
     metadata jsonb DEFAULT '{}'
   );
   ```

2. Create `lib/gamification/streaks.ts`:
   ```typescript
   export async function getCurrentStreak(userId: string): Promise<number> { ... }
   export async function checkAndAwardAchievements(userId: string): Promise<Achievement[]> { ... }
   ```

3. Create `lib/gamification/achievements.ts` — define all achievements:
   - Cooking streaks: 3, 7, 14, 30, 60, 100 days
   - Variety: 5, 10, 15 different cuisines tried
   - Waste warrior: 10, 25, 50 leftovers reused
   - Budget boss: 4 consecutive weeks under budget
   - Snap master: 20, 50, 100 fridge scans

4. Create `components/gamification/StreakBadge.tsx` — show current streak on dashboard

5. Create `components/gamification/AchievementToast.tsx` — celebrate new achievements (use existing `lib/reward-toast.ts` pattern)

6. Modify `lib/learning/learn.ts` `onSignal()` — after `cooked` signal, check achievements

7. Add streak-break push notification to `app/api/cron/dinner-nudge/route.ts`:
   - "🔥 Your 7-day streak is at risk! Cook tonight to keep it alive."

**Effort:** 3-4 days  
**Dependencies:** `meal_signals` with `cooked` events (exists), push notifications (exists)  
**Category:** **Build Next** — proven retention mechanic, moderate effort

---

### FC-9: Variable Reward Mechanisms for Retention

**What it is:** Implement unpredictable positive reinforcement — surprise recipe unlocks, random "chef's special" suggestions, mystery ingredient challenges.

**Why it matters:** Variable rewards (Nir Eyal's Hook Model) create habit loops. Predictable rewards lose potency; unpredictable ones sustain engagement.

**Current state:**
- ✅ Tonight engine has weighted random selection (not always top-1 meal)
- ✅ `WeekdayTheme` system provides daily variety (`lib/tonight/catalog.ts`)
- ✅ `lib/reward-toast.ts` exists (reward notification infrastructure)
- ❌ No "surprise" meal category or unlock system
- ❌ No mystery ingredient challenges
- ❌ No random reward drops (e.g., "You unlocked a premium recipe!")

**Implementation steps:**

1. Create `lib/gamification/variable-rewards.ts`:
   ```typescript
   export type RewardType = 'mystery_meal' | 'chef_special' | 'ingredient_challenge' | 'premium_unlock'
   
   export function shouldTriggerReward(userId: string, daysSinceLastReward: number): boolean {
     // Variable ratio: 15-30% chance after 3+ days since last reward
   }
   
   export function generateReward(type: RewardType, context: UnifiedContext): Reward { ... }
   ```

2. Create `lib/tonight/mystery-meals.ts`:
   - 10-15 "chef's special" meals not in regular rotation
   - Unlocked randomly 1-2x per week for engaged users
   - Presented with special UI treatment (gold border, "✨ Chef's Special")

3. Create `components/gamification/MysteryMealCard.tsx` — special presentation

4. Modify `lib/tonight/engine.ts` — 10% chance to inject a mystery meal instead of regular suggestion

5. Create "Ingredient Challenge" feature:
   - Weekly challenge: "This week's mystery ingredient: Miso paste"
   - Bonus streak points for cooking with the challenge ingredient
   - Community participation counter

**Effort:** 3-5 days  
**Dependencies:** Gamification system (FC-8), Tonight engine (exists)  
**Category:** **Build Later** — requires gamification foundation first

---

## CATEGORIZATION MATRIX

| # | Item | Category | ROI | Effort | Risk |
|---|------|----------|-----|--------|------|
| LP-1 | Recipe JSON-LD Pages | **Build Next** | ★★★★★ | 4-6 hrs | Low |
| LP-2 | Financial Impact Dashboard | **Build Next** | ★★★★ | 1.5-2 days | Low |
| LP-3 | SMS Relay | **Build Later** | ★★★ | 2-3 days | Medium (Twilio cost) |
| LP-4 | Deduplication | **Build Next** | ★★★★ | 4-6 hrs | Low |
| LP-5 | Instructions Cleanup | **Build Next** | ★★ | 1-2 hrs | None |
| FC-1 | Predictive Grocery Ordering | **Build Later** | ★★★★★ | 1-2 weeks | High (API approval) |
| FC-2 | Push-to-Pull Transition | **Build Next** | ★★★★★ | 3-5 days | Low |
| FC-3 | Advanced RAG | **Build Later** | ★★★★ | 1-2 weeks | Medium (complexity) |
| FC-4 | Walmart Marketplace API | **Build Later** | ★★★★ | 1-2 weeks | High (API approval) |
| FC-5 | Multi-Retailer Price Comparison | **Build Next** | ★★★★ | 2-3 days | Low |
| FC-6 | Seasonal Pricing Intelligence | **Build Next** | ★★★ | 1-2 days | None |
| FC-7 | Advanced Memory Graph Queries | **Build Next** | ★★★★ | 2-3 days | Low |
| FC-8 | Gamification (Streaks/Badges) | **Build Next** | ★★★★ | 3-4 days | Low |
| FC-9 | Variable Reward Mechanisms | **Build Later** | ★★★ | 3-5 days | Medium (design risk) |

### Category Definitions

| Category | Criteria | Action |
|----------|----------|--------|
| **Build Next** | High ROI, reasonable effort, infrastructure exists | Schedule in next 4 weeks |
| **Build Later** | Good ROI but complex, external dependencies, or requires foundation | Schedule for month 2-3 |
| **Monitor** | Wait for market signal before building | Review quarterly |
| **Never Build** | Overengineering risk, negative ROI, or misaligned with positioning | Do not schedule |

### Never Build (from audit assessment)

| Item | Reason |
|------|--------|
| Custom ML model for food recognition | GPT-4.1-mini is sufficient; $50K+ cost for marginal gains |
| Real-time collaborative editing | Household voting is sufficient; real-time cursors are overengineering |
| Native mobile app (pre-PMF) | PWA approach is correct; native can wait post-PMF |
| Full price scraping engine | Legally risky, maintenance-heavy; affiliate deep-links are correct |
| Social/community features | Dilutes household-first positioning |
| Calorie/macro tracking app | MealEase ≠ MyFitnessPal; food check is nice-to-have only |
| Multi-language support (pre-Series A) | English-first for US/CA/UK is correct |

### Monitor (wait for signal)

| Item | Signal to Watch | Revisit |
|------|----------------|---------|
| Voice interface for cooking | Apple/Google voice API maturity + user requests | Q4 2026 |
| Collaborative filtering ("users like you") | 10K+ active users (need data density) | 50K users |
| Custom meal generation (truly novel recipes) | RAG foundation built + user demand | After FC-3 |
| Regional meal adaptation at scale | International expansion decision | Post-Series A |

---

## RECOMMENDED SPRINT PLAN

### Sprint 1 — Next 2 Weeks (Quick Wins + Foundation)

**Theme:** SEO visibility + quality-of-life + retention signals

| Day | Item | Effort | Owner Focus |
|-----|------|--------|-------------|
| 1 | LP-5: Copilot instructions cleanup (add to existing cron) | 1-2 hrs | Backend |
| 1-2 | LP-1: Recipe JSON-LD schema on `/meals/[slug]` pages | 4-6 hrs | Full-stack |
| 2-3 | LP-4: Cross-session deduplication in Tonight engine | 4-6 hrs | Backend |
| 3-5 | FC-6: Seasonal scoring in `lib/engine/engine.ts` | 1-2 days | Backend |
| 6-8 | FC-5: Multi-retailer price comparison UI (estimated) | 2-3 days | Full-stack |
| 9-10 | FC-2 (partial): Dinner nudge push notification cron | 1 day | Backend |

**Sprint 1 deliverables:**
- Recipe pages appear as rich results in Google
- Tonight suggestions never repeat within 7 days
- Seasonal meals get priority in scoring
- Users see price comparison across providers
- 4:30 PM dinner nudge push notification live

**Files created/modified:**
- `lib/schema/recipe.ts` (new)
- `app/meals/[slug]/page.tsx` (modify — add JSON-LD)
- `lib/tonight/engine.ts` (modify — add dedup + seasonal)
- `lib/engine/engine.ts` (modify — seasonal scoring)
- `lib/engine/seasonal.ts` (new)
- `components/grocery/PriceComparisonCard.tsx` (new)
- `lib/grocery/price-estimator.ts` (new)
- `app/api/cron/dinner-nudge/route.ts` (new)
- `app/api/cron/autonomous-actions/route.ts` (modify — add cleanup)

---

### Sprint 2 — Weeks 3-4 (Retention + Moat Deepening)

**Theme:** Make users feel the app is getting smarter + gamification foundation

| Day | Item | Effort | Owner Focus |
|-----|------|--------|-------------|
| 1-3 | LP-2: Financial Impact Dashboard | 1.5-2 days | Full-stack |
| 3-5 | FC-7: Household memory graph queries + insights card | 2-3 days | Full-stack |
| 6-9 | FC-8: Gamification system (streaks + badges) | 3-4 days | Full-stack |
| 9-10 | FC-2 (continued): Budget alert + smart timing | 1 day | Backend |

**Sprint 2 deliverables:**
- Dashboard shows "You saved $47 this month"
- Household insights: "Your family loves Italian, conflicts on spice level"
- Cooking streaks visible on dashboard
- Achievement toasts on milestones
- Budget alert push when approaching weekly limit

**Files created/modified:**
- `lib/dashboard/financial-impact.ts` (new)
- `lib/food-os/impact-tracker.ts` (new)
- `components/dashboard/FinancialImpactCard.tsx` (new)
- `lib/household/memory-queries.ts` (new)
- `app/api/household/insights/route.ts` (new)
- `components/household/MemoryInsightsCard.tsx` (new)
- `lib/gamification/streaks.ts` (new)
- `lib/gamification/achievements.ts` (new)
- `components/gamification/StreakBadge.tsx` (new)
- `components/gamification/AchievementToast.tsx` (new)
- `app/api/cron/budget-alert/route.ts` (new)
- `lib/push/smart-timing.ts` (new)
- Migration: `user_achievements` table
- `lib/learning/learn.ts` (modify — wire impact tracker + achievement checks)

---

### Sprint 3 — Month 2 (Revenue + Advanced Features)

**Theme:** Monetization infrastructure + advanced intelligence

| Week | Item | Effort | Owner Focus |
|------|------|--------|-------------|
| 1 | LP-3: SMS Relay (Twilio integration) | 2-3 days | Backend |
| 1-2 | FC-2 (complete): Full push-to-pull with all nudge types | 2 days | Backend |
| 2-3 | FC-9: Variable reward mechanisms | 3-5 days | Full-stack |
| 3-4 | FC-1: Predictive grocery ordering (if API approved) | 1 week | Full-stack |

**Sprint 3 deliverables:**
- Non-app household members get SMS updates
- Complete proactive notification system (5+ nudge types)
- Mystery meals + ingredient challenges live
- Auto-drafted grocery carts (if Instacart API approved)

**Files created/modified:**
- `lib/sms/client.ts` (new)
- `lib/sms/templates.ts` (new)
- `app/api/sms/relay/route.ts` (new)
- `app/api/sms/webhook/route.ts` (new)
- `lib/gamification/variable-rewards.ts` (new)
- `lib/tonight/mystery-meals.ts` (new)
- `components/gamification/MysteryMealCard.tsx` (new)
- `lib/grocery/predictive-order.ts` (new)
- `app/api/grocery/auto-draft/route.ts` (new)

---

### Backlog — Month 3+ (Complex/External Dependencies)

| Item | Blocker | Revisit Trigger |
|------|---------|-----------------|
| FC-3: Advanced RAG | Need pgvector setup + embedding pipeline | After 50K meals in DB |
| FC-4: Walmart Marketplace API | API approval pending | On approval notification |
| FC-1: Instacart Connect (full) | API approval pending | On approval notification |
| Collaborative filtering | Need 10K+ users for data density | At 10K MAU milestone |
| Voice cooking interface | Market maturity | Q4 2026 review |
| Custom meal generation | RAG foundation required | After FC-3 complete |

---

## TECHNICAL DEPENDENCIES GRAPH

```
LP-5 (cleanup) ─── no deps ─── standalone
LP-1 (JSON-LD) ─── no deps ─── standalone
LP-4 (dedup) ─── no deps ─── standalone

FC-6 (seasonal) ─── no deps ─── standalone
FC-5 (price comparison) ─── no deps (estimated version) ─── standalone
                         └── FC-4 (Walmart API) for real prices

FC-2 (push-to-pull) ─── push infra (exists) ─── standalone
                     └── FC-8 (gamification) for streak-break notifications

LP-2 (financial impact) ─── needs impact tracker logic ─── standalone
FC-7 (memory queries) ─── household memory (exists) ─── standalone

FC-8 (gamification) ─── meal_signals (exists) ─── standalone
FC-9 (variable rewards) ─── FC-8 (gamification foundation) ─── depends on FC-8

LP-3 (SMS relay) ─── Twilio account ─── external dependency
FC-1 (predictive ordering) ─── Instacart API approval ─── external dependency
FC-4 (Walmart API) ─── Walmart API approval ─── external dependency
FC-3 (RAG) ─── pgvector + embeddings ─── infrastructure dependency
```

---

## EFFORT SUMMARY

| Category | Items | Total Effort |
|----------|-------|--------------|
| Build Next (Sprint 1-2) | LP-1, LP-2, LP-4, LP-5, FC-2, FC-5, FC-6, FC-7, FC-8 | ~3-4 weeks |
| Build Later (Sprint 3+) | LP-3, FC-1, FC-3, FC-4, FC-9 | ~4-6 weeks |
| Monitor | Voice, collab filtering, custom generation, regional | TBD |
| Never Build | Custom ML, real-time collab, native app, price scraping, social | $0 |

**Total engineering investment for all "Build Next" items: ~20-25 engineering days**

---

## KEY METRICS TO TRACK

| Metric | Baseline | Target (30 days) | Target (90 days) |
|--------|----------|-------------------|-------------------|
| Recipe rich results in Google | 0 | 50+ indexed | 200+ indexed |
| Push notification open rate | N/A | 15% | 25% |
| 7-day cooking streak users | 0% | 5% of DAU | 15% of DAU |
| Financial impact card engagement | N/A | 40% view rate | 60% view rate |
| Meal repeat rate (within 7 days) | Unknown | < 5% | < 2% |
| Grocery handoff conversion | Current baseline | +20% | +40% |
| DAU/MAU ratio | Current baseline | +10% | +25% |

---

## CONCLUSION

The low-priority items and future considerations represent **~8-10 weeks of focused engineering** if built sequentially. The recommended approach:

1. **Sprint 1** focuses on zero-dependency quick wins that improve SEO, quality, and proactivity
2. **Sprint 2** builds the retention flywheel (financial proof + gamification + memory intelligence)
3. **Sprint 3** adds revenue infrastructure and advanced engagement mechanics
4. **Backlog** items wait for external signals (API approvals, user scale, market maturity)

The single highest-ROI item across all categories is **FC-2 (Push-to-Pull Transition)** — the infrastructure already exists, and proactive notifications are the #1 differentiator between a "tool" and an "OS." Combined with **FC-8 (Gamification)**, these two features alone could increase DAU/MAU by 25-40%.

The single highest-revenue item is **FC-1 (Predictive Grocery Ordering)** — but it's blocked by external API approval. Apply immediately and build in Sprint 3 when approved.