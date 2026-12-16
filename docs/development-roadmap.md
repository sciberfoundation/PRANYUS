# PRANYUS Website — Engineering & Development Roadmap

This document outlines the structured, 12-phase development roadmap for the official organizational website of **PRANYUS — Pranam Narmada Yuva Sangh**.

The roadmap is aligned with the primary requirements document (`Website Main.pdf`), the official organizational emblem, and the Phase 1 Final Project Report dated 2 November 2026.

---

## 12-Phase Roadmap Overview

| Phase | Milestone Name | Status |
| :--- | :--- | :--- |
| **Phase 1** | **Project Initialization and Engineering Foundation** | **Completed** |
| **Phase 2** | **Brand Identity and Design System** | **Completed** |
| **Phase 3** | **Header, Navigation and Footer** | **Completed** |
| **Phase 4** | **Homepage Development** | **Completed** |
| **Phase 5** | About Us (Overview, Founder, Governance, Advisory, POSH) | Pending Approval |
| **Phase 6** | Projects, Programs & Institution (Health, Education, Environment, Livelihood, Vidyarthi Bhavan) | Pending Approval |
| **Phase 7** | Events (Plantation Drives, Youth Festivals, Workshops) | Completed; Pending Review |
| **Phase 8** | Impact (Metrics, Success Stories, SDG Alignment, Evidence) | Implemented; Pending Review |
| **Phase 9** | Resources and Galleries (Reports, Research, Photo & Video) | Implemented; Pending Review |
| **Phase 10** | Get Involved and Donations (Volunteer, Internship, CSR, 80G/12A) | Implemented; Pending Review |
| **Phase 11** | SEO, Accessibility (WCAG 2.1 AA) and Performance Optimization | Pending |
| **Phase 12** | Final Testing, Hardening and Production Deployment | Pending |

---

## Visual Identity & Color System (Superseded & Migrated to Official Blue Palette)

> **Authoritative Palette Update:** The original Phase 2 multi-colour emblem palette (`#245B35`, `#E98219`, `#35BFAF`, `#803838`, `#FAF8F2`, `#252525`) was superseded by the official PRANYUS Website Colour Palette (`PRANYUS_Blue_Colour_Palette.pdf`). See `docs/brand-colour-migration.md` and `docs/design-system.md` for full specifications.

| Token / Color | Hex Code | Intended Role |
| :--- | :--- | :--- |
| **Primary Blue** | `#3980C2` | Dominant primary brand colour, CTA buttons, highlights |
| **Deep Navy Blue** | `#173D5C` | Main headings, global footer, dark banners |
| **Dark Blue** | `#24649D` | Hover states, navigation accents, accessible small text links |
| **Medium Sky Blue** | `#72B7DF` | Secondary buttons and icons |
| **Light Blue** | `#B9DDF2` | Card accents and decorative elements |
| **Ice Blue** | `#E9F3FA` | Alternating section backgrounds |
| **Pale Blue** | `#F3F8FC` | Card surfaces and subtle alternate backgrounds |
| **White / Light Grey** | `#FFFFFF` / `#F5F7FA` | Main background, header, neutral surfaces |
| **Dark Text / Secondary** | `#263746` / `#526273` | Body copy and secondary metadata |
| **Borders** | `#DCE8F1` | Standard structural borders |

---

## Phase Breakdowns

### Phase 1: Project Initialization & Engineering Foundation
- **Status**: **COMPLETED** (Git commit `5ffc467`)
- **Key Deliverables**:
  - Environment inspection (Node v24.18.0, npm 11.16.0, Git 2.46.2).
  - Next.js 16.4.3 (App Router, Turbopack, `src/` directory, `@/*` alias).
  - TypeScript strict configuration with `forceConsistentCasingInFileNames`.
  - Tailwind CSS v4 styling system.
  - Production dependencies installed (`lucide-react`, `motion`, `react-hook-form`, `zod`, `@hookform/resolvers`).
  - Modular folder architecture with 28 `.gitkeep` markers.
  - Clean initial layout, accessible 404 page, and complete removal of sample assets.
  - Verification: `tsc --noEmit` passed, `eslint` passed, `build` passed, dev server HTTP 200 OK.
  - Official logo preserved at `public/images/logo/pranyus-logo.jpg`.

---

### Phase 2: Brand Identity & Design System
- **Status**: **COMPLETED** (Originally emblem-derived; superseded & migrated to approved Blue Palette via `fix(branding)` migration — see `docs/brand-colour-migration.md`)
- **Key Deliverables**:
  - Original Phase 2 baseline sampled the official emblem (`#245B35`, `#803838`, `#E98219`, `#35BFAF`, `#FAF8F2`, `#252525`), which was formally superseded by `PRANYUS_Blue_Colour_Palette.pdf` (`#3980C2` Primary Blue, `#173D5C` Deep Navy, `#24649D` Dark Blue, `#72B7DF` Sky, `#B9DDF2` Light Blue, `#E9F3FA` Ice Blue, `#F3F8FC` Pale Blue, `#FFFFFF` White, `#263746` Dark Text).
  - W3C WCAG 2.2 AA and AAA contrast ratio verification.
  - Bilingual typography integration via `next/font/google`: Manrope (English) and Noto Sans Devanagari (Hindi) with extended line-height clearance.
  - Systematic color, surface, and semantic tokens configured in `src/styles/design-tokens.css` and imported into `src/app/globals.css` with Tailwind CSS v4 `@theme inline`.
  - Reusable UI primitives: `Button` (variants, sizes, states, icons), `Card` (interactive surfaces, padding, subcomponents), `Container` (narrow, default, wide), `Section` (spacing, background variants), `SectionHeading` (alignments, inverted styles, eyebrows), and `Badge`.
  - Internal preview route at `/design-system-preview` verifying all components, logo rendering, and responsive behavior.
  - Comprehensive documentation authored at `docs/design-system.md`.

---

### Phase 3: Header, Navigation & Footer
- **Status**: **COMPLETED**
- **Key Deliverables**:
  - Global responsive Desktop Header (`src/components/layout/header.tsx`) with official emblem, branding, navigation, and Donate CTA.
  - Centralized, typed navigation configuration (`src/components/navigation/navigation-config.ts`).
  - Accessible desktop dropdown menus (`src/components/navigation/navigation-dropdown.tsx`) supporting keyboard navigation, blur handling, and escape key dismissal.
  - Independent mobile navigation drawer (`src/components/navigation/mobile-navigation.tsx`) with accordion groups, body scroll locking, and touch targets.
  - Global Footer (`src/components/layout/footer.tsx`) with 4-column layout, verified organizational mission, headquarters info, POSH ICC badge, and legal links.
  - Global `SiteShell` integration into `src/app/layout.tsx`.
  - Responsive verification across 7 viewports (320px, 375px, 430px, 768px, 1024px, 1280px, 1440px).
  - Navigation architecture documented in `docs/navigation-structure.md`.

---

### Phase 4: Homepage Development
- **Status**: **COMPLETED**
- **Key Deliverables**:
  - Implemented the full 10-section editorial homepage flow in exact sequence:
    1. Hero Section (`HeroSection.tsx`) with mission headlines and dual CTAs.
    2. Who We Are (`WhoWeAreSection.tsx`) with 2014 origin narrative and founding philosophy.
    3. Our Programs (`ProgramsSection.tsx`) showcasing the 4 pillars (Health, Education, Environment, Livelihood).
    4. Our Institutions (`InstitutionsSection.tsx`) featuring Swami Vivekanand Vidyarthi Bhavan.
    5. Our Impact (`ImpactSection.tsx`) displaying 6 verified, uninflated metrics directly from documentation.
    6. Stories of Change (`StoriesSection.tsx`) with documented case studies (Sukanya, Ghanshyam Kewat, Shyam Masram).
    7. Young Changemakers (`YoungChangemakersSection.tsx`) highlighting youth blood facilitators and forest fire response.
    8. Partners & Supporters (`PartnersSection.tsx`) highlighting verified institutional affiliations (IGNTU, Tribal Affairs Ministry).
    9. Latest News (`LatestNewsSection.tsx`) featuring recurring annual events and milestones.
    10. Donate Now (`DonateSection.tsx`) with 4 giving pillars and statutory compliance notes.
  - Sourced and utilized authentic infographics from `Website Main.pdf` (`blood-donation-infographic.png`, `share-education-infographic.png`).
  - Documented homepage architecture in `docs/homepage-implementation.md`.

---

### Phase 5: About Us
- **Status**: Pending
- **Scope**:
  - Organizational overview & story (origin in Amarkantak, 2014, IGNTU youth, Dr. Prabir Sarkar association).
  - Founder Story: Dr. Vikas Chandel (13-year journey, educational background, philosophy).
  - Executive Committee / Governing Body with educational credentials and sector experience.
  - Advisory Board with distinguished public leaders, academicians, and Padma Shri awardees.
  - Policies & Governance: Internal Complaints Committee (ICC) under the POSH Act 2013.

---

### Phase 6: Projects & Programs
- **Status**: Implemented; **Pending Approval**
- **Scope**:
  - Health: Mission Nirog Naari, Sickle Cell Anaemia awareness, Snakebite mitigation & emergency response, Blood donation drive (Rakt Prerak).
  - Education: Share Education Program (Swami Vivekananda Coaching Classes, Career Counselling, JNV/EMRS admissions).
  - Environment: Narmada Swachhata, Plantation drives, Forest Fire Awareness (Quick Action Team), Narmada Samvaad.
  - Livelihood: Maikal Organic Mushroom farming (Bijauri), Vermicompost production, Gond Art promotion & tribal artist empowerment.
  - Projects landing page, four category pages, all 15 requested program routes, and Swami Vivekanand Vidyarthi Bhavan overview route.
  - Verification report: `docs/programs-institutions-implementation.md`.
  - Three program pages are marked needs-review where the source lacks standalone detail (Mentorship, Plantation, Sustainable Agriculture).

---

### Phase 7: Events
- **Status**: Implemented; Pending Review
- **Scope**:
  - Events landing page and the Plantation Drives, Youth Festivals, and Workshops category pages.
  - Event record and detail infrastructure; no event records are published until PRANYUS provides verified event facts and assets.
  - Implementation report: `docs/events-implementation.md`.

---

### Phase 8: Impact
- **Status**: Implemented; Pending Review
- **Scope**:
  - Source-documented metrics across Health, Education, Environment, and Livelihood.
  - A public, non-personal Narmada Swachhata community case; additional individual stories await publication verification and consent.
  - Qualitative SDG mappings for supported goals, without claims of UN endorsement or measured target progress.
  - Reports, photographs, reporting periods, and official SDG visual assets remain pending source material.
  - Implementation and asset gap reports: `docs/impact-implementation.md` and `docs/impact-missing-assets.md`.

---

### Phase 9: Resources & Galleries
- **Status**: Implemented; **Pending Review**
- **Scope**:
  - Resource landing page and 12 linked category routes with category-specific metadata and honest empty states.
  - Typed publication and media collections; only the existing official emblem is currently available for download.
  - News/blog detail route infrastructure publishes only records marked published; no articles/reports/media are supplied yet.
  - Implementation and missing-asset reports: `docs/resources-implementation.md` and `docs/resources-missing-assets.md`.

---

### Phase 10: Get Involved & Donations
- **Status**: Implemented; **Pending Review**
- **Scope**:
  - Get Involved, Volunteer, Internship, Partner, CSR, and Donate routes with page-specific metadata.
  - Reusable React Hook Form and Zod inquiry forms; local validation only because no secure submission backend/contact destination is configured.
  - Donation information page states that no verified payment destination or tax/receipt details were supplied; no payment methods are fabricated.
  - Implementation report: `docs/get-involved-implementation.md`.

---

### Phase 11: SEO, Accessibility & Performance
- **Status**: Pending
- **Scope**:
  - Complete OpenGraph, Twitter card metadata, and JSON-LD structured schema (`NGO`, `NonprofitOrganization`).
  - Dynamic `sitemap.ts` and `robots.ts`.
  - Comprehensive WCAG 2.1 AA accessibility audit.
  - Core Web Vitals optimization (LCP < 2.5s, CLS < 0.1, INP < 200ms).

---

### Phase 12: Final Testing, Hardening & Deployment
- **Status**: Pending
- **Scope**:
  - End-to-end user journey testing and cross-browser responsive audits.
  - Production build optimization and deployment.
  - DNS, custom domain configuration, and operations handover.

---

### Media & Photo Gallery Integration Update
- Integrated responsive WebP photo galleries (`480w`, `800w`, and `full` variants with LQIP blur placeholders, featured hero banners, interactive carousels, category filters, and keyboard-accessible lightboxes) for:
  - **Blood Donation Drive** (`/projects/health/blood-donation`) — 8 photographs
  - **Internship Program** (`/get-involved/internship`) — 10 photographs
  - **Mission Nirog Naari** (`/projects/health/nirog-nari`) — 18 photographs
  - **Narmada Safai / Swachhata** (`/projects/environment/narmada-swacchata`) — 11 photographs
