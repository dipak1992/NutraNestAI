# MealEase AI 2.0 mobile development handover

**Web implementation frozen on 14 December 2026.** Use the source branch `feature/mealease-v2-web-transformation` in `dipak1992/NutraNestAI`, reviewed through `ef1f4ac0`. Pin the exact web commit used for contract fixtures. Confirm which revision a server runs before pointing a device at it. The feature APIs have no verified production rollout. This document defines the starting point for a separate React Native and Expo repository.

**Start with a fixture-backed dinner flow.** Native authentication, shared access and purchases need staging verification before any release. No mobile app, Apple product or RevenueCat integration was created in the web repository.

## 1. System boundaries

| Layer | Current web implementation | Mobile responsibility |
|---|---|---|
| Presentation | Next.js 16 App Router, React 19, client components and Zustand stores | Build native screens and navigation. Keep UI state local. Replace browser storage, server actions and DOM interactions. |
| HTTP | `app/api/**/route.ts`, input validation, `proxy.ts`, `lib/api-response.ts` | Use one typed HTTP client with per-route runtime decoders. Check status and content type before parsing. |
| Identity and persistence | Supabase Auth, PostgreSQL with RLS, `lib/supabase/server.ts`, server-only service client | Authenticate the user, keep local state segregated, submit authorized requests. Keep privileged writes on the server. |
| Meal decisions | `lib/instant`, `lib/engine`, `lib/ai`, `lib/scan`, `lib/planner` | Collect constraints, review photo guesses, show choices, portions, instructions and shortages. Keep provider selection and enforcement on the backend. |
| Access | `lib/paywall`, `lib/stripe`, server webhooks, usage RPCs and Upstash | Display server-reported access. Refresh after account or purchase changes. Never derive access from a successful redirect. |

The API inventory describes **current web handlers**, not a versioned public API. Cross-check [mobile contracts](mobile-contracts.md), the linked route sources and [release evidence](PRE_MERGE.md). Maintain sanitized JSON contract fixtures in the native repository. Do not import the web application as a dependency.

## 2. Authentication and household boundaries

The website calls `POST /api/auth/otp` with `{email, mode, next?, captchaToken?}`, where mode is login or signup. A response of `{ok:true}` acknowledges the request. The browser completes the email callback at `/auth/callback`. The SSR client reads Next cookies and protected handlers resolve the current user. Sign-out uses `POST /api/auth/signout`. Web password reset uses a server action. Account deletion is a separate destructive operation at `DELETE /api/settings`.

For native development, register a distinct staging bundle ID, URL scheme and redirect allowlist in a dedicated Supabase project. Follow [Supabase native redirects](https://supabase.com/docs/guides/auth/native-mobile-deep-linking). Test PKCE sign-in and recovery from foreground, cold start, expired links and cancellation. Establish an approved native session transport for the API before building signed-in screens. There is no verified bearer-token contract for these web routes. Do not copy browser cookies or relax browser origin checks.

Use a tested session storage adapter backed by [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/). Serialize refresh attempts, resume refresh on foreground, stop background work on sign-out, and clear user-specific queries, local drafts, photos and purchase identity when accounts change. Scope cache keys by environment, user, household and week. Never record tokens, email links, photos or household dietary data in logs.

A household member profile records a diner. A login and permission to edit a household are separate concepts. Treat invitation, acceptance, role changes and removal as server-controlled transitions. Never trust a selected household ID as proof of membership.

| Web endpoint | Request and response |
|---|---|
| `GET /api/family/members` | Returns household, members, summary, tier, maxMembers, upgradeMessage and engineOverrides. This route can initialize a household. |
| `POST /api/family/members` | Send first_name and role (adult, teen, child, toddler or baby). Optional fields include dietary_type, allergies_json, foods_loved_json, foods_disliked_json, portion_size and spice_tolerance. Expect `{ok,member}`. |
| `PATCH /api/family/household` | Paid name update with `{name}`. Returns `{ok,household}`. Handle 403 separately from a missing session. |
| `GET /api/family/workspace` | Returns household, weekStart, members, votes, events, handoffs and coordination. Empty lists may reflect partial reads. |
| `POST /api/onboarding` | Use the route's onboarding schema. Read `{ok,userId,preferencesSaved}`. Check preferencesSaved before showing a persistence confirmation. |

Account settings, onboarding preferences, household preferences, dietary choices and per-member preferences have different storage and access rules. Preserve explicit exclusions when preparing a meal request. Verify the resolved constraints with the user when any preference source is unavailable. Test two owners and invited, accepted and removed members on staging. The local two-owner read test does not establish the shared-member permission matrix.

## 3. Instant Meal, cooking and nutrition

Send JSON to `POST /api/start-plan`. This sample requests the instant response without a paid generation.

```json
{
  "householdSize": 2,
  "pantryItems": ["3 eggs", "60 g spinach", "50 g cheddar"],
  "dietary": [],
  "instant": {
    "minutes": 20, "equipment": "stove", "only": true,
    "separate": true, "goal": "quick", "ai": false
  }
}
```

Use 1–12 diners, up to 40 stock strings and 20 exclusions, each at most 80 characters. The instant object is strict. Minutes range from 0 to 999 with 0 meaning any duration. Equipment is none, stove or oven. Goals are quick, protein, budget, picky, healthy or leftovers. Optional fields include cuisine, priority, recent and favorite. Omit unknown fields.

- **With instant** read `{choices,unresolved,nextTime?,nextShopping?,notice?}`. A 200 can contain zero to three dinners. Show unresolved inputs and alternatives. Each Dinner has meal, needs, source, kcal, protein, picture, favorite, extraEgg, toppingMinutes and tip. Sources are curated, library, pantry or ai. Each need has name, unit, amount, status and short. Keep have, check and missing distinct. Buy only confirmed positive shortfalls.
- **Without instant** read `{meal,plan,groceryList,activation}`. Preserve this shape for first-plan saving. The request schema, response branches and older dietary fallback live in [start-plan](../../app/api/start-plan/route.ts).
- **Recommendation flow** uses ingredient parsing and unit normalization, recipes and catalog candidates, constrained pantry combinations, availability, equipment, time and preference ranking. The optional AI path in [hybrid.ts](../../lib/instant/hybrid.ts) requires eligible stock, an authenticated account and an available swap. It validates a structured composition against known ingredients and methods. Local matches and a notice can survive provider failure. Do not automatically repeat billable requests.
- **Portions** follow [portionPlan](../../lib/instant/portions.ts). Keep the batch fixed. Each plate gets batch quantity × share ÷ servings. A three-quarter share reserves the remaining quarter. Optional extra egg goes once to the first plate when available. Calories and protein are estimates. Preserve null for unknown values. Keep unrounded quantities until display. Do not infer personalized nutritional targets from age or profile alone.
- **Cooking** uses the selected SmartMealResult and recipe steps. Keep current step, completed steps and timers local to the recipe ID and user. Reconcile timers after backgrounding. Send `POST /api/signal` with `{"mealId":"fixture","signal":"cooked"}` and optional flat context. Expect `{success:true,data:{recorded:true}}`. Separate feedback failures from saved meals and weekly writes.
- **Remembered dinner** uses `POST /api/household/dinner` for Plus. Send id, title, optional ingredients, plates (1 or 0.75 per plate), extra, spicy, soft and separate flags. Send literal JSON null to forget. Read the web dashboard integration before assuming a dedicated native read endpoint.

## 4. Camera, stock, favorites and planning

For Snap & Cook use `POST /api/scan/demo` for guests or `POST /api/scan/fridge` for authenticated members. Send multipart fields `image` and `mode=ingredients`. Let the networking library generate the boundary. Normalize orientation, strip unnecessary metadata and convert HEIC to JPEG locally. The image validator accepts JPEG, PNG and WebP up to 5 MiB. Test the hosted upload limit separately. Request camera access at the point of use and offer manual entry.

Expect an ingredients array of at most 30 entries, for example `{"ingredients":[{"name":"tomato","confidence":0.86,"estimate":"2"}]}`. Confirm names, quantities and preparation with the user. Estimates are suggestions. Handle empty results, 413 size, 415 type, 429 allowance and 502 recognition failure. Do not persist raw photos by default.

| Endpoint | Contract and client behavior |
|---|---|
| `GET /api/pantry`, `POST /api/pantry` | Read `{success,data}`. Create with name and optional category, quantity, unit, expires_at. A successful create returns 201. Delete via `DELETE /api/pantry?id=<uuid>`. |
| `GET /api/leftovers`, `POST /api/leftovers` | GET returns an array directly. POST requires name, servingsRemaining and expiresAt. Other fields include cookedAt, mainIngredients, sourceRecipeId and notes. Expect an enriched record with 201. Distinguish cooked ingredients from raw stock. |
| `POST /api/content/meals` | Send `{meal,source:"tonight"}` with a SmartMealResult including id and title. Expect 201 with `{id,slug}`. GET the collection's meals array or the individual `/api/content/meals/{id}` record for cooking details. |
| `POST /api/start-plan/save` | Send `{weekStart,plan,groceryList,activation?}`. Expect `{ok:true}`. A 409 preserves the existing week. Reload and ask before replacing data. |
| `POST /api/weekly-plan` | Send weekStart and baseRequest matching smartMealRequestSchema. Optional pantryItems, storeFormat and learnedBoosts. Returns meals, groceryList, isPreview and previewDays. A preview can have a null groceryList. |
| `GET /api/grocery-list?weekStart=YYYY-MM-DD` | Read weekStart and nullable groceryList. Surface schemaWarning when supplied. Keep the server's week key across time zones. |
| `PATCH /api/grocery-list` | For Plus dinner additions send weekStart and dinnerItems with name, unit, quantity and note. Check the response, reload the week and preserve checked lines. Avoid blind retries of additions. |

The web planner uses weekly_plans JSON and also writes normalized plan and grocery tables. Do not dual-write from a device. Verify conflict handling and the authoritative read path before enabling offline writes.

## 5. Access, metering and billing

`GET /api/paywall/status` returns PaywallStatus directly. Read isAuthenticated, tier, isPro, isTempPro, tempProUntil, bonusDays, effectivePlanPreviewDays, freePlanPreviewDays, freeTonightSwipeLimit and freeDailyGenerations. Plus maps to pro internally. Fetch on sign-in, foreground, purchase or restore and after a gated response. Avoid hardcoding plan prices or entitlement limits.

**Current web billing.** The website requests `POST /api/stripe/checkout` with planId plus or a legacy plan of pro_monthly or pro_yearly. The server resolves configured prices, customer linkage and trial terms. Checkout and `POST /api/stripe/portal` return `{url}`. Server-side Stripe events reach `/api/webhook/stripe`. The handler records event IDs, updates subscription fields and handles cancellation and payment events. Local fixture delivery is the only validation here. Keep web checkout separate from native purchases.

**Future Apple and RevenueCat work.** Obtain a dedicated Apple bundle ID, App Store Connect app, subscription group and approved product mapping. Review the [Apple purchase rules](https://developer.apple.com/app-store/review/guidelines/) for each storefront before offering any external checkout link. Configure a separate RevenueCat app, entitlement and offerings. Use an [Expo development build](https://www.revenuecat.com/docs/getting-started/installation/expo) for real purchase testing.

1. Map the authenticated Supabase UUID to a [stable RevenueCat App User ID](https://www.revenuecat.com/docs/customers/identifying-customers). Define login, logout, account switching and restore ownership before selling access.
2. Agree on a backend contract for [RevenueCat events](https://www.revenuecat.com/docs/integrations/webhooks), duplicate delivery, renewal, grace period, refunds, revocation and expiry. Keep Stripe and Apple ownership records separate and resolve one effective entitlement. Expiration of one provider must preserve another valid entitlement.
3. Show current subscription ownership before a new purchase. Support pending, cancellation and Restore Purchases. Verify with [Apple sandbox](https://developer.apple.com/documentation/storekit/testing-in-app-purchases-with-sandbox), including account switching, interrupted purchases, offline expiry and webhook delays. No live payments are needed for these tests.

**API behavior.** Use HTTPS, validate response shapes, redact logs and minimize retained household data. Different routes return plain JSON, arrays or `{success,data}`. Handle invalid inputs (400/422), expired sessions (401), entitlement or permission failures (402/403), conflicts (409), exhausted limits (429) and unavailable services (5xx). Respect Retry-After when present. Avoid retry loops for mutations, uploads, AI and billing. Production rate limiting uses Upstash. PostgreSQL migration 038 reserves instant AI swaps and scan usage atomically. Network limits and plan quotas are separate. Never make a device the source of truth for either.

## 6. Start a separate mobile repository

Start with Expo, React Native, TypeScript and Expo Router. Use a query cache for remote state, a small local store for the current dinner and a single typed API layer. Keep contract fixtures and platform adapters separate from views. All names below are proposals for the new project.

| Proposed setting | Scope |
|---|---|
| EXPO_PUBLIC_API_BASE_URL | HTTPS staging backend origin without /api. Refuse a missing value instead of defaulting to production. |
| EXPO_PUBLIC_SUPABASE_URL | Dedicated mobile test project URL. |
| EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Matching client publishable key with RLS. |
| EXPO_PUBLIC_REVENUECAT_IOS_API_KEY | Public iOS SDK key, only once purchase testing is configured. |
| app.config.ts | Set distinct development and production bundle IDs, URL schemes, associated domains and camera permission text. |

[Expo public variables](https://docs.expo.dev/guides/environment-variables/) are bundled into the client. Keep Supabase service credentials, database passwords, model keys, Redis credentials, Stripe secrets, Apple signing secrets and RevenueCat secret keys out of that bundle. Keep device signing material in the appropriate build credential store. Commit a blank template only.

1. From a directory **outside this web checkout**, follow [Expo project setup](https://docs.expo.dev/get-started/create-a-project/) and create a new sibling directory. For example, run `npx create-expo-app@latest mealease-mobile` and then `cd mealease-mobile`. Check `git rev-parse --show-toplevel` points to the new directory. Run `git init` there if needed.
2. Create an empty private GitHub repository under the approved organization. Confirm `git remote -v` has no web remote. Add only the new repository as origin. Review ignored environment files and staged content before the first commit. Keep CI, app identifiers and release permissions separate.
3. Organize routes in app/, HTTP decoders in src/api/, identity in src/auth/, device capabilities in src/platform/, and product screens in src/features/. Begin with guest input → dinner choices → portions → cooking. Use deterministic fixtures and no vendor keys.
4. Add staged identity and account switching, then household permissions, stock, favorites and grocery conflict handling. Test on a physical iPhone with VoiceOver, large text, camera denial and a lost connection. Gate purchases on a working entitlement refresh and sandbox lifecycle.

## 7. Open integration gates

Local tests covered disposable migrations, synthetic owners and accounts, quota concurrency and simulated billing. Open gates include hosted schema comparison and recovery, independent shared-household review, native authentication transport, Stripe sandbox lifecycle, live vision and generation, distributed Upstash limits, hosted journeys and Apple purchase reconciliation. The [release assessment](PRE_MERGE.md) records setup and rollback. No mobile release should depend on unverified production routes.
