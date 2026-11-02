/**
 * PRANYUS Homepage Type Definitions
 * Structured, type-safe interfaces for homepage sections and verified data models.
 */

export interface HeroData {
  title: string;
  hindiTitle: string;
  subtitle: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  posterImage?: string;
  videoSrc?: string;
}

export interface WhoWeAreData {
  eyebrow: string;
  title: string;
  hindiTitle: string;
  quote: string;
  paragraphs: string[];
  foundedYear: number;
  originPlace: string;
  cta: { label: string; href: string };
  keyHighlights: { title: string; desc: string }[];
}

export interface ProgramItem {
  id: string;
  pillar: string;
  title: string;
  hindiTitle: string;
  tagline: string;
  description: string;
  keyInitiatives: string[];
  cta: { label: string; href: string };
  statsHighlight?: string;
  accentColor: "primary" | "secondary" | "accent" | "turquoise";
  infographicPath?: string;
}

export interface InstitutionData {
  name: string;
  hindiName: string;
  location: string;
  description: string;
  highlights: string[];
  facilityPhases: {
    phase: string;
    status: string;
    details: string;
  }[];
  cta: { label: string; href: string };
  achievementHighlight: {
    studentName: string;
    achievement: string;
    detail: string;
  };
}

export interface ImpactMetric {
  id: string;
  metricNumber: string;
  numericValue: number;
  suffix?: string;
  label: string;
  hindiLabel?: string;
  category: "Health" | "Education" | "Environment" | "Livelihood";
  detail: string;
}

export interface StoryOfChange {
  id: string;
  title: string;
  personName: string;
  roleOrContext: string;
  location: string;
  narrative: string;
  quote?: string;
  category: "Health" | "Education" | "Environment" | "Livelihood";
  verifiedSource: string;
}

export interface ChangemakerInitiative {
  title: string;
  hindiTitle: string;
  description: string;
  role: string;
  impactNote: string;
}

export interface PartnerItem {
  name: string;
  type: string;
  relationship: string;
  verifiedSource: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  link: string;
  isVerified: boolean;
}

export interface DonateSectionData {
  eyebrow: string;
  title: string;
  description: string;
  hindiMessage: string;
  givingPillars: {
    title: string;
    description: string;
  }[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

