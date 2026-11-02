import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProgramCategoryPage } from "@/features/programs/components";
import { getCategory, getProgramsByCategory, programCategories } from "@/features/programs/data/program-data";

export function generateStaticParams() {
  return programCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: `${category.name} Programs | PRANYUS`, description: category.description, openGraph: { title: `${category.name} Programs | PRANYUS`, description: category.description } };
}

export default async function ProjectCategoryRoute({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  return <ProgramCategoryPage category={category} programs={getProgramsByCategory(slug)} />;
}
