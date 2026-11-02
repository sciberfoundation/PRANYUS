import type { Metadata } from "next";
import { ProgramDetailTemplate } from "@/features/programs/components";
import { getProgram, programCategories, programs } from "@/features/programs/data/program-data";

export function generateStaticParams() {
  return programCategories.flatMap((category) => programs.filter((program) => program.category === category.slug).map((program) => ({ category: category.slug, slug: program.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { category, slug } = await params;
  const program = getProgram(category, slug);
  if (!program) return {};
  const description = program.overview ?? program.shortDescription;
  return { title: `${program.title} | PRANYUS`, description, openGraph: { title: `${program.title} | PRANYUS`, description } };
}

export default async function ProgramDetailRoute({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  return <ProgramDetailTemplate categorySlug={category} programSlug={slug} />;
}
