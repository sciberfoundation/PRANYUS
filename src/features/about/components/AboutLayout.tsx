import type React from "react";
import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { aboutNavigation } from "../data/about-data";

export function AboutHero({ title, intro }: { title: string; intro: string }) {
  return (
    <Section spacing="default" background="subtle" className="overflow-hidden">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2" href="/about">About Us</Link></li>
            {title !== "About PRANYUS" && <><li aria-hidden="true">/</li><li aria-current="page">{title}</li></>}
          </ol>
        </nav>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-dark-blue">Pranam Narmada Yuva Sangh</p>
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </Container>
    </Section>
  );
}

export function AboutNav() {
  return (
    <nav aria-label="About Us pages" className="border-b border-border bg-white">
      <Container>
        <ul className="flex gap-2 overflow-x-auto py-3 text-sm">
          {aboutNavigation.map((item) => <li key={item.href} className="shrink-0"><Link href={item.href} className="inline-flex rounded-full px-3 py-2 text-foreground hover:bg-ice-blue hover:text-dark-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{item.label}</Link></li>)}
        </ul>
      </Container>
    </nav>
  );
}

export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="mb-8 max-w-3xl"><h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2><div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{children}</div></div>;
}

export function AboutCTA() {
  return (
    <Section background="brand" spacing="default">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div><p className="text-sm font-bold uppercase tracking-widest text-light-blue">Continue exploring</p><h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Join the work with communities</h2></div>
        <div className="flex flex-wrap gap-3">
          <Link className="rounded-lg bg-primary border border-light-blue/50 px-5 py-3 font-semibold text-white hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="/#programs">Explore Our Programs</Link>
          <Link className="rounded-lg border border-light-blue/70 px-5 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="/get-involved">Get Involved</Link>
        </div>
      </Container>
    </Section>
  );
}

export function AboutPageFrame({ title, intro, children, cta = true }: { title: string; intro: string; children: React.ReactNode; cta?: boolean }) {
  return <><AboutHero title={title} intro={intro} /><AboutNav /><main>{children}</main>{cta && <AboutCTA />}</>;
}
