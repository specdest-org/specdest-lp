# Analytics

## Decision
Use Google Analytics 4 only. Do not add PostHog or another analytics platform unless a later need justifies it.

Configuration:
- GA4 Measurement ID: `G-CH9NXJH2NW`.
- The Measurement ID is a public frontend identifier and is kept directly in `src/analytics.ts`.
- No environment variable is required for analytics.
- The Google tag is loaded only in the browser; prerender/SSR output is unchanged.
- The local `gtag()` shim must match Google's official queue behavior and push the function `arguments` object into `dataLayer`.

Tracked events:
- `page_view`
- `contact_view`
- `contact_submit`
- `email_click`
- `phone_click`
- `cta_click`
- `case_view`
- `insight_view`
- `ai_referral` (once per browser page load for a recognized AI source tag or referrer)

Referral attribution:
- `page_view.page_location` preserves only `utm_source`, `utm_medium`, `utm_campaign`, and `source` with simple alphanumeric, underscore, or hyphen values (max 80 characters). Other URL parameters are not sent.
- The existing event categorizes explicit tags or recognized hosts as chatgpt, gemini, perplexity, copilot, or claude. Recognized tags take precedence; referrer matches use the product-specific host, never broad Google or Bing domains. No raw referrer or other query values are added to the event.
- Untagged or stripped referrals remain unclassified. These are observable referred visits, not all AI visibility, AI citations, sessions, or qualified leads. Read query-by-page Search Console metrics and dedicated AI product metrics separately. GA4 may require custom dimensions before these parameters appear in standard reports. No GA4 account settings were changed.


## Performance and SEO
- Do not place a synchronous Google Analytics script in `index.html`.
- The external `gtag.js` script is injected after browser idle time, with a short timeout fallback.
- Script loading is `async` and never blocks HTML parsing or rendering.
- No Firebase JavaScript SDK is added just for analytics.
- Analytics must not alter titles, descriptions, canonical URLs, JSON-LD, sitemap, robots, or crawlable page content.

## SEO reporting cadence

The primary outcome is unique qualified project inquiries received in the
business mailbox. Do not classify GA4 actions as qualified. In Hosting
`65f5def8cea4b947`, `cta_click` records a Contact link click,
`contact_view` records a Contact route view, and `contact_submit` is
queued after the form provider returns application-level success. None
proves inbox delivery. Keep email and phone link clicks as separate
diagnostics. Compare Search Console measures, GA4 actions and the dated
mailbox count separately in the Jan 7 SEO review. If analyzing drop-off,
use equivalent periods and compatible dimensions; do not divide unrelated
raw event totals to infer a unique-user funnel. Exclude the known QA mail
from qualified inquiries, without subtracting an unverified GA4 event.
See [SEO status](seo-status-and-todo.md).

The reporting collector source and setup instructions remain in [seo-reporting-automation.md](seo-reporting-automation.md); historical activation notes are not current verification.
