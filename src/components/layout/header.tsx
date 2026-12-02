import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { donateNavItem, siteContactConfig } from "@/components/navigation/navigation-config";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-white/95 backdrop-blur-md transition-shadow duration-200 shadow-subtle">
      <Container size="wide" className="flex h-18 sm:h-20 items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Name (Official emblem preserved untouched) */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 sm:gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg py-1 px-1 -ml-1 min-w-0"
          aria-label="PRANYUS Homepage"
        >
          <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-light-blue bg-white shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/images/logo/pranyus-logo.jpg"
              alt="Official Logo of Pranam Narmada Yuva Sangh"
              fill
              sizes="(max-width: 640px) 40px, 48px"
              priority
              className="object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-navy group-hover:text-dark-blue transition-colors leading-tight">
              PRANYUS
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-dark-blue font-hindi leading-snug truncate max-w-[140px] sm:max-w-none">
              {siteContactConfig.hindiName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <DesktopNavigation />

        {/* Right Actions: Primary Blue Donate CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link href={donateNavItem.href} className="hidden sm:inline-flex">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Heart className="h-4 w-4 fill-current" />}
              className="font-bold shadow-xs hover:shadow-sm"
            >
              Donate Now
            </Button>
          </Link>

          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
};
