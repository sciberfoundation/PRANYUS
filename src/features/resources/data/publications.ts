import type { Publication } from "../types/resource";

export const annualReports: Publication[] = [];
export const auditReports: Publication[] = [];
export const projectReports: Publication[] = [];
export const researchPapers: Publication[] = [];
export const brochures: Publication[] = [];
export const newsletters: Publication[] = [];

export const publicationCollections = {
  "annual-reports": annualReports,
  "audit-reports": auditReports,
  "project-reports": projectReports,
  "research-papers": researchPapers,
  brochures,
  newsletters,
} as const;
