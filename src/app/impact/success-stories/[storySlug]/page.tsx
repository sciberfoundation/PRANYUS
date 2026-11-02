import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SuccessStoryTemplate } from "@/features/impact/components/SuccessStoryTemplate";
import { getPublishedSuccessStories, getSuccessStory } from "@/features/impact/data/success-stories";

export function generateStaticParams() {
  return getPublishedSuccessStories().map((story) => ({ storySlug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ storySlug: string }> }): Promise<Metadata> {
  const { storySlug } = await params;
  const story = getSuccessStory(storySlug);
  if (!story) return { title: "Story not found | PRANYUS", robots: { index: false, follow: false } };
  return { title: `${story.title} | PRANYUS Impact`, description: story.summary, openGraph: { title: `${story.title} | PRANYUS Impact`, description: story.summary } };
}

export default async function SuccessStoryAliasPage({ params }: { params: Promise<{ storySlug: string }> }) {
  const { storySlug } = await params;
  const story = getSuccessStory(storySlug);
  if (!story) notFound();
  return <SuccessStoryTemplate story={story} />;
}
