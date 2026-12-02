import Link from "next/link";
import { ArrowRight, Award, Calendar, Compass, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { Container, Section } from "@/components/ui";
import { AboutPageFrame } from "@/features/about/components/AboutLayout";

export const metadata = {
  title: "Our Story | About PRANYUS",
  description:
    "From a Small Idea to a Journey of Service — the story of Pranam Narmada Yuva Sangh (PRANYUS) from its 2014 beginnings in Amarkantak.",
};

const storyHighlights = [
  { label: "Founded", value: "6 February 2014 (Narmada Janmotsav)" },
  { label: "Birthplace", value: "Amarkantak, Maikal Range, Madhya Pradesh" },
  { label: "Founding Roots", value: "IGNTU Students & Local Youth" },
  { label: "Guiding Ideal", value: "“Nar Seva, Narayan Seva”" },
];

export default function OurStoryPage() {
  return (
    <AboutPageFrame
      title="Our Story"
      intro="From a Small Idea to a Journey of Service"
    >
      {/* Editorial Opening: Narrative + At-a-Glance Sidebar */}
      <Section spacing="default" background="default">
        <Container size="default">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-ice-blue border border-light-blue px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-dark-blue">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                The Origin Story
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-navy leading-tight">
                From a Small Idea to a Journey of Service
              </h2>

              <p className="text-base sm:text-lg leading-[1.8] text-foreground">
                The journey of Pranam Narmada Yuva Sangh (PRANYUS) began in 2014 in Amarkantak,
                the sacred origin of the Narmada River, nestled in the Maikal mountain range of Madhya
                Pradesh. The organisation emerged from a simple yet meaningful idea shared by a group of
                students of Indira Gandhi National Tribal University (IGNTU) and local youth. Their common
                concern for the cleanliness of the Narmada, the protection of Amarkantak’s rich biodiversity,
                and the preservation of the region’s indigenous tribal culture laid the foundation for what
                would become a sustained journey of community service.
              </p>
            </div>

            {/* Editorial Facts Sidebar */}
            <aside className="lg:col-span-4 rounded-2xl border border-border bg-pale-blue p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                Story Milestones
              </p>
              <dl className="mt-5 space-y-4 divide-y divide-border">
                {storyHighlights.map((item) => (
                  <div key={item.label} className="pt-4 first:pt-0">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-navy">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Maikal Region &bull; Central India</span>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Chapter 1 & Chapter 2: Editorial Timeline */}
      <Section spacing="default" background="subtle">
        <Container size="default">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Chapter 1 */}
            <article className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10 items-start">
              <div className="flex md:flex-col items-center md:items-start gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-light-blue text-primary shadow-xs">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-dark-blue block">
                    Chapter 01
                  </span>
                  <span className="text-sm font-semibold text-navy">6 February 2014</span>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 sm:p-9 shadow-xs">
                <h2 className="text-2xl font-extrabold text-navy">The Beginning</h2>
                <p className="mt-4 text-base sm:text-[17px] leading-[1.8] text-foreground">
                  Pranam Narmada Yuva Sangh was formally established on 6 February 2014, on the
                  occasion of Narmada Janmotsav in Amarkantak. What started as a small youth-led initiative
                  gradually developed into a community-oriented organisation committed to serving people
                  and protecting the natural and cultural heritage of the Maikal region. A significant phase in
                  the organisation’s journey began with the guidance and association of Dr. Prabir Sarkar, a
                  well-known educationist and social worker who devoted his life to tribal education in the
                  Maikal region. His experience, vision and encouragement gave the organisation greater
                  strength and direction.
                </p>
              </div>
            </article>

            {/* Chapter 2 */}
            <article className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10 items-start">
              <div className="flex md:flex-col items-center md:items-start gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-light-blue text-dark-blue shadow-xs">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-dark-blue block">
                    Chapter 02
                  </span>
                  <span className="text-sm font-semibold text-navy">Core Philosophy</span>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 sm:p-9 shadow-xs space-y-5">
                <h2 className="text-2xl font-extrabold text-navy">
                  Inspired by the Spirit of Service
                </h2>

                <blockquote className="rounded-xl border-l-4 border-primary bg-ice-blue px-5 py-4">
                  <p className="text-base sm:text-lg font-bold text-navy italic">
                    “Nar Seva, Narayan Seva” — service to humanity as service to the Divine.
                  </p>
                  <footer className="mt-1 text-xs font-medium text-muted-foreground">
                    Inspired by the humanistic philosophy of Swami Vivekananda
                  </footer>
                </blockquote>

                <p className="text-base sm:text-[17px] leading-[1.8] text-foreground">
                  Inspired by the humanistic philosophy of Swami Vivekananda, PRANYUS has embraced the
                  principle of “Nar Seva, Narayan Seva” — service to humanity as service to the Divine.
                  Over the years, the organisation has expanded both its geographical reach and its areas of
                  intervention. While education, health and environmental conservation remain its major areas
                  of work, PRANYUS also responds to emerging community needs and extends support
                  during emergencies and difficult situations. Our work is rooted in the belief that sustainable
                  development is possible when communities themselves become active participants in the
                  process.
                </p>
              </div>
            </article>

            {/* Chapter 3 */}
            <article className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10 items-start">
              <div className="flex md:flex-col items-center md:items-start gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shadow-xs">
                  <Award className="h-5 w-5 text-sky" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-dark-blue block">
                    Chapter 03
                  </span>
                  <span className="text-sm font-semibold text-navy">Wider Impact</span>
                </div>
              </div>

              <div className="rounded-2xl border border-light-blue bg-white p-6 sm:p-9 shadow-xs">
                <h2 className="text-2xl font-extrabold text-navy">
                  From Local Action to Wider Recognition
                </h2>
                <p className="mt-4 text-base sm:text-[17px] leading-[1.8] text-foreground">
                  The journey of PRANYUS has gradually moved beyond the boundaries of a local youth
                  initiative. Today, the organisation’s work has gained attention not only at the district and state
                  levels, but also within academic and research communities across India. The experiences,
                  initiatives and interventions of Pranam Narmada Yuva Sangh have increasingly become
                  subjects of research papers, academic presentations and scholarly discussions at various
                  research and academic institutions. For us, this recognition is not merely an achievement—it
                  is an encouragement to continue working with greater responsibility.
                </p>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* Bottom Navigation Strip */}
      <Section spacing="compact" background="default">
        <Container size="default">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-pale-blue px-6 py-5">
            <div className="flex items-center gap-2.5 text-sm font-bold text-navy">
              <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Continue exploring PRANYUS</span>
            </div>
            <nav aria-label="More about PRANYUS" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link
                href="/about/founder"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                Founder Story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about/governing-body"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                Governing Body <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                Our Programs <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </nav>
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
