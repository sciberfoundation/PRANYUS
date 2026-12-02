import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";
import type { SuccessStory } from "../types/impact";

export function SuccessStoryCard({ story }: { story: SuccessStory }) {
  if (story.publicationStatus !== "published" || story.publicationVerification !== "verified") return null;
  return (
    <Card padding="lg" className="flex h-full flex-col border border-border bg-pale-blue">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-dark-blue">{story.category} · Community story</p>
      <h2 className="mt-3 text-xl font-extrabold text-navy">{story.title}</h2>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{story.summary}</p>
      <p className="mt-4 text-xs text-muted-foreground">Source: {story.source}</p>
      <Link href={`/impact/success-stories/${story.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Read the story <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
    </Card>
  );
}
