import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResourceCategory, resourceCategories } from "@/features/resources/data/resource-categories";
import { ResourceCategoryPage } from "@/features/resources/components/ResourceCategoryPage";

export function generateStaticParams() { return resourceCategories.map(({ slug }) => ({ category: slug })); }

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getResourceCategory(slug);
  if (!category) return { title: "Resource category not found | PRANYUS", robots: { index: false, follow: false } };
  return { title: `${category.title} | PRANYUS Resources`, description: category.description, openGraph: { title: `${category.title} | PRANYUS Resources`, description: category.description } };
}

export default async function ResourceCategoryRoute({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getResourceCategory(slug);
  if (!category) notFound();
  return <ResourceCategoryPage category={category} />;
}
