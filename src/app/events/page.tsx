import type { Metadata } from "next";
import { EventsLandingPage } from "@/features/events/components/EventsLandingPage";

export const metadata: Metadata = {
  title: "Events | PRANYUS",
  description: "Explore the event categories listed in PRANYUS project materials: Plantation Drives, Youth Festivals, and Workshops.",
  openGraph: {
    title: "Events | PRANYUS",
    description: "Event categories listed in PRANYUS project materials.",
  },
};

export default function EventsPage() {
  return <EventsLandingPage />;
}
