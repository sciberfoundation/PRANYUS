import { ArrowRight, ClipboardCheck } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ProgramVisualGallery } from "@/features/programs/components/ProgramVisualGallery";
import { internshipExperienceHighlights, internshipGalleryPhotos, internshipHeroImage } from "../data/internship-gallery";
import { participationDetails } from "../data/get-involved";
import type { ParticipationRoute } from "../types/get-involved";
import { InquiryForm } from "./InquiryForm";
import { InvolvementHero } from "./InvolvementHero";
import { WorkAreas } from "./WorkAreas";

export function ParticipationPage({ kind }: { kind: ParticipationRoute }) {
  const detail = participationDetails[kind];
  return <><InvolvementHero title={detail.title} intro={detail.intro} nested />
    <main>
      {kind === "internship" && (
        <section aria-label="Featured Internship Hero" className="border-b border-border bg-white py-8 sm:py-12">
          <Container>
            <div className="overflow-hidden rounded-2xl border border-border bg-pale-blue shadow-sm">
              <div className="grid items-center lg:grid-cols-12">
                <div className="space-y-4 p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">Experiential Learning</p>
                  <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                    Building Skills. Creating Opportunities.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Through field immersion, community workshops, classroom facilitation, and mentorship circles, students gain practical experience in grassroots development and social impact.
                  </p>
                  <div className="pt-1">
                    <a
                      href="#inquiry"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                      Express Internship Interest
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden lg:col-span-7">
                  <img
                    src={internshipHeroImage.fullSrc}
                    srcSet={`${internshipHeroImage.mediumSrc} 800w, ${internshipHeroImage.fullSrc} ${internshipHeroImage.width}w`}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    alt={internshipHeroImage.alt}
                    width={internshipHeroImage.width}
                    height={internshipHeroImage.height}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    style={
                      internshipHeroImage.blurDataURL
                        ? {
                            backgroundImage: `url("${internshipHeroImage.blurDataURL}")`,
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
      )}
      <Section><Container><div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]"><section><SectionHeading eyebrow="Possible contributions" title={kind === "volunteer" ? "Areas where volunteers may contribute" : kind === "internship" ? "Possible areas of interest" : "Potential collaboration areas"} description="These are areas reflected in PRANYUS’s documented activities, not a list of currently open placements or funded projects." /><ul className="grid gap-3 sm:grid-cols-2">{detail.points.map((point) => <li key={point} className="flex items-start gap-3 rounded-xl border border-border bg-pale-blue p-4"><span className="mt-0.5 text-primary"><ArrowRight size={18} aria-hidden="true" /></span><span className="font-medium text-foreground">{point}</span></li>)}</ul></section><section className="rounded-2xl bg-ice-blue border border-light-blue p-5 sm:p-7"><div className="flex items-start gap-3"><ClipboardCheck size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><h2 className="text-xl font-bold text-navy">{kind === "volunteer" || kind === "internship" ? "Proposed inquiry process" : "About possible collaboration"}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{detail.note}</p></div></div></section></div>
        {(kind === "partner" || kind === "csr") && <div className="mt-12"><SectionHeading eyebrow="PRANYUS programmes" title="Documented work areas" /><WorkAreas /></div>}
      </Container></Section>
      {kind === "internship" && (
        <>
          <Section background="subtle">
            <Container>
              <SectionHeading
                eyebrow="Student Experience"
                title="Learning in Action"
                description="Real moments from student internships, field visits, community workshops, and mentorship circles."
              />
              <div className="grid gap-6 md:grid-cols-3">
                {internshipExperienceHighlights.map((item) => (
                  <article key={item.title} className="overflow-hidden rounded-2xl border border-border bg-white shadow-xs">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-pale-blue">
                      <img
                        src={item.photo.mediumSrc}
                        srcSet={`${item.photo.thumbSrc} 480w, ${item.photo.mediumSrc} 800w`}
                        sizes="(max-width: 768px) 100vw, 380px"
                        alt={item.photo.alt}
                        width={item.photo.width}
                        height={item.photo.height}
                        loading="lazy"
                        decoding="async"
                        style={
                          item.photo.blurDataURL
                            ? {
                                backgroundImage: `url("${item.photo.blurDataURL}")`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                              }
                            : undefined
                        }
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Container>
          </Section>
          <Section>
            <Container size="narrow">
              <ProgramVisualGallery photos={internshipGalleryPhotos} programTitle="Internship Program" />
            </Container>
          </Section>
        </>
      )}
      <Section background="subtle" id="inquiry"><Container size="narrow"><InquiryForm kind={kind} /></Container></Section>
    </main></>;
}
