import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Calendar } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { whoWeAreData } from "../data/home-data";

export const WhoWeAreSection: React.FC = () => {
  return (
    <Section spacing="default" background="default" id="who-we-are">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mission Narrative & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow={whoWeAreData.eyebrow}
              title={whoWeAreData.title}
              description={whoWeAreData.hindiTitle}
              className="mb-6"
            />

            {/* Foundational Quote Banner */}
            <div className="border-l-4 border-primary pl-4 py-2 bg-primary/5 rounded-r-lg">
              <p className="text-base font-semibold text-primary italic">
                &ldquo;{whoWeAreData.quote}&rdquo;
              </p>
              <span className="text-xs text-muted-foreground mt-1 block">
                Inspired by the humanistic philosophy of Swami Vivekananda
              </span>
            </div>

            {/* Narrative Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {whoWeAreData.paragraphs.map((p, index) => (
                <p key={index}>{p}</p>
              ))}
            </div>

            {/* Key Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {whoWeAreData.keyHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-surface border border-border"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-foreground">{highlight.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                      {highlight.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <Link href={whoWeAreData.cta.href}>
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  {whoWeAreData.cta.label}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Emblem & Organization Identity Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <Card
              padding="lg"
              className="w-full max-w-md bg-surface border border-border shadow-md flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary via-accent to-secondary" />

              <div className="relative h-44 w-44 rounded-full overflow-hidden border-4 border-accent-turquoise/40 shadow-sm my-4">
                <Image
                  src="/images/logo/pranyus-logo.jpg"
                  alt="Official Emblem of PRANYUS"
                  fill
                  sizes="176px"
                  className="object-contain"
                  priority
                />
              </div>

              <h3 className="text-xl font-bold text-foreground">
                Pranam Narmada Yuva Sangh
              </h3>
              <p className="text-xs font-semibold text-primary font-hindi mt-1">
                प्रणाम नर्मदा सेवा सर्वदा
              </p>

              <div className="w-full border-t border-border my-5 pt-4 grid grid-cols-2 gap-3 text-left">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary shrink-0" />
                  <div>
                    <span className="block font-semibold text-foreground">Founded</span>
                    <span>6 Feb 2014</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-4 w-4 text-secondary shrink-0" />
                  <div>
                    <span className="block font-semibold text-foreground">Headquarters</span>
                    <span>Amarkantak, MP</span>
                  </div>
                </div>
              </div>

              <div className="w-full bg-surface-subtle p-3 rounded-lg text-xs text-muted-foreground text-center">
                Registered non-profit dedicated to sustainable rural &amp; tribal welfare.
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
};

