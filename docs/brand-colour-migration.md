# PRANYUS Global Brand Colour Migration Report

**Organization:** Pranam Narmada Yuva Sangh (PRANYUS)  
**Authoritative Source:** `PRANYUS_Blue_Colour_Palette.pdf` (Pages 1–2)  
**Migration Date:** 2 December 2026  
**Status:** Completed, Verified & Production Built  

---

## 1. Reason for Migration

The initial website design system (Phase 2) derived its colour tokens directly from the multi-colour emblem artwork (`#245B35` Forest Green, `#E98219` Saffron Orange, `#35BFAF` Narmada Turquoise, `#803838` Earthy Maroon, `#FAF8F2` Warm Ivory, `#252525` Charcoal). PRANYUS subsequently approved a dedicated website visual identity standard (`PRANYUS_Blue_Colour_Palette.pdf`) requiring a cohesive blue-family palette with generous white space and deep navy structural anchors across all public routes, UI primitives, navigation, forms, and the footer.

---

## 2. Authoritative Source PDF

`PRANYUS_Blue_Colour_Palette.pdf` (Pages 1–2):
- **Primary Brand Colour:** `#3980C2` (Primary Blue)
- **Design Direction (Page 2):** *"Keep `#3980C2` as the dominant brand colour. Use white space and pale-blue backgrounds to maintain clarity, while deep navy anchors headings and the footer. Avoid introducing green, teal, or unrelated accent colours."*

---

## 3. Official Approved Blue & Neutral Palette

| Colour Name | Hex Code | Approved Role |
|---|---|---|
| Deep Navy Blue | `#173D5C` | Footer, headings, strong backgrounds |
| Dark Blue | `#24649D` | Hover states, navigation accents, accessible small links |
| Primary Blue | `#3980C2` | Main brand identity, CTA buttons, primary highlights |
| Medium Sky Blue | `#72B7DF` | Secondary buttons and icons |
| Light Blue | `#B9DDF2` | Card accents and decorative light elements |
| Ice Blue | `#E9F3FA` | Alternating section backgrounds |
| Pale Blue | `#F3F8FC` | Card backgrounds and subtle alternate blocks |
| White | `#FFFFFF` | Main background, header and navigation |
| Light Grey | `#F5F7FA` | Neutral muted surfaces |
| Dark Text | `#263746` | Primary body copy |
| Secondary Text | `#526273` | Captions, metadata, secondary descriptions |
| Borders | `#DCE8F1` | Standard structural borders |

---

## 4. Old Palette Replaced

| Old Colour | Hex Code | Occurrences in `src/` & `docs/` Before | Occurrences in `src/` & `docs/` After | Remaining Justified Uses |
|---|---|---:|---:|---|
| Forest Green | `#245B35` (and `#1C4729`, `#15371F`, `#1A261E`, `#0E5247`, `emerald`) | 24 hex + utility hits | 0 active UI hits | Original emblem (`pranyus-logo.jpg`) and natural photos/videos only; historical superseded note in `development-roadmap.md` / `design-system.md` / `brand-colour-migration.md` |
| Saffron Orange | `#E98219` (and `#D37312`, `#BD640B`, `#944600`, `#713B00`, `accent-saffron`, `amber`) | 23 hex + utility hits | 0 active UI hits | Original emblem (`pranyus-logo.jpg`) and functional `--warning` token (`#C27803`, unused as decorative brand colour) |
| Turquoise / Teal | `#35BFAF` (and `#2BA495`, `#228A7D`, `#0E4039`, `#E6F9F6`, `accent-turquoise`) | 26 hex + utility hits | 0 active UI hits | Original emblem (`pranyus-logo.jpg`) only |
| Earthy Maroon | `#803838` (and `#6A2E2E`, `#542424`) | 8 hex + `--secondary` usages | 0 active UI hits | Original emblem (`pranyus-logo.jpg`) only |
| Warm Ivory & Charcoal | `#FAF8F2`, `#F4F0E6`, `#EFEBE0`, `#252525`, `#5C5850`, `#E2DDD2`, `#C4BDAE` | 20 hex hits | 0 active UI hits | Superseded completely by White (`#FFFFFF`), Ice Blue (`#E9F3FA`), Pale Blue (`#F3F8FC`), Light Grey (`#F5F7FA`), Dark Text (`#263746`), Secondary Text (`#526273`), and Borders (`#DCE8F1`) |

*Functional status exceptions preserved for WCAG usability:*
- Error validation states (`#B3261E` `--destructive`, `red-50` / `red-700` / `red-800` / `red-900` in `InquiryForm.tsx`) for required-field indicators and validation error alerts.
- Event upcoming status (`#1E7E34` `--success` in `Badge.tsx` & `EventCard.tsx`).

---

## 5. Central Design Token Mapping

Configured in `src/styles/design-tokens.css` and wired through Tailwind CSS v4 `@theme inline` in `src/app/globals.css`:

- `--primary` (`--color-primary`): `#3980C2`
- `--primary-hover` (`--color-primary-hover`): `#24649D`
- `--primary-active` (`--color-primary-active`): `#173D5C`
- `--navy` (`--color-navy`): `#173D5C`
- `--dark-blue` / `--navigation-accent`: `#24649D`
- `--sky` (`--color-sky`): `#72B7DF`
- `--light-blue` (`--color-light-blue`): `#B9DDF2`
- `--ice-blue` (`--color-ice-blue` / `--section-alt` / `--surface-subtle`): `#E9F3FA`
- `--pale-blue` (`--color-pale-blue` / `--surface-card`): `#F3F8FC`
- `--background` / `--section` / `--surface`: `#FFFFFF`
- `--surface-muted` / `--muted`: `#F5F7FA`
- `--foreground` / `--text`: `#263746`
- `--text-secondary` / `--muted-foreground`: `#526273`
- `--border`: `#DCE8F1`
- `--footer` (`--color-footer`): `#173D5C`

---

## 6. Components Updated

- **Global Layout & Navigation:** `header.tsx`, `footer.tsx`, `desktop-navigation.tsx`, `navigation-dropdown.tsx`, `mobile-navigation.tsx`.
- **UI Primitives:** `button.tsx`, `badge.tsx`, `card.tsx`, `section.tsx`, `section-heading.tsx`.
- **Homepage Sections:** `HeroSection.tsx`, `WhoWeAreSection.tsx`, `ProgramsSection.tsx`, `InstitutionsSection.tsx`, `ImpactSection.tsx`, `YoungChangemakersSection.tsx`, `PartnersSection.tsx`, `LatestNewsSection.tsx`, `DonateSection.tsx` (plus `home-data.ts` and `home.ts` types).
- **Feature Modules:** `AboutLayout.tsx`, `ProgramHero.tsx`, `ProgramCategoryPage.tsx`, `ProgramDetailTemplate.tsx`, `program-data.ts`, `program.ts`, `InstitutionPage.tsx`, `EventHero.tsx`, `EventCategories.tsx`, `EventCard.tsx`, `EventCTA.tsx`, `EventDetailTemplate.tsx`, `EventEmptyState.tsx`, `events.ts`, `event.ts`, `ImpactHero.tsx`, `ImpactMetricCard.tsx`, `ImpactCTA.tsx`, `ProgramImpact.tsx`, `SDGCard.tsx`, `SDGAlignment.tsx`, `SuccessStoryCard.tsx`, `SuccessStories.tsx`, `SuccessStoryTemplate.tsx`, `ImpactLandingPage.tsx`, `ImpactReports.tsx`, `ResourceHero.tsx`, `ResourceCategoryGrid.tsx`, `ResourceCategoryPage.tsx`, `ResourcesLandingPage.tsx`, `ResourceEmptyState.tsx`, `DonatePage.tsx`, `GetInvolvedLandingPage.tsx`, `InvolvementHero.tsx`, `OfficialSocialLinks.tsx`, `OpportunityCards.tsx`, `ParticipationPage.tsx`, `WorkAreas.tsx`, `InquiryForm.tsx`.

---

## 7. Pages Audited

All public route groups and internal preview routes were audited and verified HTTP 200:
- `/` (Homepage)
- `/about`, `/about/our-story`, `/about/founder`, `/about/governing-body`, `/about/advisory-board`, `/about/policies-committees`
- `/projects`, `/projects/[category]` (health, education, environment, livelihood), `/projects/[category]/[slug]` (all 15 programs)
- `/institutions/swami-vivekanand-vidyarthi-bhavan`
- `/events`, `/events/plantation-drives`, `/events/youth-festivals`, `/events/workshops`
- `/impact`, `/impact/success-stories`, `/impact/success-stories/[storySlug]`, `/impact/sdg-alignment`
- `/resources`, `/resources/[category]` (all 12 resource categories)
- `/get-involved`, `/get-involved/volunteer`, `/get-involved/internship`, `/get-involved/partner`, `/get-involved/csr`
- `/donate`
- `/design-system-preview`, `/_not-found`

---

## 8. Accessibility Findings & WCAG 2.2 AA Contrast Test Results

| Foreground / Background Pair | Ratio | WCAG 2.2 AA Status | Applied Usage |
|---|---:|---|---|
| Deep Navy (`#173D5C`) on White (`#FFFFFF`) | **11.30:1** | **AAA Pass** | Main headings (`h1`–`h4`), brand wordmark, ghost buttons |
| Dark Text (`#263746`) on White (`#FFFFFF`) | **12.23:1** | **AAA Pass** | Body text, nav labels |
| Secondary Text (`#526273`) on White (`#FFFFFF`) | **6.26:1** | **AA Pass** | Descriptions, metadata, captions |
| Dark Blue (`#24649D`) on White (`#FFFFFF`) | **6.20:1** | **AA Pass** | Hover states, active nav items, small text links, outline button text |
| Dark Blue (`#24649D`) on Ice Blue (`#E9F3FA`) | **5.51:1** | **AA Pass** | Eyebrow badges, section links, dropdown active items |
| Deep Navy (`#173D5C`) on Ice Blue (`#E9F3FA`) | **10.04:1** | **AAA Pass** | Section headings on alternate sections, secondary buttons, status notices |
| Deep Navy (`#173D5C`) on Pale Blue (`#F3F8FC`) | **10.57:1** | **AAA Pass** | Card titles, secondary buttons |
| White (`#FFFFFF`) on Deep Navy (`#173D5C`) | **11.30:1** | **AAA Pass** | Footer text, hero headlines, CTA banners |
| Light Blue (`#B9DDF2`) on Deep Navy (`#173D5C`) | **7.90:1** | **AAA Pass** | Footer social links, hero Hindi subtitles & quick-bar labels |
| Medium Sky Blue (`#72B7DF`) on Deep Navy (`#173D5C`) | **5.14:1** | **AA Pass** | Footer icons, dark-surface accents |
| Deep Navy (`#173D5C`) on Medium Sky Blue (`#72B7DF`) | **5.14:1** | **AA Pass** | `accent` button variant |
| White (`#FFFFFF`) on Dark Blue (`#24649D`) | **6.20:1** | **AA Pass** | Primary button hover state, dark-blue cards |
| White (`#FFFFFF`) on Primary Blue (`#3980C2`) | **4.17:1** | **AA-large / 3:1 UI** | Primary CTA buttons (transitions to `6.20:1` on hover) |

*Accessibility-driven engineering adjustments:*
1. Raw Primary Blue (`#3980C2`) measures `4.17:1` on White and `3.70:1` on Ice Blue, which meets 3:1 non-text/large-text contrast but falls slightly below 4.5:1 for small body links. Small text links, active nav text, eyebrows, and outline button text therefore use **Dark Blue (`#24649D`)** (`6.20:1` on White, `5.51:1` on Ice Blue), while Primary Blue (`#3980C2`) drives primary CTA buttons, primary icons, focus rings, and borders.
2. Brand CTA sections (`Section background="brand"` and `ProgramImpact` metric boxes) use **Deep Navy Blue (`#173D5C`)** (`11.30:1` AAA) behind white body copy rather than `#3980C2`.
3. Form inputs in `InquiryForm.tsx` use crisp `#526273` (`55%` opacity) borders instead of subtle `#DCE8F1` (`1.25:1`) so interactive form boundaries remain visually clear.

---

## 9. Remaining Justified Exceptions

- Official PRANYUS circular emblem (`public/images/logo/pranyus-logo.jpg`) — preserved in its original artwork per guideline Section 1.7.
- Extracted organizational infographics (`public/images/programs/blood-donation-infographic.png`, `share-education-infographic.png`) and hero background video (`public/videos/hero-background.mp4`) — preserved as authentic documentary media.
- Functional validation error red (`InquiryForm.tsx`) and event status green (`EventCard.tsx`) — preserved strictly for accessible status signalling.

---

## 10. Responsive & Browser Verification Results

Tested live against production build on `http://localhost:3005` using headless Chromium DevTools across **7 viewports** (`320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`) and **9+ routes** (`/`, `/about`, `/projects/health/nirog-nari`, `/institutions/swami-vivekanand-vidyarthi-bhavan`, `/events`, `/impact`, `/resources`, `/get-involved/volunteer`, `/donate`, plus `/projects` and `/design-system-preview`):
- **Horizontal Overflow:** `0` overflow instances across all **63 viewport × route checks** (`scrollWidth <= innerWidth`).
- **Console / Runtime Errors:** `0` across all 11 desktop routes checked.
- **Visual Check Fix Applied:** Caught and resolved multi-line wrapping on `DonateSection` dual CTA buttons at desktop width by expanding container constraint from `max-w-md` to `max-w-2xl` with `sm:whitespace-nowrap`.
- **Interactive Checks:** Verified white mobile drawer opening cleanly at `375px`, Primary CTA hover transition (`rgb(57, 128, 194)` -> `rgb(36, 100, 157)`), keyboard focus state, empty-submit validation alert, and valid-submit Ice Blue `role="status"` notice on `/get-involved/volunteer`.

---

## 11. Known Limitations

- Verified official email address, phone number, 80G/12A registration IDs, and donation bank/UPI credentials remain `null` / pending from PRANYUS.
- Primary CTA button default background (`#3980C2`) with white text (`#FFFFFF`) measures `4.17:1` (passes 3:1 large/bold & UI thresholds; slightly under 4.5:1 for smaller normal-weight button text, improving to `6.20:1` on hover `#24649D`).
