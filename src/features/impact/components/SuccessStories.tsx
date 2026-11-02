import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui";
import { getPublishedSuccessStories } from "../data/success-stories";
import { SuccessStoryCard } from "./SuccessStoryCard";

export function SuccessStories({ compact = false, sectionId = "success-stories" }: { compact?: boolean; sectionId?: string }) {
  const stories = getPublishedSuccessStories();
  if (!stories.length) return null;
  const visibleStories = compact ? stories.slice(0, 2) : stories;
  return (
    <Section id={sectionId} background={compact ? "default" : "subtle"}>
      <Container>
        <SectionHeading eyebrow="Stories of change" title={compact ? "A community story" : "Documented stories of change"} description="Stories are published only when the source supports the account. This section currently features a community case; personal stories await publication and consent verification." />
        <div className="grid gap-5 md:grid-cols-2">{visibleStories.map((story) => <SuccessStoryCard key={story.id} story={story} />)}</div>
        {!compact && <p className="mt-6 rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground">The source lists a success story titled Rajeshnandani Kritarth on its menu page but includes no story details. Personal beneficiary stories and photographs are not published without verification and consent.</p>}
        {compact && <Link href="/impact/success-stories" className="mt-6 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline">Read the documented story <span aria-hidden="true" className="ml-2">→</span></Link>}
      </Container>
    </Section>
  );
}
