"use client";

import { Music2, X } from "lucide-react";
import { useEffect, useRef } from "react";

interface YouTubeAudioBridgeProps {
  videoId: string;
  title: string;
  artist: string;
  /** Mounts the iframe only after user gesture (strict zero-autoplay before opening). */
  activated: boolean;
  /** Desired playback state controlled by the FloatingMusicPill and visibility handler. */
  playing: boolean;
  /** Target calm volume (0-100, default 35). */
  volumePct?: number;
  /** When true, expands into a tasteful compact floating MV preview card above the music pill. */
  expanded: boolean;
  onCloseExpanded: () => void;
  onStateChange?: (state: "playing" | "paused" | "buffering" | "error") => void;
}

const YOUTUBE_ORIGIN = "https://www.youtube.com";

/**
 * Zero-external-script official YouTube embed audio bridge.
 * - Preserves strict nonce CSP (no external <script> loaded; communicates solely via
 *   official YouTube IFrame postMessage commands pinned to https://www.youtube.com).
 * - Never mounts or autoplays prior to explicit user gesture (`activated`).
 * - Smoothly fades volume from 5 -> target volume once ready.
 * - Can expand cleanly into a compact Sage Green mini-player card if the guest wants to
 *   watch the Official MV or tap Play directly on strict iOS Safari / Zalo WebViews.
 */
export function YouTubeAudioBridge({
  videoId,
  title,
  artist,
  activated,
  playing,
  volumePct = 35,
  expanded,
  onCloseExpanded,
  onStateChange,
}: YouTubeAudioBridgeProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const readyRef = useRef(false);
  const fadeTimersRef = useRef<number[]>([]);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const sendCommand = (func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      YOUTUBE_ORIGIN
    );
  };

  const runSoftVolumeFade = () => {
    fadeTimersRef.current.forEach((id) => window.clearTimeout(id));
    fadeTimersRef.current = [];
    const steps = [6, 14, 22, 29, volumePct];
    steps.forEach((vol, idx) => {
      const tid = window.setTimeout(() => {
        if (playingRef.current) {
          sendCommand("setVolume", [vol]);
        }
      }, idx * 360);
      fadeTimersRef.current.push(tid);
    });
  };

  // Listen to official YouTube postMessage status frames
  useEffect(() => {
    if (!activated) return;

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_ORIGIN) return;
      if (typeof event.data !== "string") return;
      try {
        const payload = JSON.parse(event.data);
        if (payload?.event === "onReady") {
          readyRef.current = true;
          sendCommand("setVolume", [8]);
          if (playingRef.current) {
            sendCommand("unMute");
            sendCommand("playVideo");
            runSoftVolumeFade();
          }
        } else if (payload?.event === "infoDelivery" && payload.info) {
          if (typeof payload.info.playerState === "number") {
            const st = payload.info.playerState;
            if (st === 1) {
              if (!readyRef.current) {
                readyRef.current = true;
                runSoftVolumeFade();
              }
              onStateChange?.("playing");
            } else if (st === 2) {
              onStateChange?.("paused");
            } else if (st === 3) {
              onStateChange?.("buffering");
            }
          }
        } else if (payload?.event === "onError") {
          onStateChange?.("error");
        }
      } catch {
        // Ignore non-JSON messages
      }
    };

    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      fadeTimersRef.current.forEach((id) => window.clearTimeout(id));
      fadeTimersRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activated, videoId, volumePct]);

  // Synchronize play/pause transitions after iframe is ready
  useEffect(() => {
    if (!activated || !readyRef.current) return;
    if (playing) {
      sendCommand("unMute");
      sendCommand("playVideo");
      runSoftVolumeFade();
    } else {
      fadeTimersRef.current.forEach((id) => window.clearTimeout(id));
      sendCommand("pauseVideo");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, activated]);

  if (!activated) return null;

  const originParam =
    typeof window !== "undefined" ? encodeURIComponent(window.location.origin) : "";
  const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(
    videoId
  )}?autoplay=1&enablejsapi=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${encodeURIComponent(
    videoId
  )}${originParam ? `&origin=${originParam}` : ""}`;

  return (
    <div
      data-cinematic-control="true"
      data-testid="youtube-mv-card"
      className={
        expanded
          ? "fixed right-3.5 sm:right-5 bottom-[calc(4.1rem+env(safe-area-inset-bottom))] z-40 w-[264px] sm:w-[300px] rounded-[8px] overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-hairline)] shadow-[var(--shadow-envelope)] transition-all duration-300"
          : "fixed right-3.5 bottom-[calc(4.1rem+env(safe-area-inset-bottom))] w-[200px] h-[112px] opacity-0 pointer-events-none overflow-hidden -z-10"
      }
      style={expanded ? undefined : { contain: "strict", transform: "translateZ(0)" }}
      aria-hidden={!expanded}
    >
      {expanded ? (
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[var(--bg-surface)]/80 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-1.5 min-w-0">
            <Music2 className="w-3.5 h-3.5 text-[var(--dark-forest)] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[var(--ink-primary)] truncate leading-tight">
                {title}
              </p>
              <p className="text-[10px] text-[var(--muted-olive)] truncate leading-tight">
                {artist}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseExpanded}
            aria-label="Thu gọn trình phát nhạc"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}

      <div className="relative w-full aspect-video bg-[var(--bg-film)]">
        <iframe
          ref={iframeRef}
          data-testid="youtube-audio-iframe"
          title={`${title} — ${artist}`}
          src={embedUrl}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-full border-0"
          onLoad={() => {
            const win = iframeRef.current?.contentWindow;
            if (!win) return;
            // Register listener for YouTube postMessage events
            win.postMessage(JSON.stringify({ event: "listening" }), YOUTUBE_ORIGIN);
            // Send initial soft volume + play command in case onReady fired early
            window.setTimeout(() => {
              readyRef.current = true;
              if (playingRef.current) {
                sendCommand("setVolume", [10]);
                sendCommand("unMute");
                sendCommand("playVideo");
                runSoftVolumeFade();
              }
            }, 450);
          }}
        />
      </div>
    </div>
  );
}
