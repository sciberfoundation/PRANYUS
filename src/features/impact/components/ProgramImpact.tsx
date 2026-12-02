import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { impactMetrics } from "../data/impact-metrics";
import { programImpact } from "../data/program-impact";

export function ProgramImpact() {
  return (
    <Section id="program-impact">
      <Container>
        <SectionHeading eyebrow="Across our programmes" title="Program-wise impact" description="A summary of documented activities and outcomes across PRANYUS’s four programme areas. Activity descriptions are kept separate from measured outcomes." />
        <div className="grid gap-5 lg:grid-cols-2">
          {programImpact.filter((area) => area.status === "published").map((area) => {
            const metrics = impactMetrics.filter((metric) => area.metricIds.includes(metric.id) && metric.verificationStatus === "verified");
            return <article key={area.category} className="rounded-2xl border border-border bg-pale-blue p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-dark-blue">{area.category}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-navy">{area.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{area.introduction}</p>
              {metrics.length > 0 && <ul className="mt-5 grid gap-3 sm:grid-cols-2">{metrics.map((metric) => <li key={metric.id} className="rounded-xl bg-white border border-border p-4"><strong className="block text-2xl text-navy">{metric.value}</strong><span className="mt-1 block text-sm text-muted-foreground">{metric.label}</span><span className="mt-2 block text-xs text-muted-foreground">{metric.source}</span></li>)}</ul>}
              <div className="mt-5"><h4 className="font-bold text-navy">Documented outcomes and limits</h4><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{area.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div>
              <p className="mt-4 text-xs text-muted-foreground">Source: {area.source}</p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">{area.programSlugs.map((slug) => <Link key={slug} href={`/projects/${area.category}/${slug}`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{programLabel(slug)} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></Link>)}</div>
              <Link href={`/projects/${area.category}`} className="mt-2 inline-flex min-h-11 items-center font-bold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Explore {area.title} programmes <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4" /></Link>
            </article>;
          })}
        </div>
      </Container>
    </Section>
  );
}

function programLabel(slug: string) {
  const labels: Record<string, string> = {
    "nirog-nari": "Nirog Naari", "sickle-cell-awareness": "Sickle Cell Awareness", "snake-bite-awareness": "Snakebite Awareness", "blood-donation": "Blood Donation",
    "swami-vivekanand-coaching": "Coaching", "career-counselling": "Career Counselling", mentorship: "Mentorship",
    "narmada-swacchata": "Narmada Swachhata", plantation: "Plantation", "forest-fire-awareness": "Forest Fire Awareness", "narmada-samvaad": "Narmada Samvaad",
    "sustainable-agriculture": "Sustainable Agriculture", "mushroom-farming": "Mushroom Farming", vermicompost: "Vermicompost", "tribal-art-promotion": "Tribal Art Promotion",
  };
  return labels[slug] ?? slug;
}
