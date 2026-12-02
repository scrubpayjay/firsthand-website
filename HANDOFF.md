# Firsthand website handoff

Updated December 2, 2026 (America/New_York).

## Request and changes

The user authorized reading forwarded Ryan emails, implementing their website changes, pushing to GitHub, and deploying production. No further approval is pending.

- Ryan’s Website Changes Pt 1: removed duplicate top-level landing links; both now appear within Services on desktop and in the mobile All services section.
- Pt 2: Outdoor Living and Artificial Turf now share the existing services grid, icons, typography, spacing, and Details action.
- Pt 3: replaced turf hero natural grass with turf design imagery; removed unrelated natural-lawn and property-cleanup gallery images. Outdoor Living has a new complete outdoor-living inspiration image including a pergola, grill island, fire pit, and patio. Built-in generation prompt and asset provenance are in README. Original turf board remains unchanged; the previously removed standalone HTML caption line remains removed.
- Pt 4: reproduced production SSE stream_error. Runtime logs verified Anthropic rejects requests because credit is depleted. Chat now catches upstream failures/timeouts and returns useful published-information replies, with a short per-instance cooldown. Missing configuration also uses fallback. Empty failed assistant turns are removed from browser history so retries remain valid. Chat estimate delivery is unchanged.

## Verification and release

Pending final release verification. Run lint, TypeScript, production build, chat regression tests, and existing lead/consent contract tests. The new tests cover upstream success, credit rejection, missing API key, fallback cooldown, request validation, rate limiting, and bounded service replies.

Repository: /Users/JGrant 1/code/firsthand-website; GitHub scrubpayjay/firsthand-website. Current work branch codex/ryan-email-updates. Production main push deploys Vercel project prj_jsLxTw8PThxR1ZkL5584sj4QfAG9, team team_m5YDilrP62GNe0RgPUYi2e62. Production https://www.firsthandlawns.com.

Pre-release rollback: main 6568324cd571e963db87dca076e3b86a0d02e697; deployment dpl_8BcSFW5r1bv6fn1JUp1Fe94BUDr9, firsthand-website-2chnqzi01-mindaro.vercel.app. Re-read actual Git/Vercel state before any rollback.

## Boundaries and operational notes

- AI provider funding is still unresolved; fallback is deliberately limited to published service facts and routing to the team. No billing or secret changes were made.
- Specialty services and expanded landing coverage remain hidden pending business confirmation. Illustrations are design inspiration, not project-completion evidence.
- Genuine review excerpts, signed CRM delivery, durable idempotency, consent handling, and mobile Estimate / Call / Chat dock are preserved. No new test customer records are needed for these content/chat changes.
- Prior mobile geometry and lead-delivery evidence remains under docs/firsthand-implementation; dated November 24 checks are historical, not current results.
- Advertising-platform ingestion and Meta CAPI remain unverified. Unrelated legacy content/integrations are outside this update.
