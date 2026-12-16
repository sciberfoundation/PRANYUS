import type React from "react";
import Link from "next/link";
import { Award, Building2, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { Container, Section } from "@/components/ui";
import { ProgramVisualGallery } from "@/features/programs/components/ProgramVisualGallery";
import { institutionData } from "../data/institution-data";
import { svvbGalleryPhotos, svvbHeroImage } from "../data/svvb-gallery";

function InstitutionSection({ title, subtitle, children, id }: { title: string; subtitle?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24">
      {subtitle && <p className="text-xs font-bold uppercase tracking-widest text-dark-blue mb-1.5">{subtitle}</p>}
      <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 leading-relaxed text-foreground">{children}</div>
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
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-dark-blue">
            <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            {institutionData.location}
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{institutionData.introduction}</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Source: Website Main.pdf, pages {institutionData.sourcePages.join(", ")}
          </p>
        </Container>
      </section>

      <section aria-label="SVVB Activities Featured Hero" className="border-b border-border bg-white py-8 sm:py-12">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-border bg-pale-blue shadow-sm">
            <div className="grid items-center lg:grid-cols-12">
              <div className="space-y-4 p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">SVVB Community &amp; Campus Life</p>
                <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                  Moments of Action, Learning &amp; Togetherness
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Discover the activities, initiatives, and meaningful moments that bring the SVVB community together.
                </p>
              </div>
              <div className="relative aspect-[3/2] w-full overflow-hidden lg:col-span-7">
                <img
                  src={svvbHeroImage.fullSrc}
                  srcSet={`${svvbHeroImage.mediumSrc} 800w, ${svvbHeroImage.fullSrc} ${svvbHeroImage.width}w`}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  alt={svvbHeroImage.alt}
                  width={svvbHeroImage.width}
                  height={svvbHeroImage.height}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  style={
                    svvbHeroImage.blurDataURL
                      ? {
                          backgroundImage: `url("${svvbHeroImage.blurDataURL}")`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : undefined
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container size="narrow" className="space-y-14">
          {/* 1.1 About & Key Objectives */}
          <InstitutionSection title="About the Institution" subtitle="1.1 Overview" id="institution-overview">
            <div className="space-y-4">
              {institutionData.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-pale-blue p-6">
              <h3 className="text-lg font-bold text-navy">Key Objectives</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {institutionData.keyObjectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-1" aria-hidden="true" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </InstitutionSection>

          {/* 1.2 Journey */}
          <InstitutionSection title="Journey &amp; Phased Development" subtitle="1.2 Journey" id="journey">
            <div className="space-y-7">
              {institutionData.journey.map((item) => (
                <article key={item.title} className="border-l-2 border-primary pl-5">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  </div>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-muted-foreground">{paragraph}</p>
                  ))}
                  {item.items?.length ? (
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {item.items.map((facility) => (
                        <li key={facility} className="flex items-center gap-2 rounded-lg border border-border bg-pale-blue px-3 py-2 text-sm text-navy font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                          {facility}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </InstitutionSection>

          {/* 1.3 Admissions */}
          <InstitutionSection title="Admissions &amp; Selection Rules" subtitle="1.3 Admissions" id="admissions">
            <p className="text-muted-foreground">{institutionData.admissionsSummary}</p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">Priority Given To</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-foreground">
                  {institutionData.admissionPriorities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">Admission Rule (Selection Criteria)</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-foreground">
                  {institutionData.admissionConsiderations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Note: The admission process aims to ensure the facility reaches students who genuinely require financial and residential support. Please confirm current dates and availability with PRANYUS directly.
            </p>
          </InstitutionSection>

          {/* 1.4 Activities */}
          <InstitutionSection title="Activities &amp; Student Life" subtitle="1.4 Activities" id="activities">
            <div className="grid gap-4 md:grid-cols-2">
              {institutionData.activities.map((item) => (
                <article key={item.title} className="rounded-2xl bg-ice-blue border border-border p-5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <h3 className="font-bold text-navy">{item.title}</h3>
                  </div>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-sm text-muted-foreground">{paragraph}</p>
                  ))}
                  {item.items?.length ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground">
                      {item.items.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </InstitutionSection>

          {/* 1.5 Achievements */}
          <InstitutionSection title="Documented Achievements" subtitle="1.5 Achievements" id="achievements">
            <article className="rounded-2xl border border-light-blue bg-ice-blue p-6 sm:p-7">
              <div className="flex items-center gap-2 text-dark-blue font-bold text-xs uppercase tracking-wider mb-2">
                <Award className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Student Success Story</span>
              </div>
              <h3 className="text-lg font-bold text-navy">{institutionData.achievement.name}</h3>
              <p className="mt-3 text-foreground leading-relaxed">{institutionData.achievement.description}</p>
            </article>
          </InstitutionSection>

          {/* 1.6 Testimonials, 1.7 Alumni & 1.8 Gallery */}
          <InstitutionSection title="SVVB Activities Photo Gallery" subtitle="1.6 – 1.8 Documentation &amp; Gallery" id="gallery">
            <ProgramVisualGallery photos={svvbGalleryPhotos} programTitle="SVVB Activities" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-dashed border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">1.6 Testimonials &amp; 1.7 Alumni</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Dedicated sections for resident testimonials and alumni records are part of the Bhavan’s documentation framework and will be published once verified profiles are supplied.
                </p>
              </div>
              <div className="rounded-xl border border-dashed border-border bg-pale-blue p-5">
                <h3 className="font-bold text-navy">1.8 Gallery Documentation</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Photographic documentation covers infrastructure, student life, community service, training, and milestones, with appropriate captions and student consent.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {institutionData.galleryCategories.map((cat) => (
                <div key={cat.title} className="rounded-xl border border-border bg-white p-5">
                  <h4 className="font-bold text-navy text-sm">{cat.title}</h4>
                  <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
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
