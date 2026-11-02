import { Container, Section, SectionHeading } from "@/components/ui";
import { EventCTA } from "./EventCTA";
import { EventEmptyState } from "./EventEmptyState";
import { EventHero } from "./EventHero";
import type { EventCategory } from "../types/event";

export function EventCategoryPage({ category }: { category: EventCategory }) {
  return (
    <>
      <EventHero title={category.title} intro={category.introduction} category={category} />
      <main>
        <Section>
          <Container>
            <SectionHeading eyebrow="About this category" title="What the source documents" description={category.sourceNote} />
            <div className="grid gap-6 md:grid-cols-2">
              <section>
                <h2 className="text-xl font-bold">Activities</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">The project document names this as an Events category. It does not provide event-level activities, dates, or venues for this category.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold">Photos, videos &amp; reports</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">No category-specific event photos, videos, or reports are available in the project assets.</p>
              </section>
            </div>
          </Container>
        </Section>
        <Section background="subtle">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2">
              <section>
                <h2 className="mb-5 text-2xl font-bold">Featured {category.title.toLowerCase()}</h2>
                <EventEmptyState title="No verified featured events yet">The current source does not contain a specific event record for this category.</EventEmptyState>
              </section>
              <section>
                <h2 className="mb-5 text-2xl font-bold">Past {category.title.toLowerCase()}</h2>
                <EventEmptyState title="No dated past events to list">Specific event names, dates, and locations are needed before past events can be published.</EventEmptyState>
              </section>
            </div>
          </Container>
        </Section>
      </main>
      <EventCTA />
    </>
  );
}
