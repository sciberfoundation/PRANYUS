import { Container, Section, SectionHeading } from "@/components/ui";
import { EventCTA } from "./EventCTA";
import { EventCategories } from "./EventCategories";
import { EventEmptyState } from "./EventEmptyState";
import { EventHero } from "./EventHero";
import { EventCard } from "./EventCard";
import { eventCategories } from "../data/events";
import { getPublicEvents, getEventStatus } from "../data/events";

export function EventsLandingPage() {
  const publicEvents = getPublicEvents();
  const featured = publicEvents.filter((event) => event.featured);
  const upcoming = publicEvents.filter((event) => getEventStatus(event) === "upcoming");
  const past = publicEvents.filter((event) => getEventStatus(event) === "past");

  return (
    <>
      <main>
        <EventHero title="Events & Activities" intro="The PRANYUS project outline identifies Plantation Drives, Youth Festivals, and Workshops as Events categories. Specific event listings require verified records." />
        <Section background="subtle">
          <Container>
            <SectionHeading eyebrow="From the source material" title="Featured events" description="Only events with verified names and details are featured." />
            {featured.length ? <div className="grid gap-5 md:grid-cols-2">{featured.map((event) => <EventCard key={event.id} event={event} />)}</div> : <EventEmptyState title="No verified featured events are available">The project materials list event categories but do not provide specific event records with verified titles, dates, and locations.</EventEmptyState>}
          </Container>
        </Section>
        <EventCategories categories={eventCategories} />
        <Section background="subtle">
          <Container>
            <SectionHeading eyebrow="Schedule" title="Upcoming events" description="Only scheduled events with confirmed future dates appear here." />
            {upcoming.length ? <div className="grid gap-5 md:grid-cols-2">{upcoming.map((event) => <EventCard key={event.id} event={event} />)}</div> : <EventEmptyState title="No upcoming events published">Verified future event dates have not been supplied.</EventEmptyState>}
          </Container>
        </Section>
        <Section>
          <Container>
            <SectionHeading eyebrow="Archive" title="Past events" description="Browse documented events from PRANYUS’s previous activities." />
            {past.length ? <div className="grid gap-5 md:grid-cols-2">{past.map((event) => <EventCard key={event.id} event={event} />)}</div> : <EventEmptyState title="No dated past events published">The available source names event categories but does not include specific event records with dates and locations.</EventEmptyState>}
          </Container>
        </Section>
      </main>
      <EventCTA />
    </>
  );
}
