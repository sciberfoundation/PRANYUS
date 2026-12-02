import Image from "next/image";
import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ProgramHero } from "./ProgramHero";
import type { Program, ProgramCategory } from "../types/program";

export function ProgramCategoryPage({ category, programs }: { category: ProgramCategory; programs: Program[] }) {
  const image = programs.find((program) => program.image)?.image;
  return <main>
    <ProgramHero title={`${category.name} Programs`} intro={category.description} category={category} />
    {image && <div className="bg-surface"><Container><div className="relative mx-auto my-8 aspect-[16/7] max-w-4xl overflow-hidden rounded-2xl border border-border bg-white"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 900px" className="object-contain p-3" priority /></div></Container></div>}
    <Section><Container><SectionHeading eyebrow={category.kicker} title={`Explore ${category.name}`} description={`Browse the documented ${category.name.toLowerCase()} initiatives. Pages marked for review contain only the verified information currently available.`} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{programs.map((program, index) => <article key={program.slug} className={`flex h-full flex-col rounded-2xl border border-border bg-pale-blue p-5 sm:p-6 ${index % 2 ? "sm:translate-y-4" : ""}`}><p className="text-xs font-bold uppercase tracking-widest text-dark-blue">{program.status === "published" ? "Program" : "Details in review"}</p><h2 className="mt-3 text-xl font-bold text-navy">{program.title}</h2><p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{program.shortDescription}</p><Link href={`/projects/${category.slug}/${program.slug}`} className="mt-6 inline-flex min-h-11 items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{program.status === "published" ? "Explore program" : "View available information"}<span aria-hidden="true" className="ml-2">→</span></Link></article>)}</div>
    </Container></Section>
    <Section background="subtle"><Container className="grid gap-5 md:grid-cols-[1.2fr_1fr] md:items-center"><div><p className="text-sm font-bold uppercase tracking-widest text-dark-blue">How we work</p><h2 className="mt-2 text-2xl font-bold text-navy">Community participation at the centre</h2><p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Across its documented work, PRANYUS emphasizes community leadership, participation, local knowledge, and collaboration with institutions and development partners.</p></div><Link href="/about#areas-of-work" className="inline-flex min-h-11 w-fit items-center rounded-lg border border-primary bg-white px-5 py-3 font-semibold text-dark-blue hover:bg-ice-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">About our approach <span aria-hidden="true" className="ml-2">→</span></Link></Container></Section>
  </main>;
}
