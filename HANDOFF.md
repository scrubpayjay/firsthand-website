# Firsthand website handoff

Updated December 2, 2026 (America/New_York).

## Request and changes

The user authorized reading forwarded Ryan emails, implementing their website changes, pushing to GitHub, and deploying production. No further approval is pending.

- Ryan’s Website Changes Pt 1: removed duplicate top-level landing links; both now appear within Services on desktop and in the mobile All services section.
- Pt 2: Outdoor Living and Artificial Turf now share the existing services grid, icons, typography, spacing, and Details action.
- Pt 3: replaced turf hero natural grass with turf design imagery; removed unrelated natural-lawn and property-cleanup gallery images. Outdoor Living has a new complete outdoor-living inspiration image including a pergola, grill island, fire pit, and patio. Built-in generation prompt and asset provenance are in README. Original turf board remains unchanged; the previously removed standalone HTML caption line remains removed.
- Pt 4: reproduced production SSE stream_error. Runtime logs verified Anthropic rejects requests because credit is depleted. Chat now catches upstream failures/timeouts and returns useful published-information replies, with a short per-instance cooldown. Missing configuration also uses fallback. Empty failed assistant turns are removed from browser history so retries remain valid. Chat estimate delivery is unchanged.

## Verification and release

VERIFIED: lint (zero warnings), TypeScript, clean production build, and all 12 chat/lead/consent tests pass. Local production-server browser checks pass at 375, 390, and 1440 pixels: Services cards contain matching icons/typography; mobile landing links appear under All services; no horizontal overflow; no caption/launcher overlap; chat visibly answers Ryan’s sod-pricing question. Evidence: docs/firsthand-implementation/ryan-email-update/local-checks.json and chat-mobile.png. The new tests cover upstream success, credit rejection, missing API key, fallback cooldown, request validation, rate limiting, and bounded service replies.

Repository: /Users/JGrant 1/code/firsthand-website; GitHub scrubpayjay/firsthand-website. PR #8 merged the work from codex/ryan-email-updates into main. UI source head da7e40484dccf90642a27346915d251aa86fe3b1. Production UI release: 6199d13f29f22b231bdbcb8163bf0c106db0c464; deployment dpl_46vGKESgZcbwcivP2Qkvreo8ysBg, READY, firsthand-website-9d6hwia9z-mindaro.vercel.app. Documentation-only follow-up records the evidence. Production main push deploys Vercel project prj_jsLxTw8PThxR1ZkL5584sj4QfAG9, team team_m5YDilrP62GNe0RgPUYi2e62. Production https://www.firsthandlawns.com.

Pre-release rollback: main 6568324cd571e963db87dca076e3b86a0d02e697; deployment dpl_8BcSFW5r1bv6fn1JUp1Fe94BUDr9, firsthand-website-2chnqzi01-mindaro.vercel.app. Re-read actual Git/Vercel state before any rollback.

## Boundaries and operational notes

- AI provider funding is still unresolved; fallback is deliberately limited to published service facts and routing to the team. No billing or secret changes were made.
- Specialty services and expanded landing coverage remain hidden pending business confirmation. Illustrations are design inspiration, not project-completion evidence.
- Genuine review excerpts, signed CRM delivery, durable idempotency, consent handling, and mobile Estimate / Call / Chat dock are preserved. No new test customer records are needed for these content/chat changes.
- Prior mobile geometry and lead-delivery evidence remains under docs/firsthand-implementation; dated November 24 checks are historical, not current results.
- Advertising-platform ingestion and Meta CAPI remain unverified. Unrelated legacy content/integrations are outside this update.

## Production verification — December 2

VERIFIED on https://www.firsthandlawns.com: Services, Turf, and Outdoor Living at 375, 390, and 1440 pixels pass the same browser checks as local. Both service cards show icons/matching typography; mobile links sit under All services. No overflow or caption/chat-button overlap. Ryan’s sod-pricing question receives a visible useful answer instead of a stream error. Production evidence: docs/firsthand-implementation/ryan-email-update/production-checks.json and chat-mobile-production.png. No error/fatal groups returned for the new deployment in the post-release runtime log query. The provider-unavailable warning is expected until credit is restored.

All requested changes are delivered; no implementation or approval remains. Only this task’s local verification server on port 3230 was stopped. Main is the release branch; always inspect current Git and Vercel state when resuming. The API provider funding limitation above remains separate from the working FAQ fallback.


## Turf image text correction — December 2, 2026

The user clarified that the baked-in bottom text also must be removed while keeping the turf image. The published gallery now uses `public/photos/turf-design-concept-v2.png`, edited with built-in image_gen. Prompt: remove only the dark green disclaimer lettering from the cream bottom strip; preserve both turf photographs, divider, composition, colors, and framing. The new versioned URL avoids serving the previously cached image. This supersedes earlier notes saying to keep the board unchanged. The gallery layout and existing design-inspiration caption remain unchanged.


## CallRail — December 4, 2026

Added the supplied company snippet sitewide through the shared consent component: `https://cdn.callrail.com/companies/974820968/9995166d913f6ccfa33f/12/swap.js`. Next Script loads it once after consent is granted, including returning accepted visitors. Refusal or withdrawal keeps it unloaded on the next page load, matching existing marketing-tag behavior. No phone configuration, tracking pools, or CallRail account settings were changed. Actual attribution depends on the account’s configured swap targets and tracking numbers.

CallRail validation: lint, TypeScript, and production build pass. Browser checks on a local production server confirmed zero requests before consent/after refusal, HTTP 200 after acceptance, a single script across client navigation, loading for returning accepted visitors, and no script after withdrawal/reload. Pre-release rollback is 0c6ed4a / dpl_Fyp9Cq62rbkiM78a6aJBw9kPq4ra.


## Outdoor first-round release — December 5, 2026

Authorized: deploy the first-round audit fixes while retaining hidden unconfirmed services/expanded coverage. Changes: outdoor H1/title and descriptive section headings, correct outdoor review text, accurate inspiration-image alt text, contextual existing-service links; remove the kitchen teaser from the hero note. No new service/area claims or prices.

Outdoor estimates now select multiple confirmed services and collect optional project notes, with separate $50k–$100k / $100k+ budgets. UI, Zod validation, signed CRM services/message mapping, and normalized deduplication were updated together. Legacy single-project submissions remain valid. Project notes stay out of analytics. Turf retains its single-project form and corrected image.

Verification: lint, TypeScript, production build, and all 13 chat/lead/consent tests PASS. New tests cover multi-service delivery, notes, new budget choices, selection-order deduplication, changed-note identity, invalid selections and hidden specialty rejection. Local browser checks PASS at 375, 390, and 1440px, with no overflow; only three confirmed outdoor choices/five existing areas in UI/schema; links and image alt text corrected. Browser-intercepted form tests check empty selections, backend failure without false success, successful serialization/confirmation, and no PII in conversion events. Zero live CRM records were created by these checks. Evidence: docs/firsthand-implementation/outdoor-first-round/local-checks.json.

Release branch: codex/outdoor-first-round. Production rollback before this change: 09ac94e45d177d42f2f0c5e07225e7765dfdc4fb / dpl_A6rL32xvCG3hF9ygroXKNfkpsXs4. Production verification follows release; inspect current Git/Vercel state when resuming.


### Outdoor first-round production verification

VERIFIED live December 5: PR #9 merged; application release 478b88974d6c0688fee1aa85f3c86230cb258803 is READY at dpl_EWN2YGPJnDaN6vhS88k2zJ7Z6J1z, firsthand-website-qtv8bjeup-mindaro.vercel.app, with both Firsthand domains assigned. The initial cached production build failed in Next Google-font cache resolution; a cache-free rebuild of the identical commit succeeded. No code/configuration change was needed for that build failure.

The live-domain browser checks pass at 375, 390, and 1440px: new H1, corrected reviews/alt text, existing service links, three confirmed outdoor service choices, five existing coverage areas in visible content and schema, and no horizontal overflow. Intercepted browser form checks verify optional notes and multi-project serialization, validation, failure handling, confirmation, and conversion-event PII exclusion; they create no live CRM records. The separate 13 regression tests verify signed backend mapping and acknowledgements. No error/fatal log groups returned for the release deployment. Evidence: docs/firsthand-implementation/outdoor-first-round/production-checks.json.

The temporary local verification server on 3230 was stopped. All requested first-round work is complete. Unconfirmed services/expanded landing coverage remain gated pending Ryan’s confirmation. Main contains the release and documentation; inspect current Git/Vercel state when resuming.
