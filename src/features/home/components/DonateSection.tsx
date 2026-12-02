import React from "react";
import Link from "next/link";
import { Heart, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { donateSectionData } from "../data/home-data";

export const DonateSection: React.FC = () => {
  return (
    <Section
      spacing="generous"
      className="relative overflow-hidden bg-gradient-to-br from-[#173D5C] via-[#173D5C] to-[#24649D] text-white"
      id="donate-now"
    >
      {/* Decorative Blue Ambient Glows */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-72 sm:w-96 h-72 sm:h-96 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-72 sm:w-96 h-72 sm:h-96 bg-sky/20 rounded-full blur-3xl pointer-events-none" />

      <Container size="default" className="relative z-10 text-center px-4 sm:px-6">
        {/* Eyebrow & Headline */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-light-blue/30 text-xs font-bold uppercase tracking-wider text-white mb-6">
          <Heart className="h-3.5 w-3.5 fill-current text-light-blue" />
          {donateSectionData.eyebrow}
        </span>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-3xl mx-auto break-words">
          {donateSectionData.title}
        </h2>

        <p className="mt-2.5 sm:mt-3 text-base sm:text-xl font-bold text-light-blue font-hindi">
          {donateSectionData.hindiMessage}
        </p>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-ice-blue/90 leading-relaxed max-w-2xl mx-auto">
          {donateSectionData.description}
        </p>

        {/* Four documented areas of work */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left max-w-3xl mx-auto">
          {donateSectionData.givingPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-white/10 border border-light-blue/25 backdrop-blur-xs flex items-start gap-3"
            >
              <CheckCircle2 className="h-4 w-4 text-light-blue shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">{pillar.title}</h4>
                <p className="text-[11px] sm:text-xs text-ice-blue/85 mt-1 leading-snug">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto w-full">
          <Link href={donateSectionData.primaryCta.href} className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<Heart className="h-4 w-4 fill-current shrink-0" />}
              className="font-bold border border-light-blue/50 shadow-lg hover:shadow-xl text-sm sm:text-base sm:whitespace-nowrap"
            >
              {donateSectionData.primaryCta.label}
            </Button>
          </Link>
          <Link href={donateSectionData.secondaryCta.href} className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight className="h-4 w-4 shrink-0" />}
              className="border-light-blue/70 text-white hover:bg-white/10 active:bg-white/20 text-sm sm:text-base sm:whitespace-nowrap"
            >
              {donateSectionData.secondaryCta.label}
            </Button>
          </Link>
        </div>

        <p className="mx-auto mt-8 max-w-2xl border-t border-white/15 pt-5 text-xs leading-relaxed text-ice-blue/80">The areas above describe PRANYUS’s work; they are not earmarked giving options. No verified online payment details have been supplied.</p>
      </Container>
    </Section>
  );
};
