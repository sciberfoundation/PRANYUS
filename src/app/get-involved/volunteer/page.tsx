import type { Metadata } from "next";
import { ParticipationPage } from "@/features/get-involved/components/ParticipationPage";

export const metadata: Metadata = { title: "Volunteer With PRANYUS | Get Involved", description: "Express interest in possible community-based volunteer activities with PRANYUS. Current openings are not confirmed.", openGraph: { title: "Volunteer With PRANYUS", description: "Share an interest in PRANYUS’s documented community work." } };

export default function VolunteerPage() { return <ParticipationPage kind="volunteer" />; }
