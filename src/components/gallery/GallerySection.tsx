"use client";

import { useCallback, useEffect, useState } from "react";
import type { GalleryMode, WeddingConfig } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialMasonry } from "./EditorialMasonry";
import { FilmStrip35mm } from "./FilmStrip35mm";
import { FullscreenLightbox } from "./FullscreenLightbox";
import { GalleryModeSwitcher } from "./GalleryModeSwitcher";
import { PolaroidCollage } from "./PolaroidCollage";
import { SwipeDeck } from "./SwipeDeck";
import { VerticalStorytelling } from "./VerticalStorytelling";

interface GallerySectionProps {
  wedding: WeddingConfig;
}

export function GallerySection({ wedding }: GallerySectionProps) {
  const { gallery } = wedding;
  const [mode, setMode] = useState<GalleryMode>(gallery.defaultMode);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const openLightboxAt = useCallback((index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  }, []);

  // Preload next photo in Swipe mode for zero-jitter swipes
  useEffect(() => {
    if (gallery.photos.length < 2) return;
    const nextIdx = (activeIndex + 1) % gallery.photos.length;
    const nextPhoto = gallery.photos[nextIdx];
    if (nextPhoto) {
      const img = new window.Image();
      img.src = nextPhoto.src;
    }
  }, [activeIndex, gallery.photos]);

  return (
    <section
      id="gallery"
      className="py-[72px] md:py-[112px] lg:py-[140px] px-5 bg-[var(--bg-surface)] border-y border-[var(--border-hairline)]"
    >
      <div className="max-w-[1240px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow={gallery.eyebrow}
            heading={gallery.heading}
            subtitle={gallery.subtitle}
          />
        </EditorialReveal>

        <GalleryModeSwitcher
          mode={mode}
          onChange={setMode}
          onOpenFullscreen={() => setLightboxOpen(true)}
        />

        <div className="mt-4">
          {mode === "swipe" ? (
            <SwipeDeck
              photos={gallery.photos}
              activeIndex={activeIndex}
              onSelectIndex={setActiveIndex}
              onOpenLightbox={openLightboxAt}
            />
          ) : null}

          {mode === "polaroid" ? (
            <PolaroidCollage
              photos={gallery.photos}
              onOpenLightbox={openLightboxAt}
            />
          ) : null}

          {mode === "filmstrip" ? (
            <FilmStrip35mm
              photos={gallery.photos}
              onOpenLightbox={openLightboxAt}
            />
          ) : null}

          {mode === "masonry" ? (
            <EditorialMasonry
              photos={gallery.photos}
              onOpenLightbox={openLightboxAt}
            />
          ) : null}

          {mode === "storytelling" ? (
            <VerticalStorytelling
              photos={gallery.photos}
              onOpenLightbox={openLightboxAt}
            />
          ) : null}
        </div>
      </div>

      <FullscreenLightbox
        photos={gallery.photos}
        open={lightboxOpen}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
