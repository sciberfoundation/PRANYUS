import type { MediaAsset } from "../types/resource";

// Dimensions and file size were read from the existing JPEG asset.
export const mediaKitAssets: MediaAsset[] = [
  {
    id: "official-emblem",
    title: "Official PRANYUS Emblem",
    category: "media-kit",
    summary: "The official PRANYUS emblem already used across the website.",
    href: "/images/logo/pranyus-logo.jpg",
    coverImage: { src: "/images/logo/pranyus-logo.jpg", alt: "Official emblem of Pranam Narmada Yuva Sangh" },
    fileFormat: "JPEG",
    fileSizeBytes: 25_521,
    dimensions: { width: 370, height: 370 },
    status: "published",
    source: "Existing official website asset",
  },
];
