# PRANYUS Homepage Implementation Report

**Organization:** Pranam Narmada Yuva Sangh (PRANYUS)  
**Phase:** Phase 4 — Homepage Development  
**Status:** Completed & Production Built  
**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Lucide React

---

## 1. Overview

The PRANYUS homepage has been implemented following the structure specified in `Website Main.pdf` and the Phase 4 development guidelines. Every section uses verified facts, authentic metrics, and organizational records from the primary documentation.

---

## 2. Implemented Homepage Sections

The homepage follows the exact 10-section sequence requested:

1. **Section 1: Hero Section (`<HeroSection />`)**
   - **Headline**: "Nurturing Communities, Protecting Nature"
   - **Hindi Subtitle**: "प्रकृति और समुदाय का समग्र विकास"
   - **Narrative**: Rooted in the sacred Maikal range of Amarkantak, empowering rural and tribal communities across Central India.
   - **CTAs**: Primary CTA *"Explore Our Work"* (`#programs`), Secondary CTA *"Get Involved"* (`#donate-now`).
   - **Visuals**: River wave background SVG pattern, official PRANYUS emblem badge, radial ambient glow, and quick pillar indicators.
   - **Video status**: Configurable architecture; currently defaults to authentic visual presentation as no approved video file is present in project assets.

2. **Section 2: Who We Are (`<WhoWeAreSection />`)**
   - **Source**: `Website Main.pdf` (Page 5–7).
   - **Content**: Details the 2014 origin at Amarkantak on Narmada Janmotsav by IGNTU students led by Dr. Vikas Chandel with guidance from Dr. Prabir Sarkar.
   - **Core Philosophy**: *"Nar Seva, Narayan Seva"* — Service to humanity as service to the Divine.
   - **Layout**: Split editorial layout with foundational quote, key pillars, and verified organization identity card.
   - **CTA**: *"Read Our Full Story"* (`/about`).

3. **Section 3: Our Programs (`<ProgramsSection />`)**
   - **Source**: `Website Main.pdf` (Page 10–25).
   - **Four Core Pillars**:
     - **Health**: Mission Nirog Naari, Sickle Cell Awareness, Snakebite Mitigation, Blood Donation Network.
     - **Education**: Swami Vivekananda Coaching Classes, Career Counselling, Central University & Residential school admissions.
     - **Environment**: Narmada Swachhata, Plantation Drives, Forest Fire Quick Action, Maa Narmada Vimarsh.
     - **Livelihood**: Maikal Organic Mushroom (Village Bijauri), Vermicompost, Gond Art Empowerment.
   - **Authentic Graphics**: Displays the two extracted official graphics (`blood-donation-infographic.png` and `share-education-infographic.png`).
   - **CTAs**: Pillar-specific links (`/projects/health`, `/projects/education`, etc.) and global *"Explore All Programs"* link to `/projects`.

4. **Section 4: Our Institutions (`<InstitutionsSection />`)**
   - **Source**: `Website Main.pdf` (Page 26–29).
   - **Institution**: **Swami Vivekanand Vidyarthi Bhavan** at Village Lalpur (Near Amarkantak).
   - **Content**: Affordable residential facility for economically disadvantaged and tribal students pursuing higher education at IGNTU.
   - **Infrastructure Status**: Phase 1 (Completed ground floor: 4 rooms, dining, kitchen, toilets, borewell); Phase 2 (First-floor expansion underway).
   - **Student Spotlight**: Mentorship and selection of student Shyam Masram in the MP Police Special Support Unit.
   - **CTAs**: *"Explore Vidyarthi Bhavan"* (`/institutions/swami-vivekanand-vidyarthi-bhavan`) and *"Support Bhavan Expansion"* (`#donate-now`).

5. **Section 5: Our Impact (`<ImpactSection />`)**
   - **Source**: 100% verified numbers from `Website Main.pdf`:
     - **24,750+** Sanitary Pads Distributed (Page 11)
     - **10,235+** Women & Girls Reached (Page 11)
     - **4,986** Total Education Beneficiaries (Page 18)
     - **4,700** Safe Snake Rescues Conducted (Page 13)
     - **1,423** Units of Blood Mobilized (Page 15)
     - **45** Human Lives Rescued from Snakebite (Page 13)
   - **Transparency**: Clear verification badge and note affirming no figures were estimated or generated.

6. **Section 6: Stories of Change (`<StoriesSection />`)**
   - **Source**: `Website Main.pdf` (Page 15, 20, 28, 31).
   - **Narratives**:
     - *Sukanya (12 yrs)*: Sickle cell patient connected with Rakt Prerak Sanju for regular transfusions.
     - *Ghanshyam Kewat (36 yrs)*: Dedicated blood donor for 4 years.
     - *Shyam Masram*: Tribal student from Mandla district selected in MP Police Special Support Unit.
     - *Ram Ghat Transformation*: 2012–13 youth weekend cleanup that transitioned into municipal administrative responsibility.
     - Mentions *Success Stories – Rajeshnandani Kritarth* (Page 31).

7. **Section 7: Young Changemakers (`<YoungChangemakersSection />`)**
   - **Source**: `Website Main.pdf` (Page 5, 14, 22).
   - **Youth Wings**:
     - *Rakt Prerak Volunteer Wing*: 50+ youth blood donation facilitators.
     - *Quick Action Team for Forest Fires*: Youth fire watchers coordinating with MP Forest Department.
     - *Resident Scholar Tutors*: University students tutoring rural children on weekends.
   - **CTA**: *"Join As a Young Volunteer"* (`/get-involved/volunteer`).

8. **Section 8: Partners & Supporters (`<PartnersSection />`)**
   - **Source**: Verified institutional alliances from `Website Main.pdf`:
     - *Indira Gandhi National Tribal University (IGNTU)* (Academic & founding institution)
     - *Ministry of Tribal Affairs, Government of India* (Recognition of Mushroom farming model)
     - *Ramakrishna Mission, Amarkantak* (Spiritual & social guidance)
     - *MP Forest Department & Local Municipal Administration* (Field collaboration)
   - **CTA**: *"Institutional & CSR Collaboration"* (`/get-involved/partner`).

9. **Section 9: Latest News & Updates (`<LatestNewsSection />`)**
   - **Source**: Key documented annual events and campaigns from `Website Main.pdf`:
     - World Menstrual Hygiene Day (28 May — "Bleed with Dignity")
     - Narmada Janmotsav & Ghat Cleanliness Drive (Annual 6 February)
     - Swami Vivekanand Vidyarthi Bhavan Expansion (Upcoming Academic Session)
   - **CTA**: *"View All Updates"* (`/events`).

10. **Section 10: Donate Now (`<DonateSection />`)**
    - **Messaging**: "Every Contribution Strengthens a Village and Protects a Forest" / *"नर सेवा ही नारायण सेवा है — आपका सहयोग हमारा संबल"*.
    - **Four Giving Pillars**: Vidyarthi Bhavan Expansion, Mission Nirog Naari, Snakebite Rescue Kits, Forestry & Riverfront Vigilance.
    - **CTAs**: *"Contribute to PRANYUS"* (`/donate`) and *"Explore Volunteer Opportunities"* (`/get-involved/volunteer`).
    - **Governance**: Highlights statutory POSH ICC compliance and fiscal transparency.

11. **Section 11: Global Footer**
    - Seamlessly rendered via `<SiteShell>` wrapping the application in `src/app/layout.tsx`.

---

## 3. Component Architecture

```text
src/features/home/
├── components/
│   ├── HeroSection.tsx
│   ├── WhoWeAreSection.tsx
│   ├── ProgramsSection.tsx
│   ├── InstitutionsSection.tsx
│   ├── ImpactSection.tsx
│   ├── StoriesSection.tsx
│   ├── YoungChangemakersSection.tsx
│   ├── PartnersSection.tsx
│   ├── LatestNewsSection.tsx
│   ├── DonateSection.tsx
│   └── index.ts
├── data/
│   └── home-data.ts
└── types/
    └── home.ts
```

---

## 4. Assets Used

- `public/images/logo/pranyus-logo.jpg`: Official PRANYUS emblem (used across Header, Hero, Who We Are, and Footer).
- `public/images/programs/blood-donation-infographic.png`: Extracted from Page 15 of `Website Main.pdf`.
- `public/images/programs/share-education-infographic.png`: Extracted from Page 18 of `Website Main.pdf`.
