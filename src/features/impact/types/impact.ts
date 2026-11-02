import type { ProgramCategorySlug } from "@/features/programs/types/program";

export type PublicationStatus = "draft" | "published" | "needs-review";
export type VerificationStatus = "verified" | "needs-review";

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  reportingPeriod?: string;
  source: string;
  program: ProgramCategorySlug;
  verificationStatus: VerificationStatus;
  context?: string;
}

export interface ProgramImpact {
  category: ProgramCategorySlug;
  title: string;
  introduction: string;
  outcomes: string[];
  programSlugs: string[];
  metricIds: string[];
  source: string;
  status: PublicationStatus;
  image?: { src: string; alt: string };
}

export interface SuccessStory {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProgramCategorySlug;
  relatedProgram: { title: string; href: string };
  publicationStatus: PublicationStatus;
  publicationVerification: VerificationStatus;
  publicationConsentStatus: "verified" | "not-required" | "needs-review";
  source: string;
  background?: string;
  challenge?: string;
  intervention?: string;
  activities?: string[];
  outcome?: string;
  quotation?: { text: string; attribution: string; verificationStatus: VerificationStatus };
  images?: { src: string; alt: string; caption?: string }[];
}

export interface SDGAlignment {
  number: number;
  title: string;
  explanation: string;
  programs: { title: string; href: string }[];
  evidence: string;
  verificationStatus: VerificationStatus;
}

export interface ImpactDocument {
  id: string;
  title: string;
  category: "Annual Report" | "Project Report" | "Impact Assessment" | "Program Report" | "Research & Publication";
  href: string;
  publicationDate?: string;
  description?: string;
  verificationStatus: VerificationStatus;
}
