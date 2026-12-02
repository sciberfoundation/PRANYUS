import React from "react";
import Link from "next/link";
import { Handshake, Building2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { verifiedPartners } from "../data/home-data";

export const PartnersSection: React.FC = () => {
  return (
    <Section spacing="default" background="default" id="partners">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Partners &amp; Collaborators"
            title="Institutional Alliances for Grassroots Change"
            description="PRANYUS collaborates with central universities, governmental ministries, and community bodies to advance social work, forestry conservation, and tribal development."
            className="mb-0"
          />
          <Link href="/get-involved/partner" className="shrink-0">
            <Button
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Institutional &amp; CSR Collaboration
            </Button>
          </Link>
        </div>

        {/* Verified Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {verifiedPartners.map((partner, idx) => (
            <Card
              key={idx}
              padding="md"
              className="bg-pale-blue border border-border shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-lg bg-ice-blue w-fit border border-light-blue mb-3">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-navy leading-snug">
                  {partner.name}
                </h3>
                <span className="text-xs font-semibold text-dark-blue block mt-1">
                  {partner.type}
                </span>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  {partner.relationship}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border">
                <span className="text-[10px] font-mono text-muted-foreground">
                  Source: {partner.verifiedSource}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Partnership Intake Callout */}
        <div className="mt-8 p-6 rounded-2xl bg-ice-blue border border-light-blue flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-white text-primary border border-light-blue shrink-0">
              <Handshake className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy">
                Collaborate on Tribal Development &amp; Ecological Initiatives
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                We welcome CSR partnerships, academic field placements, and civil society alliances.
              </p>
            </div>
          </div>
          <Link href="/get-involved/partner" className="shrink-0">
            <Button variant="primary" size="md">
              Partner With PRANYUS
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
};
