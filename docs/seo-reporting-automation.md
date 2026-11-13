# Specdest SEO daily reporting — implementation handoff

**Decision (2026-11-13):** Use **Google Apps Script (GAS)**, not GitHub Actions, WIF, Cloud Run, or a separate backend. Keep it simple. Source: `automation/seo-reporter/Code.gs` and `appsscript.json`. This collector is for measurement, not automated SEO edits.

## State — read this before doing anything

- **Prepared in repository; NOT deployed or scheduled.** No Apps Script project ID, script trigger or successful API run has been verified. Never call the reporting automation live until those checks pass.
- The GSC and GA4 APIs are enabled in Google Cloud project `base-dashboard-508001` (a new Apps Script project may use another Cloud project; verify API enablement for its linked Cloud project if requests fail); service account `specdest-seo-reporter@base-dashboard-508001.iam.gserviceaccount.com` was granted GSC/GA4 access, but **GAS uses the executing Google user's permissions**, not that service account.
- Output folder **already exists and was verified writable via the connected Drive MCP**: [SEO Reporting — Specdest](https://drive.google.com/drive/folders/1LLQpR-5L-9nIIQNCy1N5s8kuyxhowGKb), inside [the owner's requested folder](https://drive.google.com/drive/folders/1xVOiVPjUqQTkEuSTqdQf55c0gZnXkpRq).
- GA4 measurement ID `G-CH9NXJH2NW` is **not** the numeric GA4 Property ID required by the Data API. Obtain the numeric Property ID from GA4 Admin; don't guess it.

## Activate (once)

1. Create one standalone project in [script.google.com](https://script.google.com) using the Google account with **GSC property access, GA4 Viewer access and Editor access to the output folder**. Copy `Code.gs` and enable the `appsscript.json` manifest in the Apps Script editor, using the repository files as source of truth. No extra packages or advanced services.
2. In **Project Settings → Script Properties**, set `GA4_PROPERTY_ID` to the **numeric** GA4 property ID. Confirm the Search Console property identifier is `sc-domain:specdest.com` (change `GSC_SITE` only if the actual property is URL-prefix instead).
3. Run `collectSeoDaily` manually and approve Google OAuth scopes. Verify a `YYYY-MM-DD.json` file exists in the target folder and contains non-error GSC and GA4 responses. Then run `installDailyTrigger` exactly once; verify the trigger appears in Apps Script → Triggers.
4. Record the script project URL, last successful run date, and trigger status here **only after verification**. Script authentication is separate from Base MCP OAuth. Never commit tokens, exported credentials, or private inquiry details.

## Data and cadence

- At approximately 09:00 JST daily, the trigger requests **one date three days earlier** and saves/upserts `YYYY-MM-DD.json` in the folder. An Apps Script trigger runs within Google's scheduling window, not at an exact minute. A missed run can be recovered by manually rerunning the function, but that only captures its current target date; backfill is not implemented.
- Each daily file includes GSC date totals, GSC query × page performance, GA4 `google / organic` landing-page sessions and engaged sessions, and `contact_submit` event counts by landing page. Google may suppress/anonymize GSC query rows; do not treat row sums as complete totals.
- **Weekly:** inspect script execution errors and Search Console indexing separately (not captured by this script). **Every 28 days:** compare complete, adjacent GSC/GA4 windows, never act on daily noise. **Every 90 days:** manually review qualified organic inquiries.
- GA4 `contact_submit` is a key event (verified in Realtime 2026-11-13), but test events and unqualified submissions are **not sales leads**. Do not store contact names, email addresses, message text or private customer information in Drive reports.
- Avoid adding databases, Slack alerts, dashboards, extra schedulers, or SEO content changes unless a specific requirement emerges.

See [`seo-measurement-plan.md`](seo-measurement-plan.md) for the baseline and evaluation rules and [`seo-status-and-todo.md`](seo-status-and-todo.md) for broader SEO backlog.
