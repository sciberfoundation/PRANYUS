import type { Metadata } from "next";
import { DonatePage } from "@/features/get-involved/components/DonatePage";

export const metadata: Metadata = { title: "Donation Information | PRANYUS", description: "Review verified contribution information for PRANYUS. Online payment details are not currently available on this website.", openGraph: { title: "Donation Information | PRANYUS", description: "Learn about PRANYUS’s documented work and current contribution information." } };

export default function DonateRoute() { return <DonatePage />; }
