# MealEase AI

![MealEase logo](public/press/mealease-wordmark.svg)

MealEase AI helps households decide what to cook using the ingredients they have, their preferences, and their weekly routines. This repository (`NutraNestAI`) contains the Next.js application, server-side integrations, meal-planning logic, and database migrations.

- [Website](https://www.mealeaseai.com/)
- [Example meal plans and results](https://www.mealeaseai.com/samples)
- [Product changelog](https://www.mealeaseai.com/changelog)
- [Report a bug or suggest an improvement](https://github.com/dipak1992/NutraNestAI/issues)

## What the application does

| Feature | Purpose |
| --- | --- |
| Tonight Suggestions | Help a household decide what to cook today. |
| Snap & Cook | Use ingredient or food images as input for meal suggestions. |
| Weekly Autopilot | Plan meals across the week and organize shopping. |
| Leftovers AI | Suggest ways to use food that is already available. |
| Budget Intelligence | Track grocery spending and help plan around a budget. |
| Household profiles | Record household preferences and dietary restrictions. |
| Pantry and grocery lists | Track ingredients and organize shopping. |

AI-generated suggestions and nutrition estimates can be wrong. Review recipes, ingredient labels, allergies, preparation methods, and food safety before use. The application is not a substitute for qualified medical or dietary advice.

## Technology

| Layer | Implementation |
| --- | --- |
| Web | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui, Framer Motion |
| Authentication and data | Supabase Auth, PostgreSQL |
| AI | Anthropic and OpenAI SDKs |
| Client state and requests | Zustand, TanStack Query |
| Validation and forms | Zod, React Hook Form |
| Integrations | Stripe, Resend, Upstash, Sentry, PostHog |

See [package.json](package.json) and [the lockfile](package-lock.json) for dependency versions.

## Local development

### Prerequisites

- Node.js 24 (local validation used 24.14.1) and npm 11.
- Git.
- A separate development Supabase project for authenticated and persisted workflows.

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/dipak1992/NutraNestAI.git
cd NutraNestAI
npm ci
npm test
# Only for a new checkout without local configuration
cp -n .env.local.example .env.local
```

Configure `.env.local` using development credentials only:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Development Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Development Supabase public key |
| `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_APP_URL` | Local origin, e.g. http://localhost:3000 |
| `APP_ALLOWED_ORIGINS` | Trusted development origins |
| `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` | Provider credentials where the selected AI workflow requires them |

Some workflows need additional server-only credentials for rate limiting, billing, email, or other integrations. See [.env.local.example](.env.local.example), [lib/env.ts](lib/env.ts), [lib/server-env.ts](lib/server-env.ts), and [the deployment runbook](SECURITY_DEPLOYMENT.md). Never place secret keys in browser-exposed variables or commit local credentials.

For authenticated features, enable email authentication and configure local callback URLs in the development Supabase project. Database-backed features require schema setup; see [the development guide](docs/development.md) before applying migrations. A complete clean-database bootstrap has not yet been documented or validated.

```bash
npm run dev
```

Open http://localhost:3000. Public sample pages at `/samples` and the scan demo at `/demo/scan` are useful starting points for exploring the UI. The repository contains sample meal data, but authenticated APIs and provider-dependent workflows are not guaranteed to work without configuration.

## Repository map

```text
app/                  Next.js pages, authenticated app routes, route handlers
components/           UI and product components
lib/ai/               AI integration and orchestration
lib/meal-engine/      Meal-planning domain logic
lib/engine/           Shared engine logic
lib/safety/           Safety-related helpers
lib/supabase/         Supabase clients
stores/               Client state
types/                Shared TypeScript types
db/                   Schema and historical migrations
supabase/migrations/  Database changes
docs/                 Project and development documentation
.github/workflows/    GitHub Actions
```

Server-side entry points include `POST /api/generate-plan` and `POST /api/regenerate-meal`. Both require authentication, validate request bodies, and apply rate limits and quotas. They are implementation routes, not a versioned public API. Inspect their route handlers and shared types before integrating.

## Quality checks

```bash
npm run lint:launch
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The [Launch CI workflow](.github/workflows/launch-ci.yml) checks pushes to main and pull requests. See [testing](docs/testing.md) for browser prerequisites and [architecture](docs/architecture.md) for the main code paths. Public checks run without production keys. [Database setup](docs/database-setup.md) remains blocked for a fresh installation.

## Contributing and maintenance

- [Contribution guide](CONTRIBUTING.md)
- [Community conduct](CODE_OF_CONDUCT.md)
- [Responsible security reporting](SECURITY.md)
- [Proposed roadmap](ROADMAP.md)
- [Repository changelog](CHANGELOG.md)

Please discuss substantial changes before implementing them. Do not share household, payment, authentication, or health-related personal data in public issues.

## License

MIT
