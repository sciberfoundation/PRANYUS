import type { Metadata } from "next";
import { ResourcesLandingPage } from "@/features/resources/components/ResourcesLandingPage";

export const metadata: Metadata = {
  title: "Resources & Publications | PRANYUS",
  description: "Browse PRANYUS news, publications, reports, galleries, and approved media resources.",
  openGraph: { title: "Resources & Publications | PRANYUS", description: "Browse verified PRANYUS publications and media resources." },
};

export default function ResourcesPage() { return <ResourcesLandingPage />; }
