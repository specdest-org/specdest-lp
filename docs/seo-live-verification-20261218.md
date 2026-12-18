# Specdest live verification-tag check — 2026-12-18

Claimed workstream (Muse, branch `docs/specdest-live-verification-20261218`, worktree `/workplace/worktrees/specdest-lp-live-verification-20261218`, based on main `aa8e405`): resolve the Dec 17 open question — is the homepage `business-profile-verification` meta live? — and record the dated handoff. No public copy change, deployment, push, GA4 account change, indexing request, or external publication. Standalone file so it adds no append conflict to shared docs.

## What changed since the Dec 17 run

- No other-bot commit since the Dec 17 Muse commit `95b94ce` (09:23 JST). Main is clean at `aa8e405`, still one commit ahead of `origin/main` (`920457c`): the verification-tag commit has not been pushed. All 13 worktrees are clean; nothing was edited in another bot's worktree or branch.
- The 12 unmerged branches are unchanged (Dec 11 measurement-hygiene and quote-guide through Dec 17 verification-tag).

## Live check (2026-12-18, public HTTPS GETs, counts only)

- `https://specdest.com/` returns 200 and contains `business-profile-verification` exactly once in the served HTML, with the self-canonical `https://specdest.com/` intact. The token value is not reproduced here.
- Sampled non-homepage routes return 200 with zero occurrences and exact self-canonicals: `/services/ai-automation-development`, `/insights/email-pdf-to-excel-automation`, `/insights/ai-automation-implementation-flow`. This matches the homepage-only logic verified in the Dec 17 build check.
- `sitemap.xml` returns 200 with 65 URLs; `robots.txt` returns 200.
- Conclusion: `aa8e405` (or an equivalent build) has been deployed even though it is not pushed to `origin/main`. The exact deploy time is unknown — sometime between the Dec 17 06:28 JST commit and this Dec 18 check — so do not record a precise deploy date from this evidence. Whether the external profile/platform verification completed is still unconfirmed; the tag being live only proves the meta is served.

## Measurement annotation

- Annotate the Jan 7 review release list as: Dec 8, Dec 10, plus the homepage head-only verification meta deployed between Dec 17 06:28 JST and Dec 18, 2026. No copy, title, canonical or internal-link change, so it should not confound Japan query × page or GA4 Japan + Organic Search interpretation.
- No GSC/GA4 window was re-pulled: the next decision input is the Dec 21 checkpoint, and an interim partial window is not comparable to the recorded baseline. Segment GA4 by Japan + Organic Search when reporting; `contact_submit` events do not prove qualified leads.
- Latest recorded qualified-inquiry inbox cutoff remains **2026-12-14 07:00:01 JST, zero qualified** in the scoped windows. Dec 15–18 coverage is still unrecorded in Git; do not claim zero qualified inquiries for those days. Owner decision still needed on who owns the daily inbox cutoff.

## Backlog readiness

- Unchanged: EXT-01–EXT-03/EXT-06/EXT-07 submissions on hold under the owner's Dec 14 external-platform deferral; EXT-04/EXT-08 wait on a cleared, dated case acceptance record; MEAS-01 runbook and Dec 15 generative-AI scope check done. No ready, non-conflicting backlog item to advance today without owner approval.

## Next actionable items

1. Owner: confirm which profile/platform the verification meta serves and whether verification completed; approve or decline pushing `aa8e405` so `origin/main` matches the deployed source. Also still queued: inbox-cutoff ownership for Dec 15 onward, external-platform plan, quote-guide release once Firebase access is verified, GA4 internal-traffic exclusion.
2. Dec 21, 2026 checkpoint: re-inspect `ai-automation-implementation-flow` and `email-pdf-to-excel-automation` plus both core service pages (per the MEAS-01 runbook list, including manual-search guide and AI FAQ); read the generative-AI report in the Search Console UI unless `gog_insights` gains a `scope` flag. Jan 5, 2027 fixed AI panel and Jan 7, 2027 Japan query × page + GA4 referral + qualified-inquiry review unchanged.
