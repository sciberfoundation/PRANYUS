export type EventCategorySlug = "plantation-drives" | "youth-festivals" | "workshops";
export type EventPublicationStatus = "published" | "draft" | "needs-review";
export type EventStatus = "upcoming" | "past" | "draft" | "needs-review";

export interface EventLocation {
  name: string;
  address?: string;
}

export interface EventImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface EventVideo {
  title: string;
  src: string;
  poster?: string;
  captions?: { src: string; language: string; label: string };
}

export interface EventDocument {
  title: string;
  href: string;
  type?: string;
  publishedAt?: string;
}

export interface EventCategory {
  slug: EventCategorySlug;
  title: string;
  shortDescription: string;
  introduction: string;
  sourceNote: string;
  accent: "primary" | "secondary" | "turquoise";
}

export interface EventRecord {
  id: string;
  slug: string;
  title: string;
  category: EventCategorySlug;
  summary: string;
  featured?: boolean;
  description?: string;
  startDate?: string;
  endDate?: string;
  time?: string;
  location?: EventLocation;
  featuredImage?: EventImage;
  gallery?: EventImage[];
  videos?: EventVideo[];
  documents?: EventDocument[];
  objectives?: string[];
  activities?: string[];
  highlights?: string[];
  publicationStatus: EventPublicationStatus;
}
