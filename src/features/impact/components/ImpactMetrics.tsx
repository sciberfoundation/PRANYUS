import { Container, Section, SectionHeading } from "@/components/ui";
import { getPublishedImpactMetrics } from "../data/impact-metrics";
import type { ImpactMetric } from "../types/impact";
import { ImpactMetricCard } from "./ImpactMetricCard";

export function ImpactMetrics({ metrics = getPublishedImpactMetrics() }: { metrics?: ImpactMetric[] }) {
  const available = metrics.filter((metric) => metric.verificationStatus === "verified");
  if (!available.length) return null;
  return (
    <Section id="impact-at-a-glance" background="subtle">
      <Container>
        <SectionHeading eyebrow="Impact at a glance" title="Figures from the source document" description="These program-specific figures are transcribed from Website Main.pdf. The source does not state reporting end dates, and separate reach counts have not been combined." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{available.map((metric) => <ImpactMetricCard key={metric.id} metric={metric} />)}</div>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">These are historical source snapshots, not a live dashboard or a claim of current totals. Verify dates and underlying organizational records before presenting them as current.</p>
      </Container>
    </Section>
  );
}
