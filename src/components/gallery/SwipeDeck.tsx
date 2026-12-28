"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import type { GalleryPhoto } from "@/config/schema";

interface SwipeDeckProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}

export function SwipeDeck({
  photos,
  activeIndex,
  onSelectIndex,
  onOpenLightbox,
}: SwipeDeckProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false,
    // Keep 20px left edge clear so iOS/Zalo back-swipe gesture never conflicts
    watchDrag: (_api, event) => {
      if ("touches" in event && event.touches.length > 0) {
        return event.touches[0].clientX > 20;
      }
      return true;
    },
  });

  const handleSelect = useCallback(() => {
    if (!emblaApi) return;
    onSelectIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, onSelectIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", handleSelect);
    return () => {
      emblaApi.off("select", handleSelect);
    };
  }, [emblaApi, handleSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    if (emblaApi.selectedScrollSnap() !== activeIndex) {
      emblaApi.scrollTo(activeIndex);
    }
  }, [emblaApi, activeIndex]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const currentPhoto = photos[activeIndex] ?? photos[0];

  return (
    <div
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") scrollPrev();
        if (e.key === "ArrowRight") scrollNext();
      }}
      tabIndex={0}
      aria-label="Trình duyệt ảnh vuốt ngang"
    >
      {/* Embla Viewport */}
      <div
        ref={emblaRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center -ml-3 sm:-ml-5">
          {photos.map((photo, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={photo.id}
                className="pl-3 sm:pl-5 flex-[0_0_84%] sm:flex-[0_0_72%] md:flex-[0_0_62%] lg:flex-[0_0_54%] min-w-0"
              >
                <div
                  className={`relative bg-[var(--bg-elevated)] p-2.5 sm:p-3.5 border border-[var(--border-hairline)] rounded-[3px] shadow-[var(--shadow-card)] transition-all duration-500 ${
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-55 scale-[0.95]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    aria-label={`Mở toàn màn hình ${photo.code} — ${photo.title}`}
                    className="group relative block w-full aspect-[4/5] sm:aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--bg-surface)] cursor-pointer text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 52vw, (min-width: 640px) 72vw, 88vw"
                      priority={idx === 0}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: photo.focalPoint }}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--bg-scrim)]/70 backdrop-blur-sm text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--warm-white)] tabular-nums">
                      {photo.code}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-scrim)]/70 backdrop-blur-sm text-[11px] text-[var(--warm-white)] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Phóng to</span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Caption & Controls Strip */}
      <div className="max-w-2xl mx-auto mt-7 px-2">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Ảnh trước"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <div className="text-center min-w-0 flex-1">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent-brass-text)] tabular-nums">
              {currentPhoto.code} — {currentPhoto.title}
            </p>
            <p className="font-editorial italic text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
              {currentPhoto.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Ảnh tiếp theo"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Counter & Editorial Dot Rail */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="text-xs font-medium tracking-[0.16em] text-[var(--ink-muted)] tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1.5">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Chuyển đến ${photo.code}`}
                className="p-1.5 cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[var(--accent-wax)]"
                      : "w-1.5 bg-[var(--border-input)]/60"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
