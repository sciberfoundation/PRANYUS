import { Card } from "@/components/ui";
import type { ImpactMetric } from "../types/impact";

export function ImpactMetricCard({ metric }: { metric: ImpactMetric }) {
  return (
    <Card padding="md" className="flex h-full flex-col border border-border bg-white">
      <p className="text-sm font-semibold text-dark-blue">{metric.label}</p>
      <p className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{metric.value}</p>
      {metric.unit && <p className="mt-1 text-sm text-muted-foreground">{metric.unit}</p>}
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{metric.context}</p>
      <div className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
        <p>{metric.source}</p>
        <p className="mt-1">{metric.reportingPeriod ?? "Reporting period not stated in source."}</p>
      </div>
    </Card>
  );
}
