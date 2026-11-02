import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <Section spacing="generous" className="flex-1 flex items-center justify-center">
      <Container size="default" className="text-center">
        <SectionHeading
          align="center"
          eyebrow="Foundation Active"
          title="PRANYUS — Pranam Narmada Yuva Sangh"
          description="Phase 1 (Engineering Foundation), Phase 2 (Brand Identity & Design System), and Phase 3 (Global Header, Navigation & Footer) are active. The full editorial homepage will be implemented in Phase 4."
        />
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 w-full max-w-md mx-auto">
          <Link href="/design-system-preview" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<Sparkles className="h-4 w-4 shrink-0" />}
            >
              Design System Preview
            </Button>
          </Link>
          <Link href="/about" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight className="h-4 w-4 shrink-0" />}
            >
              Navigation Structure
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
