# Contributing to MealEase AI

Thanks for taking an interest in the project. This guide describes a proposed contributor workflow; substantial changes and the scope of reusable code should be discussed with the maintainer first.

## Start here

- Read the [README](README.md), [development guide](docs/development.md), and [roadmap](ROADMAP.md).
- Search [existing issues](https://github.com/dipak1992/NutraNestAI/issues) before opening a new one.
- Use the bug report or feature proposal template. For vulnerabilities follow [SECURITY.md](SECURITY.md), not public issues.
- For a large feature, migration, integration or API change, agree on scope before building.

## Pull requests

1. Create a working branch from the latest `main` (or use a fork if your access permits it).
2. Keep changes focused. Follow the repository's TypeScript conventions and instructions in [AGENTS.md](AGENTS.md).
3. Prefer existing modules, typed boundaries and input validation; avoid new dependencies unless justified.
4. For behavior changes, add appropriate tests where possible and describe manual reproduction.
5. Run the relevant checks in [docs/development.md](docs/development.md). Record failures and anything you could not run.
6. Open a pull request using the template, with motivation, implementation details, test results and screenshots where relevant.

## Privacy and safety

Use synthetic test data and disposable services. Never commit secrets, tokens, real household data, payment information, or identifiable screenshots. Avoid logging raw user inputs or prompts containing sensitive information.

Treat dietary restrictions, allergy handling and AI-generated guidance as safety-sensitive. Describe known limitations and test failure cases when modifying these features.

Be respectful of reviewers and contributors. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). This guide does not create a new license or contributor agreement.
