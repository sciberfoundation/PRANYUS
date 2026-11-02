# PRANYUS Design System & Visual Architecture

**Organization:** Pranam Narmada Yuva Sangh (PRANYUS)  
**Version:** 1.0 (Phase 2)  
**Status:** Established & Verified  
**Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Lucide React

---

## 1. Brand Philosophy & Identity

The PRANYUS visual identity is derived directly from the official organizational emblem preserved at `public/images/logo/pranyus-logo.jpg`. 

Rather than adopting a sterile corporate aesthetic, the design language communicates **grassroots community participation**, **ecological stewardship (Maa Narmada river conservation)**, **tribal culture**, and **institutional credibility**.

---

## 2. Brand Colors & Design Tokens

### Core Color Palette

| Token | CSS Variable | Hex | Role | Contrast vs White | Contrast vs Warm Ivory | Rating |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Forest Green** | `--primary` | `#245B35` | Primary brand identity, headers, main CTAs, environmental emphasis | 8.01:1 | 7.54:1 | **WCAG AAA** |
| **Earthy Maroon** | `--secondary` | `#803838` | Institutional credibility, governance, cultural heritage | 8.27:1 | 7.78:1 | **WCAG AAA** |
| **Saffron Orange** | `--accent-saffron` | `#E98219` | Urgent CTAs, youth badges, action highlights | 2.74:1 (white text)<br>**5.60:1 (dark text)** | 2.58:1 (white text)<br>**5.26:1 (dark text)** | **WCAG AA (with dark text)** |
| **Narmada Turquoise** | `--accent-turquoise` | `#35BFAF` | Water/river accents, secondary badges, borders | 1.89:1 (white text)<br>**6.73:1 (dark text)** | 1.78:1 (white text)<br>**6.32:1 (dark text)** | **WCAG AA (with dark text)** |
| **Warm Ivory** | `--background` | `#FAF8F2` | Default background surface (organic, warm, readable) | — | — | Surface |
| **Charcoal** | `--foreground` | `#252525` | Default body copy & typography | 15.33:1 | 14.43:1 | **WCAG AAA** |

### Surface & Border Tokens

| Token | CSS Variable | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| **Surface** | `--surface` | `#FFFFFF` | Card surfaces, modals, elevated blocks |
| **Subtle Surface** | `--surface-subtle` | `#F4F0E6` | Alternating section backgrounds, callout containers |
| **Muted** | `--muted` | `#EFEBE0` | Disabled elements, subtle chips, dividers |
| **Muted Text** | `--muted-foreground` | `#5C5850` | Secondary descriptions, captions, timestamps |
| **Border** | `--border` | `#E2DDD2` | Standard card and container borders |
| **Strong Border** | `--border-strong` | `#C4BDAE` | Interactive element borders, focus states |

### Semantic Feedback Tokens

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| **Success** | `--success` | `#1E7E34` | Verifications, achievements, completed milestones |
| **Warning** | `--warning` | `#C27803` | Important advisories, time-sensitive notices |
| **Destructive** | `--destructive` | `#B3261E` | Emergency alerts, dangerous/delete actions |
| **Information** | `--info` | `#1976D2` | Informational notes, guideline references |

---

## 3. Typography System

The PRANYUS typography stack natively supports bilingual English and Hindi content using `next/font/google`:

- **Primary English Font**: `Manrope` (clean, humanist geometric sans-serif)
- **Primary Hindi Font**: `Noto Sans Devanagari` (clear Devanagari letterforms with optimized line height)

### Scale & Hierarchy

| Level | Desktop Size | Mobile Size | Font Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `4rem` (64px) | `2.5rem` (40px) | Extrabold (800) | Tight (1.1) | Hero headlines |
| **H1** | `2.5rem` (40px) | `2rem` (32px) | Bold (700) | Tight (1.2) | Page titles |
| **H2** | `2rem` (32px) | `1.5rem` (24px) | Bold (700) | Snug (1.25) | Section titles |
| **H3** | `1.5rem` (24px) | `1.25rem` (20px) | Bold (700) | Normal (1.35) | Card & subsection titles |
| **H4** | `1.125rem` (18px) | `1rem` (16px) | Semibold (600) | Normal (1.4) | Group headers, item labels |
| **Body Large** | `1.125rem` (18px) | `1rem` (16px) | Regular (400) | Relaxed (1.65) | Lead paragraphs, mission intro |
| **Body Regular** | `1rem` (16px) | `0.9375rem` (15px) | Regular (400) | Relaxed (1.6) | Standard content |
| **Body Small** | `0.875rem` (14px) | `0.8125rem` (13px) | Regular (400) | Normal (1.5) | Secondary details, metadata |
| **Caption** | `0.75rem` (12px) | `0.75rem` (12px) | Bold (700) | Normal (1.4) | Eyebrow tags, uppercase labels |

> **Hindi Font Helper**: Use the `.font-hindi` utility class on any Devanagari element to activate `Noto Sans Devanagari` with extended line-height (`line-height: 1.65`) preventing vowel matra clipping.

---

## 4. Spacing & Layout Architecture

### Standard Containers (`<Container />`)

- `narrow` (`max-w-4xl` / 896px): Editorial reading flow, policy documents, founder letter, case stories.
- `default` (`max-w-6xl` / 1152px): Standard page content, feature grids, program overviews.
- `wide` (`max-w-7xl` / 1280px): Top navbar, wide galleries, multi-column footer.
- `full` (`w-full`): Full-bleed layout containers.

### Section Vertical Rhythm (`<Section />`)

- `none` (`py-0`): For zero-padding sections.
- `compact` (`py-8 sm:py-12`): Compact dividers, notification strips, CTA bars.
- `default` (`py-12 sm:py-16 lg:py-20`): Standard page sections.
- `generous` (`py-16 sm:py-24 lg:py-28`): Hero sections and major program showcases.

### Responsive Breakpoints

Using Tailwind standard breakpoints:
- `sm`: 640px (large mobile / landscape)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops / small desktops)
- `xl`: 1280px (standard desktops)
- `2xl`: 1536px (wide screens)

---

## 5. UI Primitives & Usage Examples

All primitives are located in `src/components/ui/` and exported via `src/components/ui/index.ts`.

### A. Button (`<Button />`)

```tsx
import { Button } from "@/components/ui";
import { Heart, ArrowRight } from "lucide-react";

// Primary action
<Button variant="primary" size="md" leftIcon={<Heart className="h-4 w-4" />}>
  Support PRANYUS
</Button>

// Outline navigation action
<Button variant="outline" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
  Explore Programs
</Button>

// Loading & Disabled
<Button variant="primary" isLoading>
  Submitting...
</Button>
<Button variant="primary" disabled>
  Unavailable
</Button>
```

### B. Section Heading (`<SectionHeading />`)

```tsx
import { SectionHeading } from "@/components/ui";

// Left-aligned with eyebrow
<SectionHeading
  eyebrow="Health Domain"
  title="Mission Nirog Naari"
  description="Empowering women and adolescent girls through menstrual health education, hygiene products, and accessible Kendras."
/>

// Centered and inverted (for brand/dark backgrounds)
<SectionHeading
  align="center"
  invert
  eyebrow="Our Commitment"
  title="Grassroots Transparency"
  description="All PRANYUS programs are governed by community participation and strict statutory standards."
/>
```

### C. Card (`<Card />`)

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge } from "@/components/ui";

<Card interactive padding="md">
  <CardHeader>
    <Badge variant="primary">Environment</Badge>
    <CardTitle as="h3">Narmada Swachhata</CardTitle>
    <CardDescription>
      Riverfront conservation and pollution prevention initiative active since 2014.
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm text-muted-foreground">
      Transitioned Ram Ghat maintenance from youth-led cleaning to municipal administration.
    </p>
  </CardContent>
  <CardFooter>
    <span className="text-xs font-semibold text-primary">Read Case Story &rarr;</span>
  </CardFooter>
</Card>
```

---

## 6. Internal Preview Route

The design system can be visually tested and inspected in any environment at:

```
http://localhost:3000/design-system-preview
```

This internal review route demonstrates:
- Official emblem rendering.
- Color swatches with contrast analysis.
- Bilingual typography rendering (English and Hindi).
- All button variants, sizes, loading, and disabled states.
- Domain cards and interactive surfaces.
- Section heading alignments (left, center, inverted).
- Container width visual comparisons.

