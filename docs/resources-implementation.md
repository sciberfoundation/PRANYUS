# Phase 9: Resources & Publications

## Implementation

- `/resources` is the resource landing page. It links to all 12 categories and features the only approved resource asset currently available: the official emblem JPEG.
- `/resources/[category]` renders the 12 category routes from a typed category registry. Unknown categories return the shared 404 page.
- `/resources/[category]/[slug]` supports `/resources/news/[slug]` and `/resources/blogs/[slug]`. Only records in the published news/blog collections resolve; missing or unpublished slugs return 404 and `noindex` metadata.
- The header Resources dropdown links to the overview and all 12 categories. The expanded menu has a viewport-bounded scroll area for keyboard and pointer access.
- Breadcrumbs connect Home, Resources, category, and (for articles) the article title.
- Every category has its own title and description metadata, Open Graph values, and an honest empty state where there is no verified public content.

## Architecture and content rules

Typed models are in `src/features/resources/types/resource.ts`. Category metadata, news, blogs, publications, media kit, photos, videos, and documentaries are separated under `src/features/resources/data/`. Shared UI is in `src/features/resources/components/`.

News/blog articles and all publication collections are empty. Search, filters, pagination, and load-more controls were not added because there are no meaningful records or filter options yet. No article, report, date, author, research citation, image, or video was fabricated. Adding verified records to the typed collections makes them eligible for the existing category and detail views.

## Asset inventory

| Asset | File | Size / dimensions | Use |
| --- | --- | --- | --- |
| Official PRANYUS emblem | `public/images/logo/pranyus-logo.jpg` | 25,521 bytes; 370 × 370 JPEG | Media Kit download and resource feature |
| Homepage hero video | `public/videos/hero-background.mp4` | 3,114,374 bytes | Excluded from gallery: no verified title, authorship, or documentary details |
| Blood donation infographic | `public/images/programs/blood-donation-infographic.png` | 1,173,734 bytes | Excluded: program infographic, not a gallery photo or publication |
| Share Education infographic | `public/images/programs/share-education-infographic.png` | 1,627,134 bytes | Excluded: program infographic, not a gallery photo or publication |

`public/documents/` contains only `.gitkeep`; `public/docs/` is absent. Other image directories contain placeholders only. The logo file is linked directly with a download attribute; there are no PDFs or external research references to test.

## Content and assets still needed

See [resources-missing-assets.md](resources-missing-assets.md) for the complete request list. The main gaps are approved and dated news/blog posts; annual, audit, and project reports; verified research metadata and links; brochures and newsletters; approved activity photographs; and identified PRANYUS videos/documentaries with verified metadata. Contact information is currently unverified/null, so the resources landing page does not invent a contact CTA. The user-provided official YouTube channel is linked as a channel only, not as a list of verified videos.

## Search, responsive design, and accessibility

Search and filters are intentionally omitted until records exist. The 12 category cards form a responsive 1/2/3-column layout; downloadable emblem cards collapse to a single column on narrow screens. Links have visible focus styles, descriptive names, breadcrumb navigation, semantic headings, and an empty-state status role. The navigation dropdown is keyboard operable through its existing behavior and scrolls within the viewport.

Browser QA completed against the production build on 2 November 2026. All 12 category URLs and the landing page loaded with their expected page titles and headings. The emblem download returned HTTP 200 with `image/jpeg`; no broken images were found. Unknown news/blog slugs rendered the not-found state and `noindex, nofollow` metadata. Because Next.js streams this dynamically rendered not-found route, the response status was HTTP 200 in this build; this is a framework limitation to revisit if strict HTTP 404 status is required.

The landing page had no horizontal overflow at 320, 375, 430, 768, 1024, 1280, or 1440 CSS pixels. News, Media Kit, and Video Gallery were additionally checked at 320 and 1440 pixels with no overflow or broken images. Keyboard testing opened the Resources dropdown with ArrowDown; the menu exposed 13 links (overview plus 12 categories). Browser console/network checks found no broken resource assets. The shared footer also prefetches three not-yet-built Phase 10 routes (Volunteer, Internship, CSR); those unrelated 404 prefetches remain outside Phase 9.

`npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed. Lint completed without warnings after removing one unused import. PDF-link and media playback checks were not applicable because no public PDFs or individual video files were supplied.

## Limitations

- No news articles or blog posts exist yet, so article URLs return not-found until approved records are supplied.
- No reports, papers, brochures, newsletters, field photos, or verified individual video records are present.
- The current YouTube CTA links to the official channel supplied by the site owner; it does not claim channel videos are PRANYUS-produced or approved gallery entries.
- Search, filtering, related articles, sharing links, galleries, and pagination await sufficient approved content.
