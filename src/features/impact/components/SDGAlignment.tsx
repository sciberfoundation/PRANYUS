import { Container, Section, SectionHeading } from "@/components/ui";
import { sdgAlignment } from "../data/sdg-alignment";
import { SDGCard } from "./SDGCard";

export function SDGAlignment({ compact = false }: { compact?: boolean }) {
  const mappings = compact ? sdgAlignment.slice(0, 4) : sdgAlignment.filter((item) => item.verificationStatus === "verified");
  return (
    <Section id="sdg-alignment" background={compact ? "default" : "subtle"}>
      <Container>
        <SectionHeading eyebrow="Shared global goals" title="How our work relates to the SDGs" description="These are thematic connections to documented activities, not UN endorsements, certifications, or measured progress against SDG indicators." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{mappings.map((goal) => <SDGCard key={goal.number} goal={goal} />)}</div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">The official SDG icon files were not included in the project assets. This page uses text and numbered goal labels, not recreated or approximated UN icons. <a href="https://sdgs.un.org/goals" target="_blank" rel="noreferrer" className="font-semibold text-dark-blue underline-offset-4 hover:underline">See the official UN SDG framework</a>.</p>
      </Container>
    </Section>
  );
}
