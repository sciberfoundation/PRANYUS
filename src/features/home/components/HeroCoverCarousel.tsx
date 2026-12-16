"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroCoverSlide } from "../data/hero-covers";

interface HeroCoverCarouselProps {
  slides: HeroCoverSlide[];
  children: React.ReactNode;
}

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

export function HeroCoverCarousel({ slides, children }: HeroCoverCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<Set<number>>(() => new Set([0]));
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const touchStartX = useRef<number | null>(null);

  const markLoaded = useCallback((idx: number) => {
    setLoadedIndices((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      const normalized = (idx + slides.length) % slides.length;
      markLoaded(normalized);
      setActiveIndex(normalized);
    },
    [slides.length, markLoaded]
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % slides.length;
        markLoaded(next);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, slides.length, markLoaded]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="PRANYUS community highlights"
      className="relative w-full overflow-hidden bg-[#173D5C] text-white min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] flex items-center py-16 sm:py-24 lg:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 40) {
          if (delta > 0) goPrev();
          else goNext();
        }
      }}
    >
      {/* Background Cover Slides (only index 0 eager on initial load; subsequent slides load on demand) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const shouldRenderImg = index === 0 || loadedIndices.has(index);
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 h-full w-full transition-opacity duration-700 motion-reduce:transition-none ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {shouldRenderImg && (
                <img
                  src={index === 0 ? slide.lgSrc : slide.mdSrc}
                  srcSet={`${slide.smSrc} 640w, ${slide.mdSrc} 1280w, ${slide.lgSrc} ${slide.width}w`}
                  sizes="100vw"
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding={index === 0 ? "sync" : "async"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  style={{
                    backgroundImage: `url("${slide.blurDataURL}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className={`h-full w-full object-cover ${slide.objectPosition}`}
                />
              )}
            </div>
          );
        })}

        {/* Deep Navy Overlay for WCAG AAA Text Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#173D5C]/80 via-[#173D5C]/65 to-[#173D5C]/90"
        />
      </div>

      {/* Main Hero Content Overlay */}
      {children}

      {/* Previous / Next Controls (Desktop & Tablet) */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous cover photograph"
            className="hidden sm:flex absolute left-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#173D5C]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#173D5C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next cover photograph"
            className="hidden sm:flex absolute right-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#173D5C]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#173D5C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Bottom Pagination Dots & Pause Toggle */}
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-[#173D5C]/75 px-3 py-1.5 backdrop-blur-xs">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose cover slide">
              {slides.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show cover photo ${idx + 1} of ${slides.length}`}
                    onClick={() => goTo(idx)}
                    className="flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-all motion-reduce:transition-none ${
                        selected ? "w-5 bg-white" : "w-2 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume cover slideshow" : "Pause cover slideshow"}
              className="ml-1 flex h-6 w-6 items-center justify-center rounded-full text-white/90 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {isPaused || prefersReducedMotion ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
