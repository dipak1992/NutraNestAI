# MealEase website acquisition and launch

## Release settings

Build with NEXT_PUBLIC_SITE_URL=https://www.mealeaseai.com. Leave NEXT_PUBLIC_IOS_APP_STORE_URL empty until the public production listing is downloadable. Use its clean https://apps.apple.com URL with no campaign parameters. Never use the staging ID or a TestFlight invitation. Without it the links point to examples and the QR is hidden.

The homepage explains Free and optional Premium after the demo. Enable NEXT_PUBLIC_US_PRICES_VERIFIED=true only after the App Store U.S. storefront shows $7.99 per month and $49.99 per year. Enable NEXT_PUBLIC_TRIAL_VERIFIED=true only after testing the seven-day introductory offer with eligible and ineligible sandbox accounts. This flag requires verified prices. Rebuild after changing any public setting. Disable the flags before changing product terms.

Review the billing and privacy drafts against actual release behavior, especially account deletion, data retention, third-party processors and previous customer commitments. Web checkout and start-trial return 410. Webhooks and recovery callbacks remain intact. Previous web entry routes redirect temporarily while rankings and app handoffs are monitored. Keep the old service worker retirement file available for returning visitors.

## Search Console

The DDS Supply LLC URL-prefix property is https://www.mealeaseai.com/. After deployment, check the homepage HTML for the Google verification tag. Complete HTML tag verification and submit https://www.mealeaseai.com/sitemap.xml. Inspect the home page, one category and one recipe. Check indexed versus submitted pages, duplicate canonical choices and the prior blog inventory before adding permanent redirects.

## Search intent and measurement

A December 19, 2026 public search sample informed these targets. No volume, ranking or traffic estimate is assumed.

| Query theme | Primary URL | What should satisfy the search |
| --- | --- | --- |
| What can I cook with ingredients I have | / | Try two ingredients and get an example before installing |
| Pantry recipe finder | /pantry-recipe-finder | See pantry examples and open the interactive demo |
| Family dinner for different tastes | /dinner-ideas/family-dinner-different-tastes | One base with different plates |
| Leftover vegetable dinner ideas | /dinner-ideas/leftover-vegetables | Choose dinner by texture |
| Weekly family meal plan with grocery list | /weekly-meal-planner | Review meals and the shopping checklist |
| MealEase pricing and free trial | /#plans | Explain the two options and Apple eligibility |

Examples reviewed include [RecipeOne](https://www.recipeone.app/cook-with-ingredients), [Oddbox](https://www.oddbox.co.uk/blog/12-amazing-recipes-for-leftover-vegetables) and [Stephanie Cooks for a Crowd](https://stephaniecooksforacrowd.com/weekly-meal-plans/). Review Search Console queries by page after 28 days and compare with the previous period. Check if multiple pages compete for the same query before writing another article.

## Analytics

Set NEXT_PUBLIC_POSTHOG_KEY to the public project key for the existing US ingest proxy. The site loads optional analytics only for visitors who enable it in Privacy choices. Test on a preview with privacy controls on and off. Check PostHog live events for web_page_view, web_ingredient_demo, web_video_play, web_video_complete, web_tour_step, web_plans_click and web_app_store_click. Group by page_path and placement. Query strings and user-entered ingredients are excluded. Events are sampled by opt-in and may also be blocked by the browser. The in-memory session resets on reload.

Use web_page_view to web_app_store_click as the outbound funnel. A click does not confirm installation. Once Apple provides a campaign link, set NEXT_PUBLIC_APPLE_PROVIDER_TOKEN to its numeric pt value and rebuild. Check mealease_web_hero, plans, guide, blog, footer, faq and qr campaigns in App Store Connect using the same mealease_web_ prefix. QR attribution uses /iphone. No personal data is added to campaign names. Check the resulting store listing on iPhone.

Run node scripts/check-marketing.cjs and the production build. Confirm contact form delivery, consent controls, old browser redirects, QR, iPhone playback and Apple reporting in staging or production as applicable. The changes do not deploy the site or submit the app.

[Google ownership verification](https://support.google.com/webmasters/answer/9008080) · [Google sitemap report](https://support.google.com/webmasters/answer/7451001) · [Apple campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/)
