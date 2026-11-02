import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { verifiedImpactMetrics } from "../data/home-data";

export const ImpactSection: React.FC = () => {
  return (
    <Section spacing="default" background="subtle" id="impact">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Our Impact"
            title="Grassroots Change Measured by Real Lives Touched"
            description="All metrics are documented and verified from organizational field logs and annual activity disclosures across Health, Education, Environment, and Livelihood in Central India."
            className="mb-0"
          />
          <Link href="/impact" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Detailed Impact Reports
            </Button>
          </Link>
        </div>

        {/* 6 Verified Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedImpactMetrics.map((metric) => (
            <Card
              key={metric.id}
              padding="md"
              className="bg-surface border border-border shadow-xs hover:shadow-card-hover transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {metric.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Verified
                  </span>
                </div>

                {/* Metric Display */}
                <div className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight my-2">
                  {metric.metricNumber}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {metric.label}
                </h3>
                {metric.hindiLabel && (
                  <p className="text-xs font-hindi text-muted-foreground mt-0.5">
                    {metric.hindiLabel}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-border/60">
                <p className="text-xs text-muted-foreground leading-snug">
                  {metric.detail}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Verification Transparency Note */}
        <div className="mt-8 p-4 rounded-xl bg-surface border border-border text-center text-xs text-muted-foreground max-w-2xl mx-auto">
          <strong className="text-foreground">Commitment to Truth in Reporting:</strong> Impact metrics reflect audited organizational records compiled in <em>Website Main.pdf</em>. PRANYUS does not estimate or inflate beneficiary counts.
        </div>
      </Container>
    </Section>
  );
};
