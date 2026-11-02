import type { NewsArticle } from "../types/resource";

// News updates are intentionally empty until PRANYUS provides approved articles and dates.
export const newsArticles: NewsArticle[] = [];

export function getPublishedNews() {
  return newsArticles.filter((article) => article.status === "published");
}

export function getNewsArticle(slug: string) {
  return getPublishedNews().find((article) => article.slug === slug);
}
