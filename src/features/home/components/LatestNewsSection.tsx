import React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { verifiedNewsAndUpdates } from "../data/home-data";

export const LatestNewsSection: React.FC = () => {
  return (
    <Section spacing="default" background="subtle" id="latest-news">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="News &amp; Events"
            title="Latest Initiatives &amp; Community Milestones"
            description="Key annual events, seasonal awareness campaigns, and ongoing institutional developments conducted by PRANYUS across Central India."
            className="mb-0"
          />
          <Link href="/events" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View All Updates
            </Button>
          </Link>
        </div>

        {/* News & Updates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {verifiedNewsAndUpdates.map((item) => (
            <Card
              key={item.id}
              interactive
              padding="lg"
              className="bg-surface border border-border shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                <CardHeader className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="primary" size="sm">
                      {item.category}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <CardTitle as="h3" className="text-lg leading-snug">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-xs sm:text-sm leading-relaxed">
                    {item.summary}
                  </CardDescription>
                </CardContent>
              </div>

              <CardFooter className="mt-4 pt-3 border-t border-border/60">
                <Link
                  href={item.link}
                  className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Event Details</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};
