"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Film,
  GalleryHorizontalEnd,
  LayoutGrid,
  Maximize2,
  Rows3,
  StickyNote,
} from "lucide-react";
import type { GalleryMode } from "@/config/schema";

interface GalleryModeSwitcherProps {
  mode: GalleryMode;
  onChange: (mode: GalleryMode) => void;
  onOpenFullscreen: () => void;
}

const MODES: Array<{
  id: GalleryMode;
  label: string;
  icon: typeof GalleryHorizontalEnd;
}> = [
  { id: "swipe", label: "Vuốt Ảnh", icon: GalleryHorizontalEnd },
  { id: "polaroid", label: "Polaroid", icon: StickyNote },
  { id: "filmstrip", label: "Phim 35mm", icon: Film },
  { id: "masonry", label: "Tạp Chí", icon: LayoutGrid },
  { id: "storytelling", label: "Kể Chuyện", icon: Rows3 },
];

export function GalleryModeSwitcher({
  mode,
  onChange,
  onOpenFullscreen,
}: GalleryModeSwitcherProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
      <div
        role="tablist"
        aria-label="Chế độ hiển thị album ảnh"
        className="flex flex-wrap items-center justify-center gap-1 p-1 sm:p-1.5 rounded-[14px] sm:rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] shadow-xs max-w-full"
      >
        {MODES.map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(item.id)}
              className={`relative inline-flex items-center gap-1 sm:gap-1.5 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 rounded-full text-[11px] sm:text-xs font-medium tracking-[0.04em] sm:tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? "text-[var(--ink-inverse)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="gallery-mode-pill"
                  transition={
                    prefersReduced
                      ? { duration: 0.05 }
                      : { type: "spring", stiffness: 360, damping: 30 }
                  }
                  className="absolute inset-0 rounded-full bg-[var(--dark-forest)] -z-0"
                />
              ) : null}
              <Icon className="w-3.5 h-3.5 relative z-10" strokeWidth={1.6} />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onOpenFullscreen}
        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[var(--border-input)] bg-[var(--bg-elevated)] text-xs font-medium tracking-[0.08em] uppercase text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shrink-0"
      >
        <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
        <span>Toàn Màn Hình</span>
      </button>
    </div>
  );
}
