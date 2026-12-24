"use client";

import { Pause, Play, VolumeX } from "lucide-react";

interface FloatingMusicPillProps {
  title: string;
  artist: string;
  playing: boolean;
  error: boolean;
  onToggle: () => void;
}

export function FloatingMusicPill({
  title,
  artist,
  playing,
  error,
  onToggle,
}: FloatingMusicPillProps) {
  return (
    <div className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40">
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? `Tạm dừng nhạc: ${title}` : `Phát nhạc nền: ${title}`}
        aria-pressed={playing}
        className="group inline-flex items-center gap-2.5 h-11 pl-1.5 pr-4 rounded-full bg-[var(--bg-elevated)]/94 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-floating-pill)] hover:border-[var(--accent-brass-foil)] transition-all cursor-pointer max-w-[230px]"
      >
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--accent-wax)] text-[var(--ink-inverse)] shrink-0">
          {error ? (
            <VolumeX className="w-3.5 h-3.5" strokeWidth={1.75} />
          ) : playing ? (
            <Pause className="w-3.5 h-3.5" strokeWidth={1.75} />
          ) : (
            <Play className="w-3.5 h-3.5 translate-x-[0.5px]" strokeWidth={1.75} />
          )}
        </span>

        {/* Equalizer Hairlines */}
        <span
          className="inline-flex items-end gap-[2.5px] h-3.5 shrink-0"
          aria-hidden="true"
        >
          <span
            className={`w-[2px] h-full rounded-full bg-[var(--accent-wax)] ${
              playing ? "animate-eq-1" : "h-1 opacity-40"
            }`}
          />
          <span
            className={`w-[2px] h-full rounded-full bg-[var(--accent-wax)] ${
              playing ? "animate-eq-2" : "h-2 opacity-40"
            }`}
          />
          <span
            className={`w-[2px] h-full rounded-full bg-[var(--accent-wax)] ${
              playing ? "animate-eq-3" : "h-1.5 opacity-40"
            }`}
          />
        </span>

        <span className="text-left min-w-0 hidden sm:block">
          <span className="block text-[11px] font-medium text-[var(--ink-primary)] truncate leading-tight">
            {title}
          </span>
          <span className="block text-[10px] text-[var(--ink-muted)] truncate leading-tight">
            {playing ? artist : "Chạm để bật nhạc"}
          </span>
        </span>
        <span className="text-[11px] font-medium text-[var(--ink-primary)] sm:hidden">
          {playing ? "Đang phát" : "Nhạc nền"}
        </span>
      </button>
    </div>
  );
}
