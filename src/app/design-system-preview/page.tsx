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
    "Internal preview of the PRANYUS design system, design tokens, typography, and reusable UI primitives.",
};

export default function DesignSystemPreviewPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* -----------------------------------------------------------------
       * Header Bar
       * ----------------------------------------------------------------- */}
      <header className="sticky top-0 z-30 w-full border-b border-border bg-surface/90 backdrop-blur-md">
        <Container size="wide" className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border shadow-xs">
              <Image
                src="/images/logo/pranyus-logo.jpg"
                alt="PRANYUS Official Logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <span className="font-bold tracking-tight text-foreground">
                PRANYUS
              </span>
              <span className="ml-2 hidden text-xs text-muted-foreground sm:inline">
                Design System Preview
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">
              Phase 2 Architecture
            </Badge>
            <Link
              href="/"
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Return to Index
            </Link>
          </div>
        </Container>
      </header>

      {/* -----------------------------------------------------------------
       * Hero Introduction
       * ----------------------------------------------------------------- */}
      <Section spacing="compact" background="subtle">
        <Container size="default">
          <SectionHeading
            eyebrow="Internal Review"
            title="PRANYUS Brand Identity & Design System"
            description="Established for Pranam Narmada Yuva Sangh. A reusable, accessible (WCAG 2.2 AA) design foundation reflecting grassroots community empowerment, riverfront stewardship, and institutional credibility."
          />
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 1. Official Logo & Color Analysis
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Task 2.1"
            title="Official Logo & Color Analysis"
            description="Sampled directly from the official organizational emblem preserved at public/images/logo/pranyus-logo.jpg."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-surface p-6 sm:p-8 rounded-2xl border border-border">
            <div className="flex flex-col items-center justify-center p-6 bg-surface-subtle rounded-xl border border-border/60">
              <div className="relative h-44 w-44 rounded-full overflow-hidden border-2 border-accent-turquoise shadow-md">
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
              <h3 className="text-lg font-bold text-foreground">
                Emblem Symbolism &amp; Web Color Translation
              </h3>
              <p>
                The official emblem incorporates five core visual components:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="text-foreground">Human Figure &amp; Sun</strong>: Rendered in energetic orange (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">#FB8511</code> sampled), translated to <strong className="text-foreground">Saffron Orange (#E98219)</strong> for primary action accents and youth leadership highlights.
                </li>
                <li>
                  <strong className="text-foreground">Global Biodiversity &amp; Tree</strong>: Symbolized by green leaf/globe elements, translated to institutional <strong className="text-foreground">Forest Green (#245B35)</strong> with an outstanding <strong>8.01:1 contrast ratio</strong> on white.
                </li>
                <li>
                  <strong className="text-foreground">Sacred Narmada River Waters</strong>: Represented in the blue/cyan river gradient and turquoise border (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">#4ED1BD</code> sampled), translated to <strong className="text-foreground">Turquoise (#35BFAF)</strong> for riverfront and environmental accents.
                </li>
                <li>
                  <strong className="text-foreground">Inner Ring Heritage</strong>: Rendered in deep maroon (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">#85342F</code> sampled), translated to <strong className="text-foreground">Earthy Maroon (#803838)</strong> for governance and institutional credibility.
                </li>
                <li>
                  <strong className="text-foreground">Devanagari Inscription</strong>: <em>&ldquo;प्रणाम नर्मदा युवा संघ&rdquo;</em> and <em>&ldquo;प्रणाम नर्मदा सेवा सर्वदा&rdquo;</em> in dark charcoal, translated to <strong className="text-foreground">Charcoal (#252525)</strong> with <strong>14.43:1 contrast</strong> on Warm Ivory.
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 2. Color Design Tokens
       * ----------------------------------------------------------------- */}
      <Section spacing="default" background="subtle">
        <Container size="default">
          <SectionHeading
            eyebrow="Task 2.3 & 2.4"
            title="Design Tokens & Contrast Verification"
            description="Systematic color tokens configured in globals.css via Tailwind CSS v4 @theme inline. Every combination is verified for WCAG 2.2 AA accessibility."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Forest Green */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-inner">
                Forest Green — #245B35
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--primary</span>
                  <Badge variant="primary" size="sm">WCAG AAA (8.01:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Primary brand identity color: headers, main CTAs, environmental emphasis.
                </p>
              </div>
            </Card>

            {/* Earthy Maroon */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm shadow-inner">
                Earthy Maroon — #803838
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--secondary</span>
                  <Badge variant="secondary" size="sm">WCAG AAA (8.27:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Supporting brand accent: institutions, governance, policy indicators.
                </p>
              </div>
            </Card>

            {/* Saffron Orange */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm shadow-inner">
                Saffron Orange — #E98219
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--accent-saffron</span>
                  <Badge variant="accent" size="sm">WCAG AA (5.60:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Selective highlight: donation banners, event dates, primary callouts.
                </p>
              </div>
            </Card>

            {/* Turquoise */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-accent-turquoise flex items-center justify-center text-accent-turquoise-foreground font-bold text-sm shadow-inner">
                Narmada Turquoise — #35BFAF
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--accent-turquoise</span>
                  <Badge variant="turquoise" size="sm">WCAG AA (6.73:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Secondary water &amp; youth accent: badges, borders, riverfront indicators.
                </p>
              </div>
            </Card>

            {/* Warm Ivory */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-background border border-border flex items-center justify-center text-foreground font-bold text-sm">
                Warm Ivory — #FAF8F2
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--background</span>
                  <Badge variant="outline" size="sm">Surface Base</Badge>
                </div>
                <p className="text-muted-foreground">
                  Default website background surface: natural, non-glare, organic feel.
                </p>
              </div>
            </Card>

            {/* Charcoal */}
            <Card padding="sm" className="bg-surface">
              <div className="h-20 rounded-lg bg-foreground flex items-center justify-center text-background font-bold text-sm">
                Charcoal — #252525
              </div>
              <div className="p-3 space-y-1 text-xs">
                <div className="flex justify-between font-mono font-medium">
                  <span>--foreground</span>
                  <Badge variant="outline" size="sm">WCAG AAA (14.43:1)</Badge>
                </div>
                <p className="text-muted-foreground">
                  Primary typography color: provides superior legibility across all screens.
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
            eyebrow="Task 2.2"
            title="Bilingual Typography System"
            description="Integrated via Next.js Font Optimization. English is set in Manrope, and Hindi is set in Noto Sans Devanagari with tailored line-heights to support Devanagari vowel matras."
          />

          <div className="space-y-8 bg-surface p-6 sm:p-10 rounded-2xl border border-border">
            {/* Display */}
            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Display Heading (text-4xl sm:text-5xl lg:text-6xl)</span>
                <span>Manrope Extrabold</span>
              </div>
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Nurturing Communities, Protecting Nature
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary font-hindi">
                प्रकृति और समुदाय का समग्र विकास
              </p>
            </div>

            {/* H1 */}
            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Heading 1 (text-3xl sm:text-4xl)</span>
                <span>Manrope Bold</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Sustainable Grassroots Development in Central India
              </h1>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-secondary font-hindi">
                प्रणाम नर्मदा युवा संघ — अमरकंटक, मध्य प्रदेश
              </h1>
            </div>

            {/* H2 */}
            <div className="border-b border-border pb-6 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Heading 2 (text-2xl sm:text-3xl)</span>
                <span>Manrope Bold</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Four Development Domains: Health, Education, Environment, Livelihood
              </h2>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-hindi">
                चार प्रमुख कार्यक्षेत्र: स्वास्थ्य, शिक्षा, पर्यावरण एवं आजीविका
              </h2>
            </div>

            {/* H3 & H4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-border pb-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted-foreground">Heading 3 (text-xl font-bold)</span>
                <h3 className="text-xl font-bold text-foreground">
                  Swami Vivekanand Vidyarthi Bhavan
                </h3>
                <h3 className="text-lg font-bold text-foreground font-hindi">
                  स्वामी विवेकानंद विद्यार्थी भवन
                </h3>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted-foreground">Heading 4 (text-lg font-semibold)</span>
                <h4 className="text-lg font-semibold text-foreground">
                  Community-Led Menstrual Health &amp; Hygiene
                </h4>
                <h4 className="text-base font-semibold text-foreground font-hindi">
                  मिशन निरोग नारी — जनजातीय समुदाय सशक्तिकरण
                </h4>
              </div>
            </div>

            {/* Body Scales */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-mono text-muted-foreground">Body Large (text-lg leading-relaxed)</span>
                <p className="text-lg leading-relaxed text-foreground mt-1">
                  Rooted in community leadership and participation, PRANYUS implements programs that improve access to quality education, healthcare services, environmental conservation, livelihood opportunities, and social awareness.
                </p>
                <p className="text-base leading-relaxed text-foreground font-hindi mt-1">
                  स्वामी विवेकानंद के मानव सेवा के सिद्धांत &ldquo;नर सेवा, नारायण सेवा&rdquo; से प्रेरित होकर, प्रणाम नर्मदा युवा संघ वर्ष 2014 से निरंतर समुदाय के उत्थान हेतु समर्पित है।
                </p>
              </div>

              <div>
                <span className="text-xs font-mono text-muted-foreground">Body Regular (text-base leading-relaxed)</span>
                <p className="text-base leading-relaxed text-foreground mt-1">
                  Our approach combines traditional knowledge with modern innovative solutions to address contemporary development challenges while preserving the cultural and ecological heritage of the region.
                </p>
              </div>

              <div>
                <span className="text-xs font-mono text-muted-foreground">Body Small &amp; Caption (text-sm &amp; text-xs uppercase tracking-wider)</span>
                <p className="text-sm text-muted-foreground mt-1">
                  Registered non-profit organization operating in Shahdol, Anuppur, and Dindori districts of Madhya Pradesh, India.
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-primary mt-1">
                  STATUTORY COMPLIANCE &bull; POSH ICC COMMITTEE &bull; 80G / 12A REGISTRATION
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
            eyebrow="Task 2.7.A"
            title="Reusable Button Primitives"
            description="Fully typed React components supporting variants, sizes, icon composition, focus rings, loading state, and accessible keyboard navigation."
          />

          <Card className="bg-surface p-6 sm:p-8 space-y-8">
            {/* Variants */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Button Variants
              </h4>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="accent">Accent CTA</Button>
                <Button variant="outline">Outline Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>

            {/* Sizes */}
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

            {/* States & Icons */}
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

            {/* Semantic Feedback Primitives */}
            <div className="border-t border-border pt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Semantic Status Indicators
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                  Success / Verified Status
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-warning bg-warning/10 border border-warning/30 px-2.5 py-0.5 rounded-full">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Warning / Notice
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-info bg-info/10 border border-info/30 px-2.5 py-0.5 rounded-full">
                  <Info className="h-3.5 w-3.5" />
                  Informational Notice
                </span>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 5. Card Primitives & Domain Representation
       * ----------------------------------------------------------------- */}
      <Section spacing="default">
        <Container size="default">
          <SectionHeading
            eyebrow="Task 2.7.D"
            title="Card Primitives & Surface Hierarchy"
            description="Modular card containers supporting surface elevation, subtle borders, interactive hover states, and domain tagging."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Domain: Health */}
            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-red-50 text-red-700">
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
                <span className="text-xs font-semibold text-primary">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            {/* Domain: Education */}
            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700">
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
                <span className="text-xs font-semibold text-secondary">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            {/* Domain: Environment */}
            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700">
                      <Trees className="h-5 w-5" />
                    </div>
                    <Badge variant="turquoise">Environment</Badge>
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
                <span className="text-xs font-semibold text-[#0E5247]">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>

            {/* Domain: Livelihood */}
            <Card interactive padding="md" className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700">
                      <Sprout className="h-5 w-5" />
                    </div>
                    <Badge variant="accent">Livelihood</Badge>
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
                <span className="text-xs font-semibold text-[#944600]">Explore Domain &rarr;</span>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </Section>

      {/* -----------------------------------------------------------------
       * 6. Section Heading Alignments & Inverted Styles
       * ----------------------------------------------------------------- */}
      <Section spacing="default" background="brand">
        <Container size="default">
          <SectionHeading
            align="center"
            invert
            eyebrow="Inverted Heading Variant"
            title="Institutional Credibility & Public Trust"
            description="This demonstrated heading illustrates the SectionHeading component with center alignment and inverted color tokens for rich brand backgrounds."
          />
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="accent">Join As Volunteer</Button>
            <Button variant="outline" className="text-white border-white hover:bg-white/10">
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
            eyebrow="Task 2.5 & 2.6"
            title="Container Width Standards"
            description="Controlled horizontal constraints to ensure optimal typographic measure and reading comfort across desktop, tablet, and mobile screens."
          />

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-surface border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong>Container size=&quot;narrow&quot; (max-w-4xl / 896px)</strong>
                <span className="text-muted-foreground">Reading flow, policy texts, single-column narratives</span>
              </div>
              <div className="w-full bg-primary/20 h-4 rounded"></div>
            </div>

            <div className="p-4 rounded-lg bg-surface border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong>Container size=&quot;default&quot; (max-w-6xl / 1152px)</strong>
                <span className="text-muted-foreground">Standard content sections, feature grids, cards</span>
              </div>
              <div className="w-full bg-secondary/20 h-4 rounded"></div>
            </div>

            <div className="p-4 rounded-lg bg-surface border border-border text-xs font-mono">
              <div className="flex justify-between items-center mb-1">
                <strong>Container size=&quot;wide&quot; (max-w-7xl / 1280px)</strong>
                <span className="text-muted-foreground">Header navigation, multi-column footers, full image galleries</span>
              </div>
              <div className="w-full bg-accent/20 h-4 rounded"></div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
