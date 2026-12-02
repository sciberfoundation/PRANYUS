import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui";
import { workAreas } from "../data/get-involved";

export function WorkAreas() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{workAreas.map((area) => <Link key={area.title} href={area.href} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"><Card className="h-full transition-transform group-hover:-translate-y-1 group-hover:border-primary/50"><CardContent className="p-5"><div className="flex items-center justify-between gap-2"><h3 className="text-lg font-bold text-navy group-hover:text-dark-blue">{area.title}</h3><ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden="true" /></div><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.description}</p></CardContent></Card></Link>)}</div>;
}
