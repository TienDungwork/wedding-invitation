"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/config/schema";

interface FullscreenLightboxProps {
  photos: GalleryPhoto[];
  open: boolean;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function FullscreenLightbox({
  photos,
  open,
  activeIndex,
  onSelectIndex,
  onClose,
}: FullscreenLightboxProps) {
  const prefersReduced = useReducedMotion();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const touchStartRef = useRef<{
    x: number;
    y: number;
    pinchDist: number | null;
    startZoom: number;
    lastTap: number;
  }>({ x: 0, y: 0, pinchDist: null, startZoom: 1, lastTap: 0 });

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    resetZoom();
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, onSelectIndex, photos.length, resetZoom]);

  const goNext = useCallback(() => {
    resetZoom();
    onSelectIndex((activeIndex + 1) % photos.length);
  }, [activeIndex, onSelectIndex, photos.length, resetZoom]);

  // Preload adjacent photos for instant transitions
  useEffect(() => {
    if (!open || photos.length < 2) return;
    const prevPhoto = photos[(activeIndex - 1 + photos.length) % photos.length];
    const nextPhoto = photos[(activeIndex + 1) % photos.length];
    [prevPhoto, nextPhoto].forEach((p) => {
      if (p) {
        const img = new window.Image();
        img.src = p.src;
      }
    });
  }, [open, activeIndex, photos]);

  // Keyboard navigation + body scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "+" || e.key === "=")
        setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
      else if (e.key === "-")
        setZoom((z) => {
          const next = Math.max(1, +(z - 0.5).toFixed(2));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, goPrev, goNext]);

  const current = photos[activeIndex] ?? photos[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchStartRef.current.pinchDist = Math.hypot(dx, dy);
      touchStartRef.current.startZoom = zoom;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - touchStartRef.current.lastTap < 280) {
        if (zoom > 1) resetZoom();
        else setZoom(2);
      }
      touchStartRef.current.lastTap = now;
      touchStartRef.current.x = e.touches[0].clientX;
      touchStartRef.current.y = e.touches[0].clientY;
      touchStartRef.current.pinchDist = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartRef.current.pinchDist) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scale = dist / touchStartRef.current.pinchDist;
      const nextZoom = Math.min(
        3,
        Math.max(1, +(touchStartRef.current.startZoom * scale).toFixed(2))
      );
      setZoom(nextZoom);
      if (nextZoom <= 1.02) setPan({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && zoom > 1) {
      const dx = e.touches[0].clientX - touchStartRef.current.x;
      const dy = e.touches[0].clientY - touchStartRef.current.y;
      setPan((prev) => ({
        x: Math.max(-240, Math.min(240, prev.x + dx * 0.45)),
        y: Math.max(-240, Math.min(240, prev.y + dy * 0.45)),
      }));
      touchStartRef.current.x = e.touches[0].clientX;
      touchStartRef.current.y = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoom > 1 || touchStartRef.current.pinchDist) {
      touchStartRef.current.pinchDist = null;
      return;
    }
    const endTouch = e.changedTouches[0];
    if (!endTouch) return;
    const dx = endTouch.clientX - touchStartRef.current.x;
    if (Math.abs(dx) > 54) {
      if (dx > 0) goPrev();
      else goNext();
    }
  };

  return (
    <AnimatePresence>
      {open && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Trình xem ảnh toàn màn hình: ${current.code}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.1 : 0.25 }}
          className="fixed inset-0 z-[70] h-[100dvh] bg-[var(--bg-film)] text-[var(--warm-white)] flex flex-col justify-between select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-film-amber)] tabular-nums shrink-0">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <span className="text-white/30 hidden sm:inline">·</span>
              <span className="text-xs tracking-[0.14em] uppercase text-[var(--warm-white)]/85 truncate hidden sm:inline">
                {current.code} — {current.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => {
                    const next = Math.max(1, +(z - 0.5).toFixed(2));
                    if (next === 1) setPan({ x: 0, y: 0 });
                    return next;
                  })
                }
                disabled={zoom <= 1}
                aria-label="Thu nhỏ ảnh"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)))}
                disabled={zoom >= 3}
                aria-label="Phóng to ảnh"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-5 h-5" strokeWidth={1.5} />
              </button>
              {zoom > 1 ? (
                <button
                  type="button"
                  onClick={resetZoom}
                  aria-label="Đặt lại kích thước"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng trình xem toàn màn hình"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer ml-1"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Center Photo Stage */}
          <div
            className="relative flex-1 min-h-0 w-full overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Ảnh trước"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/12 hover:bg-white/24 border border-white/20 absolute left-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <motion.div
              key={current.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-4 sm:inset-x-24 sm:inset-y-6 flex items-center justify-center"
            >
              <div
                className="relative w-full h-full transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Ảnh tiếp theo"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/12 hover:bg-white/24 border border-white/20 absolute right-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-colors"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          {/* Caption + Thumbnail Strip */}
          <div className="px-4 sm:px-6 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-white/10 bg-[var(--bg-scrim)]/95">
            <div className="text-center max-w-2xl mx-auto mb-3">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent-film-amber)]">
                {current.code} — {current.title}
              </p>
              <p className="font-editorial italic text-sm text-[var(--warm-white)]/85 mt-1">
                {current.caption}
              </p>
            </div>

            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    resetZoom();
                    onSelectIndex(idx);
                  }}
                  aria-label={`Chọn ${photo.code}`}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-[2px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "border-[var(--accent-film-amber)] opacity-100 scale-105"
                      : "border-transparent opacity-45 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.code}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
