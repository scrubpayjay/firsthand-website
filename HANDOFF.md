# Firsthand website handoff

Updated December 16, 2026 (America/New_York).

## Current authorization and scope

The user explicitly approved publishing pergolas and all held-back services and expanded coverage. This supersedes earlier instructions to keep specialties and expanded areas hidden. No additional approval is pending.

## Current implementation

- Nine Outdoor Living categories: custom outdoor living; paver/hardscape; pergolas/covered patios; kitchens/entertainment; fire/water features; landscape design; pool decks/surrounds; artificial turf/putting greens; landscape lighting.
- Six Artificial Turf offerings, including custom backyard putting greens.
- Both landing pages cover Orlando, Winter Park, Windermere, Bay Hill, Lake Nona, Dr. Phillips, Winter Garden, Horizon West, College Park, Baldwin Park, Maitland, Heathrow, Montverde, and Clermont.
- Cards, FAQs, metadata, schema, form choices/server validation, and chat knowledge agree on the expanded scope. Outdoor multi-select supports all nine choices; all selections and notes are preserved in the signed CRM payload. No sample price ranges, invented reviews, or credentials were added.
- Design inspiration remains distinguishable from completed projects. The turf gallery uses turf-design-concept-v2.png with the previously requested text removed.
- Existing first-round SEO/copy fixes, real Google excerpts, consent-gated CallRail, CRM acceptance checks, and mobile action dock remain in place.

## Verification and release

Lint, TypeScript, production build, and all 13 chat/lead/consent tests pass. Updated tests verify newly published offerings reach the signed receiver, including all nine outdoor services together and turf putting greens. Unknown services remain rejected. Responsive browser/release checks follow before completion.

Repository /Users/JGrant 1/code/firsthand-website; GitHub scrubpayjay/firsthand-website. Production main pushes deploy Vercel project prj_jsLxTw8PThxR1ZkL5584sj4QfAG9, team team_m5YDilrP62GNe0RgPUYi2e62. Before-release rollback: 54b20ab7c4b5cbeec8df48944e0ae79a4f2592e6 / dpl_7R2HVJpNYap6cqFuQzhZUvkBWBci. Inspect actual Git/deployment state when resuming.

## Operational notes

- Anthropic credit was previously depleted; published-information chat fallback remains available. Funding status is not changed by this release.
- The Search Console screenshot shows 59 crawled/currently-not-indexed URLs plus redirect/alternate/error exclusions. Their exact URLs have not been provided or inspected. Main landing pages were verified HTTP 200/index,follow with canonical tags and an accessible sitemap; publishing does not establish Google indexing.
- Prior evidence lives under docs/firsthand-implementation. Do not interpret earlier hidden-scope reports as the current published catalog.

Local production-server browser checks PASS at 390 and 1440px: nine outdoor cards, six turf cards, matching form/schema choices, 14 communities on each page, no horizontal overflow, pergola FAQ visible, and all nine outdoor categories serialized on submission. The browser submission was intercepted; zero real CRM records were created. Evidence: docs/firsthand-implementation/full-offering-publication/local-checks.json.
