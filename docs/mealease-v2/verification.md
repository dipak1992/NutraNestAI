# MealEase 2.0 local verification · Phase 1

> Historical snapshot. See the [current pre-merge assessment](PRE_MERGE.md) for the full migration rehearsal and release decision.

For the latest results, read the [continuation report](implementation-report.md).

Reviewed against main at 4727e6f4 on the local branch feature/mealease-v2-web-transformation. The application code tested ends at 46a4950d. No publication, deployment, production migrations, billing, visibility or licensing changes.

**Ready for local product review. Hold production approval.** The browser flows and deterministic engine work locally. Provider-backed account, household, subscription, quota and persistence paths remain unverified.

[Desktop entry](screens/home-desktop.jpg) · [Mobile entry](screens/home-mobile.jpg) · [Mobile dinner](screens/dinner-mobile.jpg) · [Product audit](product-audit.md)

## Local checks

Ran in a separate clean copy with no private application environment, Node 24.14.1, npm ci, Next 16.2.12 and React 19.2.9. The original working directory had different installed versions, including Next 16.2.4. Its dependencies were left untouched. No manifest or lockfile changes.

| Check | Before | After |
|---|---|---|
| npm run typecheck | Pass | Pass |
| npm run lint:launch | Pass | Pass |
| npm run lint | 112 warnings, no errors | 112 warnings, no errors |
| npm test | 15 passed | 26 passed |
| npm run build | 343 generated | 343 generated |
| PLAYWRIGHT_CHANNEL=chrome npm run test:e2e | 20 passed | 30 passed |

The build reported edge rendering and unsupported z-index notices. npm ci reported deprecated node-domexception. Dependency installation and compilation were checked. This was not a comprehensive dependency review.

Chrome at 1280 × 800 and 390 × 844 covered the sample, plate customization, cooking, voluntary memory and deletion, photo correction and rate-limit recovery, shopping consent, guest pantry exclusions, signup handoff, generators and existing public navigation. The new Playwright cases run the real recommendation function in a local request fixture. They simulate photo responses and block external requests. The Next route is independently exercised using NextRequest. An isolated production server without Upstash returned 429 as designed. Production origin and rate-limit rules are unchanged.

A temporary development harness rendered the member widget with a two-person household and dairy excluded. Mock pantry and leftover responses supplied eggs, peas, oil and cooked rice, plus expired and inactive items. The latter were unavailable for selection. The real development POST returned 200 and golden egg rice with peas. This test exposed the mobile status overlay that obstructed submission. The repeat passed after moving status into normal flow. No fixture route ships in the branch.

Home and dinner results matched the viewport at 320, 390, 768, 1024 and 1280 pixels. A separate Chrome smoke pass at 390 pixels with dark color preference requested 58 fixed page URLs and 186 generated page URLs. All 186 generated pages and 38 fixed URLs returned HTTP 200. This was an initial render check. It does not establish that forms, redirects, modal dialogs or account operations completed. For example, an empty first-plan handoff navigates to onboarding.

The following 20 requests returned 500 in the environment without Supabase configuration. Server logs reported a missing Supabase project URL and key. These results require an isolated configured environment for diagnosis.

- /admin, /budget, /dashboard, /dashboard/cook, /dashboard/household, /dashboard/tonight, /decide
- /family, /grocery-list, /insights, /leftovers, /meals, /onboarding, /pantry
- /plan (redirects to /planner), /planner, /referral, /saved, /settings, /upgrade

## What the result means

The original guest case now gives three servings of spinach and cheddar omelette in 12 minutes. The recipe needs six eggs, 90 g fresh spinach and 75 g cheddar. Unspecified quantities prompt a check. Four eggs with sufficient spinach and cheddar require explicit permission to show a shopping result. Only the two-egg deficit enters the first-plan list.

Five curated recipes support quantified instant results. Time, equipment, exclusions and ingredient availability are checked before preference ranking. The service considers the last saved version, use-soon items, cooking time, goals and a recent pass. The stock list needs explicit selection. A favorite can repopulate ingredient names for review without assuming amounts remain. There is no cross-device synchronization. The broader library link opens separately without applying Instant Meal filters.

Food photos are illustrative. Energy and protein use approximate per-unit constants in lib/instant/recommend.ts and equal base servings. Smaller portions leave a remainder. The extra egg is optional, requires confirmed stock and five minutes of available cooking time. Optional seasonings, brand variation and unequal distribution of sides can change actual values. These estimates have no item-by-item nutritional validation. [USDA FoodData Central](https://fdc.nal.usda.gov/faq/) is a reference for future ingredient mapping. Cooking instructions use [FoodSafety.gov temperature guidance](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures). Ingredient matching cannot certify allergen safety, cross-contact, storage or suitability for individual medical needs.

## Before release

1. Run signup, login, recovery, member profile and household reads with synthetic accounts in an isolated Supabase project. Confirm plan insertion, duplicate-week preservation, normalized records and grocery quantities under the deployed row policies.
2. Rehearse guest and member scan quotas with test providers, including denied camera access, low-confidence images, slow responses and account upgrades. Exercise billing in test mode and verify existing entitlements.
3. Verify older clients handle no-match responses. Test with representative family inventories and expand validated recipes, preparation aliases and nutrition references. A narrow catalog can yield no result for ordinary pantry lists.
4. Check keyboard and screen reader use, real phone cameras, performance, five-second comprehension and analytics delivery. The route smoke pass excluded live invite, share and account-specific identifiers.
