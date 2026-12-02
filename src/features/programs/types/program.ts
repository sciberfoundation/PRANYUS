export type ProgramCategorySlug = "health" | "education" | "environment" | "livelihood";
export type ContentStatus = "published" | "needs-review";

export interface ProgramCategory {
  slug: ProgramCategorySlug;
  name: string;
  kicker: string;
  description: string;
  accent: "primary" | "navy" | "dark" | "sky";
}

export interface Program {
  slug: string;
  category: ProgramCategorySlug;
  title: string;
  shortDescription: string;
  status: ContentStatus;
  sourcePages: number[];
  overview?: string;
  overviewParagraphs?: string[];
  messageQuote?: { title: string; lines: string[] };
  whatWeDoTitle?: string;
  whatWeDo?: { title: string; description: string }[];
  approachParagraphs?: string[];
  impactIntro?: string;
  visionParagraphs?: string[];
  storySection?: { title: string; stories: { label: string; narrative: string }[] };
  objectives?: string[];
  activities?: string[];
  outcomes?: string[];
  metrics?: { value: string; label: string }[];
  photos?: { src: string; alt: string; caption?: string }[];
  videos?: { title: string; src: string; poster?: string; captions?: { src: string; language: string; label: string } }[];
  reports?: { title: string; href: string; category?: string; date?: string }[];
  image?: { src: string; alt: string; kind: "infographic" | "photograph" };
  contentNote?: string;
}
