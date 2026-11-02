import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Shield, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  footerSections,
  siteContactConfig,
} from "@/components/navigation/navigation-config";

export const Footer: React.FC = () => {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-border bg-surface text-foreground pt-16 pb-12 mt-auto">
      <Container size="wide">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-border">
          {/* Column 1: Organization Info & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              aria-label="PRANYUS Homepage"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent-turquoise/40 shadow-xs">
                <Image
                  src="/images/logo/pranyus-logo.jpg"
                  alt="Official Emblem of Pranam Narmada Yuva Sangh"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-foreground block">
                  PRANYUS
                </span>
                <span className="text-xs font-semibold text-primary font-hindi block">
                  {siteContactConfig.hindiName}
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Pranam Narmada Yuva Sangh (PRANYUS) is a grassroots non-profit organization established in 2014 in Amarkantak, Madhya Pradesh. We are dedicated to sustainable development, riverfront conservation, and community empowerment across rural and tribal regions.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span className="font-hindi text-sm">{siteContactConfig.hindiMotto}</span>
              <span>&bull;</span>
              <span>Est. {siteContactConfig.establishedYear}</span>
            </div>

            {/* Headquarters Location */}
            <div className="flex items-start gap-2 pt-2 text-xs text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
              <span>{siteContactConfig.headquarters}</span>
            </div>

            <nav aria-label="PRANYUS social media" className="pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Follow PRANYUS</h3>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {siteContactConfig.socialLinks.map((socialLink) => (
                  <li key={socialLink.platform}>
                    <a
                      href={socialLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLink.ariaLabel}
                      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {socialLink.platform}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Columns 2, 3, 4: Navigation Section Links */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                {section.title}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded py-0.5"
                    >
                      <span>{link.label}</span>
                      {link.isExternal && (
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright, Legal & Statutory */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} {siteContactConfig.organizationName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {siteContactConfig.legalLinks.map((legal) => (
              <Link
                key={legal.label}
                href={legal.href}
                className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                {legal.label}
              </Link>
            ))}
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              POSH ICC Compliant
            </span>
          </div>
        </div>

        <p className="pt-5 text-center text-xs text-muted-foreground">
          Developed and Maintained by{" "}
          <span className="font-semibold text-foreground">Sciber Foundation</span>
        </p>
      </Container>
    </footer>
  );
};
