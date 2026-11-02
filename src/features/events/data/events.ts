import type { EventCategory, EventRecord, EventStatus } from "../types/event";

export const eventCategories: EventCategory[] = [
  {
    slug: "plantation-drives",
    title: "Plantation Drives",
    shortDescription: "A category named in PRANYUS’s Events outline.",
    introduction: "Plantation Drives is listed as an event category in the project document. The available material does not describe dated drives or their locations.",
    sourceNote: "The Events page of Website Main.pdf lists Plantation Drives but does not provide a named event, date, location, or event report.",
    accent: "primary",
  },
  {
    slug: "youth-festivals",
    title: "Youth Festivals",
    shortDescription: "A category named in PRANYUS’s Events outline.",
    introduction: "Youth Festivals is listed as an event category in the project document. No specific festival record is included in the available material.",
    sourceNote: "The Events page of Website Main.pdf lists Youth Festivals but does not provide festival names, dates, venues, or event reports.",
    accent: "secondary",
  },
  {
    slug: "workshops",
    title: "Workshops",
    shortDescription: "A category named in PRANYUS’s Events outline.",
    introduction: "Workshops is listed as an event category in the project document. Program descriptions elsewhere refer to workshops as an activity format, but do not identify specific workshop events with dates and locations.",
    sourceNote: "The Events page of Website Main.pdf lists Workshops but does not provide named event records, dates, venues, or event reports.",
    accent: "turquoise",
  },
];

// Specific event records are intentionally empty until PRANYUS supplies verified details.
export const events: EventRecord[] = [];

function parseEventDate(value?: string): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value
    ? undefined
    : value;
}

export function getEventStatus(event: EventRecord, referenceDate = new Date()): EventStatus {
  if (event.publicationStatus === "draft") return "draft";
  if (event.publicationStatus === "needs-review") return "needs-review";

  const start = parseEventDate(event.startDate);
  const end = parseEventDate(event.endDate ?? event.startDate);
  if (!start || !end || end < start) return "needs-review";

  const today = referenceDate.toISOString().slice(0, 10);
  return end < today ? "past" : "upcoming";
}

export function getPublicEvents(): EventRecord[] {
  return events.filter((event) => {
    if (event.publicationStatus !== "published") return false;
    const status = getEventStatus(event);
    return status === "upcoming" || status === "past";
  });
}

export function getEventCategory(slug: string): EventCategory | undefined {
  return eventCategories.find((category) => category.slug === slug);
}

export function getEventsByCategory(slug: string): EventRecord[] {
  return getPublicEvents().filter((event) => event.category === slug);
}

export function getEventBySlug(slug: string): EventRecord | undefined {
  return getPublicEvents().find((event) => event.slug === slug);
}
