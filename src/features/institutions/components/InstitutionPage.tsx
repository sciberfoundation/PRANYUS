import type React from "react";
import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { institutionData } from "../data/institution-data";

function InstitutionSection({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export function InstitutionPage() {
  return (
    <main>
      <section className="border-b-4 border-primary bg-section-alt py-12 sm:py-16 lg:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/projects" className="underline-offset-4 hover:underline">Our Projects &amp; Programs</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Institution</li>
            </ol>
          </nav>
          <p className="text-sm font-bold uppercase tracking-widest text-dark-blue">PRANYUS Institution</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {institutionData.title}
          </h1>
          <p className="mt-4 text-sm font-semibold text-dark-blue">{institutionData.location}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{institutionData.introduction}</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Source: Website Main.pdf, pages {institutionData.sourcePages.join(", ")}
          </p>
        </Container>
      </section>
      <Section>
        <Container size="narrow" className="space-y-14">
          <InstitutionSection title="About the Institution" id="institution-overview">
            <p>{institutionData.introduction}</p>
            <ul className="list-disc space-y-2 pl-6">
              {["Education", "Self-reliance", "Social responsibility", "Service to society"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </InstitutionSection>
          <InstitutionSection title="Journey and Development">
            <div className="space-y-7">
              {institutionData.journey.map((item) => (
                <article key={item.title} className="border-l-2 border-primary pl-5">
                  <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3">{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
          </InstitutionSection>
          <InstitutionSection title="Admissions">
            <p>
              The source document describes the following intended priorities and selection considerations. It does not provide current application dates, a submission process, a contact, or confirmation of present vacancies. Please confirm current admission information with PRANYUS before relying on this guidance.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">Intended priorities</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {institutionData.admissionPriorities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">Selection considerations in the source</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {institutionData.admissionConsiderations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </InstitutionSection>
          <InstitutionSection title="Activities">
            <div className="grid gap-4 md:grid-cols-2">
              {institutionData.activities.map((item) => (
                <article key={item.title} className="rounded-2xl bg-ice-blue border border-border p-5">
                  <h3 className="font-bold text-navy">{item.title}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3">{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
            <p className="text-sm">
              Several activities in the source are described as planned, expected, or encouraged, and should not be read as confirmation that each is currently operating.
            </p>
          </InstitutionSection>
          <InstitutionSection title="Documented Achievement">
            <article className="rounded-2xl border border-light-blue bg-ice-blue p-6">
              <h3 className="font-bold text-navy">{institutionData.achievement.name}</h3>
              <p className="mt-3">{institutionData.achievement.description}</p>
            </article>
          </InstitutionSection>
        </Container>
      </Section>
      <Section background="brand">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-light-blue">Support student opportunity</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Help support the Bhavan’s documented expansion needs</h2>
          </div>
          <Link
            href="/donate"
            className="inline-flex min-h-11 w-fit items-center rounded-lg bg-primary border border-light-blue/50 px-5 py-3 font-bold text-white hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Support PRANYUS <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </Container>
      </Section>
    </main>
  );
}
