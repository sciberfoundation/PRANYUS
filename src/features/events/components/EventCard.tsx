import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { getEventCategory, getEventStatus } from "../data/events";
import type { EventRecord } from "../types/event";

function formatDate(value?: string) {
  if (!value) return undefined;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(parsed);
}

export function EventCard({ event }: { event: EventRecord }) {
  const category = getEventCategory(event.category);
  const date = formatDate(event.startDate);
  const status = getEventStatus(event);

  return (
    <Card className="flex h-full flex-col bg-white" padding="md">
      <div className="flex flex-wrap items-center gap-2">
        {category && <Badge variant="primary">{category.title}</Badge>}
        <Badge variant={status === "past" ? "muted" : "success"}>{status === "past" ? "Past event" : "Upcoming"}</Badge>
      </div>
      <h3 className="mt-4 text-lg font-bold text-navy">{event.title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{event.summary}</p>
      <dl className="mt-5 space-y-2 text-sm text-muted-foreground">
        {date && <div className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" /><dt className="sr-only">Date</dt><dd><time dateTime={event.startDate}>{date}</time></dd></div>}
        {event.location && <div className="flex items-center gap-2"><MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" /><dt className="sr-only">Location</dt><dd>{event.location.name}</dd></div>}
      </dl>
      <Link href={`/events/${event.slug}`} className="mt-5 inline-flex min-h-11 w-fit items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">View event details <span aria-hidden="true" className="ml-2">→</span></Link>
    </Card>
  );
}
