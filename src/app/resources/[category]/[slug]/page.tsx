import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui";
import { getBlogPost } from "@/features/resources/data/blogs";
import { getNewsArticle } from "@/features/resources/data/news";
import { getResourceCategory } from "@/features/resources/data/resource-categories";

// Article records are added only after editorial approval; resolve detail slugs on request.
export const instant = false;

function getArticle(category: string, slug: string) {
  if (category === "news") return getNewsArticle(slug);
  if (category === "blogs") return getBlogPost(slug);
  return undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) return { title: "Article not found | PRANYUS Resources", robots: { index: false, follow: false } };
  return { title: `${article.title} | PRANYUS`, description: article.summary, openGraph: { title: `${article.title} | PRANYUS`, description: article.summary } };
}

export default async function ResourceArticlePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category: slugCategory, slug } = await params;
  const article = getArticle(slugCategory, slug);
  const category = getResourceCategory(slugCategory);
  if (!article || !category) notFound();
  return <><header className="border-b border-border bg-surface-subtle py-10 sm:py-14"><Container size="narrow"><nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground"><ol className="flex flex-wrap gap-2"><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/resources">Resources</Link></li><li aria-hidden="true">/</li><li><Link href={`/resources/${category.slug}`}>{category.title}</Link></li><li aria-hidden="true">/</li><li aria-current="page">{article.title}</li></ol></nav><p className="font-semibold text-primary">{category.title}{article.publicationDate ? ` · ${article.publicationDate}` : ""}</p><h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{article.title}</h1>{article.author && <p className="mt-3 text-muted-foreground">By {article.author}</p>}</Container></header><main><Section><Container size="narrow"><article className="prose max-w-none">{article.content?.map((paragraph, index) => <p key={index} className="mb-5 leading-relaxed">{paragraph}</p>)}</article><Link className="mt-8 inline-flex font-semibold text-primary underline" href={`/resources/${category.slug}`}>Back to {category.title}</Link></Container></Section></main></>;
}
