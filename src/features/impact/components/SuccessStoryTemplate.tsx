import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui";
import type { SuccessStory } from "../types/impact";
import { ImpactHero } from "./ImpactHero";

export function SuccessStoryTemplate({ story }: { story?: SuccessStory }) {
  if (!story || story.publicationStatus !== "published" || story.publicationVerification !== "verified") notFound();
  const sections = [
    ["Background", story.background], ["Context", story.challenge], ["PRANYUS’s response", story.intervention], ["Documented outcome", story.outcome],
  ].filter((item): item is [string, string] => Boolean(item[1]));
  return <>
    <ImpactHero title={story.title} intro={story.summary} parent={{ title: "Success Stories", href: "/impact/success-stories" }} />
    <main>
      <Section><Container size="narrow" className="space-y-10">
        {sections.map(([heading, text]) => <section key={heading}><h2 className="text-2xl font-bold">{heading}</h2><p className="mt-3 text-lg leading-relaxed text-muted-foreground">{text}</p></section>)}
        {story.activities?.length ? <section><h2 className="text-2xl font-bold">Activities documented in the source</h2><ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">{story.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul></section> : null}
        {story.quotation?.verificationStatus === "verified" && <blockquote className="border-l-4 border-primary pl-5 text-xl italic leading-relaxed">“{story.quotation.text}”<footer className="mt-2 text-sm not-italic text-muted-foreground">{story.quotation.attribution}</footer></blockquote>}
        {story.images?.length ? <section><h2 className="text-2xl font-bold">Photographs</h2><p className="mt-3 text-muted-foreground">Verified, consented photographs will appear here when supplied.</p></section> : null}
        <section className="rounded-2xl bg-surface-subtle p-6"><h2 className="text-xl font-bold">Related programme</h2><Link href={story.relatedProgram.href} className="mt-3 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline">{story.relatedProgram.title} <span aria-hidden="true" className="ml-2">→</span></Link><p className="mt-2 text-xs text-muted-foreground">Source: {story.source}</p></section>
        <Link href="/impact/success-stories" className="inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline">← Back to success stories</Link>
      </Container></Section>
    </main>
  </>;
}
