import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Award, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { institutionData } from "../data/home-data";

export const InstitutionsSection: React.FC = () => {
  return (
    <Section spacing="default" background="default" id="institutions">
      <Container size="wide">
        <SectionHeading
          eyebrow="Our Institutions"
          title="Swami Vivekanand Vidyarthi Bhavan"
          description={institutionData.hindiName}
          className="mb-8"
        />

        {/* Feature Banner Layout */}
        <div className="rounded-2xl border border-border bg-gradient-to-br from-surface via-surface to-surface-subtle p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="secondary">Flagship Institution</Badge>
                <span className="text-xs text-muted-foreground font-medium">
                  {institutionData.location}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Empowering Tribal Scholars Through Supportive Accommodation &amp; Character Building
              </h3>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {institutionData.description}
              </p>

              {/* Core Institutional Highlights */}
              <div className="space-y-2.5 pt-2">
                {institutionData.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link href={institutionData.cta.href}>
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    {institutionData.cta.label}
                  </Button>
                </Link>
                <Link href="#donate-now">
                  <Button
                    variant="accent"
                    size="md"
                    leftIcon={<HeartHandshake className="h-4 w-4" />}
                  >
                    Support Bhavan Expansion
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column: Facility Status & Student Achievement Spotlight */}
            <div className="lg:col-span-5 space-y-6">
              {/* Facility Construction Progress Card */}
              <Card padding="md" className="bg-surface border border-border shadow-xs">
                <div className="flex items-center gap-2 mb-3 text-secondary font-bold text-sm">
                  <Building2 className="h-4 w-4" />
                  <span>Facility Infrastructure Status</span>
                </div>

                <div className="space-y-4">
                  {institutionData.facilityPhases.map((phase, idx) => (
                    <div key={idx} className="border-l-2 border-primary/40 pl-3 py-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground">{phase.phase}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            phase.status === "Active"
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "bg-accent/15 text-[#944600] border border-accent/30"
                          }`}
                        >
                          {phase.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 leading-snug">
                        {phase.details}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Verified Student Achievement Spotlight */}
              <Card padding="md" className="bg-primary/5 border border-primary/20 shadow-xs">
                <div className="flex items-center gap-2 mb-2 text-primary font-bold text-xs uppercase tracking-wider">
                  <Award className="h-4 w-4" />
                  <span>Verified Student Achievement</span>
                </div>
                <h4 className="text-sm font-bold text-foreground">
                  {institutionData.achievementHighlight.studentName}
                </h4>
                <p className="text-xs font-semibold text-primary">
                  {institutionData.achievementHighlight.achievement}
                </p>
                <p className="text-xs text-muted-foreground mt-2 italic">
                  &ldquo;{institutionData.achievementHighlight.quote}&rdquo;
                </p>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
