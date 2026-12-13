# Open-source readiness and IP review

**Recommendation — defer submission and separate distribution.** The [repository metadata](https://api.github.com/repos/dipak1992/NutraNestAI) returned public, unarchived and default branch main without authentication. Local main had 483 reachable commits through 2026-06-17. History alone cannot establish external use. Phase 1 added contributor, conduct, private reporting, roadmap, changelog and review templates. Phase 2 adds tested onboarding and local checks. Hosted CI success remains unverified.

README declares MIT. No standalone root LICENSE was tracked. The package is private in npm metadata. Resolve intended scope, ownership, dependencies and asset rights with the maintainer before further distribution. This review changes no terms or ownership claims.

## Proposed classification

| Class | Examples and use | Independence and maintenance | Decision |
|---|---|---|---|
| A · Generic candidates | Unit normalization, plain recipe types, grocery aggregation, structured-response validation | Pure conversions need little infrastructure. Grocery builders currently depend on app types and store metadata. Schemas rely on Zod. Maintain unit, locale and compatibility fixtures. | Review provenance, licenses and commercial overlap first. Keep inputs synthetic and data-free. |
| B · Domain approval | Pantry matching, meal constraints, dietary preferences, rankings | Coupled to catalog and preference types. Requires quality and safety evaluation. | Maintainer approval required. No extraction. |
| C · Commercial | Household Memory, recommendation strategy, prompts, paid features and orchestration | High product dependence and commercial impact. | Keep within product scope. |
| D · Sensitive | Auth, billing, customer processing, admin operations and deployment configuration | Requires service configuration and private operational controls. | Exclude from reusable package and public fixtures. |
| E · Third parties | npm packages, fonts, photography, icons, marketing and sample assets | Track source, redistribution scope, notices, attribution and version changes separately. | Review [dependency metadata](audits/DEPENDENCY_AUDIT.md) and obtain asset provenance. |

## Possible future library

A small TypeScript library could serve shopping-list editors or recipe importers if independent demand and permissions are established. Candidate interfaces include normalizeUnit(text), mergeLines(lines, unitPolicy) and validateRecipe(input). Keep data models serializable, use an optional schema adapter and return validation issues explicitly. Exclude network access, persistence, prompts, ranking and account state. Version fixtures and document ambiguous conversions. No SDK was created or licensed.

## Codex for Open Source assessment

The [program](https://openai.com/form/codex-for-oss/) supports maintainers of critical open-source software. No evidence of downstream dependency, independent developer adoption, external maintenance load or ecosystem criticality was established. Customer traction is not a measure of library reuse.

Before applying, confirm license scope, verify a clean contributor setup, obtain hosted CI results and provide genuine examples of independent issues, reviews, downstream use, releases and ongoing maintenance responsibilities. Maintain a private reporting process and evidence of timely fixes. No application was submitted.

Codex could help reproduce issues with synthetic fixtures, review diffs, propose tests, prepare dependency updates, improve documentation and draft release checklists. Maintainers should retain decisions on security-sensitive changes, compatibility, publication and licensing.
