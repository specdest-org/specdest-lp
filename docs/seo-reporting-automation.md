# Specdest SEO daily reporting — implementation handoff

**Decision (2026-11-13):** Use **Google Apps Script (GAS)**, not GitHub Actions, WIF, Cloud Run, or a separate backend. Keep it simple. Source: `automation/seo-reporter/Code.gs` and `appsscript.json`. This collector is for measurement, not automated SEO edits.

## State — read this before doing anything

- **Prepared in repository; NOT deployed or scheduled (verified 2026-11-15).** User created the Apps Script project [Specdest SEO Reporter](https://script.google.com/home/projects/14QTElWAoWoi_I4SuloLd_fVqHR-Jhp3EB6Ytxo0WaaW0Hhro_UOCCBCb/edit) (script ID `14QTElWAoWoi_I4SuloLd_fVqHR-Jhp3EB6Ytxo0WaaW0Hhro_UOCCBCb`), but it initially contained only the default `myFunction`. No script update, trigger or successful API run has been verified. Never call the reporting automation live until those checks pass.
- The GSC and GA4 APIs are enabled in Google Cloud project `base-dashboard-508001` (a new Apps Script project may use another Cloud project; verify API enablement for its linked Cloud project if requests fail); service account `specdest-seo-reporter@base-dashboard-508001.iam.gserviceaccount.com` was granted GSC/GA4 access, but **GAS uses the executing Google user's permissions**, not that service account.
- Output folder **already exists and was verified writable via the connected Drive MCP**: [SEO Reporting — Specdest](https://drive.google.com/drive/folders/1LLQpR-5L-9nIIQNCy1N5s8kuyxhowGKb), inside [the owner's requested folder](https://drive.google.com/drive/folders/1xVOiVPjUqQTkEuSTqdQf55c0gZnXkpRq).
- GA4 measurement ID `G-CH9NXJH2NW` differs from GA4 property ID **`535665181`** (`specdest-lp`), verified through the GA4 Admin API. The collector uses this numeric ID directly; no Script Property is required.

**Automation access check (2026-11-13):** `gog` v0.48.0 was installed and authenticated by privately importing the existing GWS OAuth token. That token has Gmail, Drive and Calendar read scopes but **not** Apps Script or Analytics scopes: direct `gog appscript get` and `gog analytics accounts` returned HTTP 403 `insufficientPermissions`. `gog appscript` can read project content and run deployed functions but does **not** expose code upload/update; `gog api call` provides Google Discovery methods with explicit `--allow-write` and a request body. Additional Google consent is required before deployment. The native `gog mcp` exposes only 11 read-only tools and cannot deploy Apps Script. No credentials should be pasted into chat or committed.

**Activation attempt (2026-11-15):** Google OAuth and the Apps Script, Analytics, and Search Console Cloud APIs are working. Live `gog` API calls returned project metadata and default script content (only `myFunction`), valid GA4 data for property `535665181`, and valid GSC data for `sc-domain:specdest.com`. A `gog api call script v1 script.projects.updateContent` upload of the repository source **failed with HTTP 403**, because the Google account has not enabled **Apps Script API** under [Apps Script User Settings](https://script.google.com/home/usersettings). This is an account-level toggle, separate from Cloud project API enablement. The remote code was **not changed**, and no trigger exists. After enabling that toggle, retry source upload, run the collector and install/verify the daily trigger. Do not mark live before confirming a report and the trigger.

## Activate (once)

1. Enable the [Apps Script API user setting](https://script.google.com/home/usersettings), then upload `Code.gs` and `appsscript.json` to the already-created standalone project with the authenticated `gog api call script v1 script.projects.updateContent` endpoint. No extra packages or advanced services.
2. Verify the uploaded source contains GA4 property `535665181` and GSC property `sc-domain:specdest.com`.
3. Run `collectSeoDaily` manually and approve Google OAuth scopes. Verify a `YYYY-MM-DD.json` file exists in the target folder and contains non-error GSC and GA4 responses. Then run `installDailyTrigger` exactly once; verify the trigger appears in Apps Script → Triggers.
4. Record the script project URL, last successful run date, and trigger status here **only after verification**. Script authentication is separate from Base MCP OAuth. Never commit tokens, exported credentials, or private inquiry details.

## Data and cadence

- At approximately 09:00 JST daily, the trigger requests **one date three days earlier** and saves/upserts `YYYY-MM-DD.json` in the folder. An Apps Script trigger runs within Google's scheduling window, not at an exact minute. A missed run can be recovered by manually rerunning the function, but that only captures its current target date; backfill is not implemented.
- Each daily file includes GSC date totals, GSC query × page performance, GA4 `google / organic` landing-page sessions and engaged sessions, and `contact_submit` event counts by landing page. Google may suppress/anonymize GSC query rows; do not treat row sums as complete totals.
- **Weekly:** inspect script execution errors and Search Console indexing separately (not captured by this script). **Every 28 days:** compare complete, adjacent GSC/GA4 windows, never act on daily noise. **Every 90 days:** manually review qualified organic inquiries.
- GA4 `contact_submit` is a key event (verified in Realtime 2026-11-13), but test events and unqualified submissions are **not sales leads**. Do not store contact names, email addresses, message text or private customer information in Drive reports.
- Avoid adding databases, Slack alerts, dashboards, extra schedulers, or SEO content changes unless a specific requirement emerges.

See [`seo-measurement-plan.md`](seo-measurement-plan.md) for the baseline and evaluation rules and [`seo-status-and-todo.md`](seo-status-and-todo.md) for broader SEO backlog.
