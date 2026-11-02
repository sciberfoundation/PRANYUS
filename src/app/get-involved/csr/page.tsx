import type { Metadata } from "next";
import { ParticipationPage } from "@/features/get-involved/components/ParticipationPage";

export const metadata: Metadata = { title: "CSR Collaboration | PRANYUS", description: "Express interest in discussing potential CSR and institutional collaboration with PRANYUS. No eligibility or funding terms are confirmed.", openGraph: { title: "CSR Collaboration | PRANYUS", description: "Explore possible collaboration across PRANYUS’s documented work areas." } };

export default function CSRPage() { return <ParticipationPage kind="csr" />; }
