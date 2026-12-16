"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProgramGalleryPhoto } from "../types/program";

interface ProgramVisualGalleryProps {
  photos: ProgramGalleryPhoto[];
  programTitle: string;
}

export function ProgramVisualGallery({ photos, programTitle }: ProgramVisualGalleryProps) {
  const featuredPhotos = photos.filter((p) => p.featured);
  const carouselPhotos = featuredPhotos.length > 0 ? featuredPhotos : photos.slice(0, Math.min(5, photos.length));

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = Array.from(
    photos.reduce((map, photo) => {
      if (photo.category && photo.categoryLabel && !map.has(photo.category)) {
        map.set(photo.category, photo.categoryLabel);
      }
      return map;
    }, new Map<string, string>())
  ).map(([slug, label]) => ({
    slug,
    label,
    count: photos.filter((p) => p.category === slug).length,
  }));

  const visiblePhotos =
    selectedCategory === "all" ? photos : photos.filter((p) => p.category === selectedCategory);

  const carouselTouchStartX = useRef<number | null>(null);
  const lightboxTouchStartX = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const goCarouselPrev = useCallback(() => {
    setCarouselIndex((prev) => (prev === 0 ? carouselPhotos.length - 1 : prev - 1));
  }, [carouselPhotos.length]);

  const goCarouselNext = useCallback(() => {
    setCarouselIndex((prev) => (prev === carouselPhotos.length - 1 ? 0 : prev + 1));
  }, [carouselPhotos.length]);

  const openLightbox = useCallback((photoId: string, trigger?: HTMLElement | null) => {
    const idx = visiblePhotos.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
      setLightboxIndex(idx);
      return;
    }
    const fallbackIdx = photos.findIndex((p) => p.id === photoId);
    if (fallbackIdx === -1) return;
    setSelectedCategory("all");
    lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setLightboxIndex(fallbackIdx);
  }, [visiblePhotos, photos]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const goLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : prev === 0 ? visiblePhotos.length - 1 : prev - 1));
  }, [visiblePhotos.length]);

  const goLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : prev === visiblePhotos.length - 1 ? 0 : prev + 1));
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goLightboxPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goLightboxNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goLightboxPrev, goLightboxNext]);

  if (!photos.length) return null;

  const activeCarouselPhoto = carouselPhotos[carouselIndex] ?? carouselPhotos[0];
  const activeLightboxPhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="space-y-12">
      {/* B. Featured Image Carousel */}
      {carouselPhotos.length > 1 && (
        <section aria-label={`${programTitle} featured photo carousel`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">Field Highlights</p>
              <h2 className="mt-1 text-2xl font-bold text-navy">Moments from Our Camps &amp; Drives</h2>
            </div>
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              Slide {carouselIndex + 1} of {carouselPhotos.length}
            </p>
          </div>

          <div
            className="relative mt-5 overflow-hidden rounded-2xl border border-border bg-navy/5"
            role="region"
            aria-roledescription="carousel"
            aria-label={`${programTitle} highlights`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                goCarouselPrev();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                goCarouselNext();
              }
            }}
            onTouchStart={(e) => {
              carouselTouchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (carouselTouchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? carouselTouchStartX.current;
              const delta = endX - carouselTouchStartX.current;
              carouselTouchStartX.current = null;
              if (Math.abs(delta) > 40) {
                if (delta > 0) goCarouselPrev();
                else goCarouselNext();
              }
            }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-pale-blue sm:aspect-[16/9]">
              <button
                type="button"
                onClick={(e) => openLightbox(activeCarouselPhoto.id, e.currentTarget)}
                className="group relative block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                aria-label={`View full photograph: ${activeCarouselPhoto.alt}`}
              >
                <img
                  key={activeCarouselPhoto.id}
                  src={activeCarouselPhoto.mediumSrc}
                  srcSet={`${activeCarouselPhoto.thumbSrc} 480w, ${activeCarouselPhoto.mediumSrc} 800w, ${activeCarouselPhoto.fullSrc} ${activeCarouselPhoto.width}w`}
                  sizes="(max-width: 768px) 100vw, 896px"
                  alt={activeCarouselPhoto.alt}
                  width={activeCarouselPhoto.width}
                  height={activeCarouselPhoto.height}
                  loading="lazy"
                  decoding="async"
                  style={
                    activeCarouselPhoto.blurDataURL
                      ? {
                          backgroundImage: `url("${activeCarouselPhoto.blurDataURL}")`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : undefined
                  }
                  className="h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100 motion-reduce:transition-none">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Enlarge
                </span>
              </button>
            </div>

            {/* Previous / Next Controls */}
            <button
              type="button"
              onClick={goCarouselPrev}
              aria-label="Previous featured photograph"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/80 text-white shadow-sm transition-colors hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goCarouselNext}
              aria-label="Next featured photograph"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/80 text-white shadow-sm transition-colors hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption + Pagination Indicators */}
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-h-5 text-sm text-muted-foreground">
              {activeCarouselPhoto.caption ?? activeCarouselPhoto.alt}
            </p>
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured slide">
              {carouselPhotos.map((photo, index) => {
                const selected = index === carouselIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show slide ${index + 1}: ${photo.caption ?? photo.alt}`}
                    onClick={() => setCarouselIndex(index)}
                    className={`flex h-8 min-w-8 items-center justify-center rounded-full px-1 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none ${
                      selected ? "bg-ice-blue" : "hover:bg-pale-blue"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2.5 rounded-full transition-all motion-reduce:transition-none ${
                        selected ? "w-6 bg-primary" : "w-2.5 bg-border-strong"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* C. Complete Photo Gallery (Masonry preserving natural aspect ratios) */}
      <section aria-label={`${programTitle} complete photo gallery`}>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-dark-blue">Photo Archive</p>
          <h2 className="mt-1 text-2xl font-bold text-navy">Complete Photo Gallery</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Select any photograph to open the full-resolution viewer. Use arrow keys or swipe to browse.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`min-h-10 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none ${
                selectedCategory === "all"
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-pale-blue text-dark-blue hover:border-primary hover:bg-ice-blue"
              }`}
            >
              All ({photos.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-pale-blue text-dark-blue hover:border-primary hover:bg-ice-blue"
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-5 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((photo) => (
            <figure
              key={photo.id}
              className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border bg-white shadow-xs transition-shadow hover:shadow-md motion-reduce:transition-none"
            >
              <button
                type="button"
                onClick={(e) => openLightbox(photo.id, e.currentTarget)}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-pale-blue text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                aria-label={`Open full-size photograph: ${photo.alt}`}
              >
                <img
                  src={photo.thumbSrc}
                  srcSet={`${photo.thumbSrc} 480w, ${photo.mediumSrc} 800w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  style={{
                    aspectRatio: `${photo.width} / ${photo.height}`,
                    ...(photo.blurDataURL
                      ? {
                          backgroundImage: `url("${photo.blurDataURL}")`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : {}),
                  }}
                  className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                >
                  <Expand className="h-3 w-3" />
                  View
                </span>
              </button>
              {photo.caption && (
                <figcaption className="border-t border-border bg-pale-blue/60 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* Lightbox Modal (loads fullSrc only when opened) */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${programTitle} photograph viewer, ${lightboxIndex + 1} of ${visiblePhotos.length}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy/95 p-3 text-white backdrop-blur-xs sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={(e) => {
            lightboxTouchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (lightboxTouchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? lightboxTouchStartX.current;
            const delta = endX - lightboxTouchStartX.current;
            lightboxTouchStartX.current = null;
            if (Math.abs(delta) > 40) {
              if (delta > 0) goLightboxPrev();
              else goLightboxNext();
            }
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-ice-blue" aria-live="polite">
              Photo {lightboxIndex + 1} of {visiblePhotos.length}
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close photograph viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div className="relative my-3 flex min-h-0 flex-1 items-center justify-center">
            <button
              type="button"
              onClick={goLightboxPrev}
              aria-label="Previous photograph"
              className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy/80 text-white transition-colors hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-3 motion-reduce:transition-none"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <img
              key={activeLightboxPhoto.id}
              src={activeLightboxPhoto.fullSrc}
              alt={activeLightboxPhoto.alt}
              width={activeLightboxPhoto.width}
              height={activeLightboxPhoto.height}
              decoding="async"
              style={
                activeLightboxPhoto.blurDataURL
                  ? {
                      backgroundImage: `url("${activeLightboxPhoto.blurDataURL}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : undefined
              }
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={goLightboxNext}
              aria-label="Next photograph"
              className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy/80 text-white transition-colors hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3 motion-reduce:transition-none"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm leading-relaxed text-ice-blue">
              {activeLightboxPhoto.caption ?? activeLightboxPhoto.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
