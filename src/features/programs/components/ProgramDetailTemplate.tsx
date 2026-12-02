import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui";
import { ProgramHero, ProgramStatus } from "./ProgramHero";
import { getCategory, getProgram, getProgramsByCategory } from "../data/program-data";
import type { Program } from "../types/program";

function ContentList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-pale-blue p-4 leading-relaxed">
            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProgramImpact({ program }: { program: Program }) {
  if (!program.metrics?.length && !program.outcomes?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">Our Reach &amp; Impact</h2>
      {program.impactIntro && (
        <p className="mt-3 text-base leading-relaxed text-foreground">{program.impactIntro}</p>
      )}
      {program.metrics?.length ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {program.metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl bg-navy p-5 text-white">
              <dd className="text-2xl font-extrabold">{metric.value}</dd>
              <dt className="mt-1 text-sm leading-relaxed text-ice-blue/90">{metric.label}</dt>
            </div>
          ))}
        </dl>
      ) : null}
      {program.outcomes?.length ? (
        <ul className="mt-5 space-y-3">
          {program.outcomes.map((outcome) => (
            <li key={outcome} className="border-l-2 border-primary pl-4 leading-relaxed text-muted-foreground">
              {outcome}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function ProgramInfographic({ program }: { program: Program }) {
  if (!program.image) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">Program resource</h2>
      <figure className="mt-5 max-w-3xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-white">
          <Image src={program.image.src} alt={program.image.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-contain p-3" />
        </div>
        <figcaption className="mt-2 text-sm text-muted-foreground">Official infographic from the source document; this is not a field photograph.</figcaption>
      </figure>
    </section>
  );
}

function ProgramPhotoGallery({ program }: { program: Program }) {
  if (!program.photos?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">Photo gallery</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {program.photos.map((photo) => (
          <figure key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            {photo.caption && <figcaption className="bg-surface-subtle p-3 text-sm text-muted-foreground">{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}

function ProgramVideoGallery({ program }: { program: Program }) {
  if (!program.videos?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">Videos</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {program.videos.map((video) => (
          <figure key={video.src}>
            <video className="aspect-video w-full rounded-xl bg-navy" controls preload="metadata" poster={video.poster}>
              <source src={video.src} />
              {video.captions && <track kind="captions" src={video.captions.src} srcLang={video.captions.language} label={video.captions.label} default />}
              Your browser does not support embedded video.
            </video>
            <figcaption className="mt-2 font-semibold">{video.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ProgramReports({ program }: { program: Program }) {
  if (!program.reports?.length) return null;
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy">Reports &amp; resources</h2>
      <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
        {program.reports.map((report) => (
          <li key={report.href} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
            <a href={report.href} className="font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              {report.title}
            </a>
            <span className="text-sm text-muted-foreground">{[report.category, report.date].filter(Boolean).join(" · ")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedPrograms({ program }: { program: Program }) {
  const category = getCategory(program.category)!;
  const related = getProgramsByCategory(program.category).filter((item) => item.slug !== program.slug);
  if (!related.length) return null;
  return (
    <section id="related-programs">
      <h2 className="text-2xl font-bold text-navy">Related {category.name} programs</h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {related.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/projects/${item.category}/${item.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-pale-blue px-4 py-2 font-semibold text-dark-blue hover:border-primary hover:bg-ice-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {item.title}
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProgramDetailTemplate({ categorySlug, programSlug }: { categorySlug: string; programSlug: string }) {
  const category = getCategory(categorySlug);
  const program = getProgram(categorySlug, programSlug);
  if (!category || !program) notFound();
  return (
    <main>
      <ProgramHero title={program.title} intro={program.shortDescription} category={category} label={program.title} />
      <Section>
        <Container size="narrow" className="space-y-12">
          {program.status === "needs-review" ? (
            <section className="rounded-2xl border border-light-blue bg-ice-blue p-6 sm:p-8">
              <ProgramStatus program={program} />
              <h2 className="mt-4 text-2xl font-bold text-navy">More program information is needed</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{program.contentNote}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                The source document lists this initiative, but does not provide enough distinct detail for a full program description. No objectives, activities, impact figures, or outcomes have been inferred.
              </p>
            </section>
          ) : (
            <>
              {(program.overviewParagraphs?.length || program.overview) && (
                <section>
                  <p className="text-sm font-bold uppercase tracking-widest text-dark-blue">About the program</p>
                  {program.overviewParagraphs?.length ? (
                    <div className="mt-3 space-y-4 text-lg leading-relaxed text-foreground">
                      {program.overviewParagraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{program.overview}</p>
                  )}
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Source: Website Main.pdf, pages {program.sourcePages.join(", ")}
                  </p>
                </section>
              )}
              {program.messageQuote && (
                <section className="rounded-2xl border-l-4 border-primary bg-ice-blue p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                    {program.messageQuote.title}
                  </p>
                  <blockquote className="mt-3 text-xl sm:text-2xl font-extrabold text-navy leading-snug">
                    {program.messageQuote.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </blockquote>
                </section>
              )}
              {program.whatWeDo?.length ? (
                <section>
                  <h2 className="text-2xl font-bold text-navy">{program.whatWeDoTitle ?? "What We Do"}</h2>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {program.whatWeDo.map((item) => (
                      <li key={item.title} className="rounded-xl border border-border bg-pale-blue p-5">
                        <h3 className="text-base font-bold text-navy">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {program.approachParagraphs?.length ? (
                <section className="rounded-2xl border border-border bg-pale-blue p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-navy">Our Approach</h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground">
                    {program.approachParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ) : null}
              <ContentList title="Objectives" items={program.objectives} />
              <ContentList title="Key activities" items={program.activities} />
              <ProgramImpact program={program} />
              {program.storySection?.stories.length ? (
                <section className="space-y-5">
                  <h2 className="text-2xl font-bold text-navy">{program.storySection.title}</h2>
                  <div className="space-y-4">
                    {program.storySection.stories.map((story) => (
                      <article key={story.label} className="rounded-2xl border border-border bg-pale-blue p-6">
                        <h3 className="text-lg font-bold text-navy">{story.label}</h3>
                        <p className="mt-2.5 text-base leading-relaxed text-foreground">{story.narrative}</p>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}
              {program.visionParagraphs?.length ? (
                <section className="rounded-2xl border border-light-blue bg-ice-blue p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-navy">Our Vision Forward</h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground">
                    {program.visionParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ) : null}
              <ProgramPhotoGallery program={program} />
              <ProgramVideoGallery program={program} />
              <ProgramReports program={program} />
              <ProgramInfographic program={program} />
            </>
          )}
          <RelatedPrograms program={program} />
        </Container>
      </Section>
      <Section background="brand">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-light-blue">Explore more</p>
            <h2 className="mt-2 text-2xl font-bold text-white">More ways PRANYUS works with communities</h2>
          </div>
          <Link
            href={`/projects/${category.slug}`}
            className="inline-flex min-h-11 w-fit items-center rounded-lg bg-primary border border-light-blue/50 px-5 py-3 font-bold text-white hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            All {category.name} programs <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </Container>
      </Section>
    </main>
  );
}
