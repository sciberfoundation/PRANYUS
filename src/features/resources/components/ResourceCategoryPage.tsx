import Image from "next/image";
import { Container, Section } from "@/components/ui";
import { siteContactConfig } from "@/components/navigation/navigation-config";
import type { ResourceCategory } from "../types/resource";
import { mediaKitAssets } from "../data/media-kit";
import { ResourceEmptyState } from "./ResourceEmptyState";
import { ResourceHero } from "./ResourceHero";

export function ResourceCategoryPage({ category }: { category: ResourceCategory }) {
  const channel = siteContactConfig.socialLinks.find((link) => link.platform === "YouTube" && link.isVerified);
  return <><ResourceHero title={category.title} intro={category.description} category={category} /><main><Section><Container>
    {category.slug === "media-kit" ? <><h2 className="mb-6 text-2xl font-bold text-navy">Official brand asset</h2><article className="grid overflow-hidden rounded-2xl border border-border bg-pale-blue md:grid-cols-[240px_1fr]"><div className="relative min-h-60 bg-white border-b md:border-b-0 md:border-r border-border"><Image src={mediaKitAssets[0].href!} alt={mediaKitAssets[0].coverImage!.alt} fill sizes="240px" className="object-contain p-6" /></div><div className="p-6 sm:p-8"><p className="text-sm font-semibold text-dark-blue">JPEG · 370 × 370 · 25 KB</p><h2 className="mt-2 text-xl font-bold text-navy">Official PRANYUS Emblem</h2><p className="mt-3 text-muted-foreground">The emblem file already used across this website.</p><a href={mediaKitAssets[0].href} download className="mt-5 inline-flex min-h-11 items-center rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Download emblem</a></div></article><p className="mt-6 text-sm text-muted-foreground">Other media kit materials are not available in the project assets.</p></>
    : <div className="mx-auto max-w-4xl"><ResourceEmptyState title="No published items in this category" message={category.emptyMessage} />{category.slug === "video-gallery" && channel && <p className="mt-5">Visit the <a className="font-semibold text-dark-blue underline" href={channel.href} target="_blank" rel="noreferrer">official PRANYUS YouTube channel</a> for its current videos.</p>}</div>}
  </Container></Section></main></>;
}
