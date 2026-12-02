import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Heart,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
  BookOpen,
  Trees,
  Sprout,
  Activity,
} from "lucide-react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Container,
  Section,
  SectionHeading,
  Badge,
} from "@/components/ui";

export const metadata = {
  title: "Design System & Brand Identity Preview | PRANYUS",
  description:
    "Internal preview of the PRANYUS Blue Brand Colour Palette, design tokens, typography, and reusable UI primitives.",
};

export default function DesignSystemPreviewPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* -----------------------------------------------------------------
       * Internal Review Breadcrumb Banner
       * ----------------------------------------------------------------- */}
      <div className="w-full border-b border-border bg-pale-blue py-3">
        <Container size="wide" className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-dark-blue">
              Internal Architecture Preview
            </span>
            <span className="text-muted-foreground text-xs">&bull;</span>
            <span className="text-xs text-muted-foreground">
              PRANYUS Approved Blue Brand System
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">
              Blue Palette Active
            </Badge>
            <Link
              href="/"
              className="text-xs font-medium text-dark-blue hover:underline transition-colors"
            >
              &larr; Return to Home
            </Link>
          </div>
        </Container>
      </div>

      {/* -----------------------------------------------------------------
       * Hero Introduction
       * ----------------------------------------------------------------- */}
      <Section spacing="compact" background="subtle">
        <Container size="default">
          <SectionHeading
            eyebrow="Internal Review"
            title="PRANYUS Brand Identity & Blue Design System"
            description="Built around Primary Blue (#3980C2), Deep Navy (#173D5C), Dark Blue (#24649D), and clean Ice/Pale Blue surfaces for high readability, institutional clarity, and WCAG 2.2 AA accessibility."
          />
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 1. Official Logo Preservation & Web Colour Direction
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Brand Guideline"
            title="Official Emblem Preservation & Web Colour System"
            description="The official PRANYUS emblem preserved at public/images/logo/pranyus-logo.jpg retains its original artwork untouched while the website UI implements PRANYUS_Blue_Colour_Palette.pdf."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-pale-blue p-6 sm:p-8 rounded-2xl border border-border">
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-border">
              <div className="relative h-44 w-44 rounded-full overflow-hidden border-2 border-light-blue bg-white shadow-md">
                <Image
                  src="/images/logo/pranyus-logo.jpg"
                  alt="PRANYUS Official Emblem"
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-xs font-semibold text-center text-muted-foreground uppercase tracking-wider">
                Official Emblem (370 × 370 px)
              </p>
              <p className="text-xs font-hindi text-center text-muted-foreground mt-1">
                प्रणाम नर्मदा युवा संघ — अमरकंटक
              </p>
            </div>

            <div className="md:col-span-2 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <h3 className="text-lg font-bold text-navy">
                Authoritative Blue Website Direction
              </h3>
              <p>
                Per <strong className="text-navy">PRANYUS_Blue_Colour_Palette.pdf</strong>, the website visual identity centres on cohesive blue tones and restrained neutrals while keeping the organizational emblem unchanged:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="text-navy">Primary Blue (#3980C2)</strong>: Dominant brand colour for primary CTA buttons, brand highlights, primary icons, and active interactive controls.
                </li>
                <li>
                  <strong className="text-navy">Deep Navy Blue (#173D5C)</strong>: Anchors main headings, footer, hero backgrounds, and dark institutional banners (11.30:1 AAA with white).
                </li>
                <li>
                  <strong className="text-navy">Dark Blue (#24649D)</strong>: Hover states, navigation accents, and WCAG AA accessible small text links on white and pale-blue surfaces (6.20:1 on white).
                </li>
                <li>
                  <strong className="text-navy">Sky (#72B7DF) &amp; Light Blue (#B9DDF2)</strong>: Secondary accents, icons, pill borders, and subtle decorative elements.
                </li>
                <li>
                  <strong className="text-navy">Ice Blue (#E9F3FA), Pale Blue (#F3F8FC) &amp; White (#FFFFFF)</strong>: Balanced whitespace, alternating section surfaces, and crisp card containers with <code className="text-xs bg-white border border-border px-1.5 py-0.5 rounded">#DCE8F1</code> borders.
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 2. Official Blue & Neutral Color Tokens
       * ----------------------------------------------------------------- */}
      <Section spacing="default" background="subtle">
        <Container size="default">
          <SectionHeading
            eyebrow="Authoritative Palette"
            title="Design Tokens & Contrast Verification"
            description="Centralized semantic tokens defined in src/styles/design-tokens.css and exposed via Tailwind CSS v4 @theme inline."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm shadow-inner">
                Primary Blue — #3980C2
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--primary</span>
                  <Badge variant="primary" size="sm">4.17:1 Large/UI</Badge>
                </div>
                <p className="text-muted-foreground">
                  Dominant brand colour: primary CTA buttons, identity highlights, interactive accents.
                </p>
              </div>
            </Card>

            {/* Deep Navy Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-navy flex items-center justify-center text-white font-bold text-sm shadow-inner">
                Deep Navy Blue — #173D5C
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--navy / --footer</span>
                  <Badge variant="secondary" size="sm">AAA (11.30:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Main headings, footer background, hero banners, strong high-contrast surfaces.
                </p>
              </div>
            </Card>

            {/* Dark Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-dark-blue flex items-center justify-center text-white font-bold text-sm shadow-inner">
                Dark Blue — #24649D
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--dark-blue</span>
                  <Badge variant="primary" size="sm">AA (6.20:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Button hover states, active navigation accents, accessible links on light surfaces.
                </p>
              </div>
            </Card>

            {/* Medium Sky Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-sky flex items-center justify-center text-navy font-bold text-sm shadow-inner">
                Medium Sky Blue — #72B7DF
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--sky</span>
                  <Badge variant="sky" size="sm">AA (5.14:1 w/ Navy)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Secondary accents, footer/dark-surface icons, borders on dark navy cards.
                </p>
              </div>
            </Card>

            {/* Light Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-light-blue flex items-center justify-center text-navy font-bold text-sm shadow-inner">
                Light Blue — #B9DDF2
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--light-blue</span>
                  <Badge variant="light" size="sm">AAA (7.90:1 w/ Navy)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Decorative borders, pill outlines, highlights on dark navy hero and footer.
                </p>
              </div>
            </Card>

            {/* Ice Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-ice-blue border border-border flex items-center justify-center text-navy font-bold text-sm">
                Ice Blue — #E9F3FA
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--section-alt</span>
                  <Badge variant="outline" size="sm">AAA (10.87:1 Text)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Alternating section backgrounds providing gentle visual rhythm.
                </p>
              </div>
            </Card>

            {/* Pale Blue */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-pale-blue border border-border flex items-center justify-center text-navy font-bold text-sm">
                Pale Blue — #F3F8FC
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--surface-card</span>
                  <Badge variant="outline" size="sm">AAA (11.44:1 Text)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Default card backgrounds and subtle callout blocks on white sections.
                </p>
              </div>
            </Card>

            {/* Light Grey */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-surface-muted border border-border flex items-center justify-center text-foreground font-bold text-sm">
                Light Grey — #F5F7FA
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--surface-muted</span>
                  <Badge variant="muted" size="sm">AAA (11.39:1 Text)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Restrained neutral surfaces, muted badges, subtle structural blocks.
                </p>
              </div>
            </Card>

            {/* Dark Text */}
            <Card padding="sm" className="bg-white">
              <div className="h-20 rounded-lg bg-foreground flex items-center justify-center text-white font-bold text-sm">
                Dark Text — #263746
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--foreground</span>
                  <Badge variant="outline" size="sm">AAA (12.23:1 on White)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Primary body text paired with Secondary Text (#526273, 6.26:1 AA) and Borders (#DCE8F1).
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 3. Typography System
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Typography"
            title="Bilingual Typography System"
            description="Integrated via Next.js Font Optimization. English is set in Manrope, and Hindi is set in Noto Sans Devanagari with tailored line-heights."
          />

          <div className="space-y-8 bg-pale-blue p-6 sm:p-10 rounded-2xl border border-border">
            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Display Heading (text-4xl sm:text-5xl lg:text-6xl)</span>
                <span>Manrope Extrabold · Deep Navy (#173D5C)</span>
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy">
                Nurturing Communities, Protecting Nature
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-blue font-hindi">
                प्रकृति और समुदाय का समग्र विकास
              </p>
            </div>

            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Heading 1 (text-3xl sm:text-4xl)</span>
                <span>Manrope Bold</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
                Sustainable Grassroots Development in Central India
              </h1>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-dark-blue font-hindi">
                प्रणाम नर्मदा युवा संघ — अमरकंटक, मध्य प्रदेश
              </h1>
            </div>

            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Heading 2 (text-2xl sm:text-3xl)</span>
                <span>Manrope Bold</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                Four Development Domains: Health, Education, Environment, Livelihood
              </h2>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-navy font-hindi">
                चार प्रमुख कार्यक्षेत्र: स्वास्थ्य, शिक्षा, पर्यावरण एवं आजीविका
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-muted-foreground">Body Regular (#263746) &amp; Secondary (#526273)</span>
                <p className="text-base leading-relaxed text-foreground mt-1">
                  Rooted in community leadership and participation, PRANYUS implements programs that improve access to quality education, healthcare services, environmental conservation, and livelihood opportunities.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Registered non-profit organization operating in Shahdol, Anuppur, and Dindori districts of Madhya Pradesh, India.
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-dark-blue mt-2">
                  STATUTORY COMPLIANCE &bull; POSH ICC COMMITTEE
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 4. Button Components
       * ----------------------------------------------------------------- */}
      <Section spacing="default" background="subtle">
        <Container size="default">
          <SectionHeading
            eyebrow="Interactive Controls"
            title="Reusable Button Primitives"
            description="Accessible keyboard navigation, focus rings, loading state, and official blue hover transitions (#3980C2 -> #24649D)."
          />

          <Card className="bg-white p-6 sm:p-8 space-y-8">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Button Variants
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="accent">Sky Accent CTA</Button>
                <Button variant="outline">Outline Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Button Sizes
              </h4>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="sm">Small (sm)</Button>
                <Button variant="primary" size="md">Medium (md - Default)</Button>
                <Button variant="primary" size="lg">Large (lg)</Button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Icons &amp; Interactive States
              </h4>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" leftIcon={<Heart className="h-4 w-4" />}>
                  Support Our Mission
                </Button>
                <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Explore Initiatives
                </Button>
                <Button variant="secondary" leftIcon={<ShieldCheck className="h-4 w-4" />}>
                  POSH Compliance
                </Button>
                <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
                  Annual Report
                </Button>
                <Button variant="ghost" size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />}>
                  External Portal
                </Button>
                <Button variant="primary" isLoading>
                  Processing...
                </Button>
                <Button variant="primary" disabled>
                  Disabled State
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Semantic Status Indicators (Functional Only)
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                  Success / Verified Status
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-warning bg-warning/10 border border-warning/30 px-2.5 py-0.5 rounded-full">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Warning / Notice
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-info bg-ice-blue border border-light-blue px-2.5 py-0.5 rounded-full">
                  <Info className="h-3.5 w-3.5" />
                  Informational Notice
                </span>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 5. Card Primitives & Unified Blue Domain Cards
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Surfaces & Hierarchy"
            title="Card Primitives & Unified Blue Domain Cards"
            description="Consistent Pale Blue (#F3F8FC) and Ice Blue (#E9F3FA) card treatments across all four development areas."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-ice-blue text-primary border border-light-blue">
                      <Activity className="h-5 w-5" />
                    </div>
                    <Badge variant="primary">Health</Badge>
                  </div>
                  <CardTitle as="h3" className="mt-3">Mission Nirog Naari</CardTitle>
                  <CardDescription>
                    Promoting menstrual health, adolescent education, and accessible hygiene resources.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Includes Sickle Cell screening, snakebite first-aid training, and volunteer blood donation drives.
                  </p>
                </CardContent>
              </div>
              <CardFooter>
                <span className="text-xs font-semibold text-dark-blue">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-ice-blue text-dark-blue border border-light-blue">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <Badge variant="secondary">Education</Badge>
                  </div>
                  <CardTitle as="h3" className="mt-3">Share Education</CardTitle>
                  <CardDescription>
                    Free coaching classes and higher education career counselling for rural youth.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Residential school prep for Navodaya (JNV) and Eklavya (EMRS) admissions.
                  </p>
                </CardContent>
              </div>
              <CardFooter>
                <span className="text-xs font-semibold text-dark-blue">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-ice-blue text-navy border border-light-blue">
                      <Trees className="h-5 w-5" />
                    </div>
                    <Badge variant="sky">Environment</Badge>
                  </div>
                  <CardTitle as="h3" className="mt-3">Narmada Swachhata</CardTitle>
                  <CardDescription>
                    Riverfront cleanliness, forest fire quick-action, and community plantation drives.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Active since 2014 in Amarkantak, fostering community-led ecological responsibility.
                  </p>
                </CardContent>
              </div>
              <CardFooter>
                <span className="text-xs font-semibold text-dark-blue">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-ice-blue text-primary border border-light-blue">
                      <Sprout className="h-5 w-5" />
                    </div>
                    <Badge variant="light">Livelihood</Badge>
                  </div>
                  <CardTitle as="h3" className="mt-3">Maikal Mushroom</CardTitle>
                  <CardDescription>
                    Sustainable mushroom farming, vermicompost production, and Gond art empowerment.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Providing sustainable income generation models for landless and smallholder farmers.
                  </p>
                </CardContent>
              </div>
              <CardFooter>
                <span className="text-xs font-semibold text-dark-blue">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 6. Inverted Brand Banner (Deep Navy #173D5C)
       * ----------------------------------------------------------------- */}
      <Section spacing="default" background="brand">
        <Container size="default">
          <SectionHeading
            align="center"
            invert
            eyebrow="Inverted Heading Variant"
            title="Institutional Credibility & Public Trust"
            description="Deep Navy Blue (#173D5C) anchors institutional banners and the global footer, achieving 11.30:1 AAA contrast with white text."
          />
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="primary" className="border border-light-blue/50">Join As Volunteer</Button>
            <Button variant="outline" className="text-white border-light-blue/70 hover:bg-white/10">
              Read Governance Report
            </Button>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 7. Container Widths & Responsive Layout Guidelines
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Layout Standards"
            title="Container Width Standards"
            description="Controlled horizontal constraints to ensure optimal typographic measure and reading comfort across desktop, tablet, and mobile screens."
          />

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-pale-blue border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong className="text-navy">Container size=&quot;narrow&quot; (max-w-4xl / 896px)</strong>
                <span className="text-muted-foreground">Reading flow, policy texts, single-column narratives</span>
              </div>
              <div className="w-full bg-primary/30 h-4 rounded"></div>
            </div>

            <div className="p-4 rounded-lg bg-pale-blue border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong className="text-navy">Container size=&quot;default&quot; (max-w-6xl / 1152px)</strong>
                <span className="text-muted-foreground">Standard content sections, feature grids, cards</span>
              </div>
              <div className="w-full bg-dark-blue/30 h-4 rounded"></div>
            </div>

            <div className="p-4 rounded-lg bg-pale-blue border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong className="text-navy">Container size=&quot;wide&quot; (max-w-7xl / 1280px)</strong>
                <span className="text-muted-foreground">Header navigation, multi-column footers, full image galleries</span>
              </div>
              <div className="w-full bg-sky/50 h-4 rounded"></div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
