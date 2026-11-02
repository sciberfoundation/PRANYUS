import type { Metadata } from "next";
import { GetInvolvedLandingPage } from "@/features/get-involved/components/GetInvolvedLandingPage";

export const metadata: Metadata = { title: "Get Involved | PRANYUS", description: "Explore ways to express interest in volunteering, internships, partnership, and collaboration with PRANYUS.", openGraph: { title: "Get Involved | PRANYUS", description: "Explore participation and collaboration options with PRANYUS." } };

export default function GetInvolvedPage() { return <GetInvolvedLandingPage />; }
