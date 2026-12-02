import Link from "next/link";
import { Card } from "@/components/ui";
import type { SDGAlignment } from "../types/impact";

export function SDGCard({ goal }: { goal: SDGAlignment }) {
  if (goal.verificationStatus !== "verified") return null;
  return (
    <Card padding="md" className="h-full border border-border bg-white">
      <div className="flex items-start gap-4">
        <span aria-label={`Sustainable Development Goal ${goal.number}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-primary bg-ice-blue text-lg font-extrabold text-navy">{goal.number}</span>
        <div className="min-w-0 flex-1"><p className="text-xs font-bold uppercase tracking-wider text-dark-blue">Goal {goal.number}</p><h3 className="mt-1 text-lg font-bold text-navy">{goal.title}</h3></div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{goal.explanation}</p>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Evidence: {goal.evidence}</p>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">{goal.programs.map((program) => <li key={program.href}><Link href={program.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{program.title}</Link></li>)}</ul>
      <a href={`https://sdgs.un.org/goals/goal${goal.number}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Official UN goal page <span aria-hidden="true" className="ml-1">↗</span></a>
    </Card>
  );
}
