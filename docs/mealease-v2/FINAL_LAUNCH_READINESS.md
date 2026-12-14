# MealEase AI 2.0 · Launch readiness

> Historical snapshot. See the [current pre-merge assessment](PRE_MERGE.md) for the full migration rehearsal and release decision.

**NO-GO for production. GO for continued local review.** A real local database exposed migration and compatibility failures that simulated requests had missed. The core account and dinner flows now work against a subset of the schema. A new project still cannot be provisioned from the complete migration history.

Reviewed on December 14, 2026 on `feature/mealease-v2-web-transformation`, starting at `dedf82ed`. Main stayed at `4727e6f4`. All work was local. No hosted deployment, live customer access, production migration, paid model request, Stripe operation, pricing change or license change occurred.

## Release decisions

| Gate | Evidence | Decision |
|---|---|---|
| Complete database | Empty local Supabase failed on 010. A separate attempt at 022 also failed. | Blocked |
| Account and storage | Real GoTrue, Mailpit, PostgREST and PostgreSQL on loopback. Two SDK accounts and a browser registration and recovery flow passed on the partial schema. | Partial |
| Stripe and entitlements | Local tier and price mapping tests. No Stripe sandbox calls. | Blocked |
| AI and quota service | Local model doubles, parser, ranking, correction and quota tests. No live model or distributed Redis calls. | Blocked |
| Security and privacy | Ordinary signed-in actions and synthetic account deletion exercised. No independent security assessment or cross-household isolation certification. | Blocked |
| Client quality | See automated checks and [screen evidence](#screen-evidence). Physical device and production network behavior remain open. | Local review |

## What changed

- The Favorites route now reads and writes the original saved_meals shape when optional metadata columns are missing. It keeps the richer write on installations supporting it. The retry is limited to missing-column responses. Both HTTP 500s on the original schema became 201 for creating and 200 for listing a saved dinner.
- Password recovery now validates the form on the server, checks the current signed-in user and uses the Supabase server client. The initial client-side recovery request failed in the isolated browser. The same local email and callback flow subsequently reached the password-updated screen. Existing password requirements were retained.
- The matcher rejects a negative amount such as -300 g as stock. It skips AI when the shortlist has no feasible pantry composition. A timeout clears the AI selection so retrying requires another opt-in. This conservative rule can skip a possible alternative outside the shortlist.
- Simultaneous plan status reads share one in-flight fetch and discard the result after completion. Planner callbacks now track preview days and household size. The client reuses the server entitlement type. Household and grocery code uses typed Supabase calls. Removed unused imports and corrected JSX text.
- The entry screen explains scanning or typing, the shared dinner and adjustable plates. Cooking progress has an accessible label. Grocery comparisons show “Check store” for low-confidence prices. Removed the unsupported first-position value badge. Preference prompts clear the fixed navigation and assistant controls.

## Real Supabase integration

The disposable project used the Supabase CLI and Docker Desktop on the developer machine. A PostgreSQL rehearsal using PGlite provided additional diagnostics. The latter did not establish Supabase integration. See [local setup and external staging prerequisites](local-staging.md) for the precise schema subset and test configuration. The local services and disposable volumes were removed after the checks.

| Workflow | Observed result |
|---|---|
| Signup, login, logout and persistence | Two new users received free profiles. SDK refresh, sign-out and fresh password sign-in succeeded. The original household, member, dietary preferences, pantry, private saved meal, Memory, weekly plan and grocery data matched on reread. |
| Email and recovery | Chrome created an account, followed the delivered Mailpit link to onboarding, signed out, requested a password reset, followed the second email and submitted a new password successfully. External delivery, OAuth, expired links and subsequent login with the changed password remain unverified. |
| App routes and refresh | Pantry creation returned 201. Reload retained the 300 g quantity. A private dinner appeared in Favorites. First-plan save returned 200 and a second save returned 409. Weekly grocery retrieval retained two carrots. |
| Normalized data | An early incomplete test grocery payload produced a normalized-write error even though the weekly JSON succeeded. The representative payload with item IDs, units and source metadata completed without that log. Normalized rows were not independently reconciled. |
| Privacy | The synthetic browser account deletion returned 200. The subsequent pantry request returned 401. This checks sign-out behavior. Full data erasure, retention, export, billing cleanup and backup policy require separate review. |
| Membership and RLS | Owner operations used ordinary authenticated clients with the selected migrations' policies in place. Two accounts read their own records. Invited membership, cross-household separation and the complete policy matrix were not established. |

**Database blockers.** On a clean local project 001–009 applied. Migration 010 failed at line 15 because onboarding_preferences was absent. The diagnostics also identified outdated index references to profiles.user_id, feature_usage.feature_name and referral tables, plus indexes created before unsubscribe_tokens. Migration 011 expects the missing onboarding table. Migration 022 failed at line 173 because meals was absent. An exploratory embedded PostgreSQL run with temporary dependencies also hit a non-immutable time predicate at line 307 and an owner_id mismatch. Household preferences need a reconciled baseline before 027. Duplicate 020 and 030 prefixes and the 021a filename need a migration history decision.

Keep historical files intact until the existing schema history is reconciled with a schema-only development baseline. The alternate db/schema.sql defines overlapping models. Applying both wholesale risks inconsistent table shapes. Establish a reviewed fresh-install baseline and a distinct additive upgrade path. Test both with synthetic accounts and data before any release.

## Billing, AI and operating controls

**Stripe.** The current product exposes Free and Plus. Internal pro and plus map to paid access. Migration 016 normalizes the historical family tier. There is no third independently purchasable Family Plus plan in the current checkout contract. Confirm product intent before changing it. Local tests cover mapping, profile variants, temporary access, preview behavior and quota decisions. There is no evidence yet for real test checkout, trial start, signed webhook delivery, idempotency, failed payments, cancellation, renewal, portal or entitlement refresh. Reconcile the older Plus price variable and monthly and annual mappings in the sandbox. Preserve existing prices.

**AI.** No dedicated model credentials were provided for the approved three-call ceiling. No live call was made. Tests simulated OpenAI and Anthropic output, alternate-provider failure handling, malformed responses, unsupported combinations, quota denial and photo correction. Live image accuracy, latency, camera hardware, provider fallback, cost accounting and network retries remain open. The in-process quota tests cannot validate Upstash across instances. Run a separate concurrency check for the scan and swap counters in approved staging.

**Recipe checks.** All 35 synthetic cases passed in tests/dinner-scenarios.test.ts. Eighteen expected a dinner and seventeen expected an empty result. Cases ranged from one to twelve diners, a 12-minute school night, six-person batches, vegetarian and vegan options, a no-cook bean lunch, cooked lentils, leftover chicken, cuisine choices, dietary exclusions, unknown quantities and an explicitly permitted one-egg deficit. Tests check declared preparation plus cooking time, equipment, servings, positive needs, the shopping amount, basic instruction presence and conservation across full and smaller plates plus the remainder. No physical kitchen timing or medical validation was performed. Nutrition remains approximate. The tests cannot certify allergen safety.

**Security scope.** Ordinary functional testing covered the signed-in lifecycle and input handling. No vulnerability discovery, bypass testing or independent audit was performed. Before launch obtain a separate review of authorization, household boundaries, logging and secret handling, upload processing, billing controls and usage accounting. Validate the deployment's actual environment independently. Local checks cannot establish the hosted settings.

## Regression and performance

| Check | Result |
|---|---|
| Clean dependency install | npm ci in an isolated archive. Next 16.2.12. No lockfile edits |
| Production build | Passed, 344 of 344 generated. Existing edge runtime and z-index notices |
| TypeScript and launch lint | Both passed |
| Full lint | 43 warnings, zero errors, down from 103 warnings. Existing rules retained |
| Domain and service tests | 77 passed, zero failures |
| Chrome Playwright | 38 passed, zero failures, 27.4 seconds across desktop and phone |
| Signed-in routes | All 20 reached a final HTTP 200 at desktop size, with two additional viewport checks per page |
| Built asset inventory | npm run perf:audit measured 4,374.9 KB across 93 JavaScript and CSS chunks. Largest chunk 346.9 KB. This covers the entire build |

The signed-in sweep covered dashboard, dashboard/cook, dashboard/household, dashboard/tonight, decide, family, grocery-list, pantry, planner, saved, leftovers, settings, budget, upgrade, insights, referral, meals, plan, onboarding and admin. The family and plan routes led to household and planner. The ordinary member reached the dashboard from admin. Administrator behavior remains unverified. Free previews and paywalls count as rendered pages. These checks do not prove all underlying operations. The later 401 followed intentional test-account deletion.

The reduced-motion screenshot sweep initially produced React hydration error 418 at /pricing. The reveal components now keep the same markup across environments and CSS respects the motion preference. The repeat logged no page exceptions or horizontal overflow. The new regression checks both billing controls with reduced motion. No checkout was submitted. Remaining lint debt includes explicit any types, unused declarations, hook dependencies, render behavior and image optimization. Review those by feature before further refactoring.

| Local Chrome width | Largest paint observed | Load event | Same-origin resources | Transfer including document |
|---|---:|---:|---:|---:|
| 390 | 808 ms | 813 ms | 31 | 571,357 bytes |
| 768 | 200 ms | 335 ms | 31 | 571,357 bytes |
| 1280 | 112 ms | 146 ms | 80 | 781,834 bytes |

One home navigation per fresh browser context, in the order shown, on loopback with reduced motion, service workers blocked and external services offline. The browser recorded the last largest-contentful-paint entry available after a 1.3 second observation window. No CPU or network throttling. The first visit includes server warmup. This is a local diagnostic, not a field performance claim. Compare prefetch traffic and repeat under representative mobile networking on staging. A dashboard navigation previously issued three concurrent status requests. The repeat observed two reads on dashboard and one on planner. No status throttling occurred in the real local sweep.

## Screen evidence

The first 13 rows are production-build captures. Ingredient and cooking panels use the real recommendation function in a local response fixture. The last eight rows use the local Supabase development server with a synthetic free account. The development indicator is visible in those images. No production customer data appears. The final reduced-motion change was rechecked in the public sweep. The signed-in set predates that last change.

| Screen | Phone | Tablet | Desktop |
|---|---|---|---|
| Home | [390](launch/390-home.jpg) | [768](launch/768-home.jpg) | [1280](launch/1280-home.jpg) |
| Scan controls | [390](launch/390-scan.jpg) | [768](launch/768-scan.jpg) | [1280](launch/1280-scan.jpg) |
| Ingredient review | [390](launch/390-input.jpg) | [768](launch/768-input.jpg) | [1280](launch/1280-input.jpg) |
| Portions | [390](launch/390-plates.jpg) | [768](launch/768-plates.jpg) | [1280](launch/1280-plates.jpg) |
| Cooking | [390](launch/390-cook.jpg) | [768](launch/768-cook.jpg) | [1280](launch/1280-cook.jpg) |
| Feedback | [390](launch/390-feedback.jpg) | [768](launch/768-feedback.jpg) | [1280](launch/1280-feedback.jpg) |
| Return visit | [390](launch/390-return.jpg) | [768](launch/768-return.jpg) | [1280](launch/1280-return.jpg) |
| Login | [390](launch/390-login.jpg) | [768](launch/768-login.jpg) | [1280](launch/1280-login.jpg) |
| Signup | [390](launch/390-signup.jpg) | [768](launch/768-signup.jpg) | [1280](launch/1280-signup.jpg) |
| Pricing | [390](launch/390-pricing.jpg) | [768](launch/768-pricing.jpg) | [1280](launch/1280-pricing.jpg) |
| Meal library fallback | [390](launch/390-meals.jpg) | [768](launch/768-meals.jpg) | [1280](launch/1280-meals.jpg) |
| Demo scanner | [390](launch/390-demo-scan.jpg) | [768](launch/768-demo-scan.jpg) | [1280](launch/1280-demo-scan.jpg) |
| Recovery | [390](launch/390-forgot-password.jpg) | [768](launch/768-forgot-password.jpg) | [1280](launch/1280-forgot-password.jpg) |
| Onboarding | [390](launch/390-signed-onboarding.jpg) | [768](launch/768-signed-onboarding.jpg) | [1280](launch/1280-signed-onboarding.jpg) |
| Dashboard | [390](launch/390-signed-dashboard.jpg) | [768](launch/768-signed-dashboard.jpg) | [1280](launch/1280-signed-dashboard.jpg) |
| Pantry | [390](launch/390-signed-pantry.jpg) | [768](launch/768-signed-pantry.jpg) | [1280](launch/1280-signed-pantry.jpg) |
| Planner | [390](launch/390-signed-planner.jpg) | [768](launch/768-signed-planner.jpg) | [1280](launch/1280-signed-planner.jpg) |
| Groceries | [390](launch/390-signed-grocery-list.jpg) | [768](launch/768-signed-grocery-list.jpg) | [1280](launch/1280-signed-grocery-list.jpg) |
| Favorites | [390](launch/390-signed-saved.jpg) | [768](launch/768-signed-saved.jpg) | [1280](launch/1280-signed-saved.jpg) |
| Settings | [390](launch/390-signed-settings.jpg) | [768](launch/768-signed-settings.jpg) | [1280](launch/1280-signed-settings.jpg) |
| Upgrade | [390](launch/390-signed-upgrade.jpg) | [768](launch/768-signed-upgrade.jpg) | [1280](launch/1280-signed-upgrade.jpg) |

The first screen now invites users to scan or type, review amounts and choose one dinner. The sample used seven eggs, spinach and cheddar. Adding an egg to plate one and reserving a quarter portion from plate two retained the shared base dinner. Physical camera permissions, VoiceOver, Safari and large text remain open. Review public pricing claims and trial wording against actual sandbox terms.

## Staging, launch and rollback

1. Reconcile the schema and version history. Run clean installation and upgrade rehearsals against disposable databases. Verify invited members, private and shared data, retention, deletion and normalized writes. Complete the independent review above.
2. With authorization, provision a separate staging project using the [configuration checklist](local-staging.md). Verify redirects, email capture, cron destinations, observability and function timeouts. Complete sandbox billing and provider checks, then repeat automated and physical-device tests with synthetic accounts.
3. Preserve Tonight, the planner, both scan experiences, JSON and normalized plan stores, both Stripe mapping paths and existing redirects until parity is demonstrated. Review the [mobile contracts](mobile-contracts.md) before native development. No mobile app was created.
4. Obtain explicit approval before publication, merge, deployment or database changes. Record a working deployment ID, previous environment settings and verified recovery point. Confirm the exact candidate commit and passing CI. Use only reviewed backward-compatible changes in the release window. Smoke test sign-in, dinner, saved week, grocery reload and plan access.
5. Pause rollout for sign-in failures, incorrect plan access, repeated webhook processing, missing saved data, unexpected model spend or sustained errors. Restore the previous deployment and configuration. Preserve newer writes and reconcile affected records. Do not automatically reverse SQL, restore over newer data or replay billing events. Recheck core flows before resuming.

## Local commits and file inventory

Application and test changes since dedf82ed follow. The documentation commit adds this report, local-staging.md and the 63 linked images under launch/ and updates mobile-contracts.md.

```text
79847ea1 refactor: type household database calls and clean up UI and API lint findings
68a86def fix: reject negative stock, avoid infeasible AI requests and clarify dinner feedback
e328a08a fix: restore Favorites on the original schema and complete recovery through the signed-in server client
b8074392 fix: clarify missing store prices, position preference prompts and share concurrent plan reads
dc7fa0b3 fix: preserve pricing markup for reduced motion and verify interval switching

app/(auth)/reset-password/actions.ts
app/(auth)/reset-password/page.tsx
app/(auth)/reset-password/reset-password-form.tsx
app/(auth)/reset-password/schema.ts
app/api/content/meals/route.ts
app/api/dashboard/route.ts
app/api/decide/route.ts
app/api/family/household/route.ts
app/api/family/invite/route.ts
app/api/family/meal-approval/route.ts
app/api/family/members/[id]/route.ts
app/api/family/members/route.ts
app/api/family/workspace/route.ts
app/api/grocery-list/route.ts
app/api/grocery/handoff/route.ts
app/api/household/autonomous-actions/route.ts
app/api/pantry/match-v2/route.ts
app/api/signal/route.ts
app/faq/page.tsx
app/features/budget-intelligence/page.tsx
app/features/weekly-autopilot/page.tsx
components/budget/BudgetDrawer.tsx
components/grocery/ProviderComparisonCard.tsx
components/instant/DinnerView.tsx
components/instant/InstantMeal.tsx
components/leftovers/LeftoverCookedPrompt.tsx
components/motion/ScrollReveal.tsx
components/motion/StaggerGroup.tsx
components/motion/reveal.module.css
components/onboarding/ProgressiveProfilePrompt.tsx
components/onboarding/StepBudget.tsx
components/onboarding/StepDietary.tsx
components/onboarding/StepDislikes.tsx
components/onboarding/StepHouseholdSize.tsx
components/onboarding/StepSkillLevel.tsx
components/plan/AutopilotRunner.tsx
components/plan/GroceryListSheet.tsx
components/plan/SwapMealModal.tsx
components/planner/WeeklyPlannerV2.tsx
components/pricing/PricingContent.tsx
components/scan/ScanCamera.tsx
lib/ai/meal-generator.ts
lib/family/service.ts
lib/instant/hybrid.ts
lib/instant/ingredients.ts
lib/motion/variants.ts
lib/paywall/use-paywall-status.ts
tests/browser/public.spec.ts
tests/dinner-scenarios.test.ts
tests/local-account.mjs
tests/local-supabase.mjs
```
