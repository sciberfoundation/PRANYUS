# Events section implementation

## Scope completed

- Added `/events` and category pages for `/events/plantation-drives`, `/events/youth-festivals`, and `/events/workshops`.
- Added a typed event record model and shared landing, category, event card, and event detail components.
- Added event list helpers that publish only records explicitly marked `published` with valid dates. Status uses calendar dates in UTC; missing, malformed, or reversed dates require review.
- Added category-specific page metadata and event-specific metadata for future verified records.
- Added accessible category links, breadcrumb navigation, optional gallery/video/document sections, and contextual calls to action.
- Updated the homepage Events section and navigation to reflect the new pages.

## Content and publication status

The Events page in `Website Main.pdf` names three categories: Plantation Drives, Youth Festivals, and Workshops. The available materials do not provide dated, named event records with locations, reports, or event-specific media. The event data array is therefore empty, each category explains the current content limit, and no event detail pages are published or generated. Existing homepage event/news cards contained specific dates, activities, and claims that could not be verified as event records; they have been removed.

No photographs, videos, or reports are available in the project assets for these event categories. Optional media sections render only when verified assets are added to a published event record.

## Remaining content needed

PRANYUS can populate `src/features/events/data/events.ts` when it supplies verified event titles, category, summary, start/end dates, location, and publication status. Descriptions, objectives, activities, highlights, photos, videos with captions, and reports are optional. Filtering and pagination are not useful until enough event records exist.

## Verification

TypeScript (`npx tsc --noEmit`), ESLint (`npm run lint`), and the production build (`npm run build`) pass. The four published Events/category routes return HTTP 200 and contain a page heading. Chrome inspection covered 320, 375, 430, 768, 1024, 1280, and 1440 pixel viewports: the four published routes had no horizontal overflow or broken images. A 320 pixel screenshot was reviewed. An unpublished slug renders the not-found page without an event heading. The event detail path is request-rendered (`instant = false`) because Next.js Cache Components rejects an empty `generateStaticParams` result and the project has no verified event records to generate.
