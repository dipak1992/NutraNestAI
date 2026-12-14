# MealEase AI 2.0 · Web implementation review

> Historical snapshot. See the [current pre-merge assessment](PRE_MERGE.md) for the full migration rehearsal and release decision.

**GO for local product review. NO-GO for production.** The dinner journey works locally. The strongest signed-in evidence uses an in-memory service on loopback. Real account recovery, household persistence, billing, provider behavior and distributed quotas still require isolated integration tests.

Reviewed the eight Phase 1 commits from 4727e6f4 through 5f97fb2b, the [product audit](product-audit.md) and [original verification](verification.md). This report covers the continuation on `feature/mealease-v2-web-transformation` through application commit 8bac78e1 and focused test 7d0ad61a. Local main remains at 4727e6f4. No publication, production data access, migration execution, pricing, license or mobile application changes.

## Try the primary journey

Start with seven eggs, 90 g spinach and 75 g cheddar for three people in 20 minutes. Choose three quarters for the second plate, keep spinach separate and add an extra egg for the first person. The base uses six eggs. The topping brings the total to seven and the time to 17 minutes. The remaining quarter serving stays visible. Finish the five cooking steps and opt in to remembering the version. Reopening offers ingredient review without assuming the same quantities are still available.

| Screen | Desktop 1280 | Tablet 768 | Phone 390 |
|---|---|---|---|
| Home | [1280 px](journey/1280-home.jpg) | [768 px](journey/768-home.jpg) | [390 px](journey/390-home.jpg) |
| Ingredient review | [1280 px](journey/1280-input.jpg) | [768 px](journey/768-input.jpg) | [390 px](journey/390-input.jpg) |
| Portions and amounts | [1280 px](journey/1280-plates.jpg) | [768 px](journey/768-plates.jpg) | [390 px](journey/390-plates.jpg) |
| Cooking | [1280 px](journey/1280-cook.jpg) | [768 px](journey/768-cook.jpg) | [390 px](journey/390-cook.jpg) |
| Feedback | [1280 px](journey/1280-feedback.jpg) | [768 px](journey/768-feedback.jpg) | [390 px](journey/390-feedback.jpg) |
| Next visit | [1280 px](journey/1280-return.jpg) | [768 px](journey/768-return.jpg) | [390 px](journey/390-return.jpg) |

The input and portions captures show the full meal panel. Other captures show the viewport. Chrome used the production build, reduced motion, no external calls and a local response from the real matching function. The signed-in test separately submitted a real development request.

## Changes and tradeoffs

- **Matching.** The five original dinners remain available. The engine also considers the recipe catalog, pantry combinations and optional AI compositions. It filters by restrictions, preparation state, equipment, time and shopping permission before ranking by availability, urgency, household preferences, prior picks and effort. Ambiguous amounts need review. Unsupported exclusions stop matching. A catalog sweep returned the original recipe in the top three for 131 of 487 input lists using each recipe's ingredient names and yield, stove plus oven, no time cap or shopping. This measures retrievability with ideal names. It does not measure household satisfaction or nutritional accuracy.
- **AI.** An explicit signed-in request uses the existing Tonight swap allowance and shared text service. The model selects a structured combination of supported foods and a method. The server validates the proposal and computes quantities, timing and steps. Invalid results, provider errors and quota denials leave local matches available. A failed provider request can still consume an allowance. Arbitrary text input is accepted within schema limits. Unfamiliar preparations, unsupported units and ingredients outside the catalog or composition rules can yield no meal.
- **Plates.** One batch supports different shares, a remainder and an optional whole egg when stock and time permit. Energy and protein are estimated where constants exist. Unknowns remain unavailable. There are no calorie prescriptions. Ingredient matching cannot certify allergens, cross-contact, storage conditions or the suitability of a meal for an individual.
- **Photo review.** Guest and account flows use the existing server scan routes. The editor keeps names and uncertain quantity hints separate, accepts corrections and offers typing after errors. Provider output was simulated. Camera hardware and live recognition accuracy remain untested.
- **Account and planning.** The dashboard carries household constraints and flags incomplete reads. Profile reads support older columns and temporary Plus access. Pantry selection follows the Plus display gate. Favorites store the adjusted recipe, while opt-in Plus Memory stores the user's version in the existing household memory table. Guests and free accounts use device memory. An explicit grocery action sends only measured shortfalls. It checks Plus on the server and guards an existing row by its update time. A schema warning cannot display as success. The planner handoff avoids replacing a full week. A local planner edit still needs verification after a second-device reload. The original whole-list save path remains separate.
- **Interface.** Reviewed entry, photo correction, login and signup, onboarding, dashboard, portions, cooking, pantry, planning, groceries, household preferences, settings, pricing and upgrade screens. Simplified setup and navigation, removed misleading savings claims from key upgrade views, improved failure messages, separated uncertain photo hints and corrected a dashboard hydration issue. The primary flow received the most visual work. Legacy pages still vary in styling. The review used Chrome with synthetic data. Screen reader, keyboard-only, real iPhone camera, Safari, large text and external billing screens need further review.

## Verification

A clean archive plus the continuation files used npm ci, Next 16.2.12 and Chrome without private environment files. The existing workspace dependencies were left untouched.

| Check | Phase 1 | Continuation |
|---|---|---|
| npm run build | 343 generated | Passed, 344 generated. Edge runtime and z-index notices remain |
| npm run typecheck | Passed | Passed |
| npm run lint:launch | Passed | Passed |
| npm run lint | 112 warnings | 103 warnings, zero errors |
| npm test | 26 passed | 40 passed |
| PLAYWRIGHT_CHANNEL=chrome npm run test:e2e | 30 passed | 36 passed |
| Synthetic account | Partial widget test | Full route sweep plus separate dinner and persistence test passed |

Domain tests include vegetarian tofu bowls, cooked and uncooked grains, leftover chicken, different yields, unavailable equipment, no-cook meals, exclusions, time caps, cuisine ranking, insufficient quantities, no match, rejected model proposals, provider failure, scan validation, plate accounting, tier differences and grocery merging. Browser tests cover manual recovery, uncertain photos, edits, signup shortfalls, saved versions and sign-in retry. Remaining lint findings include weak types, unused declarations, React hook and rendering warnings, image elements and text escaping. No blanket rule suppressions were added.

## The 20 earlier HTTP 500s

The initial environment lacked Supabase configuration. Public route matching also confused meal pages with protected routes. The application now distinguishes public content, missing service configuration and account access. Absent configuration still prevents account use.

| Paths | No Supabase configuration | Configured loopback member |
|---|---|---|
| /meals | 200 with public fallback | 200 |
| /dashboard, /dashboard/cook, /dashboard/household, /dashboard/tonight, /decide, /budget, /grocery-list, /insights, /leftovers, /onboarding, /pantry, /planner, /referral, /saved, /settings, /upgrade | 503 with service explanation | 200 on each route, including applicable free previews or upgrade screens |
| /family, /plan | 503 | Redirected to /dashboard/household and /planner respectively |
| /admin | 503 | Ordinary member redirected to /dashboard. Administrator access and MFA remain untested |

The desktop sweep checked all 20. Phone and tablet runs repeated eight core account pages each. No uncaught browser errors or horizontal overflow were observed in those checks. A 200 document does not prove its background operations succeeded. The rapid sweep produced 429 responses on paywall status and cooking feedback. The separate focused run recorded a 200 cooking signal, meal signal and preference snapshot. It also verified a 402 free grocery addition, 200 Plus addition with an 80 g carrot line, pantry selection, saving a tofu and broccoli dinner, cooking, and reopening Memory and Favorites. No rate limit was disabled.

To reproduce in a fresh archive without real environment files, run npm ci and start the development server with the following loopback-only settings. Run the fixture from a second terminal in the archive. Use a separate server run for the focused case. Chrome must be installed.

```sh
env -i PATH="$PATH" HOME="$HOME" NEXT_TELEMETRY_DISABLED=1 \
  NEXT_PUBLIC_SITE_URL=http://localhost:3251 APP_ALLOWED_ORIGINS=http://localhost:3251 \
  NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3252 NEXT_PUBLIC_SUPABASE_ANON_KEY=test-fixture \
  node node_modules/next/dist/bin/next dev -H 127.0.0.1 -p 3251

node tests/member-loopback.mjs
node tests/member-loopback.mjs --dinner
```

## Release blockers

1. **Supabase and database.** Docker was unavailable and no isolated Supabase project was configured. The fixture simulates OTP delivery, the callback and selected table operations. It cannot validate SQL, row policies, triggers, profile variants in deployed schemas, multi-member access or durable storage. Exercise new and existing accounts, sign-out, session renewal, recovery, cross-device reload, competing edits and first-plan conflicts against a disposable database. Verify weekly plan columns, normalized writes, scan usage, feature usage RPCs and migration 031 Household Memory. No new migration was added.
2. **Billing and entitlements.** Verify Stripe test checkout, cancellation, renewal, portal, webhook processing and entitlement refresh for free, paid and temporary accounts. Check the existing stock APIs and plan preview limits across clients. The local picker and grocery tests cover only a subset. No live Stripe operation was attempted.
3. **Providers and quotas.** Verify actual OpenAI vision and text, Anthropic fallback, rejected images, provider timeouts and costs with synthetic inputs. Test distributed Upstash limits and concurrent scan and swap counts. Separate quota checks and increments may race. The development limiter cannot prove production behavior.
4. **Product acceptance.** Review catalog timing and unit conversions, food exclusions, nutrition estimates, camera accessibility and device-specific rendering. Finish the account, billing and cross-device checks above before approving release. See [mobile boundaries](mobile-contracts.md) before starting native work.

## Modified files

The following application and test paths are relative to the repository root and compared with 5f97fb2b. Documentation also adds this report, mobile-contracts.md and the 18 linked JPEGs under docs/mealease-v2, and updates verification.md.

```text
app/(app)/admin/page.tsx
app/(app)/budget/loader.ts
app/(app)/dashboard/cook/page.tsx
app/(app)/dashboard/household/page.tsx
app/(app)/dashboard/new-dashboard-client.tsx
app/(app)/dashboard/page.tsx
app/(app)/saved/page.tsx
app/(app)/upgrade/page.tsx
app/(app)/upgrade/upgrade-client.tsx
app/api/dashboard/route.ts
app/api/decide/swap/route.ts
app/api/grocery-list/route.ts
app/api/household/dinner/route.ts
app/api/onboarding/route.ts
app/api/scan/demo/route.ts
app/api/scan/fridge/route.ts
app/api/start-plan/route.ts
app/demo/scan/scan-demo-client.tsx
app/meals/page.tsx
app/onboarding/page.tsx
app/sitemap.ts
components/auth/EmailAuthForm.tsx
components/instant/DinnerView.tsx
components/instant/InstantMeal.tsx
components/instant/meal.module.css
components/leftovers/LeftoverRecipeSuggestions.tsx
components/onboarding/OnboardingPromptPopup.tsx
components/onboarding/OnboardingShell.tsx
components/paywall/ProPaywallCard.tsx
components/settings/SectionBilling.tsx
lib/ai/stateful-memory.ts
lib/content/public.ts
lib/dashboard-messages.ts
lib/instant/catalog.ts
lib/instant/combinations.ts
lib/instant/hybrid.ts
lib/instant/ingredients.ts
lib/instant/memory.ts
lib/instant/portions.ts
lib/instant/recommend.ts
lib/learning/learn.ts
lib/paywall/feature-copy.ts
lib/paywall/profile.ts
lib/paywall/server.ts
lib/paywall/tonight-quota.ts
lib/planner/custom-item.ts
lib/planner/store.ts
lib/scan/gating.ts
lib/scan/openai-vision.ts
lib/scan/vision-schemas.ts
lib/supabase/middleware.ts
proxy.ts
stores/onboardingStore.ts
tests/browser/instant.spec.ts
tests/hybrid.test.ts
tests/member-loopback.mjs
```
