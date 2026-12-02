import React from "react";
import Link from "next/link";
import { Users, Flame, Heart, BookOpen, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { youngChangemakers } from "../data/home-data";

const changemakerIcons = [
  <Heart key="heart" className="h-5 w-5 text-primary" />,
  <Flame key="flame" className="h-5 w-5 text-dark-blue" />,
  <BookOpen key="book" className="h-5 w-5 text-navy" />,
];

export const YoungChangemakersSection: React.FC = () => {
  return (
    <Section spacing="default" background="subtle" id="young-changemakers">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Youth in Action"
            title="Young Changemakers Driving Grassroots Mobilization"
            description="Established as a student initiative at Indira Gandhi National Tribal University in 2014, PRANYUS places local youth and university scholars at the heart of community leadership."
            className="mb-0"
          />
          <Link href="/get-involved/volunteer" className="shrink-0">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Join As a Young Volunteer
            </Button>
          </Link>
        </div>

        {/* 3 Core Youth Wings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {youngChangemakers.map((initiative, idx) => (
            <Card
              key={idx}
              padding="lg"
              className="bg-white border border-border shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-ice-blue border border-light-blue">
                    {changemakerIcons[idx] || <Users className="h-5 w-5 text-primary" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      {initiative.title}
                    </h3>
                    <p className="text-xs font-hindi text-dark-blue font-semibold">
                      {initiative.hindiTitle}
                    </p>
                  </div>
                </div>

                <div className="mb-3">
                  <span className="text-xs font-bold text-dark-blue uppercase tracking-wider block">
                    {initiative.role}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {initiative.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border bg-pale-blue -mx-6 -mb-6 p-4 rounded-b-xl">
                <span className="text-[11px] font-bold text-navy block mb-0.5">
                  Verified Outcome:
                </span>
                <p className="text-xs text-dark-blue font-medium leading-snug">
                  {initiative.impactNote}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};
