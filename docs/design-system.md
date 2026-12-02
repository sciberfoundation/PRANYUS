# PRANYUS Design System & Visual Architecture

**Organization:** Pranam Narmada Yuva Sangh (PRANYUS)  
**Version:** 2.0 (Authoritative Blue Brand Colour Palette Migration)  
**Authoritative Source:** `PRANYUS_Blue_Colour_Palette.pdf`  
**Status:** Active & Verified  
**Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Lucide React

> **Notice on Visual Identity Revision:** The initial Phase 2 multi-colour emblem palette (Forest Green `#245B35`, Earthy Maroon `#803838`, Saffron Orange `#E98219`, Narmada Turquoise `#35BFAF`, Warm Ivory `#FAF8F2`, Charcoal `#252525`) has been formally superseded by PRANYUS’s approved website blue-family identity (`PRANYUS_Blue_Colour_Palette.pdf`). The official PRANYUS emblem (`public/images/logo/pranyus-logo.jpg`) remains preserved in its original artwork without modification.

---

## 1. Brand Philosophy & Authoritative Direction

Per `PRANYUS_Blue_Colour_Palette.pdf` (Page 1 & Page 2):

> *"Keep `#3980C2` as the dominant brand colour. Use white space and pale-blue backgrounds to maintain clarity, while deep navy anchors headings and the footer. Avoid introducing green, teal, or unrelated accent colours."*

The website visual system balances generous whitespace (`#FFFFFF`), calm Ice Blue (`#E9F3FA`) and Pale Blue (`#F3F8FC`) structural surfaces, Deep Navy (`#173D5C`) authority for headings and the footer, and Primary Blue (`#3980C2`) for calls to action and interactive identity elements.

---

## 2. Authoritative Brand Colours & Design Tokens

### A. Blue Colour Family

| Colour Name | CSS Token | Hex | Approved Usage | Contrast vs White | Rating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Deep Navy Blue** | `--navy`, `--footer` | `#173D5C` | Main headings, footer, hero & strong backgrounds | **11.30:1** | **WCAG AAA** |
| **Dark Blue** | `--dark-blue`, `--navigation-accent`, `--primary-hover` | `#24649D` | Hover states, active navigation accents, accessible links on light backgrounds | **6.20:1** | **WCAG AA** |
| **Primary Blue** | `--primary` | `#3980C2` | Dominant brand identity, primary CTA buttons, primary highlights & icons | **4.17:1** | **AA-large / 3:1 UI** |
| **Medium Sky Blue** | `--sky` | `#72B7DF` | Secondary buttons (`accent` variant), dark-surface icons, secondary accents | **5.14:1** (w/ Navy) | **WCAG AA** (w/ Navy) |
| **Light Blue** | `--light-blue`, `--border-strong` | `#B9DDF2` | Card accents, badge borders, decorative highlights & dark-surface text | **7.90:1** (w/ Navy) | **WCAG AAA** (w/ Navy) |
| **Ice Blue** | `--ice-blue`, `--section-alt`, `--surface-subtle` | `#E9F3FA` | Alternating section backgrounds, badge fills, callouts | Surface (`10.04:1` Navy) | **WCAG AAA** (w/ Navy) |
| **Pale Blue** | `--pale-blue`, `--surface-card` | `#F3F8FC` | Card backgrounds, subtle panels, drawer footer | Surface (`10.57:1` Navy) | **WCAG AAA** (w/ Navy) |

### B. Neutral, Text & Border Tokens

| Colour Name | CSS Token | Hex | Approved Usage | Contrast vs White | Rating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **White** | `--background`, `--surface`, `--section` | `#FFFFFF` | Main page background, header/navigation, elevated cards | — | Surface Base |
| **Light Grey** | `--surface-muted`, `--muted` | `#F5F7FA` | Neutral muted surfaces, subtle structural elements | Surface (`11.39:1` Text) | **WCAG AAA** (w/ Text) |
| **Dark Text** | `--foreground`, `--text` | `#263746` | Primary body copy across white & pale-blue surfaces | **12.23:1** | **WCAG AAA** |
| **Secondary Text** | `--text-secondary`, `--muted-foreground` | `#526273` | Captions, metadata, secondary descriptions | **6.26:1** | **WCAG AA** |
| **Borders** | `--border` | `#DCE8F1` | Standard card, section, and divider borders | `1.25:1` | Structural Border |

### C. Semantic Feedback Tokens (Functional Status Only)

Semantic status tokens are reserved strictly for functional user feedback (form errors, validation alerts, event status badges) and are never used for decorative branding:

| Token | CSS Variable | Hex | Functional Role |
| :--- | :--- | :--- | :--- |
| **Success** | `--success` | `#1E7E34` | Upcoming/verified status badges |
| **Warning** | `--warning` | `#C27803` | Advisory/warning feedback states |
| **Destructive** | `--destructive` | `#B3261E` | Form validation errors, destructive button actions |
| **Information** | `--info` | `#24649D` | Informational notices (aligned with Dark Blue) |

---

## 3. Accessibility & Contrast Guidelines (WCAG 2.2 AA)

1. **Primary CTA Buttons (`#3980C2` + `#FFFFFF`)**: White text on Primary Blue achieves **4.17:1**, passing WCAG 2.2 AA for large/bold interactive text (`>= 18.67px` bold) and non-text UI boundaries (`>= 3:1`), and transitions on hover to **Dark Blue (`#24649D`)**, achieving **6.20:1 (WCAG AA)** for all text sizes.
2. **Accessible Links & Small Text on Light Backgrounds**: Small normal-weight text (`12px–16px`) such as links, eyebrow labels, and active nav items uses **Dark Blue (`#24649D`)** instead of raw `#3980C2` on `#FFFFFF` (`6.20:1 AA`), `#E9F3FA` (`5.51:1 AA`), and `#F3F8FC` (`5.80:1 AA`).
3. **Headings & Footer**: **Deep Navy Blue (`#173D5C`)** anchors all headings (`11.30:1 AAA` on White) and the footer (`11.30:1 AAA` with `#FFFFFF`, `10.04:1 AAA` with Ice Blue, `7.90:1 AAA` with Light Blue).
4. **Form Controls**: Interactive inputs (`InquiryForm`) pair `#FFFFFF` backgrounds with crisp borders (`#526273` at 55% opacity) and `#3980C2` focus rings.

---

## 4. Typography System

The PRANYUS typography stack natively supports bilingual English and Hindi content using `next/font/google`:

- **Primary English Font**: `Manrope` (clean, humanist geometric sans-serif)
- **Primary Hindi Font**: `Noto Sans Devanagari` (clear Devanagari letterforms with optimized line height)

| Level | Desktop Size | Mobile Size | Font Weight | Line Height | Colour |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `4rem` (64px) | `2.5rem` (40px) | Extrabold (800) | Tight (1.1) | Deep Navy (`#173D5C`) / White on dark |
| **H1** | `2.5rem` (40px) | `2rem` (32px) | Bold (700) | Tight (1.2) | Deep Navy (`#173D5C`) |
| **H2** | `2rem` (32px) | `1.5rem` (24px) | Bold (700) | Snug (1.25) | Deep Navy (`#173D5C`) |
| **H3** | `1.5rem` (24px) | `1.25rem` (20px) | Bold (700) | Normal (1.35) | Deep Navy (`#173D5C`) |
| **Body Regular** | `1rem` (16px) | `0.9375rem` (15px) | Regular (400) | Relaxed (1.6) | Dark Text (`#263746`) |
| **Secondary / Meta** | `0.875rem` (14px) | `0.8125rem` (13px) | Regular (400) | Normal (1.5) | Secondary Text (`#526273`) |

> **Hindi Font Helper**: Use `.font-hindi` on Devanagari text for `line-height: 1.65` vowel matra clearance.

---

## 5. Spacing, Layout & UI Primitives

All primitives live in `src/components/ui/` and automatically consume the centralized tokens:
- **Container (`<Container />`)**: `narrow` (`max-w-4xl`), `default` (`max-w-6xl`), `wide` (`max-w-7xl`), `full`.
- **Section (`<Section />`)**: `default` (`#FFFFFF`), `subtle` (`#E9F3FA` Ice Blue), `surface` (`#F5F7FA` Light Grey), `brand` / `dark` (`#173D5C` Deep Navy Blue), `secondary` (`#24649D` Dark Blue).
- **Button (`<Button />`)**: `primary` (`#3980C2` -> `#24649D`), `secondary` (`#F3F8FC` w/ `#173D5C` text & `#72B7DF` border), `accent` (`#72B7DF` w/ `#173D5C` text), `outline` (`#24649D` text w/ `#3980C2` border), `ghost` (`#173D5C` text), `destructive` (semantic error red).
- **Card (`<Card />`)**: `default` (`#F3F8FC` Pale Blue), `subtle` (`#E9F3FA` Ice Blue), `elevated` (`#FFFFFF`), `outline` (`#FFFFFF` + `2px` border).
- **Badge (`<Badge />`)**: `primary`, `secondary`, `sky`, `light`, `outline`, `muted`, `success`.

---

## 6. Internal Preview Route

Verify live rendered swatches, buttons, badges, typography, and domain cards at:

```text
/design-system-preview
```
