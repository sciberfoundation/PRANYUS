import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCategoryPage } from "@/features/events/components/EventCategoryPage";
import { getEventCategory } from "@/features/events/data/events";

export const metadata: Metadata = {
  title: "Plantation Drives | PRANYUS Events",
  description: "Plantation Drives is an event category listed in PRANYUS project materials.",
  openGraph: { title: "Plantation Drives | PRANYUS Events", description: "An event category listed in PRANYUS project materials." },
};

export default function PlantationDrivesPage() {
  const category = getEventCategory("plantation-drives");
  if (!category) notFound();
  return <EventCategoryPage category={category} />;
}
