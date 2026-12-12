# SEO checkpoint runbook — MEAS-01 preparation

Prepared 2026-12-12 (Muse daily run, branch `docs/specdest-meas01-runbook-20261212`).
This is preparation only: no GA4 account-setting change, no Search Console
indexing request, no deployment and no external publication is authorized by
this document. Findings it builds on are in the Dec 11 measurement-hygiene
section of `seo-measurement-plan.md` (branch
`feat/specdest-measurement-hygiene-20261211`, not yet merged to main).

## Reporting rules (apply at every checkpoint)

- Primary outcome: unique qualified project inquiries verified in the
  business mailbox, deduplicated, with tests and unsolicited vendor pitches
  counted separately. `contact_submit` events never prove qualified leads.
- GA4 traffic view for SEO decisions: **Japan + Organic Search**, with engaged
  sessions. Report Direct and non-Japan traffic only as a data-quality
  diagnostic (Dec 11 check: Direct growth was mostly non-Japan desktop with
  near-zero engagement). Never headline unsegmented session totals.
- GSC: final Web data only, Pacific Time dates, Japan query × page kept
  separate from property totals. Visible query rows omit anonymized queries
  and need not sum to page or property totals.
- Do not re-pull identical windows. A checkpoint pull happens when new final
  data closes a decision window below, not daily.
- Record coverage cutoffs exactly (mailbox read end-excluded timestamp, GSC
  final date, GA4 window) so the next run resumes instead of overlapping.

## UTM convention for external shares

`src/analytics.ts` preserves only `utm_source`, `utm_medium`, `utm_campaign`
(and `source`) with simple alphanumeric, underscore or hyphen values, max 80
characters; other parameters are dropped from `page_view.page_location`.
Use lowercase values matching that pattern, one campaign per placement:

| Placement | utm_source | utm_medium | utm_campaign example |
| --- | --- | --- | --- |
| Zenn article | `zenn` | `referral` | `manual_search_baseline` |
| Qiita article/organization | `qiita` | `referral` | `manual_search_baseline` |
| GitHub organization/repo | `github` | `referral` | `org_profile` |
| Directory/profile listing | platform slug, e.g. `clutch` | `referral` | `company_profile` |
| Owner-shared link (Slack, email signature) | `owner_share` | `referral` | short topic slug |

Rules: never tag internal links between specdest.com pages; never reuse a
campaign name for a different placement; keep the canonical URL untagged in
sitemap, JSON-LD and internal links. The Dec 12 Zenn draft already follows
this (`zenn / referral / manual_search_baseline`). Tagged sessions are a
diagnostic for that placement, not proof of qualified demand; mailbox
qualification stays separate. Note the known-AI-host exception in
`analytics.md` (`utm_source=chatgpt.com` etc.) is for AI referral detection,
not a template for our own shares.

## Internal-traffic exclusion — proposal, owner approval required

Dec 11 evidence does not show a large Japan internal-traffic problem (Japan
Direct 29 sessions / 13 engaged in Nov 11–Dec 10, plausibly including owner
and bot checks). Before any GA4 change, the owner would need to supply the
office/home IP ranges to exclude; no IP data is recorded in Git. If approved:
define the internal-traffic rule in GA4, keep the data filter in testing mode
first, compare Japan + Organic Search with and without it for one window,
and only then activate. Until then, segment as above and annotate known QA
dates instead of filtering. No account change has been made.

## Dec 21, 2026 — indexing and crawl checkpoint

1. URL Inspection (read-only) for: both commercial service pages
   (`/services/ai-automation-development`,
   `/services/business-system-development`), the manual-search guide, the AI
   implementation FAQ, `ai-automation-implementation-flow` (Dec 11:
   Discovered, not indexed) and `email-pdf-to-excel-automation` (Dec 11:
   unknown to Google). Record index status, Google-selected canonical and
   last crawl date for each; the service pages were last crawled in November,
   so a December crawl is the change that matters.
2. Confirm sitemap submitted/downloaded state and URL count (Dec 11: 65 URLs,
   downloaded Dec 6). Do not resubmit without a changed sitemap or owner
   approval.
3. If a guide is still unindexed despite internal links and sitemap entry,
   present that evidence to the owner; an indexing request needs explicit
   owner approval. Do not request indexing as part of the checkpoint itself.
4. GSC final Japan query × page for the latest closed window only if it adds
   final days beyond the Dec 11 checkpoint (final through Dec 8 PT); treat
   positions 38–66 on commercial pages as early signal, not a rewrite trigger.
5. Mailbox qualified-inquiry count from the last recorded cutoff
   (Dec 12, 07:01:48 JST per the Zenn-prep branch) to the checkpoint read.

## Jan 5, 2027 — fixed AI panel

- Repeat the matched seven-prompt panel (supplier-seeking and problem-led)
  on ChatGPT Search and Gemini exactly as baselined Dec 4 and Dec 8
  (0/6 and 0/8 mentions/citations in each). Same prompts, same guest
  conditions; record mentions and official citations separately.
- A blocked guest surface (e.g. Cloudflare challenge) is recorded as
  unavailable, not zero, and model-API results are not substituted.
- Repeat any positive result once before claiming visibility.
- No new articles are justified by the panel alone; inspect cited source
  types if visibility remains zero.

## Jan 7, 2027 — matched measurement review

1. GSC Japan Web query × page and property totals for the matched 28-day
   windows. First complete post-release window for the Dec 8 JST release is
   Dec 8–Jan 4 PT once finalized; preserve the earlier matched baseline
   (Nov 11–Dec 8 PT: Japan 16 clicks / 125 impressions) separately and
   annotate the Dec 10 guide release inside the post window. Mixed-release
   windows are descriptive, not causal.
2. GA4 Japan + Organic Search sessions/engaged and `contact_submit` for the
   comparable window; Direct/non-Japan shown only as data-quality context.
   Remember submits before the Nov 13 key-event designation do not count as
   key events; do not treat that gap as lost leads.
3. AI referral sessions (`ai_referral` event and source/medium) reported as
   observable referred visits, not AI visibility.
4. Qualified inquiries from the mailbox for the full period, deduplicated,
   tests and vendor pitches separate — this is the outcome the traffic
   numbers are judged against.
5. Decision output: one of (a) strengthen proof/links on indexed but unseen
   commercial pages, (b) one title/snippet test where relevant impressions
   are sufficient but clicks weak, (c) conversion-path work if visits exist
   without qualified inquiries. No daily copy changes on sparse data.

## Handoff

- Dec 12, 2026: other daily bot claimed EXT-02/EXT-03 on
  `docs/specdest-zenn-prep-20261212` (`80b9dcd`, unpublished Zenn draft,
  inbox cutoff Dec 12 07:01:48 JST, zero qualified inquiries in its window).
  Quote-guide candidate `2f7d40f` and measurement-hygiene `062f416` remain
  separate local branches; merge-tree between the Zenn and measurement
  branches was clean on Dec 12. This runbook branch is docs-only and based on
  main `920457c`; integrate in any order, preserving each dated entry.
- Next actionable item: owner decision on the Zenn author/Publication and
  on deploying the quote-guide candidate; otherwise wait for the Dec 21
  checkpoint rather than re-pulling one extra day of GSC/GA4 data.
