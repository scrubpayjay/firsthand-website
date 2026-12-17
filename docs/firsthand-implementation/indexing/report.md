# Search Console indexing review

Reviewed December 16, 2026 against the authenticated Firsthand domain property. The report shown in the screenshot was last updated December 10: 27 indexed and 94 excluded URLs.

| Exclusion | Count | Finding and action |
|---|---:|---|
| Page with redirect | 17 | Expected HTTP/migration URLs. All 17 tested chains end at HTTP 200 within two redirects. Retained. |
| Proper canonical alternate | 14 | Expected www/query duplicates of apex canonicals. Both hosts serve working pages; canonicals point consistently to https://firsthandlawns.com. Retained. |
| Forbidden | 2 | WordPress wildcard paths /wp-content/themes/Divi/* and /wp-*.php; not business pages to expose or index. Retained access controls. |
| Not found | 1 | Old deployment-specific Next CSS file. Current rendering assets are healthy; all 15 checked returned HTTP 200. No redirect to unrelated content was added. |
| Blocked by robots | 1 | /api/contact, correctly excluded from crawling. Retained. |
| Crawled, not indexed | 59 | 54 CSS/JS/font/favicon resources and five HTML content pages. Requested fresh indexing of the five actual pages using their canonical URLs. |

## Site changes deployed

The sitemap incorrectly included noindex /booking/thanks. Both confirmation pages are now excluded from sitemap.xml. The robots rules allow confirmation-page crawling so Google can read their noindex directives, while /api/ remains blocked. The live sitemap has 42 intended URLs, including /pergolas. Initial crawl verified HTTP 200 and consistent canonical/indexability for the intended pages, with no broken internal page links.

Google’s historical inspections of sod and the blog hub still showed old vercel.app canonicals from August/June. Current live canonicals are correct. These stale inspections are evidence that a fresh crawl is needed, not proof that the historical canonical was the sole reason for every exclusion.

## Completed Google actions

- Resubmitted https://firsthandlawns.com/sitemap.xml. Google confirmed successful submission; the sitemap table shows Success and 42 discovered pages.
- Google confirmed “Indexing requested” for six canonical URLs: sod installation, hardscape installation, blog hub, bamboo article, hurricane article, and the new pergola landing page.
- Google URL Inspection confirmed Outdoor Living and Artificial Turf are already indexed.

Priority queue confirmation is not an indexing guarantee. Aggregate reports are delayed and expected asset/redirect/alternate/API exclusions can remain. Do not use removals, unblock API/security paths, or rewrite irrelevant old asset URLs to force a zero-exclusion report.

## Verification

Lint, production build/TypeScript, and all 15 form/chat/CRM regression tests pass. Live sitemap/robots assertions pass. Current rendering assets and all redirect destinations checked returned HTTP 200. Evidence: audit-before.json and verification.json. No customer leads were created by this review.
