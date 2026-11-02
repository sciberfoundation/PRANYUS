import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <Section spacing="generous" className="flex-1 flex items-center justify-center">
      <Container size="narrow" className="text-center">
        <SectionHeading
          align="center"
          eyebrow="404 — Route Notice"
          title="Page Under Planned Development"
          description="The destination you requested is part of our upcoming development phases or does not exist yet. Please use the navigation menu above or return home."
        />
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
          <Link href="/">
            <Button variant="primary" size="md" leftIcon={<Home className="h-4 w-4" />}>
              Return to Homepage
            </Button>
          </Link>
          <Link href="/design-system-preview">
            <Button variant="outline" size="md">
              View Design System Preview
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
