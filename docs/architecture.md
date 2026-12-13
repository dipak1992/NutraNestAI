# MealEase architecture

The root App Router application serves public content, account screens and the household workspace. Components provide interaction, stores hold client state, and types describe shared contracts. Supabase holds persistent records. The nested directory and _deprecated are outside the active TypeScript project.

~~~mermaid
flowchart LR
  Browser --> Pages[App Router and components]
  Pages --> API[Route handlers]
  Pages --> Client[Supabase browser client]
  Client --> DB[Supabase Auth and PostgreSQL]
  API --> Server[Supabase server client]
  Server --> DB
  API --> Engine[Planner and meal engine]
  API --> AI[Model router and providers]
  API --> Billing[Stripe]
  Billing --> Webhook[Webhook handlers]
  Webhook --> DB
~~~

- **Identity and data.** The proxy and auth routes participate in session handling. Server code uses the cookie-aware client under lib/supabase. Route permissions and database policies must enforce access irrespective of client state. Isolated verification remains outstanding.
- **Planning.** lib/meal-engine adapts preferences. lib/engine ranks candidates and now shares pantry normalization across generation and matching. lib/planner/grocery builds shopping lines and preserves edits. lib/grocery handles shopping handoff. lib/budget handles estimates. lib/safety and lib/nutrition support guidance.
- **AI.** The weekly generator calls the text service and parses JSON through Zod. Model configuration supplies fallback names, token defaults and cost estimates. Text calls retain a 30-second abort per provider, at most one SDK retry per provider and one alternate provider. Two sequential providers can exceed shorter route deadlines. The separate image handler shares the Anthropic model selection. Usage estimates are separate from quota enforcement.
- **Billing.** Checkout and portal routes connect to Stripe. Webhook processing and stored subscription state feed entitlement decisions. lib/paywall maps configured prices and recognizes the existing Plus alias. Quota reads and increments in lib/usage are separate operations. No pricing or entitlement change.

## Maintenance boundaries

The extended meal catalog exceeds 18,000 lines. Keep catalog changes separate from ranking behavior. Two grocery builders in lib/planner/adapt and lib/planner/grocery return different shapes. Compare consumers before consolidation. Demo data did not conform to the generated-plan schema during fixture selection. Keep the provider fixture independent until the demo contract is reconciled. No dead-code removal, store rewrite, or complete import-cycle analysis was performed.
