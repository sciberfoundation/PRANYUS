import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCategoryPage } from "@/features/events/components/EventCategoryPage";
import { getEventCategory } from "@/features/events/data/events";

export const metadata: Metadata = {
  title: "Youth Festivals | PRANYUS Events",
  description: "Youth Festivals is an event category listed in PRANYUS project materials.",
  openGraph: { title: "Youth Festivals | PRANYUS Events", description: "An event category listed in PRANYUS project materials." },
};

export default function YouthFestivalsPage() {
  const category = getEventCategory("youth-festivals");
  if (!category) notFound();
  return <EventCategoryPage category={category} />;
}
