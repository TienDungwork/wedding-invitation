"use client";

import Image from "next/image";
import type { GalleryPhoto } from "@/config/schema";

interface PolaroidCollageProps {
  photos: GalleryPhoto[];
  onOpenLightbox: (index: number) => void;
}

export function PolaroidCollage({
  photos,
  onOpenLightbox,
}: PolaroidCollageProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 py-4">
      {photos.map((photo, idx) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onOpenLightbox(idx)}
          aria-label={`Xem Polaroid ${photo.code} — ${photo.title}`}
          style={{
            transform: `rotate(${photo.polaroidTiltDeg}deg)`,
          }}
          className="group bg-[var(--warm-white)] p-3 pb-11 rounded-[3px] border border-[var(--border-hairline)] shadow-[var(--shadow-polaroid)] hover:shadow-[var(--shadow-polaroid-hover)] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-400 ease-out cursor-pointer text-left focus-visible:rotate-0"
        >
          <div className="relative w-full aspect-[4/4.3] overflow-hidden rounded-[1px] bg-[var(--bg-surface)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 88vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              style={{ objectPosition: photo.focalPoint }}
            />
          </div>
          <div className="pt-3.5 px-1 flex items-baseline justify-between gap-2">
            <p className="font-script text-[19px] leading-snug text-[var(--ink-primary)] truncate">
              {photo.title}
            </p>
            <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--ink-muted)] tabular-nums shrink-0">
              {photo.dateTag || photo.code}
            </span>
          </div>
          <p className="px-1 mt-1 text-xs text-[var(--ink-muted)] line-clamp-1">
            {photo.locationTag || photo.caption}
          </p>
        </button>
      ))}
    </div>
  );
}
