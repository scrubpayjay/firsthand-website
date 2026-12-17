# Firsthand Lawns — Production Website

Next.js marketing website for Firsthand Lawn and Landscape, deployed from this repository to Vercel.

- Production: [firsthandlawns.com](https://www.firsthandlawns.com)
- Outdoor Living: [/outdoor-living](https://www.firsthandlawns.com/outdoor-living)
- Pergolas: [/pergolas](https://www.firsthandlawns.com/pergolas)
- Artificial Turf: [/artificial-turf](https://www.firsthandlawns.com/artificial-turf)
- GitHub: [scrubpayjay/firsthand-website](https://github.com/scrubpayjay/firsthand-website)
- Vercel: `mindaro/firsthand-website` (`prj_jsLxTw8PThxR1ZkL5584sj4QfAG9`)
- Production branch: `main`; feature branches receive protected previews.

## Local development

Use the existing authorized environment configuration. `.env.local` and credentials must stay out of Git. Variable names and setup comments are in `.env.example`; some legacy comments there predate the current CRM delivery path.

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
node --test scripts/landing-leads.test.cjs scripts/chat.test.cjs scripts/contact-services.test.cjs
pnpm build
pnpm start
```

`pnpm build` runs Next.js and generates the XML sitemap through its postbuild hook. Vercel uses its configured Node.js runtime; check project settings before changing runtime versions.

## Current functionality

- Existing home, service, service-area, commercial, portfolio, review, financing, blog, contact, and legal pages remain available. Legacy redirects are in `next.config.ts`.
- `/outdoor-living` and `/artificial-turf` include dedicated estimate forms, responsive layouts, FAQs, canonical/social metadata, and LocalBusiness/Service/FAQ/breadcrumb structured data.
- Landing-page estimates use `/api/estimate`, server validation, a honeypot, origin/body checks, a per-instance burst limit, and durable CRM idempotency.
- On mobile landing pages, Estimate, Call, and Chat occupy the bottom action bar. The shared chat launcher uses the third reserved slot, so it does not float over the image disclosure or other page content. Both initial and reopened launcher states use the same positioning.
- The existing assistant loads on demand. Lead delivery and advertising consent are independent of opening the assistant.

## Content and business scope

| Concern | Source |
|---|---|
| Brand, phone, address, existing service catalog, service areas | `lib/site-config.ts` |
| Landing copy, FAQs, installation checklist, confirmed offerings | `lib/landing-pages.ts` |
| Landing-page rendering and mobile action bar | `components/landing-page.tsx`, `components/landing-interactions.tsx`, `app/landing.css` |
| Existing service and area page content | `lib/services-data.ts`, `lib/service-areas-data.ts` |
| Genuine Google review excerpts and source links | `lib/reviews-data.ts` |
| Project-image provenance | `lib/photos-manifest.ts` |
| Blog content | `lib/blog-posts-data.ts` |

The owner approved all held-back services and expanded landing coverage on December 16, 2026. Nine outdoor categories, six turf offerings, and 14 communities are now published through `lib/landing-pages.ts`, including pergolas/covered patios, kitchens, fire/water features, pool decks, putting greens, and lighting. The same catalog drives estimate validation and structured data.

The turf hero uses `public/photos/turf-backyard-design-inspiration.webp` (built-in image generation: a single Central Florida artificial-turf backyard with paver edging and tropical planting). The gallery retains the existing generated turf design board (`public/photos/turf-design-concept-v2.png`) in place of unrelated natural-lawn and cleanup photographs. The baked-in disclaimer lettering and standalone caption line have been removed at the user’s request; the turf artwork is retained. Outdoor Living uses `public/photos/outdoor-living-design-inspiration.webp`, generated with the built-in image tool: a Central Florida patio with pergola lounge, grill island, fire pit, and tropical planting. Both pages present these as design inspiration. Project-specific layout and installation requirements are defined in the proposal.

Ryan’s November 24–29 website-change emails are addressed by placing both landing links within Services on desktop/mobile, matching their cards to the existing icon/typography grid, replacing unrelated gallery imagery, and adding chat outage handling. The chat API attempts Anthropic with a 12-second timeout and no automatic retries. If credentials are missing or the provider fails (including depleted credit), it returns bounded replies from `lib/chat-fallback.ts` and keeps estimate capture available. A per-instance 60-second cooldown limits repeated upstream failures. This fallback answers common published-information questions; open-ended AI answers still require a funded Anthropic account. No provider billing changes were made.

Three short, attributed Google review excerpts were verified on the matching business profile on November 24, 2026. The former placeholder testimonials were removed. These reviews describe landscaping, not turf installations. The observed aggregate was 4.8 from 177 reviews; this is a dated snapshot, not a live feed. Verify directly on Google before refreshing it. Do not invent review dates or customer/project claims.

## Lead delivery

`/api/estimate` and the existing contact endpoint send signed requests to the established Firsthand ops receiver, which persists submissions and creates Jobber requests. A successful form confirmation requires backend acceptance and a real Jobber request ID; missing configuration, network failures, and pending/failed acknowledgements do not display success.

The CRM contract requires an email address, so landing forms include email alongside the requested project fields. Project details, landing page, consent state, attribution, and submission timestamp are included in the persisted message. SMS consent defaults to false. The existing contact-photo pipeline uses FieldShot where configured.

Required server configuration uses the existing `JOBBER_WEBHOOK_URL` and `WEBSITE_LEAD_WEBHOOK_SECRET`. Never print, commit, or replace their values casually. The burst throttle is per instance; durable deduplication is enforced downstream by the CRM.

## Analytics and privacy

Reuse the existing GTM container `GTM-5T6BXSR7`; do not add another GA/Ads/Meta bootstrap. The audited configuration includes GA4 `G-D7SGCGNJEP`, Ads `AW-18285479572`, and Meta `5294875050737022`.

- GTM loads after affirmative consent; Privacy choices can reopen the consent dialog.
- `lead_form_submit` uses the existing GA4/Ads mapping, and `generate_lead` uses the Meta Lead mapping.
- Form-start, CTA, and phone-click events are consent-gated.
- UTMs, GCLID, GBRAID, WBRAID, and FBCLID are captured/persisted only after consent.
- Existing Vercel cookieless analytics remains enabled on Vercel.
- Meta CAPI and advertising-dashboard attribution have not been independently configured/verified by this implementation.

## Verification and releases

Use lint, TypeScript, the lead/consent contract tests, and a production build before release. Visually inspect desktop and 390/375-pixel mobile layouts, including the full turf disclosure and chat open/close behavior. On a release, confirm the actual production domain, asset loading, source labels, and retained business-scope gates.

`main` pushes trigger Vercel production deployments. Wait for READY and verify the domain; a push alone is not proof of a successful release. Never disable deployment protection to test previews.

The previously recorded local mobile Lighthouse baseline was outdoor 89 and turf 87 performance, with 100 accessibility, best practices, and SEO. These are historical measurements, not current field-performance claims.

- [Current handoff](HANDOFF.md)
- [Implementation report](docs/firsthand-implementation/implementation-report.md)
- [Production release and provenance](docs/firsthand-implementation/production-release-2026-11-24.md)
- [Requirements matrix](docs/firsthand-implementation/requirements-matrix.md)

Rollback to a known deployment through Vercel or a reviewed Git revert. The pre-landing-page rollback is `dpl_2sXkRQERnPPPA83C8N6zx59j6t1s`; the prior release with the labeled turf concept is `dpl_CYXGaedz6ab9QQ6BnE68gZfxGvDp` (`88691d10f066629a6ed25135dd143ee660f052db`). Vercel rollback disables automatic domain assignment until a subsequent promotion restores it. Check current state before acting.

## Stack

Next.js 16.2.6, React 19, TypeScript, Tailwind CSS 4, Inter/Playfair Display, React Hook Form, Zod, next-sitemap, and Vercel. Treat remaining `[RYAN: ...]`, placeholder integration settings, and financing-partner details elsewhere in the repository as items to audit against current business evidence; this landing-page release does not establish those unrelated claims.


## Turf image text correction — December 2, 2026

The user clarified that the baked-in bottom text also must be removed while keeping the turf image. The published gallery now uses `public/photos/turf-design-concept-v2.png`, edited with built-in image_gen. Prompt: remove only the dark green disclaimer lettering from the cream bottom strip; preserve both turf photographs, divider, composition, colors, and framing. The new versioned URL avoids serving the previously cached image. This supersedes earlier notes saying to keep the board unchanged. The gallery layout and existing design-inspiration caption remain unchanged.


## CallRail — December 4, 2026

Added the supplied company snippet sitewide through the shared consent component: `https://cdn.callrail.com/companies/974820968/9995166d913f6ccfa33f/12/swap.js`. Next Script loads it once after consent is granted, including returning accepted visitors. Refusal or withdrawal keeps it unloaded on the next page load, matching existing marketing-tag behavior. No phone configuration, tracking pools, or CallRail account settings were changed. Actual attribution depends on the account’s configured swap targets and tracking numbers.


## Outdoor living first-round improvements — December 5, 2026

The outdoor route uses a descriptive Orlando design/install H1, clearer section headings and metadata, contextual links to existing hardscape/landscape services, and corrected review/image descriptions. The estimate form accepts multiple confirmed project interests, optional project notes (2,000 characters), and separate $50k–$100k / $100k+ budget choices. Server validation checks every selected service; the signed CRM payload carries all selections plus notes. Older single-project payloads remain supported, including the previous $50k+ value. Duplicate keys normalize selection order and account for changed project notes. Analytics contains no project notes or contact data.

At the December 5 release, specialty services and expanded coverage remained hidden; the December 16 publication below supersedes that scope. No indicative prices were published. Existing consent, CallRail, real review excerpts, and turf image text removal are preserved.


## Full offering publication — December 16, 2026

The user explicitly approved publishing all held-back services and expanded coverage, superseding prior gating instructions. Outdoor Living now includes pergolas/covered patios, outdoor kitchens, fire/water features, pool-deck surrounds, artificial turf/putting greens, and landscape lighting alongside the existing services. Artificial Turf includes backyard putting greens. Both landing pages cover all 14 communities in the reviewed brief. Cards, FAQs, estimate options, schema, metadata, and chat knowledge reflect the published scope. The estimate API validates every selected service and supports selecting all nine outdoor categories. Project-specific requirements remain part of the proposal; no sample price ranges or invented credentials/reviews were added.


## Dedicated pergolas landing page — December 16, 2026

The user authorized creating and publishing `/pergolas`. The page covers pergola/covered-patio design, materials/layout considerations, installation process, FAQs, and the 14 published service areas. It has its own metadata, canonical, Service/FAQ/Breadcrumb graph, and a dedicated estimate source. The existing signed CRM path and consent/CallRail/mobile dock are reused; the pergola project type is preselected and server-validated. Outdoor Living, desktop/mobile Services navigation, footer, and Services index link to the new route. Sitemap includes the new route. No standalone project-completion claims or illustrative price ranges are added.

The main `/contact` Get a Quote form now derives additional options from the published outdoor catalog, including pergolas, kitchens, fire/water features, pool decks, turf/putting greens, and lighting. Existing service options are retained and duplicate labels are removed. The same list drives browser and server validation; `/api/contact` preserves selected services in the signed CRM request.


## Search Console indexing cleanup — December 16, 2026

Read the authenticated Firsthand Search Console property. The December 10 report has 27 indexed / 94 excluded URLs. Of 59 crawled/not-indexed examples, 54 are JS/CSS/font/favicon resources and only five are HTML pages (sod, hardscaping, blog hub, bamboo article, hurricane article). The 403 examples are old WordPress wildcard paths; the single robots exclusion is /api/contact; the 404 is an obsolete deployment CSS asset. These should not be turned into indexable business pages. Fourteen www/query alternates correctly point to the existing apex canonical; seventeen migration/HTTP redirects are intentional.

Current live checks find HTTP 200/index,follow/self-canonical for all intended pages, with no broken internal page links. The sod inspection still reflects an August crawl with an obsolete vercel.app canonical, while the current canonical is correct. The sitemap incorrectly included noindex /booking/thanks; exclude it alongside /contact/thanks. Allow crawling of thank-you pages so their noindex tags can be read; keep /api/ blocked. Fresh Google crawl requests and sitemap submission are recorded after completion. Report totals will not change immediately and indexing cannot be guaranteed. Evidence: docs/firsthand-implementation/indexing/.
