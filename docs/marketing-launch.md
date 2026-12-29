# MealEase marketing release

Use a clean checkout, Node 24 and the launch CI workflow. Check the generated pages with
`python3 scripts/check-seo.py`. Compare the protected preview against the expected Git SHA
and verify anonymous access is blocked. Preview builds set a site-wide indexing restriction.
Build production separately from merged main with VERCEL_ENV set to production.
Never promote a preview build. Record the old deployment ID before assigning traffic.

Keep the website independent of sign-in, billing, AI, database and scheduled jobs. Retain
prior support, cancellation, export, notice and refund commitments. Optional analytics
needs a separate review and explicit enablement. Verify /contact, /privacy, /terms,
/account-deletion, /cookie-policy, /iphone, the tour, the sitemap and www canonicals.
Check the Google verification tag and inspect representative pages in Search Console.

## Future iPhone release

Keep both settings unset for prelaunch. Only after verifying the Apple listing, seller,
territory and installation on a real phone, set these production variables together.

- `NEXT_PUBLIC_APP_RELEASE_STATUS=live`
- `NEXT_PUBLIC_IOS_APP_STORE_URL=https://apps.apple.com/us/app/id6849592940`

Rebuild production and test the listing, /iphone redirect, desktop QR, mobile action,
article links and application schema before promotion. No price, trial, review or campaign
setting is required. If unavailable, set the status to unavailable, remove the URL and
rebuild. For urgent rollback restore the last verified prelaunch production deployment.
