# Proposed development roadmap

This is a proposal for maintainers and contributors to discuss, not a release commitment or a claim that the work has been completed. Priorities and dates may change.

## Near term: contributor readiness

- [ ] Validate a repeatable setup on a clean development database and reconcile migration histories.
- [ ] Review licensing scope, third-party assets, and ownership before distributing reusable components.
- [ ] Add sanitized product screenshots and sample inputs/outputs.
- [ ] Review exposed configuration, historical secrets and dependency risks.
- [ ] Establish documented versioning and release procedures.

## Engineering quality

- [ ] Introduce a test runner and tests for ingredient parsing, meal constraints, validation and grocery-list calculations.
- [ ] Add integration tests for authenticated APIs, tenant isolation, quota enforcement, and database policies.
- [ ] Add deterministic AI fixtures and evaluations for dietary constraints, unreliable outputs and fallback behavior.
- [ ] Expand CI coverage and dependency checks; document required development services and expected commands.

## Reusable developer components

- [ ] Assess whether ingredient normalization, meal constraints, grocery aggregation or structured AI validation can be separated from commercial application code.
- [ ] Propose a stable interface and synthetic example data for any approved reusable module.
- [ ] Review IP, privacy and provider terms, then obtain maintainer approval before licensing, extracting or publishing a package.

## Community and maintenance

- [ ] Triage genuine bugs and feature requests; identify well-scoped beginner-friendly issues.
- [ ] Collect verified, privacy-preserving adoption feedback where available.
- [ ] Publish release notes for actual tagged releases after maintainer approval.

Use [GitHub issues](https://github.com/dipak1992/NutraNestAI/issues) to discuss proposed work and report problems. Security issues should follow [SECURITY.md](SECURITY.md).
