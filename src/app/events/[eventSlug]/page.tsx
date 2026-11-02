import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetailTemplate } from "@/features/events/components/EventDetailTemplate";
import { getEventBySlug } from "@/features/events/data/events";

// This record-backed route intentionally resolves slugs at request time.
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ eventSlug: string }> }): Promise<Metadata> {
  const { eventSlug } = await params;
  const event = getEventBySlug(eventSlug);
  if (!event) {
    return { title: "Event not found | PRANYUS", robots: { index: false, follow: false } };
  }
  return {
    title: `${event.title} | PRANYUS Events`,
    description: event.summary,
    openGraph: { title: `${event.title} | PRANYUS Events`, description: event.summary },
  };
}

export default async function EventDetailPage({ params }: { params: Promise<{ eventSlug: string }> }) {
  const { eventSlug } = await params;
  if (!getEventBySlug(eventSlug)) notFound();
  return <EventDetailTemplate slug={eventSlug} />;
}
