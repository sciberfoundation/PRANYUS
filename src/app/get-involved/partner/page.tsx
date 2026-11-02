import type { Metadata } from "next";
import { ParticipationPage } from "@/features/get-involved/components/ParticipationPage";

export const metadata: Metadata = { title: "Partner With PRANYUS | Get Involved", description: "Explore possible academic, institutional, knowledge, technical, and community collaboration with PRANYUS.", openGraph: { title: "Partner With PRANYUS", description: "Discuss possible collaboration with PRANYUS across its documented work areas." } };

export default function PartnerPage() { return <ParticipationPage kind="partner" />; }
