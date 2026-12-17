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

Lint, TypeScript, production build, and all 13 chat/lead/consent tests pass. Updated tests verify newly published offerings reach the signed receiver, including all nine outdoor services together and turf putting greens. Unknown services remain rejected. Responsive browser/release checks passed; details below.

Repository /Users/JGrant 1/code/firsthand-website; GitHub scrubpayjay/firsthand-website. Production main pushes deploy Vercel project prj_jsLxTw8PThxR1ZkL5584sj4QfAG9, team team_m5YDilrP62GNe0RgPUYi2e62. Before-release rollback: 54b20ab7c4b5cbeec8df48944e0ae79a4f2592e6 / dpl_7R2HVJpNYap6cqFuQzhZUvkBWBci. Inspect actual Git/deployment state when resuming.

## Operational notes

- Anthropic credit was previously depleted; published-information chat fallback remains available. Funding status is not changed by this release.
- The Search Console screenshot shows 59 crawled/currently-not-indexed URLs plus redirect/alternate/error exclusions. Their exact URLs have not been provided or inspected. Main landing pages were verified HTTP 200/index,follow with canonical tags and an accessible sitemap; publishing does not establish Google indexing.
- Prior evidence lives under docs/firsthand-implementation. Do not interpret earlier hidden-scope reports as the current published catalog.

Local production-server browser checks PASS at 390 and 1440px: nine outdoor cards, six turf cards, matching form/schema choices, 14 communities on each page, no horizontal overflow, pergola FAQ visible, and all nine outdoor categories serialized on submission. The browser submission was intercepted; zero real CRM records were created. Evidence: docs/firsthand-implementation/full-offering-publication/local-checks.json.


## Verified production release

Application commit df52dab04581eadc1b3dba7d76f9c8816c7c5bc1 is deployed READY as dpl_AiLf4aM3it7cqVZSeWmCLh3aTWn9 (firsthand-website-bmxg8mz19-mindaro.vercel.app). Verified against https://www.firsthandlawns.com at 390/1440px: nine outdoor categories and matching form choices, six turf categories including putting greens, 14 coverage communities on each page and in schema, pergola FAQ visible, no horizontal overflow. All-nine-category form serialization passed with an intercepted request; no real CRM records were created. No error/fatal log groups were returned for this release. Evidence: docs/firsthand-implementation/full-offering-publication/production-checks.json.

The local verification server was stopped. All requested publication work is complete; no content approval remains. GitHub main contains the implementation and documentation. A documentation-only follow-up records this verification. Read current Git/Vercel state before future work.


## Dedicated pergolas landing page — December 16, 2026

The user authorized creating and publishing `/pergolas`. The page covers pergola/covered-patio design, materials/layout considerations, installation process, FAQs, and the 14 published service areas. It has its own metadata, canonical, Service/FAQ/Breadcrumb graph, and a dedicated estimate source. The existing signed CRM path and consent/CallRail/mobile dock are reused; the pergola project type is preselected and server-validated. Outdoor Living, desktop/mobile Services navigation, footer, and Services index link to the new route. Sitemap includes the new route. No standalone project-completion claims or illustrative price ranges are added.

The main `/contact` Get a Quote form now derives additional options from the published outdoor catalog, including pergolas, kitchens, fire/water features, pool decks, turf/putting greens, and lighting. Existing service options are retained and duplicate labels are removed. The same list drives browser and server validation; `/api/contact` preserves selected services in the signed CRM request.

Pergola release validation: lint, TypeScript, production build, and 15 contact/chat/landing tests pass. Browser checks pass at 375/390/1440px for the new page: canonical, H1, Service/FAQ/Breadcrumb schema, sitemap, navigation and hub links, no overflow, mobile chat dock, preselected pergola category, error handling and successful serialized source `/pergolas`. Main quote form checks at 375/1440px verify the new service options, multipart serialization, backend-failure feedback, and success navigation. Browser POSTs were intercepted; zero real leads were created. Backend tests verify the signed CRM payload preserves the new services and dedicated pergola source. Evidence is under docs/firsthand-implementation/pergolas/.

The user also shared a Web3Forms dashboard URL. No request to replace delivery routing has been confirmed; the existing CRM/Jobber path remains active. The dashboard was not accessible through the public web reader.


### Pergola page and quote form — verified production

Application commit b4a58b71c301525b33f69ab8fa1091b4f4b9a192 is READY at dpl_367pugygQ6R2pGF4pUopMQ2XZYBJ, firsthand-website-e63bm062t-mindaro.vercel.app. The live /pergolas page passes browser checks at 375/390/1440px for metadata/canonical, schema, FAQs, coverage, navigation links, sitemap inclusion, mobile dock, and scoped estimate submission behavior. The main /contact form passes mobile/desktop option, multi-selection serialization, error, and confirmation-navigation checks. Form POSTs were intercepted; no real CRM records were created. Backend mapping/signature validation passed in the 15 regression tests. No error/fatal log groups were returned for the release.

Production evidence: docs/firsthand-implementation/pergolas/production-page-checks.json and production-quote-checks.json. The user supplied Web3Forms and Jobber dashboard links and accepted continuing with the existing CRM/Jobber routing. Authenticated dashboard contents and actual incoming-lead records were not inspected. The local verification server was stopped. Both requested updates are complete and pushed to main; no publication approval remains.


## Search Console indexing cleanup — December 16, 2026

Read the authenticated Firsthand Search Console property. The December 10 report has 27 indexed / 94 excluded URLs. Of 59 crawled/not-indexed examples, 54 are JS/CSS/font/favicon resources and only five are HTML pages (sod, hardscaping, blog hub, bamboo article, hurricane article). The 403 examples are old WordPress wildcard paths; the single robots exclusion is /api/contact; the 404 is an obsolete deployment CSS asset. These should not be turned into indexable business pages. Fourteen www/query alternates correctly point to the existing apex canonical; seventeen migration/HTTP redirects are intentional.

Current live checks find HTTP 200/index,follow/self-canonical for all intended pages, with no broken internal page links. The sod inspection still reflects an August crawl with an obsolete vercel.app canonical, while the current canonical is correct. The sitemap incorrectly included noindex /booking/thanks; exclude it alongside /contact/thanks. Allow crawling of thank-you pages so their noindex tags can be read; keep /api/ blocked. Fresh Google crawl requests and sitemap submission are recorded after completion. Report totals will not change immediately and indexing cannot be guaranteed. Evidence: docs/firsthand-implementation/indexing/.


### Completed indexing cleanup and Google submissions

Site-side fix a6f0f3856929bc331a5026c194698523433180ff deployed READY as dpl_2cbUjb4yZPjx5rYoAkxxVuKM7UWK. Live sitemap now has 42 intended URLs, with both noindex confirmation pages excluded; /api/ remains blocked and confirmation-page noindex directives can be crawled. All 17 reported redirect chains resolve to HTTP 200 within two hops. All 15 checked current rendering assets return HTTP 200.

Authenticated Google UI confirmed sitemap submission successful (table Success, 42 discovered pages) and “Indexing requested” for sod, hardscaping, blog hub, bamboo article, hurricane article, and /pergolas. Outdoor Living and Artificial Turf were confirmed already indexed. This supersedes the earlier statement that Search Console URLs were unavailable/uninspected. No customer leads were created. Expected resource/redirect/alternate/API exclusions were not incorrectly made indexable. No aggregate “validate fix” was started for expected exclusions.

All requested actionable work is complete. Google’s asynchronous crawl/index decisions remain external; do not claim the six queued URLs are already indexed. Detailed public-URL evidence: docs/firsthand-implementation/indexing/report.md, audit-before.json, verification.json. Lint, production build/TypeScript, and all 15 tests pass. Git main contains code and documentation; inspect the current deployment before further changes.
