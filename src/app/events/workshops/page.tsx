import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCategoryPage } from "@/features/events/components/EventCategoryPage";
import { getEventCategory } from "@/features/events/data/events";

export const metadata: Metadata = {
  title: "Workshops | PRANYUS Events",
  description: "Workshops is an event category listed in PRANYUS project materials.",
  openGraph: { title: "Workshops | PRANYUS Events", description: "An event category listed in PRANYUS project materials." },
};

export default function WorkshopsPage() {
  const category = getEventCategory("workshops");
  if (!category) notFound();
  return <EventCategoryPage category={category} />;
}
