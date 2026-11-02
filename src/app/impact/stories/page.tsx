import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Success Stories | PRANYUS Impact" };

export default function StoriesAliasPage() {
  redirect("/impact/success-stories");
}
