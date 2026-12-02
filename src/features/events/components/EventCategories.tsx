import Link from "next/link";
import { MessageSquareText, Sprout, UsersRound } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { EventCategory } from "../types/event";

const accents = {
  primary: { icon: Sprout, className: "bg-ice-blue text-primary border-light-blue" },
  navy: { icon: UsersRound, className: "bg-pale-blue text-navy border-border" },
  sky: { icon: MessageSquareText, className: "bg-ice-blue text-dark-blue border-sky/60" },
} as const;

export function EventCategories({ categories }: { categories: EventCategory[] }) {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Browse by category"
          title="Events & Activities"
          description="These categories appear in PRANYUS’s project outline. Specific event records will be added when verified details are available."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = accents[category.accent].icon;
            return (
              <article key={category.slug} className="flex h-full flex-col rounded-2xl border border-border bg-pale-blue p-6 sm:p-7">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accents[category.accent].className}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy">{category.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{category.shortDescription}</p>
                <Link
                  href={`/events/${category.slug}`}
                  className="mt-6 inline-flex min-h-11 w-fit items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  View category <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
