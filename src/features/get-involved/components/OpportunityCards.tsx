import Link from "next/link";
import { ArrowRight, Building2, CircleDollarSign, GraduationCap, Handshake, HeartHandshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui";
import { opportunities } from "../data/get-involved";

const icons = { HeartHandshake, GraduationCap, Handshake, Building2, CircleDollarSign };

export function OpportunityCards() {
  return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{opportunities.map((opportunity) => {
    const Icon = icons[opportunity.icon];
    return <Card key={opportunity.href} className="h-full" padding="none"><CardContent className="flex h-full flex-col p-6"><span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ice-blue border border-light-blue text-primary"><Icon aria-hidden="true" size={24} /></span><h3 className="text-xl font-bold text-navy">{opportunity.title}</h3><p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{opportunity.description}</p><Link href={opportunity.href} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Explore this option <ArrowRight size={17} aria-hidden="true" /></Link></CardContent></Card>;
  })}</div>;
}
