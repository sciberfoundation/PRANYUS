import Link from "next/link";
import { ImpactHero } from "./ImpactHero";
import { ImpactMetrics } from "./ImpactMetrics";
import { ProgramImpact } from "./ProgramImpact";
import { SuccessStories } from "./SuccessStories";
import { ImpactReports } from "./ImpactReports";
import { ImpactCTA } from "./ImpactCTA";

export function ImpactLandingPage() {
  return <>
    <main>
      <ImpactHero intro="PRANYUS works with rural and tribal communities through health, education, environmental stewardship, and livelihood initiatives. This page brings together documented programme figures and a community case from the organization’s source material." />
      <ImpactMetrics />
      <ProgramImpact />
      <SuccessStories compact />
      <section className="border-y border-border bg-ice-blue py-10"><div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><div><h2 className="text-xl font-bold text-navy">Explore the full story and evidence</h2><p className="mt-2 text-muted-foreground">Read the published community case or see the documented programme relationships to the SDGs.</p></div><div className="flex flex-wrap gap-x-5 gap-y-2"><Link href="/impact/success-stories" className="inline-flex min-h-11 items-center font-semibold text-dark-blue underline-offset-4 hover:underline">Success stories →</Link><Link href="/impact/sdg-alignment" className="inline-flex min-h-11 items-center font-semibold text-dark-blue underline-offset-4 hover:underline">SDG alignment →</Link></div></div></section>
      <ImpactReports compact />
    </main>
    <ImpactCTA />
  </>;
}
