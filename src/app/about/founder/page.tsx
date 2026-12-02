import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Users,
} from "lucide-react";
import { Container, Section } from "@/components/ui";
import { AboutPageFrame } from "@/features/about/components/AboutLayout";

export const metadata = {
  title: "Founder Story — Dr. Vikas Chandel | About PRANYUS",
  description:
    "Founder Story of Dr. Vikas Chandel — social development professional, academician, Assistant Professor at IGNTU, and Founder of PRANYUS.",
};

const focusAreas = [
  "Narmada River Cleanliness & Conservation",
  "Education & Youth Guidance",
  "Kapda Bank (Clothing Support)",
  "Menstrual Health & Hygiene",
  "Snakebite Awareness",
  "Environmental Protection",
  "Tribal Community Development",
];

export default function FounderPage() {
  return (
    <AboutPageFrame
      title="Founder Story"
      intro="Dr. Vikas Chandel — Social Development Professional, Academician, and Community Leader"
    >
      {/* Profile Header + Opening Biography */}
      <Section spacing="default" background="default">
        <Container size="default">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Sidebar: Profile Summary Card */}
            <aside className="lg:col-span-4 rounded-2xl border border-border bg-pale-blue p-6 sm:p-7 space-y-6 lg:sticky lg:top-28">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-white font-extrabold text-xl tracking-tight shadow-xs">
                  VC
                </div>
                <div>
                  <span className="inline-block rounded-full bg-ice-blue border border-light-blue px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-dark-blue">
                    Founder &amp; President
                  </span>
                  <h2 className="mt-1 text-xl font-extrabold text-navy">
                    Dr. Vikas Chandel
                  </h2>
                </div>
              </div>

              <dl className="space-y-4 border-t border-border pt-5 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Academic Role
                  </dt>
                  <dd className="mt-1 font-semibold text-navy">
                    Assistant Professor, IGNTU, Amarkantak
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Qualifications
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    B.Ed., Master of Social Work (MSW), Ph.D. in Social Work
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Roots
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    Dindori District, Madhya Pradesh
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Social Service Commitment
                  </dt>
                  <dd className="mt-1 font-semibold text-dark-blue">
                    Nearly 13 Years of Grassroots Work
                  </dd>
                </div>
              </dl>

              <div className="border-t border-border pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-dark-blue mb-3">
                  Key Focus Areas
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full bg-white border border-border px-2.5 py-1 text-xs font-medium text-navy"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Main Column: Complete Founder Biography */}
            <div className="lg:col-span-8 space-y-8">
              <article className="space-y-5">
                <span className="text-xs font-bold uppercase tracking-widest text-dark-blue block">
                  Founder Profile
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-navy leading-tight">
                  Founder Story: Dr. Vikas Chandel
                </h2>

                <p className="text-base sm:text-[17px] leading-[1.85] text-foreground">
                  Dr. Vikas Chandel is a social development professional, academician, and
                  community leader dedicated to creating meaningful social change through
                  community participation, education, and grassroots action. Born in a small village of
                  Dindori district, Madhya Pradesh, Dr. Chandel pursued his higher education at Indira
                  Gandhi National Tribal University (IGNTU), Amarkantak, where he developed a
                  strong academic and professional foundation in social work. He holds a B.Ed.,
                  Master of Social Work (MSW), and Ph.D. in Social Work. He currently serves as an
                  Assistant Professor at IGNTU, Amarkantak.
                </p>

                <blockquote className="rounded-xl border-l-4 border-primary bg-ice-blue px-5 py-4 my-6">
                  <p className="text-base sm:text-lg font-bold text-navy italic">
                    “Nar Seva, Narayan Seva” — service to humanity as service to the divine.
                  </p>
                  <footer className="mt-1 text-xs font-medium text-muted-foreground">
                    Philosophy of Swami Vivekananda guiding the founding of PRANYUS in 2014
                  </footer>
                </blockquote>

                <p className="text-base sm:text-[17px] leading-[1.85] text-foreground">
                  His journey in social service began as a student, when he, along with a group of
                  friends, established PRANYUS – Pranam Narmada Yuva Sangh in 2014, inspired by
                  the philosophy of Swami Vivekananda “Nar Seva, Narayan Seva” — service to
                  humanity as service to the divine. What began as a student-led initiative gradually
                  evolved into a sustained community-based organisation working on diverse social
                  and environmental issues.
                </p>
              </article>
            </div>
          </div>
        </Container>
      </Section>

      {/* Grassroots Initiatives & Approach */}
      <Section spacing="default" background="subtle">
        <Container size="default">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice-blue border border-light-blue text-primary">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                    Community Action
                  </p>
                  <h2 className="text-xl font-extrabold text-navy">
                    Initiatives Across Key Concerns
                  </h2>
                </div>
              </div>
              <p className="text-base leading-[1.8] text-foreground">
                Over the years, Dr. Chandel has devoted nearly 13 years of his life to social work,
                community engagement, and grassroots initiatives. Through PRANYUS, he has
                been involved in initiatives addressing several important community concerns,
                including Narmada river cleanliness and conservation, education, clothing support
                through the Kapda Bank, menstrual health and hygiene, snakebite awareness,
                environmental protection, and tribal community development and empowerment.
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice-blue border border-light-blue text-dark-blue">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                    Development Approach
                  </p>
                  <h2 className="text-xl font-extrabold text-navy">
                    Practical &amp; Participatory Engagement
                  </h2>
                </div>
              </div>
              <p className="text-base leading-[1.8] text-foreground">
                His approach to social development is rooted in direct engagement with
                communities. His deep understanding of rural communities and their realities
                enables him to identify local challenges and develop initiatives that are practical,
                participatory, and community-oriented. He has consistently worked to bring together
                young people, volunteers, students, community members, and other stakeholders
                around issues of social and environmental importance.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      {/* Strategic Leadership & Lifelong Commitment */}
      <Section spacing="default" background="default">
        <Container size="default">
          <article className="rounded-2xl border border-light-blue bg-pale-blue p-6 sm:p-10 shadow-xs">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                <Award className="h-5 w-5 text-sky" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">
                  Vision &amp; Long-Term Commitment
                </p>
                <h2 className="text-2xl font-extrabold text-navy">
                  Bridging Knowledge, Research &amp; Field Action
                </h2>
              </div>
            </div>

            <p className="text-base sm:text-[17px] leading-[1.85] text-foreground">
              Dr. Chandel is recognised for his leadership, community engagement, grassroots
              connect, and strong understanding of development issues. His ability to build
              relationships with rural communities and motivate young people to participate in
              social initiatives has been central to the growth of his work. As the founder of
              PRANYUS, he continues to provide strategic and visionary leadership to the
              organisation, encouraging collective action and creating opportunities for
              communities and young people to contribute towards social change. His academic
              experience as an Assistant Professor further strengthens his ability to connect
              knowledge, research, education, and field-level action. For Dr. Chandel, social
              service is not merely an organisational responsibility but a long-term commitment to
              society. Having dedicated a significant part of his life to community development, he
              remains committed to continuing this journey and contributing his time, knowledge,
              leadership, and life towards building a more equitable, aware, environmentally
              responsible, and empowered society.
            </p>
          </article>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-pale-blue px-6 py-5">
            <div className="flex items-center gap-2.5 text-sm font-bold text-navy">
              <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Continue exploring About PRANYUS</span>
            </div>
            <nav aria-label="More about PRANYUS" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link
                href="/about/our-story"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Our Story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about/governing-body"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                Governing Body <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about/advisory-board"
                className="inline-flex items-center gap-1 font-semibold text-dark-blue underline-offset-4 hover:underline"
              >
                Advisory Board <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </nav>
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
