export type ProgramCategorySlug = "health" | "education" | "environment" | "livelihood";
export type ContentStatus = "published" | "needs-review";

export interface ProgramCategory {
  slug: ProgramCategorySlug;
  name: string;
  kicker: string;
  description: string;
  accent: "primary" | "secondary" | "turquoise" | "saffron";
}

export interface Program {
  slug: string;
  category: ProgramCategorySlug;
  title: string;
  shortDescription: string;
  status: ContentStatus;
  sourcePages: number[];
  overview?: string;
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
