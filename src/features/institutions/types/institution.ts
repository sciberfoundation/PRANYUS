export interface InstitutionSectionData {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface InstitutionData {
  title: string;
  location: string;
  introduction: string;
  journey: InstitutionSectionData[];
  admissionPriorities: string[];
  admissionConsiderations: string[];
  activities: InstitutionSectionData[];
  achievement: { name: string; description: string };
  sourcePages: number[];
}
