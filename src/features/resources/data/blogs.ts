import type { BlogPost } from "../types/resource";

// Official blog content has not been provided; no articles are generated here.
export const blogPosts: BlogPost[] = [];

export function getPublishedBlogs() {
  return blogPosts.filter((post) => post.status === "published");
}

export function getBlogPost(slug: string) {
  return getPublishedBlogs().find((post) => post.slug === slug);
}
