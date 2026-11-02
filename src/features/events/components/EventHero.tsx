import Link from "next/link";
import { Container } from "@/components/ui";
import type { EventCategory } from "../types/event";

const accentClasses = {
  primary: "border-primary",
  secondary: "border-secondary",
  turquoise: "border-[#35BFAF]",
} as const;

export function EventHero({
  title,
  intro,
  category,
  eventTitle,
}: {
  title: string;
  intro: string;
  category?: EventCategory;
  eventTitle?: string;
}) {
  return (
    <section className={`border-b-4 ${category ? accentClasses[category.accent] : "border-primary"} bg-surface-subtle py-12 sm:py-16 lg:py-20`}>
      <Container>
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2">Home</Link></li>
            <li aria-hidden="true">/</li>
            {category ? <>
              <li><Link href="/events" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2">Events</Link></li>
              <li aria-hidden="true">/</li>
              {eventTitle ? <>
                <li><Link href={`/events/${category.slug}`} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2">{category.title}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{eventTitle}</li>
              </> : <li aria-current="page">{category.title}</li>}
            </> : <li aria-current="page">Events</li>}
          </ol>
        </nav>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Pranam Narmada Yuva Sangh</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </Container>
    </section>
  );
}
