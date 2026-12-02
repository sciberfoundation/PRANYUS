import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { ProgramHero } from "@/features/programs/components";
import { programCategories } from "@/features/programs/data/program-data";

export const metadata = {
  title: "Our Projects & Programs | PRANYUS",
  description:
    "Explore PRANYUS initiatives across health, education, environment, and livelihood, based on documented organizational content.",
  openGraph: {
    title: "Our Projects & Programs | PRANYUS",
    description: "Community-led work across four areas in the Maikal region and Central India.",
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <ProgramHero
        title="Our Projects & Programs"
        intro="PRANYUS works with rural and tribal communities through documented initiatives in health, education, environmental stewardship, and livelihood."
      />
      <Section spacing="default" background="default">
        <Container>
          <p className="text-sm font-bold uppercase tracking-widest text-dark-blue">Selected initiatives</p>
          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Community work across the region</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            A few examples drawn from the organization’s documented work.
          </p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl bg-navy p-6 text-white">
              <p className="text-sm font-semibold text-light-blue">Health · since 2020</p>
              <h3 className="mt-2 text-xl font-bold text-white">Mission Nirog Naari</h3>
              <p className="mt-3 text-sm leading-relaxed text-ice-blue/90">
                Menstrual health awareness, community kendras, hygiene resources, and health camps.
              </p>
              <Link
                className="mt-5 inline-flex min-h-11 items-center font-bold text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                href="/projects/health/nirog-nari"
              >
                Explore initiative <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </article>
            <article className="rounded-2xl bg-dark-blue p-6 text-white">
              <p className="text-sm font-semibold text-light-blue">Environment · Amarkantak</p>
              <h3 className="mt-2 text-xl font-bold text-white">Narmada Swachhata</h3>
              <p className="mt-3 text-sm leading-relaxed text-ice-blue/90">
                A volunteer effort that grew into awareness work and shared responsibility for ghat cleanliness.
              </p>
              <Link
                className="mt-5 inline-flex min-h-11 items-center font-bold text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                href="/projects/environment/narmada-swacchata"
              >
                Explore initiative <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </article>
            <article className="rounded-2xl border-2 border-primary bg-pale-blue p-6 text-foreground ring-4 ring-light-blue/40">
              <p className="text-sm font-semibold text-dark-blue">Livelihood · Bijauri</p>
              <h3 className="mt-2 text-xl font-bold text-navy">Maikal Organic Mushroom</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A production and training centre described in the source document.
              </p>
              <Link
                className="mt-5 inline-flex min-h-11 items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                href="/projects/livelihood/mushroom-farming"
              >
                Explore initiative <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </article>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {programCategories.map((category, index) => (
              <article
                key={category.slug}
                className={`rounded-2xl border border-border bg-pale-blue p-6 sm:p-8 ${index % 2 ? "sm:translate-y-6" : ""}`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-dark-blue">{category.kicker}</p>
                <h2 className="mt-3 text-2xl font-extrabold text-navy">{category.name}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{category.description}</p>
                <Link
                  href={`/projects/${category.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Explore {category.name} programs <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <Section background="subtle">
        <Container className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-dark-blue">Our approach</p>
            <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">Local participation, practical action</h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            The organization describes an approach rooted in community leadership and participation. Its documented work combines traditional knowledge with practical solutions and collaboration with communities, government institutions, and development partners.
          </p>
          <div className="md:col-span-2">
            <Link
              href="/about#areas-of-work"
              className="inline-flex min-h-11 items-center rounded-lg border border-primary bg-white px-5 py-3 font-semibold text-dark-blue hover:bg-ice-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              Learn about PRANYUS <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
