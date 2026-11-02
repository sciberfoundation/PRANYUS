import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  Trees,
  Sprout,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { programsData } from "../data/home-data";

const pillarIcons: Record<string, React.ReactNode> = {
  health: <Activity className="h-6 w-6 text-primary" />,
  education: <BookOpen className="h-6 w-6 text-secondary" />,
  environment: <Trees className="h-6 w-6 text-[#0E5247]" />,
  livelihood: <Sprout className="h-6 w-6 text-[#944600]" />,
};

export const ProgramsSection: React.FC = () => {
  return (
    <Section spacing="default" background="subtle" id="programs">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Our Work"
            title="Four Pillars of Sustainable Grassroots Action"
            description="Focused community programs addressing education access, preventive healthcare, ecological conservation, and dignified self-reliance in Central India."
            className="mb-0"
          />
          <Link href="/programs" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore All Programs
            </Button>
          </Link>
        </div>

        {/* 4 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {programsData.map((prog) => (
            <Card
              key={prog.id}
              interactive
              padding="none"
              className="flex flex-col justify-between bg-surface border border-border shadow-xs hover:shadow-card-hover group"
            >
              {/* Optional Authentic Infographic Preview if available */}
              {prog.infographicPath ? (
                <div className="relative h-44 w-full bg-surface-subtle overflow-hidden border-b border-border">
                  <Image
                    src={prog.infographicPath}
                    alt={`${prog.title} documented infographic`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant={prog.accentColor}>{prog.pillar}</Badge>
                  </div>
                </div>
              ) : (
                <div className="p-6 pb-0 flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-surface-subtle border border-border/80">
                    {pillarIcons[prog.id]}
                  </div>
                  <Badge variant={prog.accentColor}>{prog.pillar}</Badge>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <CardHeader className="mb-2">
                    <CardTitle as="h3" className="text-xl group-hover:text-primary transition-colors">
                      {prog.title}
                    </CardTitle>
                    <p className="text-xs font-semibold text-primary font-hindi">
                      {prog.hindiTitle}
                    </p>
                    <CardDescription className="text-xs font-medium text-foreground/80 mt-1">
                      {prog.tagline}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3 pt-2">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {prog.description}
                    </p>

                    {/* Key Initiatives List */}
                    <div className="space-y-1.5 pt-2 border-t border-border/60">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                        Initiatives
                      </span>
                      {prog.keyInitiatives.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-foreground/90">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="leading-tight">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>

                {/* Card Footer with CTA & Metric Highlight */}
                <div className="pt-4 mt-4 border-t border-border">
                  {prog.statsHighlight && (
                    <p className="text-[11px] font-semibold text-primary mb-3">
                      &bull; {prog.statsHighlight}
                    </p>
                  )}
                  <Link href={prog.cta.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      fullWidth
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      className="justify-between group-hover:bg-primary group-hover:text-white transition-all text-xs font-semibold"
                    >
                      <span>{prog.cta.label}</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};
