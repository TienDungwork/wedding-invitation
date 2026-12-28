"use client";

import { ChevronUp, Music, Pause, Play, VolumeX } from "lucide-react";

interface FloatingMusicPillProps {
  title: string;
  artist: string;
  playing: boolean;
  error: boolean;
  hasVideoPreview?: boolean;
  videoExpanded?: boolean;
  onToggle: () => void;
  onToggleVideoPreview?: () => void;
}

export function FloatingMusicPill({
  title,
  artist,
  playing,
  error,
  hasVideoPreview = false,
  videoExpanded = false,
  onToggle,
  onToggleVideoPreview,
}: FloatingMusicPillProps) {
  return (
    <div
      data-cinematic-control="true"
      className="fixed right-3 sm:right-5 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40"
    >
      <div className="inline-flex items-center h-10 sm:h-11 p-1 rounded-full bg-[var(--bg-elevated)]/90 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-floating-pill)]">
        <button
          type="button"
          data-testid="music-toggle-pill"
          onClick={onToggle}
          aria-label={
            error
              ? `Không phát được nhạc: ${title}`
              : playing
                ? `Tạm dừng nhạc: ${title}`
                : `Phát nhạc cưới: ${title}`
          }
          aria-pressed={playing}
          className="group inline-flex items-center gap-2 sm:gap-2.5 h-full pr-2 sm:pr-3 rounded-full transition-all cursor-pointer max-w-[244px]"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--dark-forest)] text-[var(--warm-white)] shrink-0 transition-colors group-hover:bg-[var(--dark-forest-hover)]">
            {error ? (
              <VolumeX className="w-3.5 h-3.5" strokeWidth={1.75} />
            ) : playing ? (
              <Pause className="w-3.5 h-3.5" strokeWidth={1.75} />
            ) : (
              <Play
                className="w-3.5 h-3.5 translate-x-[0.5px]"
                strokeWidth={1.75}
              />
            )}
          </span>

          {/* Animated Sage Botanical Audio Waveform */}
          <span
            className="inline-flex items-end gap-[2px] h-3 shrink-0"
            aria-hidden="true"
          >
            <span
              className={`w-[2px] rounded-full bg-[var(--sage-deep)] ${
                playing ? "h-full animate-eq-1" : "h-1.5 opacity-45"
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[var(--dark-forest)] ${
                playing ? "h-full animate-eq-2" : "h-2.5 opacity-45"
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[var(--sage-deep)] ${
                playing ? "h-full animate-eq-3" : "h-1.5 opacity-45"
              }`}
            />
            <span
              className={`hidden sm:block w-[2px] rounded-full bg-[var(--muted-olive)] ${
                playing ? "h-full animate-eq-4" : "h-2 opacity-40"
              }`}
            />
          </span>

          {/* Compact on mobile; full title/artist on tablet & desktop */}
          <span className="text-left min-w-0 hidden sm:block">
            <span className="flex items-center gap-1 text-[11px] font-medium text-[var(--ink-primary)] truncate leading-tight">
              <Music className="w-2.5 h-2.5 text-[var(--muted-olive)] shrink-0" />
              <span className="truncate">{title}</span>
            </span>
            <span className="block text-[10px] text-[var(--ink-muted)] truncate leading-tight">
              {error
                ? "Tạm thời không phát được"
                : playing
                  ? artist
                  : "Chạm để bật nhạc"}
            </span>
          </span>
        </button>

        {hasVideoPreview && onToggleVideoPreview ? (
          <button
            type="button"
            data-testid="music-mv-toggle"
            onClick={onToggleVideoPreview}
            aria-label={
              videoExpanded ? "Thu gọn trình phát MV" : "Mở trình phát MV Lễ Đường"
            }
            aria-expanded={videoExpanded}
            title="Trình phát MV Lễ Đường"
            className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-[var(--muted-olive)] hover:text-[var(--dark-forest)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shrink-0 border-l border-[var(--border-hairline)]/60 pl-0.5"
          >
            <ChevronUp
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                videoExpanded ? "rotate-180" : ""
              }`}
              strokeWidth={1.75}
            />
          </button>
        ) : null}
      </div>
    </div>
  );
}
