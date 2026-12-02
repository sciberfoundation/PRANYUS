import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui";
import { resourceCategories, getResourceCategoryPath } from "../data/resource-categories";

export function ResourceCategoryGrid() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{resourceCategories.map((category) => <Link key={category.slug} href={getResourceCategoryPath(category.slug)} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"><Card className="h-full transition-transform group-hover:-translate-y-1 group-hover:border-primary/50"><CardContent className="flex h-full min-h-36 items-start justify-between gap-4 p-6"><div><h3 className="text-lg font-bold text-navy group-hover:text-dark-blue">{category.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.description}</p></div><ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /></CardContent></Card></Link>)}</div>;
}
