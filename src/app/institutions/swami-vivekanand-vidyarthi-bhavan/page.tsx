import type { Metadata } from "next";
import { InstitutionPage } from "@/features/institutions/components/InstitutionPage";

export const metadata: Metadata = {
  title: "Swami Vivekanand Vidyarthi Bhavan | PRANYUS",
  description: "Learn about PRANYUS’s student residence initiative in Lalpur near Amarkantak, its documented journey, intended admissions priorities, and activities.",
  openGraph: {
    title: "Swami Vivekanand Vidyarthi Bhavan | PRANYUS",
    description: "A documented student residence initiative supporting access to higher education near Amarkantak.",
  },
};

export default function VidyarthiBhavanPage() {
  return <InstitutionPage />;
}
