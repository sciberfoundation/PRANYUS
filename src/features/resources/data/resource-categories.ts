import type { ResourceCategory, ResourceCategorySlug } from "../types/resource";

export const resourceCategories: ResourceCategory[] = [
  { slug: "news", title: "News & Updates", shortTitle: "News", description: "Verified announcements and updates from PRANYUS.", emptyMessage: "No verified news articles have been supplied for publication yet." },
  { slug: "blogs", title: "Blogs", shortTitle: "Blogs", description: "Articles authored or approved by PRANYUS.", emptyMessage: "No approved blog articles are available yet." },
  { slug: "annual-reports", title: "Annual Reports", shortTitle: "Annual Reports", description: "Annual reports published by PRANYUS.", emptyMessage: "No annual report files are available in the public repository." },
  { slug: "audit-reports", title: "Audit Reports", shortTitle: "Audit Reports", description: "Approved financial audit documents.", emptyMessage: "No audit reports approved for public access are available." },
  { slug: "project-reports", title: "Project Reports", shortTitle: "Project Reports", description: "Reports documenting PRANYUS projects and programmes.", emptyMessage: "No project report files are available in the public repository." },
  { slug: "research-papers", title: "Research Papers", shortTitle: "Research Papers", description: "Research publications with verified publication details.", emptyMessage: "No verified research papers or publication links have been supplied." },
  { slug: "brochures", title: "Brochures", shortTitle: "Brochures", description: "Approved PRANYUS brochures and information materials.", emptyMessage: "No brochure files are available in the public repository." },
  { slug: "media-kit", title: "Media Kit", shortTitle: "Media Kit", description: "Official PRANYUS identity assets and organization information.", emptyMessage: "No additional approved media assets are available yet." },
  { slug: "newsletters", title: "Newsletter Archive", shortTitle: "Newsletters", description: "Published PRANYUS newsletters, ordered by verified issue date.", emptyMessage: "No newsletter files or issue details are available in the public repository." },
  { slug: "photo-gallery", title: "Photo Gallery", shortTitle: "Photo Gallery", description: "Approved photographs from PRANYUS programmes and activities.", emptyMessage: "No approved organizational photographs are available in the project assets." },
  { slug: "video-gallery", title: "Video Gallery", shortTitle: "Video Gallery", description: "Videos published by or officially associated with PRANYUS.", emptyMessage: "No individual videos with verified titles and publication details are available yet." },
  { slug: "documentaries", title: "Documentaries", shortTitle: "Documentaries", description: "Documentaries produced by or officially associated with PRANYUS.", emptyMessage: "No verified PRANYUS documentaries are available in the repository." },
];

export function getResourceCategory(slug: string): ResourceCategory | undefined {
  return resourceCategories.find((category) => category.slug === slug);
}

export function getResourceCategoryPath(slug: ResourceCategorySlug) {
  return `/resources/${slug}`;
}
