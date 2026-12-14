# MealEase client boundaries

The web app remains the only client implemented here. Keep one authoritative backend for menu matching, quota accounting, household permissions, checkout and persistence. No native account or purchase path has been verified.

## A dinner request

Send JSON to `POST /api/start-plan`. Include `instant` to get recommendations. Omitting it selects the existing first-plan response shape.

```json
{
  "householdSize": 2,
  "pantryItems": ["300 g tofu", "200 g broccoli"],
  "dietary": ["vegetarian"],
  "instant": {
    "minutes": 30,
    "equipment": "stove",
    "only": true,
    "separate": true,
    "goal": "quick"
  }
}
```

The strict schema in `app/api/start-plan/route.ts` accepts 1–12 diners, up to 40 entries and 20 exclusions, each up to 80 characters. Minutes range from 0 (any) to 999. Equipment is `none`, `stove` or `oven` (stove plus oven). Goals are quick, protein, budget, picky, healthy or leftovers. Optional fields include cuisine, priority entries, recent and favorite IDs and an explicit ai flag. Send applicable household exclusions with every request. The web dashboard currently gathers these before submission. A native household context read must be agreed and tested before relying on those defaults.

Read up to three choices and handle empty results, unresolved exclusions, nextTime, nextShopping and an optional notice. A successful HTTP response can contain zero choices. Preserve the distinction between `have`, `check` and `missing`. Use only positive missing shortfalls for purchases. Never turn a scan estimate or a favorite into confirmed stock.

| Reusable source | Client responsibility |
|---|---|
| lib/instant/recommend.ts | Import Dinner, Need and Options as types only. Keep catalog matching on the server. Options names differ from the wire request. |
| lib/engine/types.ts and lib/planner/types.ts | Share SmartMealResult, WeeklyPlan, GroceryList and line types. Validate responses at runtime before caching. |
| lib/instant/portions.ts | Reuse portionPlan for displayed plate shares and remaining food. Keep unknown nutrient values null. |
| lib/instant/memory.ts | Reuse dinnerMemory and DinnerMemory. Plates are whole or three-quarter shares. |
| lib/paywall/server.ts and lib/pillars/config.ts | Import PaywallStatus as a type. Use getFeatures for display and refresh status after changes. Keep server clients out of native bundles. |

## Integration map

| Operation | Current web contract |
|---|---|
| Scan | POST /api/scan/demo for guests or /api/scan/fridge for members. Multipart image plus mode=ingredients. Review ingredients with optional confidence and estimate. Keep manual entry available. |
| Household stock | GET /api/pantry and /api/leftovers. The pantry picker reads data, leftovers return an array. Select explicitly and recheck quantities. |
| Favorites | POST /api/content/meals with source tonight and the adjusted meal. GET the collection or /api/content/meals/{id}. |
| Remember | POST /api/household/dinner with a DinnerMemory for Plus. JSON null forgets the user's version. Dashboard reads it server-side. Device memory is separate. |
| Cooking feedback | POST /api/signal with mealId, signal cooked and context. Handle failure separately from Favorites and Memory. |
| Weekly plan | POST /api/start-plan/save for the first handoff. A 409 preserves the existing week. POST /api/weekly-plan generates a week. |
| Groceries | GET /api/grocery-list?weekStart=YYYY-MM-DD. PATCH with weekStart and dinnerItems containing name, unit, quantity and note for Plus. Legacy whole-list writes still use groceryList. Reconcile a conflict or unknown outcome before retrying. A schemaWarning means persistence is unconfirmed. |
| Entitlements | GET /api/paywall/status. Render current access and preview days. Handle 401, 402, 429 and service failures distinctly. Checkout and portal are web flows. |

## Native iOS release gate

The website uses Supabase cookie sessions, an email sign-in request and a callback code exchange. A browser cookie cannot be assumed to exist in Expo. Define native redirect URLs, PKCE return handling, session refresh, secure device storage, logout and account switching in a dedicated test project. Verify how the existing routes will accept a native session while retaining web origin checks. Scope cached plans to the signed-in account and week. Test interrupted uploads, network retries, sign-out and reauthentication.

Keep model keys, Supabase service access, Stripe secrets, recipe generation and quota decisions server-side. Review native purchase and restoration requirements separately. Reconcile entitlements with the same account before unlocking features. No native payment architecture, alternate pricing or new data store was introduced.

## Launch rehearsal evidence

**Native integration remains unverified.** The web server client in `lib/supabase/server.ts` reads Next cookies. A native client needs a supported transport, documented refresh and error contracts, and device tests before relying on these endpoints. See the [current pre-merge assessment](PRE_MERGE.md).

The local rehearsal used Auth, Postgres, PostgREST and Mailpit. These are web and SDK observations.

| Client operation | Result and remaining work |
|---|---|
| Signup and recovery | Chrome followed both local email callbacks. POST /api/auth/signout ended the web session. The reset form uses a Next server action and the current signed-in client. A native client needs a Supabase recovery return flow and its own approved redirects. |
| Account and pantry | POST /api/pantry returned 201. GET returned the quantity under data after reload. DELETE /api/settings returned 200. Subsequent pantry access returned 401. Clear device state on account changes. Complete deletion and retention checks separately. |
| Favorites | POST /api/content/meals returned 201 with a private meal and GET returned 200 with a meals array. The older schema stores the source inside meal_data. The list omits meal_data. Fetch a single record for cooking. |
| First week | POST /api/start-plan/save returned 200, then 409 for the same week. GET /api/grocery-list returned the saved quantities. Check the canonical weekly JSON and normalized tables separately before enabling offline conflict resolution. |
| Meal matching | Tested locally through the Next request and domain tests. A mock provider covered fallback. The guest browser suite substitutes the local matcher. Distributed limits, live vision and live generation are pending. The current ingredient scan can return 429 for allowance exhaustion or 502 for provider failure. |
| Household | Direct SDK writes and reads confirmed member profiles, dietary choices and Memory on a new local database. Plus Memory and grocery actions have separate simulated tier coverage. Two owners each saw only their own nine collections, including both preference tables. Invites and multi-user editing need staging verification. |
| Billing | ClientPaywallStatus now shares the server PaywallStatus type. Free and Plus are the current customer plans. Plus maps to pro internally. Synthetic webhook events changed the local tier. Real checkout and webhook transitions still need a Stripe sandbox. |

Treat store receipts, Stripe customers and future RevenueCat identities as provider-specific records. Link them to one Supabase user and resolve effective access on the backend. Define cancellation, overlapping purchases, restoration, offline expiration and refresh behavior before exposing a native entitlement API. The web plan read and preview limits are reusable. No native billing support has been implemented.
