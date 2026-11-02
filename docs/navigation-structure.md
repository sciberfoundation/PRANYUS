# PRANYUS Navigation Architecture & Structure

**Organization:** Pranam Narmada Yuva Sangh (PRANYUS)  
**Version:** 1.0 (Phase 3)  
**Status:** Implemented & Verified  
**Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Lucide React

---

## 1. Overview

The navigation system provides the global navigation for the PRANYUS website, supporting both desktop and mobile viewports with WCAG 2.2 AA accessibility compliance.

All navigation items and subsections are defined in [`src/components/navigation/navigation-config.ts`](file:///C:/Users/Central%20library/Desktop/PRANYUS/pranyus-website/src/components/navigation/navigation-config.ts) and directly align with the 33-page requirements document (`Website Main.pdf`).

---

## 2. Primary Navigation Structure

| Menu Item | Hindi Label | Route | Dropdown Subsections | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Home** | मुख्य पृष्ठ | `/` | *None (Direct link)* | **Active (Phase 4)** |
| **About Us** | हमारे बारे में | `/about` | Overview, Our Story, Founder, Governing Body, Advisory Board, Policies & Committees (POSH ICC) | Planned (Phase 5) |
| **Our Work** | हमारे कार्य | `/projects` | Health, Education, Environment, Livelihood | Implemented (Phase 6) |
| **Institutions** | संस्थान | `/institutions` | Swami Vivekanand Vidyarthi Bhavan | Planned (Phase 7) |
| **Impact** | प्रभाव | `/impact` | Success Stories (`/impact/success-stories`), SDG Alignment (`/impact/sdg-alignment`) | Implemented (Phase 8) |
| **Events** | कार्यक्रम | `/events` | Plantation Drives, Youth Festivals, Workshops | Implemented (Phase 7) |
| **Resources** | संसाधन | `/resources` | Overview, News, Blogs, Annual/Audit/Project Reports, Research Papers, Brochures, Media Kit, Newsletters, Photo/Video Galleries, Documentaries | Implemented (Phase 9) |
| **Get Involved** | सहयोग करें | `/get-involved` | Overview, Volunteer, Internship, Partner With Us, CSR Collaboration | Implemented (Phase 10) |
| **Donate** | दान करें | `/donate` | *Direct CTA (Header button & menu item)* | Implemented (Phase 10; payment destination not yet supplied) |

---

## 3. Dropdown Menu Architecture

Desktop dropdown menus are rendered via `<NavigationDropdown />` (`src/components/navigation/navigation-dropdown.tsx`):
- Accessible trigger with semantic `<button>`, `aria-haspopup="true"`, `aria-expanded`, and `aria-controls`.
- Opened on hover or click; keyboard navigation supports `Enter`, `Space`, `ArrowDown`, and `Escape`.
- Closes on `Escape` or when focus leaves the component (`onBlur` relatedTarget check).
- 150ms leave debounce prevents accidental closure.

---

## 4. Mobile Navigation Drawer

Mobile navigation is handled via `<MobileNavigation />` (`src/components/navigation/mobile-navigation.tsx`):
- Accessible hamburger button with `aria-label="Open main menu"` and `aria-expanded`.
- Slide-in panel (`id="mobile-navigation-drawer"`) with backdrop blur.
- Expandable accordion groups for multi-level sections.
- When closed, uses `pointer-events-none invisible opacity-0` to eliminate horizontal scrollbar overflow across small screens (320px – 430px).
- Body scroll locking (`document.body.style.overflow = "hidden"`) when open.
- Closes on route change, close button click, backdrop click, or `Escape` key.
- Minimum 44px touch targets.
- Prominent Donate CTA button.

---

## 5. Global Footer Architecture

Implemented in `<Footer />` (`src/components/layout/footer.tsx`):
- **Column 1: Organization**:
  - Official PRANYUS logo (`/images/logo/pranyus-logo.jpg`).
  - Full title and Hindi subtitle.
  - Verified organizational narrative based on source document.
  - Founding year (2014) and Hindi motto (*“प्रणाम नर्मदा सेवा सर्वदा”*).
  - Headquarters location: Amarkantak, District Anuppur, Madhya Pradesh, India.
- **Column 2: Quick Links**:
  - Home, About Us, Our Story, Founder, Governing Body, Advisory Board, Design System Preview.
- **Column 3: Our Work**:
  - Health (Nirog Naari), Education (Swami Vivekanand Coaching), Environment (Narmada Swachhata), Livelihood (Mushroom Farming & Gond Art), Vidyarthi Bhavan.
- **Column 4: Get Involved**:
  - Get Involved, Volunteer, Internships, Partner With Us, CSR Collaboration, Donate, Annual Reports, Audit Reports.
- **Bottom Bar**:
  - Copyright statement (dynamic static year: 2026).
  - Privacy Policy, Terms of Service, POSH & ICC Policy.
  - POSH ICC compliance indicator badge.

---

## 6. Documented Content & Missing Information Status

| Parameter | Current Value | Verification Source | Status |
| :--- | :--- | :--- | :--- |
| **Organization Name** | PRANYUS — Pranam Narmada Yuva Sangh | `Website Main.pdf` (Page 1) | Verified |
| **Founding Year** | 2014 (6 February 2014) | `Website Main.pdf` (Page 5) | Verified |
| **Headquarters** | Amarkantak, Madhya Pradesh | `Website Main.pdf` (Page 5) | Verified |
| **Regional Center** | Village Bijauri (Near Amarkantak) | `Website Main.pdf` (Page 24) | Verified |
| **Operational Districts** | Anuppur, Dindori, Shahdol | `Website Main.pdf` (Page 6, 12, 14) | Verified |
| **Phone Number** | `null` | *Not in source document* | Documented as unverified |
| **Email Address** | `null` | *Not in source document* | Documented as unverified |
| **Social Links** | [Facebook](https://www.facebook.com/pranyus/), [Instagram](https://www.instagram.com/pranyus/), [YouTube](https://www.youtube.com/@pranyusorganisation2079), [LinkedIn](https://www.linkedin.com/company/pranyus/home/) | URLs supplied by PRANYUS | Verified by organization |
| **Bank / 80G Details** | `null` | *Not in source document* | Documented as unverified |

