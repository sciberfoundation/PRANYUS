import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { heroData } from "../data/home-data";
import { heroCovers } from "../data/hero-covers";
import { HeroCoverCarousel } from "./HeroCoverCarousel";

export const HeroSection: React.FC = () => {
  return (
    <HeroCoverCarousel slides={heroCovers}>
      <Container size="default" className="relative z-10 text-center px-4 sm:px-6 pb-8 sm:pb-4">
        {/* Emblem & Founding Tagline */}
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/10 border border-light-blue/30 backdrop-blur-md mb-6 sm:mb-8 max-w-full">
          <div className="relative h-5 w-5 sm:h-6 sm:w-6 rounded-full overflow-hidden shrink-0 border border-light-blue/60 bg-white">
            <Image
              src="/images/logo/pranyus-logo.jpg"
              alt="PRANYUS Emblem"
              fill
              sizes="24px"
              className="object-contain"
            />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-white/95 truncate">
            <span className="hidden sm:inline">Grassroots Action in Central India &bull; </span>Est. 2014 &bull; Amarkantak
          </span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto break-words">
          {heroData.title}
        </h1>

        {/* Hindi Subtitle */}
        <p className="mt-2.5 sm:mt-3 text-lg sm:text-2xl font-bold text-light-blue font-hindi">
          {heroData.hindiTitle}
        </p>

        {/* Supporting Narrative */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-lg lg:text-xl text-ice-blue/90 leading-relaxed max-w-2xl mx-auto">
          {heroData.description}
        </p>

        {/* CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto w-full">
          <Link href={heroData.primaryCta.href} className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight className="h-4 w-4 shrink-0" />}
              className="font-bold border border-light-blue/50 shadow-lg hover:shadow-xl text-sm sm:text-base py-3 sm:py-3.5"
            >
              {heroData.primaryCta.label}
            </Button>
          </Link>
          <Link href={heroData.secondaryCta.href} className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              leftIcon={<Heart className="h-4 w-4 shrink-0 fill-current" />}
              className="border-light-blue/70 text-white hover:bg-white/10 active:bg-white/20 font-semibold text-sm sm:text-base py-3 sm:py-3.5"
            >
              {heroData.secondaryCta.label}
            </Button>
          </Link>
        </div>

        {/* Four Pillars Quick Bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-light-blue">01. Health</span>
            <p className="text-[11px] sm:text-xs text-ice-blue/85">Nirog Naari &amp; Blood Care</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-light-blue">02. Education</span>
            <p className="text-[11px] sm:text-xs text-ice-blue/85">Vivekananda Coaching</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-light-blue">03. Environment</span>
            <p className="text-[11px] sm:text-xs text-ice-blue/85">Narmada Swachhata</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-light-blue">04. Livelihood</span>
            <p className="text-[11px] sm:text-xs text-ice-blue/85">Mushroom &amp; Gond Art</p>
          </div>
        </div>
      </Container>
    </HeroCoverCarousel>
  );
};
