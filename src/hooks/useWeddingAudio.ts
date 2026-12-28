"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseWeddingAudioOptions {
  src: string;
  youtubeVideoId?: string;
  slug: string;
  enabled: boolean;
  /** Target calm playback volume (default 0.30, within the 25%-35% luxury wedding range). */
  targetVolume?: number;
  /** Volume fade-in duration in milliseconds. */
  fadeInMs?: number;
}

export interface WeddingAudioController {
  playing: boolean;
  error: boolean;
  mode: "youtube" | "local";
  youtubeActivated: boolean;
  youtubeExpanded: boolean;
  setYoutubeExpanded: (open: boolean) => void;
  handleYouTubeStateChange: (
    state: "playing" | "paused" | "buffering" | "error"
  ) => void;
  /** Must be called synchronously inside a user click/tap handler to satisfy mobile browser autoplay rules. */
  startFromGesture: () => void;
  pause: () => void;
  toggle: () => void;
}

/**
 * Dual-source, singleton-safe wedding audio controller.
 * - Supports Official YouTube Embed (`youtubeVideoId`) with automatic fallback to
 *   local royalty-free MP3 (`src`) so there is NEVER duplicate audio playback.
 * - Zero autoplay prior to explicit user interaction.
 * - Initiates playback synchronously inside the user gesture event.
 * - Smooth requestAnimationFrame volume fade-in (default 30%).
 * - Pauses cleanly on tab hide and cleans up completely on unmount.
 */
export function useWeddingAudio({
  src,
  youtubeVideoId,
  slug,
  enabled,
  targetVolume = 0.3,
  fadeInMs = 2200,
}: UseWeddingAudioOptions): WeddingAudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const mountedRef = useRef(true);

  const [mode, setMode] = useState<"youtube" | "local">(
    youtubeVideoId ? "youtube" : "local"
  );
  const [youtubeActivated, setYoutubeActivated] = useState(false);
  const [youtubeExpanded, setYoutubeExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const modeRef = useRef(mode);
  modeRef.current = mode;
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      durationMs: number,
      onDone?: () => void
    ) => {
      cancelFade();
      const clampedFrom = Math.max(0, Math.min(1, from));
      const clampedTo = Math.max(0, Math.min(1, to));
      if (durationMs <= 0) {
        audio.volume = clampedTo;
        onDone?.();
        return;
      }

      const startTime = performance.now();
      audio.volume = clampedFrom;

      const step = (now: number) => {
        if (!mountedRef.current) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = clampedFrom + (clampedTo - clampedFrom) * eased;

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.preload = "metadata";
      audio.volume = 0;

      const onError = () => {
        if (!mountedRef.current) return;
        cancelFade();
        setError(true);
        setPlaying(false);
      };
      const onPause = () => {
        if (!mountedRef.current) return;
        if (audio.paused && modeRef.current === "local") {
          setPlaying(false);
        }
      };
      const onPlay = () => {
        if (!mountedRef.current) return;
        if (modeRef.current === "local") {
          setError(false);
          setPlaying(true);
        }
      };

      audio.addEventListener("error", onError);
      audio.addEventListener("pause", onPause);
      audio.addEventListener("play", onPlay);
      audioRef.current = audio;
    } else if (audioRef.current.getAttribute("data-src") !== src) {
      audioRef.current.src = src;
    }
    audioRef.current.setAttribute("data-src", src);
    return audioRef.current;
  }, [cancelFade, src]);

  const startLocalFromGesture = useCallback(() => {
    const audio = ensureAudioElement();
    if (!audio.paused) {
      setPlaying(true);
      return;
    }

    setError(false);
    audio.volume = 0.01;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (!mountedRef.current) return;
          setPlaying(true);
          fadeVolume(audio, 0.01, targetVolume, fadeInMs);
          try {
            window.sessionStorage.setItem(`wedding_music_${slug}`, "on");
          } catch {
            // ignore
          }
        })
        .catch(() => {
          if (!mountedRef.current) return;
          cancelFade();
          setPlaying(false);
        });
    } else {
      setPlaying(true);
      fadeVolume(audio, 0.01, targetVolume, fadeInMs);
    }
  }, [cancelFade, ensureAudioElement, fadeInMs, fadeVolume, slug, targetVolume]);

  const startFromGesture = useCallback(() => {
    if (!enabled) return;

    if (modeRef.current === "youtube" && youtubeVideoId) {
      setError(false);
      setYoutubeActivated(true);
      setPlaying(true);
      try {
        window.sessionStorage.setItem(`wedding_music_${slug}`, "on");
      } catch {
        // ignore
      }
      return;
    }

    startLocalFromGesture();
  }, [enabled, slug, startLocalFromGesture, youtubeVideoId]);

  const pause = useCallback(() => {
    if (modeRef.current === "youtube") {
      setPlaying(false);
      try {
        window.sessionStorage.setItem(`wedding_music_${slug}`, "off");
      } catch {
        // ignore
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      setPlaying(false);
      return;
    }
    const startVol = audio.volume;
    fadeVolume(audio, startVol, 0, 260, () => {
      audio.pause();
      if (mountedRef.current) {
        setPlaying(false);
      }
    });
    try {
      window.sessionStorage.setItem(`wedding_music_${slug}`, "off");
    } catch {
      // ignore
    }
  }, [fadeVolume, slug]);

  const toggle = useCallback(() => {
    if (!enabled) return;
    if (playingRef.current) {
      pause();
    } else {
      startFromGesture();
    }
  }, [enabled, pause, startFromGesture]);

  const handleYouTubeStateChange = useCallback(
    (state: "playing" | "paused" | "buffering" | "error") => {
      if (!mountedRef.current) return;
      if (state === "error") {
        // Gracefully fall back to local wedding instrumental if YouTube embed fails
        setMode("local");
        setYoutubeActivated(false);
        setYoutubeExpanded(false);
        if (playingRef.current) {
          startLocalFromGesture();
        }
      } else if (state === "playing") {
        setError(false);
        setPlaying(true);
      } else if (state === "paused") {
        setPlaying(false);
      }
    },
    [startLocalFromGesture]
  );

  // Pause cleanly when guest switches tab/app and resume softly on return
  useEffect(() => {
    mountedRef.current = true;
    const onVisibility = () => {
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = playingRef.current;
        if (playingRef.current) {
          if (modeRef.current === "youtube") {
            setPlaying(false);
          } else if (audioRef.current && !audioRef.current.paused) {
            cancelFade();
            audioRef.current.pause();
            setPlaying(false);
          }
        }
      } else if (wasPlayingBeforeHideRef.current) {
        wasPlayingBeforeHideRef.current = false;
        if (modeRef.current === "youtube") {
          setPlaying(true);
        } else if (audioRef.current) {
          audioRef.current
            .play()
            .then(() => {
              if (!mountedRef.current) return;
              setPlaying(true);
              if (audioRef.current) {
                fadeVolume(audioRef.current, 0.01, targetVolume, 900);
              }
            })
            .catch(() => {
              if (mountedRef.current) setPlaying(false);
            });
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      mountedRef.current = false;
      document.removeEventListener("visibilitychange", onVisibility);
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, [cancelFade, fadeVolume, targetVolume]);

  return {
    playing,
    error,
    mode,
    youtubeActivated,
    youtubeExpanded,
    setYoutubeExpanded,
    handleYouTubeStateChange,
    startFromGesture,
    pause,
    toggle,
  };
}
