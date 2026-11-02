import type { Metadata } from "next";
import { ImpactLandingPage } from "@/features/impact/components/ImpactLandingPage";

export const metadata: Metadata = {
  title: "Our Impact | PRANYUS",
  description: "Explore source-documented PRANYUS programme measures, community outcomes, and carefully explained relationships to the UN Sustainable Development Goals.",
  openGraph: { title: "Our Impact | PRANYUS", description: "Source-documented programme measures and community outcomes from PRANYUS." },
};

export default function ImpactPage() {
  return <ImpactLandingPage />;
}
