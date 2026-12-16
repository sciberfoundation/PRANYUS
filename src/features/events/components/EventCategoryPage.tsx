import { Container, Section, SectionHeading } from "@/components/ui";
import { ProgramVisualGallery } from "@/features/programs/components/ProgramVisualGallery";
import { naradaJayantiGalleryPhotos, naradaJayantiHeroImage } from "../data/narada-jayanti-gallery";
import { workshopsGalleryPhotos, workshopsHeroImage } from "../data/workshops-gallery";
import { EventCTA } from "./EventCTA";
import { EventEmptyState } from "./EventEmptyState";
import { EventHero } from "./EventHero";
import type { EventCategory } from "../types/event";

const categoryShowcases = {
  "youth-festivals": {
    eyebrow: "Cultural Heritage & Celebrations",
    heading: "Celebrating the Legacy of Devarshi Narada",
    description:
      "Honouring the traditions, wisdom, and cultural heritage associated with Devarshi Narada through meaningful celebrations and community participation.",
    heroAriaLabel: "Narada Jayanti Featured Hero",
    programTitle: "Narada Jayanti",
    heroImage: naradaJayantiHeroImage,
    photos: naradaJayantiGalleryPhotos,
  },
  workshops: {
    eyebrow: "Skill Development & Training",
    heading: "Learn. Develop. Grow.",
    description:
      "Empowering individuals through practical training, interactive workshops, and skill development opportunities.",
    heroAriaLabel: "Skill Development Featured Hero",
    programTitle: "Skill Development & Workshops",
    heroImage: workshopsHeroImage,
    photos: workshopsGalleryPhotos,
  },
} as const;

export function EventCategoryPage({ category }: { category: EventCategory }) {
  const showcase = categoryShowcases[category.slug as keyof typeof categoryShowcases];
  return (
    <>
      <EventHero title={category.title} intro={category.introduction} category={category} />
      <main>
        {showcase ? (
          <>
            <section aria-label={showcase.heroAriaLabel} className="border-b border-border bg-white py-8 sm:py-12">
              <Container>
                <div className="overflow-hidden rounded-2xl border border-border bg-pale-blue shadow-sm">
                  <div className="grid items-center lg:grid-cols-12">
                    <div className="space-y-4 p-6 sm:p-8 lg:col-span-5 lg:p-10">
                      <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                        {showcase.eyebrow}
                      </p>
                      <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                        {showcase.heading}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {showcase.description}
                      </p>
                    </div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden lg:col-span-7">
                      <img
                        src={showcase.heroImage.fullSrc}
                        srcSet={`${showcase.heroImage.mediumSrc} 800w, ${showcase.heroImage.fullSrc} ${showcase.heroImage.width}w`}
                        sizes="(max-width: 1024px) 100vw, 720px"
                        alt={showcase.heroImage.alt}
                        width={showcase.heroImage.width}
                        height={showcase.heroImage.height}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        style={
                          showcase.heroImage.blurDataURL
                            ? {
                                backgroundImage: `url("${showcase.heroImage.blurDataURL}")`,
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
              <Container size="narrow">
                <ProgramVisualGallery photos={showcase.photos} programTitle={showcase.programTitle} />
              </Container>
            </Section>
          </>
        ) : (
          <>
            <Section>
              <Container>
                <SectionHeading eyebrow="About this category" title="What the source documents" description={category.sourceNote} />
                <div className="grid gap-6 md:grid-cols-2">
                  <section>
                    <h2 className="text-xl font-bold">Activities</h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">The project document names this as an Events category. It does not provide event-level activities, dates, or venues for this category.</p>
                  </section>
                  <section>
                    <h2 className="text-xl font-bold">Photos, videos &amp; reports</h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">No category-specific event photos, videos, or reports are available in the project assets.</p>
                  </section>
                </div>
              </Container>
            </Section>
            <Section background="subtle">
              <Container>
                <div className="grid gap-10 lg:grid-cols-2">
                  <section>
                    <h2 className="mb-5 text-2xl font-bold">Featured {category.title.toLowerCase()}</h2>
                    <EventEmptyState title="No verified featured events yet">The current source does not contain a specific event record for this category.</EventEmptyState>
                  </section>
                  <section>
                    <h2 className="mb-5 text-2xl font-bold">Past {category.title.toLowerCase()}</h2>
                    <EventEmptyState title="No dated past events to list">Specific event names, dates, and locations are needed before past events can be published.</EventEmptyState>
                  </section>
                </div>
              </Container>
            </Section>
          </>
        )}
      </main>
      <EventCTA />
    </>
  );
}
