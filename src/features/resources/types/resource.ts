export type ResourceStatus = "draft" | "published" | "needs-review";

export type ResourceCategorySlug =
  | "news"
  | "blogs"
  | "annual-reports"
  | "audit-reports"
  | "project-reports"
  | "research-papers"
  | "brochures"
  | "media-kit"
  | "newsletters"
  | "photo-gallery"
  | "video-gallery"
  | "documentaries";

export interface ResourceCategory {
  slug: ResourceCategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  emptyMessage: string;
}

export interface Resource {
  id: string;
  slug?: string;
  title: string;
  category: ResourceCategorySlug;
  summary?: string;
  publicationDate?: string;
  reportingPeriod?: string;
  author?: string;
  href?: string;
  coverImage?: { src: string; alt: string };
  status: ResourceStatus;
  source?: string;
}

export interface NewsArticle extends Resource {
  category: "news";
  content?: string[];
}

export interface BlogPost extends Resource {
  category: "blogs";
  content?: string[];
}

export interface Publication extends Resource {
  category: "annual-reports" | "audit-reports" | "project-reports" | "research-papers" | "brochures" | "newsletters";
  year?: string;
  programHref?: string;
  journal?: string;
  doi?: string;
}

export interface MediaAsset extends Resource {
  fileFormat: string;
  fileSizeBytes?: number;
  dimensions?: { width: number; height: number };
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  album?: string;
  status: ResourceStatus;
}

export interface VideoResource extends Resource {
  category: "video-gallery" | "documentaries";
  thumbnail?: string;
  duration?: string;
  platform?: "local" | "youtube" | "other";
}
