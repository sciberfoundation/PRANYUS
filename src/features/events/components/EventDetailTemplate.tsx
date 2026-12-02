import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui";
import { getEventCategory, getEventStatus, getPublicEvents } from "../data/events";
import type { EventImage, EventRecord } from "../types/event";
import { EventCTA } from "./EventCTA";
import { EventHero } from "./EventHero";

function EventGallery({ images, title }: { images: EventImage[]; title: string }) {
  if (!images.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold">Photo gallery</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {images.map((image) => <figure key={image.src}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-subtle">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          {image.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>}
        </figure>)}
      </div>
      <p className="sr-only">Photographs from {title}</p>
    </section>
  );
}

function EventVideos({ event }: { event: EventRecord }) {
  if (!event.videos?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold">Videos</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {event.videos.map((video) => <figure key={video.src}>
          <video controls preload="metadata" poster={video.poster} className="aspect-video w-full rounded-xl bg-black">
            <source src={video.src} />
            {video.captions && <track kind="captions" src={video.captions.src} srcLang={video.captions.language} label={video.captions.label} default />}
            Your browser does not support embedded video.
          </video>
          <figcaption className="mt-2 font-semibold">{video.title}</figcaption>
        </figure>)}
      </div>
    </section>
  );
}

function EventDocuments({ event }: { event: EventRecord }) {
  if (!event.documents?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold">Reports &amp; documents</h2>
      <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
        {event.documents.map((document) => <li key={document.href} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
          <a href={document.href} className="font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{document.title}</a>
          <span className="text-sm text-muted-foreground">{[document.type, document.publishedAt].filter(Boolean).join(" · ")}</span>
        </li>)}
      </ul>
    </section>
  );
}

function EventList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return <section>
    <h2 className="text-2xl font-bold text-navy">{title}</h2>
    <ul className="mt-4 space-y-3">{items.map((item) => <li key={item} className="border-l-2 border-primary pl-4 leading-relaxed text-muted-foreground">{item}</li>)}</ul>
  </section>;
}

function RelatedEvents({ event }: { event: EventRecord }) {
  const related = getPublicEvents().filter((candidate) => candidate.category === event.category && candidate.slug !== event.slug);
  if (!related.length) return null;
  return <section><h2 className="text-2xl font-bold text-navy">Related events</h2><ul className="mt-4 list-disc space-y-2 pl-5">{related.map((item) => <li key={item.id}><a className="font-semibold text-dark-blue underline-offset-4 hover:underline" href={`/events/${item.slug}`}>{item.title}</a></li>)}</ul></section>;
}

export function EventDetailTemplate({ slug }: { slug: string }) {
  const event = getPublicEvents().find((record) => record.slug === slug);
  if (!event) notFound();
  const category = getEventCategory(event.category);
  if (!category) notFound();

  const status = getEventStatus(event);
  if (status !== "upcoming" && status !== "past") notFound();
  const dateText = event.startDate ? (event.endDate && event.endDate !== event.startDate ? `${event.startDate} – ${event.endDate}` : event.startDate) : "";
  const intro = [dateText, event.time, event.location?.name].filter(Boolean).join(" · ");

  return (
    <>
      <EventHero title={event.title} intro={intro || event.summary} category={category} eventTitle={event.title} />
      <main>
        <Section>
          <Container size="narrow" className="space-y-12">
            {event.featuredImage && <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-surface-subtle">
              <Image src={event.featuredImage.src} alt={event.featuredImage.alt} fill priority sizes="(max-width: 768px) 100vw, 900px" className="object-cover" />
              {event.featuredImage.caption && <figcaption className="sr-only">{event.featuredImage.caption}</figcaption>}
            </figure>}
            {(event.description || event.summary) && <section><p className="text-sm font-bold uppercase tracking-widest text-primary">About the event</p><p className="mt-3 text-lg leading-relaxed text-muted-foreground">{event.description ?? event.summary}</p></section>}
            <EventList title="Objectives" items={event.objectives} />
            <EventList title="Activities" items={event.activities} />
            <EventList title="Event highlights" items={event.highlights} />
            <EventGallery images={event.gallery ?? []} title={event.title} />
            <EventVideos event={event} />
            <EventDocuments event={event} />
            <RelatedEvents event={event} />
          </Container>
        </Section>
      </main>
      <EventCTA />
    </>
  );
}
