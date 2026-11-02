# Phase 8: Impact Implementation

## 1. Impact landing page

`/impact` provides a breadcrumb hero, source-documented metrics, four programme summaries, a verified community case, an SDG overview, the report availability note, and links to existing programme, event, and homepage support destinations. No organizational photographs are available in the repository, so the hero is text-led.

## 2. Metrics and sources

Values are transcribed from `Website Main.pdf`; the PDF does not provide a reporting cutoff for these snapshots. The site does not present them as current totals and does not add separate reach figures together.

| Value | Measure | Source | Period/context |
| --- | --- | --- | --- |
| 24,750+ | Sanitary pads distributed | p. 11 | Mission Nirog Naari; reporting period not stated |
| 10,235+ | Women and girls reached | p. 11 | Mission Nirog Naari; not combined with other reach figures |
| 4,700 | Snake rescues conducted | p. 13 | Source says programme work from 2017 onwards; end date not stated |
| 45 | Lives rescued | p. 13 | Snakebite programme; source snapshot from 2017 onwards, end date not stated |
| 1,423 | Blood units collected | p. 15 | Period not stated; conflicting patient-support totals are omitted |
| 4,986 | Share Education Program beneficiaries | pp. 17–18 | Aggregate result; not attributed to individual sub-programmes |

Each displayed metric has a source-page reference, verification status, programme category, and reporting-period context in typed data. The blood-support total is excluded because the PDF narrative says more than 1,200 patients while its impact snapshot says 64. Other source programme measures such as camps and donors remain on their relevant programme pages and are not repeated as separate landing-page metrics.

## 3. Programme-wise impact

The reusable `ProgramImpact` section includes Health, Education, Environment, and Livelihood. It separates activity summaries from documented outcomes, includes supported metrics only, cites PDF pages, and links to all 15 Phase 6 programme routes plus the four category pages. The 4,986 education total is explicitly labelled as an aggregate; environmental and livelihood outcomes remain qualitative where the source gives no count.

## 4. Success Stories routes and content

- `/impact/success-stories` is the success-story landing page.
- `/impact/stories` redirects to the canonical landing route for existing homepage references.
- `/impact/success-stories/narmada-swacchata-community-action` is the one published story detail. It describes a community initiative without identifying an individual and links to Narmada Swachhata.

The story is based on `Website Main.pdf`, pp. 19–20. No person-specific photographs or quotation are used. The source says municipal administration was maintaining the ghat at the time the document was written but does not date the handoff or confirm the current arrangement. The PDF page 31 contains only a menu heading for “Success Stories – Rajeshnandani”; there is not enough story content to publish a Rajeshnandani page. Personal stories involving a minor’s health details, beneficiaries, or named students are not republished here because publication consent/status is not documented. The existing homepage story section was updated to reuse this published, non-personal community case.

## 5. SDG mappings and evidence

The text-based alignment page maps nine supported thematic relationships. It says these are not endorsements, certifications, or measured progress against indicators. Each card links to the relevant Phase 6 route and official UN goal page.

| SDG | Official title | Supporting PRANYUS material |
| --- | --- | --- |
| 3 | Good Health and Well-being | Health activities, PDF pp. 10–16 |
| 4 | Quality Education | Share Education activities and aggregate snapshot, pp. 16–18 |
| 5 | Gender Equality | Mission Nirog Naari work with women and girls, pp. 10–11 |
| 6 | Clean Water and Sanitation | Narmada pollution-prevention aims; no water-quality claim, pp. 19–21 |
| 8 | Decent Work and Economic Growth | Mushroom, vermicompost, and Gond-art livelihood work, pp. 24–25 |
| 10 | Reduced Inequalities | Rural/tribal focus and documented access barriers, pp. 16, 24–25; no measured inequality outcome |
| 12 | Responsible Consumption and Production | Waste practices and vermicompost inputs, pp. 19–20, 25 |
| 15 | Life on Land | Snake rescue and forest-fire/biodiversity work, pp. 12–14, 22–23 |
| 17 | Partnerships for the Goals | University, government, and municipal collaboration descriptions, pp. 5, 20, 22 |

No official UN icon assets are present under `public/icons/`. The interface uses numbered text labels and does not approximate official symbols. Goal titles follow the UN’s [official SDG goals framework](https://sdgs.un.org/goals).

## 6. Reports and documents

No report files exist under `public/documents/`; only `.gitkeep` is present. The reusable document-list component hides empty categories and shows a clear no-documents notice. No fabricated PDF links or publication dates are used.

## 7. Assets and missing content

No impact or story photographs are used. Existing PRANYUS assets contain the emblem, two programme infographics, and generic homepage video footage; none is represented as a beneficiary or impact photograph. `docs/impact-missing-assets.md` lists the missing approved images, reports, SDG icons, reporting-period clarification, story approval, and conflicting blood-program figure.

## 8. Navigation, breadcrumbs, and SEO

The shared Impact navigation links to `/impact`, `/impact/success-stories`, and `/impact/sdg-alignment`; `isImplemented` is set for these routes. Existing homepage story links continue through the compatibility redirect. Heroes show Home → Impact breadcrumbs, with Success Stories included as the parent on individual story pages. Metadata is unique for the landing, stories, SDG page, and published story. Unpublished/unknown story metadata is marked `noindex`; no canonical host is configured in the project.

## 9. Accessibility and responsive QA

The production build completed with the Impact and published story routes prerendered. TypeScript, ESLint, and the production build pass. Production HTTP checks returned 200 for the Impact, success-stories, SDG, published story, and linked Phase 6 program pages. The `/impact/stories` compatibility route redirects to `/impact/success-stories`. An unknown story slug rendered the not-found output with `noindex` and no story heading. With this app’s partial-prerender streaming, the smoke request returned HTTP 200 for that streamed not-found response; the route remains excluded from search indexing.

Headless Chrome checked `/impact`, `/impact/success-stories`, the published story detail, and `/impact/sdg-alignment` at 320, 375, 430, 768, 1024, 1280, and 1440 pixels (28 route/viewport combinations). No horizontal overflow, missing H1, or broken image was detected. All 24 internal links extracted from those pages returned HTTP 200. No browser console errors were recorded. The 320px landing screenshot was reviewed. At 375px, the mobile menu opened, set `aria-expanded=true`, exposed the dialog, and locked body scrolling; Escape closed it, restored focus to the menu trigger, and restored scrolling. Keyboard verification was limited to this mobile-menu path; this is not a full assistive-technology audit.

## 10. Known limitations

- Metric reporting end dates are absent from the PDF; the figures must not be presented as current.
- The blood-program patient total remains unresolved and is omitted.
- The named Rajeshnandani entry has no supporting narrative in the PDF.
- Individual story consent/publication verification is not available; personal stories remain off the new Impact pages.
- No impact photos, annual/project reports, or official SDG image assets are available.
- SDG mapping is qualitative and does not measure progress against UN indicators.
