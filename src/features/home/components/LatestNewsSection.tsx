import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export const LatestNewsSection: React.FC = () => {
  return (
    <Section spacing="default" background="subtle" id="latest-news">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Events"
            title="Community events"
            description="Explore the event categories listed in PRANYUS’s project materials."
            className="mb-0"
          />
          <Link href="/events" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore Events
            </Button>
          </Link>
        </div>

        <p className="rounded-xl border border-border bg-surface p-6 text-muted-foreground">
          Specific event records have not been published yet. The Events page lists the categories currently named in the source material.
        </p>
      </Container>
    </Section>
  );
};
