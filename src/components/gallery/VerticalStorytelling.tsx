"use client";

import Image from "next/image";
import type { GalleryPhoto } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";

interface VerticalStorytellingProps {
  photos: GalleryPhoto[];
  onOpenLightbox: (index: number) => void;
}

export function VerticalStorytelling({
  photos,
  onOpenLightbox,
}: VerticalStorytellingProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-14 sm:space-y-20">
      {photos.map((photo, idx) => (
        <EditorialReveal key={photo.id} delay={0.04}>
          <figure className="space-y-5">
            <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-brass-text)] tabular-nums">
                {photo.code} — {photo.title}
              </span>
              {photo.locationTag ? (
                <span className="text-xs italic font-editorial text-[var(--ink-muted)]">
                  {photo.locationTag}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(idx)}
              aria-label={`Xem toàn màn hình ${photo.code}`}
              className="group relative block w-full overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer shadow-[var(--shadow-card)]"
              style={{
                aspectRatio: `${photo.width} / ${photo.height}`,
                maxHeight: "76dvh",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 768px, 94vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                style={{ objectPosition: photo.focalPoint }}
              />
            </button>

            <figcaption className="font-editorial italic text-base text-[var(--ink-secondary)] leading-[1.75] text-center max-w-xl mx-auto">
              “{photo.caption}”
            </figcaption>
          </figure>
        </EditorialReveal>
      ))}
    </div>
  );
}
