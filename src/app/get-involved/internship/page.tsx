import type { Metadata } from "next";
import { ParticipationPage } from "@/features/get-involved/components/ParticipationPage";

export const metadata: Metadata = { title: "Internship Interest | PRANYUS", description: "Express interest in learning about PRANYUS activities. No current internship vacancies or terms are confirmed.", openGraph: { title: "Internship Interest | PRANYUS", description: "An expression-of-interest page for possible internship participation with PRANYUS." } };

export default function InternshipPage() { return <ParticipationPage kind="internship" />; }
