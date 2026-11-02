import type { Metadata } from "next";
import { ImpactHero } from "@/features/impact/components/ImpactHero";
import { SDGAlignment } from "@/features/impact/components/SDGAlignment";

export const metadata: Metadata = {
  title: "SDG Alignment | PRANYUS Impact",
  description: "Explore documented thematic connections between PRANYUS programmes and selected UN Sustainable Development Goals.",
  openGraph: { title: "SDG Alignment | PRANYUS Impact", description: "Documented programme relationships to selected UN Sustainable Development Goals." },
};

export default function SDGAlignmentPage() {
  return <main><ImpactHero title="SDG Alignment" intro="The United Nations Sustainable Development Goals provide a shared framework for sustainable development. These selected mappings describe thematic connections to PRANYUS activities; they are not certifications or measured SDG progress." /><SDGAlignment /></main>;
}
