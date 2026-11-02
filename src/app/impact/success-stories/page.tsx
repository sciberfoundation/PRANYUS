import type { Metadata } from "next";
import { SuccessStoriesPage } from "@/features/impact/components/SuccessStoriesPage";

export const metadata: Metadata = {
  title: "Success Stories | PRANYUS Impact",
  description: "Read verified PRANYUS community stories and documented change.",
  openGraph: { title: "Success Stories | PRANYUS Impact", description: "Verified community stories from PRANYUS’s documented work." },
};

export default function SuccessStoriesRoute() {
  return <SuccessStoriesPage />;
}
