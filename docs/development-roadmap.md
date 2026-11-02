# PRANYUS Website — Engineering & Development Roadmap

This document outlines the structured, 12-phase development roadmap for the official organizational website of **PRANYUS — Pranam Narmada Yuva Sangh**.

The roadmap is aligned with the primary requirements document (`Website Main.pdf`), the official organizational emblem, and the Phase 1 Final Project Report dated 2 November 2026.

---

## 12-Phase Roadmap Overview

| Phase | Milestone Name | Status |
| :--- | :--- | :--- |
| **Phase 1** | **Project Initialization and Engineering Foundation** | **Completed** |
| **Phase 2** | Brand Identity and Design System | Pending Approval |
| **Phase 3** | Header, Navigation and Footer | Pending |
| **Phase 4** | Homepage Development | Pending |
| **Phase 5** | About Us (Overview, Founder, Governance, Advisory, POSH) | Pending |
| **Phase 6** | Projects and Programs (Health, Education, Environment, Livelihood) | Pending |
| **Phase 7** | Institutions (Swami Vivekanand Vidyarthi Bhavan) | Pending |
| **Phase 8** | Events and Impact (Stories of Change, SDG Alignment) | Pending |
| **Phase 9** | Resources and Galleries (Reports, Research, Photo & Video) | Pending |
| **Phase 10** | Get Involved and Donations (Volunteer, Internship, CSR, 80G/12A) | Pending |
| **Phase 11** | SEO, Accessibility (WCAG 2.1 AA) and Performance Optimization | Pending |
| **Phase 12** | Final Testing, Hardening and Production Deployment | Pending |

---

## Visual Identity & Color System (Derived from Official Logo)

The official PRANYUS emblem reflects human service, river conservation, biodiversity, and community solidarity. The proposed digital color system translates these core values:

| Token / Color | Hex Code | Intended Role |
| :--- | :--- | :--- |
| **Forest Green** | `#245B35` | Primary brand color (environmental stewardship, life) |
| **Saffron Orange** | `#E98219` | Primary accent (energy, social service, sunrise) |
| **Turquoise** | `#35BFAF` | Secondary accent (sacred Narmada waters, youthfulness) |
| **Earthy Maroon** | `#803838` | Supporting accent (groundedness, heritage, warmth) |
| **Warm Ivory** | `#FAF8F2` | Background surface (warmth, institutional readability) |
| **Charcoal** | `#252525` | Primary typography (high legibility, accessibility) |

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
- **Status**: Pending Approval
- **Scope**:
  1. Tailwind CSS theme tokens for brand colors (Forest Green, Saffron Orange, Turquoise, Maroon, Warm Ivory, Charcoal).
  2. Bilingual typography pairing: English (Geist / Inter / Plus Jakarta Sans) and Hindi (Noto Sans Devanagari / Rozha One).
  3. Strict typographic hierarchy (display, headings h1–h6, body, lead, captions).
  4. Global spacing tokens, consistent padding/margin scales.
  5. Responsive layout system with standard container max-widths (`max-w-7xl`, `max-w-5xl`, `max-w-3xl`).
  6. Button component variants (`primary`, `secondary`, `accent`, `outline`, `ghost`, `link`) with active/focus/disabled states.
  7. Card component primitives (`ElevatedCard`, `BorderedCard`, `FeatureCard`, `ProgramCard`).
  8. Reusable UI primitives: `Badge`, `Container`, `Section`, `Modal`, `Accordion`, `Input`, `Select`, `Textarea`.
  9. Icon integration standards utilizing Lucide React with accessibility attributes.
  10. Strict color contrast verification against WCAG 2.1 AA standards (minimum 4.5:1 for body text, 3:1 for large text).

---

### Phase 3: Header, Navigation & Footer
- **Status**: Pending
- **Scope**:
  - Global site navigation data architecture mirroring `Website Main.pdf`.
  - Responsive desktop Header with accessible dropdowns for multi-tier program pages.
  - Accessible mobile drawer with keyboard navigation and focus trapping.
  - Top emergency / announcement bar or quick-action strip ("Donate", "Emergency Blood Request").
  - Comprehensive Footer featuring organizational history, 4 development pillars, quick links, contact address, POSH commitment, and social channels.

---

### Phase 4: Homepage Development
- **Status**: Pending
- **Scope**:
  - 10-section editorial flow:
    1. Hero section (Narmada river and community empowerment).
    2. "Who We Are" introduction & founding philosophy ("Nar Seva, Narayan Seva").
    3. Four Pillars showcase (Health, Education, Environment, Livelihood).
    4. Institution Spotlight: *Swami Vivekanand Vidyarthi Bhavan*.
    5. Verified Impact Numbers counter.
    6. Stories of Change narrative cards.
    7. Young Changemakers & Volunteer spotlight.
    8. Academic and institutional partners.
    9. News & Upcoming Events.
    10. Donation call-to-action banner.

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
- **Status**: Pending
- **Scope**:
  - Health: Mission Nirog Naari, Sickle Cell Anaemia awareness, Snakebite mitigation & emergency response, Blood donation drive (Rakt Prerak).
  - Education: Share Education Program (Swami Vivekananda Coaching Classes, Career Counselling, JNV/EMRS admissions).
  - Environment: Narmada Swachhata, Plantation drives, Forest Fire Awareness (Quick Action Team), Narmada Samvaad.
  - Livelihood: Maikal Organic Mushroom farming (Bijauri), Vermicompost production, Gond Art promotion & tribal artist empowerment.

---

### Phase 7: Institutions
- **Status**: Pending
- **Scope**:
  - Dedicated module for **Swami Vivekanand Vidyarthi Bhavan** (Lalpur near Amarkantak).
  - Journey, admission rules, residential facilities, student life, social service activities, student achievements, expansion appeal, and visual photo gallery.

---

### Phase 8: Events & Impact
- **Status**: Pending
- **Scope**:
  - Events hub: Plantation drives, youth festivals, community workshops.
  - Impact center: Documented case studies (e.g. *Rajeshnandani Kritarth*, *Sukanya*, *Ghanshyam Kewat*), SDG Alignment matrix (SDGs 1, 3, 4, 10, 13, 15).

---

### Phase 9: Resources & Galleries
- **Status**: Pending
- **Scope**:
  - Document repository: Annual reports, audit reports, project reports, research papers, brochures, media kit, newsletter archive.
  - High-performance photo gallery, video gallery, and documentary showcases with modal lightboxes.

---

### Phase 10: Get Involved & Donations
- **Status**: Pending
- **Scope**:
  - Interactive forms powered by React Hook Form & Zod:
    - Volunteer application form.
    - Internship application form.
    - Partnership & CSR collaboration inquiry form.
  - Transparent Donation interface:
    - Statutory compliance notices (80G tax exemption, 12A registration).
    - Transparent bank transfer information and purpose-tagged contributions.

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
