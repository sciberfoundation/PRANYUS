import Image from "next/image";
import { ArrowDownToLine, ExternalLink } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { siteContactConfig } from "@/components/navigation/navigation-config";
import { mediaKitAssets } from "../data/media-kit";
import { ResourceCategoryGrid } from "./ResourceCategoryGrid";
import { ResourceEmptyState } from "./ResourceEmptyState";
import { ResourceHero } from "./ResourceHero";

export function ResourcesLandingPage() {
  const emblem = mediaKitAssets[0];
  const youtube = siteContactConfig.socialLinks.find((link) => link.platform === "YouTube" && link.isVerified);
  return <><ResourceHero title="Resources & Publications" intro="Explore PRANYUS publications, organizational updates, reports, and approved media. This library lists verified material currently available from the organization." />
    <main>
      <Section><Container><SectionHeading eyebrow="Browse the library" title="Resource categories" description="Choose a category to browse available materials and see what is still being prepared for publication." /><ResourceCategoryGrid /></Container></Section>
      <Section background="subtle"><Container><SectionHeading eyebrow="Available now" title="Featured resource" description="Only files that exist in the project and have a verified organizational purpose are featured." />
        <article className="grid overflow-hidden rounded-2xl border border-border bg-white md:grid-cols-[220px_1fr]">
          <div className="relative min-h-52 bg-white border-b md:border-b-0 md:border-r border-border"><Image src={emblem.href!} alt={emblem.coverImage!.alt} fill sizes="(max-width: 768px) 100vw, 220px" className="object-contain p-5" /></div>
          <div className="p-6 sm:p-8"><p className="text-sm font-semibold text-dark-blue">Media Kit · JPEG · 370 × 370 · 25 KB</p><h3 className="mt-2 text-2xl font-bold text-navy">{emblem.title}</h3><p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{emblem.summary} The original image file is available for download.</p><a href={emblem.href} download className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><ArrowDownToLine size={18} aria-hidden="true" />Download emblem</a></div>
        </article></Container></Section>
      <Section><Container><SectionHeading eyebrow="Latest updates" title="News & publications" description="We publish updates and documents here when verified, approved material is available." /><ResourceEmptyState title="No verified updates have been supplied" message="There are currently no approved news articles, blog posts, or reports in the project files." /></Container></Section>
      {youtube && <Section background="dark" spacing="compact"><Container className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold text-white">Watch PRANYUS on YouTube</h2><p className="mt-1 text-ice-blue/90">Visit the organization’s official channel for its current videos.</p></div><a href={youtube.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-light-blue/70 px-4 py-2 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><ExternalLink size={17} aria-hidden="true" className="text-sky" />Visit YouTube channel</a></Container></Section>}
    </main></>;
}
