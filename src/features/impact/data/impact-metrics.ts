import type { ImpactMetric } from "../types/impact";

// Values transcribed from Website Main.pdf. The PDF does not identify a reporting end date.
export const impactMetrics: ImpactMetric[] = [
  { id: "pads-distributed", label: "Sanitary pads distributed", value: "24,750+", unit: "pads", source: "Website Main.pdf, p. 11", program: "health", verificationStatus: "verified", context: "Mission Nirog Naari source snapshot; the reporting period is not stated." },
  { id: "women-girls-reached", label: "Women and girls reached", value: "10,235+", unit: "people", source: "Website Main.pdf, p. 11", program: "health", verificationStatus: "verified", context: "Mission Nirog Naari source snapshot; this figure is not combined with other reach counts." },
  { id: "snake-rescues", label: "Snake rescues conducted", value: "4,700", unit: "rescues", reportingPeriod: "From 2017; end date not stated", source: "Website Main.pdf, p. 13", program: "health", verificationStatus: "verified", context: "Reported in the snakebite initiative impact snapshot." },
  { id: "lives-rescued", label: "Lives rescued", value: "45", unit: "people", reportingPeriod: "From 2017; end date not stated", source: "Website Main.pdf, p. 13", program: "health", verificationStatus: "verified", context: "Reported alongside the snakebite prevention and response measures." },
  { id: "blood-units", label: "Blood collected", value: "1,423", unit: "units", source: "Website Main.pdf, p. 15", program: "health", verificationStatus: "verified", context: "The source also reports 641 voluntary donors, 426 first-time donors, and 213 frequent donors. The separate patient-support figures conflict and are omitted." },
  { id: "education-beneficiaries", label: "Total beneficiaries", value: "4,986", unit: "beneficiaries", source: "Website Main.pdf, pp. 17–18", program: "education", verificationStatus: "verified", context: "Aggregate Share Education Program result; not attributable to coaching, counselling, or another single initiative." },
];

export function getPublishedImpactMetrics() {
  return impactMetrics.filter((metric) => metric.verificationStatus === "verified");
}
