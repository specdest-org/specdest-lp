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

GA4 events are instrumentation, not evidence of ranking or conversion improvement by themselves. Compare Google Search Console query/page impressions, clicks and positions with qualified GA4 contact actions when reviewing SEO. Daily collection is planned via Google Apps Script (source prepared, **not yet activated**); see [`seo-reporting-automation.md`](seo-reporting-automation.md). SEO decisions remain manual at 28-day intervals; see [`seo-status-and-todo.md`](seo-status-and-todo.md).
