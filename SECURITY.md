# Security policy

## Reporting a vulnerability

Please report suspected security vulnerabilities privately. Do not post exploit details, credentials, private data or proof-of-concept payloads in public issues or pull requests.

If GitHub's private vulnerability reporting is enabled, use the repository's [Security tab](https://github.com/dipak1992/NutraNestAI/security). Otherwise, use the [MealEase contact page](https://www.mealeaseai.com/contact) to request a private reporting channel. In the initial contact include only a short, non-sensitive summary.

Once a private channel is established, include:

- Affected component and commit or version, if known.
- Reproduction steps using a test account and synthetic data.
- Expected versus actual behavior and potential impact.
- Any relevant redacted evidence and suggested mitigation.

Avoid testing against other people's accounts or live customer data. Do not run disruptive scans against production or retain data obtained inadvertently.

## Scope and coordination

Reports about authentication, authorization, tenant isolation, database policies, secrets, webhooks, AI abuse, and unintended data exposure are particularly useful. The maintainer should coordinate remediation and disclosure with the reporter. No fixed response time or bounty is promised here.

A formal supported-version matrix has not yet been established; report the affected commit when possible. See [the secure deployment runbook](SECURITY_DEPLOYMENT.md) for existing operational guidance.

For non-security defects use GitHub issues. If a credential is exposed, notify the owner privately so it can be revoked or rotated promptly.
