"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { GalleryPhoto } from "@/config/schema";

interface FilmStrip35mmProps {
  photos: GalleryPhoto[];
  onOpenLightbox: (index: number) => void;
}

function SprocketRow() {
  return (
    <div
      className="flex items-center justify-between gap-4 px-3 py-2.5 overflow-hidden select-none"
      aria-hidden="true"
    >
      {Array.from({ length: 28 }).map((_, i) => (
        <span
          key={i}
          className="w-4 h-2.5 rounded-[2px] bg-[#263028] border border-[#3B4A3E]/55 shrink-0"
        />
      ))}
    </div>
  );
}

export function FilmStrip35mm({ photos, onOpenLightbox }: FilmStrip35mmProps) {
  const [drifting, setDrifting] = useState(false);

  return (
    <div className="rounded-[4px] bg-[var(--bg-film)] text-[var(--warm-white)] border border-[#2C372E] overflow-hidden shadow-xl">
      {/* Darkroom Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-5 py-3 border-b border-[#29332B]">
        <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[var(--accent-film-amber)] tabular-nums whitespace-nowrap">
          <span>KODAK PORTRA 400</span>
          <span className="text-[#566659]">·</span>
          <span>35MM CONTACT ROLL</span>
        </div>

        <button
          type="button"
          onClick={() => setDrifting((v) => !v)}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full border border-[#3C4A3F] bg-[#212A23] text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--warm-white)] hover:border-[var(--accent-film-amber)] transition-colors cursor-pointer"
        >
          {drifting ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[var(--accent-film-amber)]" />
              <span>Dừng Cuộn Phim</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[var(--accent-film-amber)]" />
              <span>Chạy Phim Tự Động</span>
            </>
          )}
        </button>
      </div>

      {/* Upper 35mm Sprocket Track */}
      <SprocketRow />

      {/* Horizontal Film Frame Track */}
      <div className="overflow-x-auto no-scrollbar px-4 py-2">
        <div
          className={`flex items-stretch gap-5 w-max ${
            drifting ? "animate-film-drift hover:[animation-play-state:paused]" : ""
          }`}
        >
          {(drifting ? [...photos, ...photos] : photos).map((photo, idx) => {
            const realIndex = idx % photos.length;
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => onOpenLightbox(realIndex)}
                aria-label={`Xem khung phim ${photo.filmCode} — ${photo.title}`}
                className="group w-[260px] sm:w-[310px] shrink-0 text-left cursor-pointer focus-visible:outline-[var(--accent-film-amber)]"
              >
                <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[var(--accent-film-amber)] tabular-nums mb-1.5 px-0.5">
                  <span>{photo.filmCode}</span>
                  <span className="text-[#94A696]">{photo.code}</span>
                </div>
                <div className="relative w-full aspect-[4/3] overflow-hidden border border-[#38463B] bg-[#222B24]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="310px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    style={{ objectPosition: photo.focalPoint }}
                  />
                </div>
                <div className="mt-2 px-0.5">
                  <p className="font-display text-lg text-[var(--warm-white)] leading-snug">
                    {photo.title}
                  </p>
                  <p className="text-xs text-[#AEBEB0] line-clamp-1 mt-0.5">
                    {photo.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lower 35mm Sprocket Track */}
      <SprocketRow />
    </div>
  );
}
