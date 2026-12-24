"use client";

import Image from "next/image";
import type { GalleryPhoto } from "@/config/schema";

interface EditorialMasonryProps {
  photos: GalleryPhoto[];
  onOpenLightbox: (index: number) => void;
}

export function EditorialMasonry({
  photos,
  onOpenLightbox,
}: EditorialMasonryProps) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
      {photos.map((photo, idx) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onOpenLightbox(idx)}
          aria-label={`Mở ${photo.code} — ${photo.title}`}
          className="group break-inside-avoid block w-full bg-[var(--bg-elevated)] p-2.5 border border-[var(--border-hairline)] rounded-[3px] shadow-[var(--shadow-card)] hover:shadow-lg transition-shadow text-left cursor-pointer"
        >
          <div
            className="relative w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface)]"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: photo.focalPoint }}
            />
          </div>
          <div className="pt-3 px-1 pb-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--accent-brass-text)] tabular-nums">
                {photo.code}
              </span>
              {photo.locationTag ? (
                <span className="text-[11px] text-[var(--ink-muted)] truncate">
                  {photo.locationTag}
                </span>
              ) : null}
            </div>
            <p className="font-display text-xl text-[var(--ink-primary)] mt-1 leading-snug">
              {photo.title}
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
              {photo.caption}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
