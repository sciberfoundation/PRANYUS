import React from "react";
import Link from "next/link";
import { ArrowRight, Quote, Heart, BookOpen, Trees, FileCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { storiesOfChange } from "../data/home-data";

const categoryIcon: Record<string, React.ReactNode> = {
  Health: <Heart className="h-4 w-4 text-primary" />,
  Education: <BookOpen className="h-4 w-4 text-secondary" />,
  Environment: <Trees className="h-4 w-4 text-[#0E5247]" />,
  Livelihood: <FileCheck className="h-4 w-4 text-[#944600]" />,
};

export const StoriesSection: React.FC = () => {
  return (
    <Section spacing="default" background="default" id="stories">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Stories of Change"
            title="Voices of Transformation From Central India"
            description="Grassroots narratives documented directly from PRANYUS community engagements in Anuppur, Dindori, and Amarkantak."
            className="mb-0"
          />
          <Link href="/impact/stories" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Read More Stories
            </Button>
          </Link>
        </div>

        {/* Stories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {storiesOfChange.map((story) => (
            <Card
              key={story.id}
              padding="lg"
              className="bg-surface border border-border shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                <CardHeader className="mb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                      {categoryIcon[story.category]}
                      {story.category}
                    </span>
                    <Badge variant="outline" size="sm">
                      {story.location}
                    </Badge>
                  </div>
                  <CardTitle as="h3" className="text-xl">
                    {story.title}
                  </CardTitle>
                  <p className="text-xs font-bold text-foreground/80 mt-1">
                    {story.personName} &bull; <span className="text-muted-foreground font-normal">{story.roleOrContext}</span>
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {story.narrative}
                  </p>

                  {story.quote && (
                    <div className="flex items-start gap-3 p-3.5 rounded-lg bg-surface-subtle border border-border/80">
                      <Quote className="h-5 w-5 text-primary shrink-0 rotate-180 mt-0.5" />
                      <p className="text-xs italic text-foreground/90 leading-snug">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                  )}
                </CardContent>
              </div>

              <CardFooter className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono text-[11px]">{story.verifiedSource}</span>
                <span className="font-semibold text-primary group-hover:underline">Documented Case</span>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Sourced Case Study Banner mentioning Rajeshnandani Kritarth */}
        <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            <strong className="text-foreground">Documented Impact Repository:</strong> Includes dedicated case studies such as <em>Success Stories – Rajeshnandani Kritarth</em> (Source: Website Main.pdf, Page 31) and UN SDG Alignment analysis.
          </div>
          <Link href="/impact/stories" className="shrink-0">
            <span className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
              Explore Repository &rarr;
            </span>
          </Link>
        </div>
      </Container>
    </Section>
  );
};
