# PRANYUS Website — Engineering & Development Roadmap

This document outlines the structured, multi-phase roadmap for developing the official production website for **PRANYUS (Pranam Narmada Yuva Sangh)**.

The roadmap is derived directly from the primary organizational requirements document (`Website Main.pdf`), incorporating high standards of software architecture, accessibility (WCAG AA), performance, SEO, responsive design, and long-term maintainability.

---

## Roadmap Overview

| Phase | Milestone Name | Status |
| :--- | :--- | :--- |
| **Phase 1** | **Project Initialization & Engineering Foundation** | **Completed** |
| **Phase 2** | Design System, Tokens & Base UI Primitives | Planned |
| **Phase 3** | Global Navigation, Header & Footer Infrastructure | Planned |
| **Phase 4** | Homepage Implementation & Core Layout Flow | Planned |
| **Phase 5** | About Us, Governance & Institutional Leadership | Planned |
| **Phase 6** | Core Domains (Health, Education, Environment, Livelihood) & Institutions | Planned |
| **Phase 7** | Impact Documentation, Events & Resource Center | Planned |
| **Phase 8** | "Get Involved", Forms & Transparent Donation Infrastructure | Planned |
| **Phase 9** | SEO, Accessibility (a11y), Performance & Pre-Launch Audit | Planned |
| **Phase 10** | Production Deployment, Hardening & Final Handover | Planned |

---

## Phase Details

### Phase 1: Project Initialization & Engineering Foundation
- **Status**: **COMPLETED**
- **Objectives**:
  - Comprehensive workspace and environment inspection (Node.js, npm, package availability).
  - Scaffold Next.js application with TypeScript, Tailwind CSS, App Router, and `src/` directory.
  - Establish production dependencies: `lucide-react`, `motion`, `react-hook-form`, `zod`, `@hookform/resolvers`.
  - Establish scalable, feature-first folder architecture (`public/`, `src/components/`, `src/features/`, `src/config/`, `src/data/`, `src/lib/`, `src/types/`, etc.).
  - Enforce strict TypeScript rules and clean ESLint configuration.
  - Initialize Git repository and verify production build compilation.
  - Author initial technical documentation (`README.md`, `development-roadmap.md`).

---

### Phase 2: Design System, Tokens & Base UI Primitives
- **Status**: Planned (Awaiting Phase 1 review)
- **Objectives**:
  - Establish organizational color palette reflecting PRANYUS values (Narmada river blues, earth tones, forest greens, community warmth).
  - Define typographic scale, responsive heading hierarchies, and font variables.
  - Develop accessible, modular UI components in `src/components/ui/`:
    - `Button`, `Badge`, `Card`, `Container`, `Section`, `Modal`, `Tabs`, `Accordion`, `Input`, `Select`, `Textarea`.
  - Establish animation tokens with `motion` for subtle, purposeful interactions.
  - Integrate Lucide React iconography guidelines for semantic, accessible icons.

---

### Phase 3: Global Navigation, Header & Footer Infrastructure
- **Status**: Planned
- **Objectives**:
  - Implement full site navigation configuration matching the 8 main sections:
    - *Home*, *About Us*, *Programs*, *Institutions*, *Events*, *Impact*, *Resources*, *Get Involved*, *Donate*.
  - Build responsive desktop navigation bar with accessible dropdown menus for sub-initiatives.
  - Build mobile navigation drawer with touch-friendly gestures and keyboard accessibility.
  - Construct comprehensive global Footer featuring:
    - Mission summary and founding year (2014, Amarkantak).
    - Quick navigation links across all sectors.
    - Contact information, location, and social media channels.
    - Statutory trust transparency notices (POSH compliance, legal non-profit status).

---

### Phase 4: Homepage Implementation & Core Layout Flow
- **Status**: Planned
- **Objectives**:
  - Implement the Homepage Layout Flow defined in `Website Main.pdf`:
    1. **Hero Section**: Mission headline, background video/imagery, primary call-to-actions ("Explore Programs", "Support Our Cause").
    2. **Who We Are**: Brief intro to PRANYUS and grassroots philosophy ("Nar Seva, Narayan Seva").
    3. **Our Programs**: Interactive showcase of the 4 domains (Health, Education, Environment, Livelihood).
    4. **Our Institutions**: Feature card for *Swami Vivekanand Vidyarthi Bhavan*.
    5. **Our Impact**: Verified metrics snapshot (beneficiaries, tree plantation, blood units, women reached).
    6. **Stories of Change**: Community beneficiary narratives.
    7. **Young Changemakers & Volunteers**: Youth leadership highlight.
    8. **Partners & Supporters**: Educational and development institutional partners.
    9. **Latest News & Upcoming Events**: Dynamic cards linking to updates.
    10. **Donate Now Banner**: Clear, motivating contribution call-to-action.

---

### Phase 5: About Us, Governance & Institutional Leadership
- **Status**: Planned
- **Objectives**:
  - Build dedicated pages/sections under `/about`:
    - **Overview & Story**: "From a Small Idea to a Journey of Service" (Amarkantak origin, IGNTU youth, Dr. Prabir Sarkar association).
    - **Founder Profile**: Dr. Vikas Chandel (background, 13 years of service, academic credentials, social work philosophy).
    - **Governing Body / Executive Committee**: Detailed roster with designations, qualifications, and sector experience.
    - **Advisory Board**: Distinguished academicians, Padma Shri awardees, public representatives, and social leaders.
    - **Policies & Committees**: Internal Complaints Committee (ICC) under the POSH Act 2013, workplace safety commitment.

---

### Phase 6: Core Domains & Flagship Institutions
- **Status**: Planned
- **Objectives**:
  - Build specialized program pages with standardized structure (Banner, About, Objectives, Activities, Impact, Gallery, Reports):
    - **Health**:
      - *Mission Nirog Naari* (Menstrual hygiene, Kendras, pad distribution).
      - *Genetic Counselling & Sickle Cell Anaemia Awareness*.
      - *Snake Bite Mitigation, Prevention & Awareness* (ASHA training, rescue kits).
      - *Blood Donation Drive & Rakt Prerak Team*.
    - **Education**:
      - *Share Education Program* (Swami Vivekananda Coaching Classes, entrance exam prep for JNV/EMRS/Central Universities, career guidance).
    - **Environment**:
      - *Narmada Swachhata* (Ghat cleanliness movement, Ram Ghat journey, municipal transition).
      - *Plantation Drives*.
      - *Forest Fire Awareness & Quick Action Team*.
      - *Maa Narmada Vimarsh / Narmada Samvaad*.
    - **Livelihood**:
      - *Maikal Organic Mushroom Farming* (Bijauri centre, farmer training).
      - *Vermicompost Production* (organic manure training).
      - *Promoting Gond Art & Empowering Tribal Artists* (GI tag support, exhibitions).
    - **Institutions**:
      - *Swami Vivekanand Vidyarthi Bhavan* (Lalpur facility, admission criteria, student life, achievements, expansion drive).

---

### Phase 7: Impact Documentation, Events & Resource Center
- **Status**: Planned
- **Objectives**:
  - **Impact Module**: Detailed case stories (e.g., *Rajeshnandani Kritarth*, *Sukanya*, *Ghanshyam Kewat*), and SDG Alignment matrix (SDG 1, 3, 4, 10, 13, 15).
  - **Events Hub**: Plantation drives, youth festivals, community workshops with date filters and recap galleries.
  - **Resources & Transparency Hub**:
    - Filterable document repository for Annual Reports, Audit Reports, Project Reports, and Research Papers.
    - News & Blog articles with SEO-friendly slugs.
    - Photo Gallery, Video Gallery, and Documentary showcases with lazy-loading and lightbox previews.

---

### Phase 8: "Get Involved", Forms & Transparent Donation Infrastructure
- **Status**: Planned
- **Objectives**:
  - Build engaging participatory workflows:
    - *Volunteer Application Form* (Form validation with Zod and React Hook Form).
    - *Internship Application Form* (Academic/field placement options).
    - *Partner With Us / CSR Collaboration* inquiry intake form.
  - Build dedicated *Donate* portal:
    - Transparency credentials (80G tax benefits, 12A registration, bank account details for direct transfer).
    - Tiered donation options tied to tangible grassroots outcomes.

---

### Phase 9: SEO, Accessibility (a11y), Performance & Pre-Launch Audit
- **Status**: Planned
- **Objectives**:
  - Complete metadata, OpenGraph tags, and JSON-LD structured data (`NGO`, `NonprofitOrganization`).
  - Automated and manual accessibility audits against WCAG 2.1 AA standards (keyboard navigation, ARIA labels, color contrast).
  - Image optimization via `next/image` with responsive `sizes` attributes and WebP/AVIF formats.
  - Dynamic `sitemap.ts` and `robots.ts` generation.
  - Core Web Vitals optimization (LCP < 2.5s, CLS < 0.1, INP < 200ms).

---

### Phase 10: Production Deployment, Hardening & Final Handover
- **Status**: Planned
- **Objectives**:
  - Environment hardening and build artifact verification.
  - Production deployment to target host (Vercel / Cloud server).
  - Domain, SSL, and DNS configuration.
  - Comprehensive handover documentation and content maintenance guide.
