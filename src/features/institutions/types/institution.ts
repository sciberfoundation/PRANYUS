export interface InstitutionSectionData {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface InstitutionData {
  title: string;
  location: string;
  introduction: string;
  aboutParagraphs: string[];
  keyObjectives: string[];
  journey: InstitutionSectionData[];
  admissionsSummary: string;
  admissionPriorities: string[];
  admissionConsiderations: string[];
  activities: InstitutionSectionData[];
  achievement: { name: string; description: string };
  galleryCategories: { title: string; items: string[] }[];
  sourcePages: number[];
}
