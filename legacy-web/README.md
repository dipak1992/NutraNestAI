# Retired website application

The former app router account area, interactive web product, invitations, share links, callbacks and API tree were moved here as a unit in W1. They are outside the Next.js route tree. Their remaining TypeScript modules and direct unit tests still run. Imports pointing to moved loaders and test handlers now use this directory. The previous paths are available at website commit 18e480df.

Six dependent handlers, email templates and helpers, and Sentry configuration retain their original source with an extra .archive extension. These reference the retired Resend, React Email and Sentry packages. The site has no active sender or web checkout. Historical database integration scripts still describe the previous local application and require the old isolated application environment. Do not run them against customer data.

See the [release checklist](../docs/marketing-launch.md) before deployment. Verify former account recovery, subscription, opt-out and webhook obligations independently. Treat this as historical product code, never as a deployable website backend.
