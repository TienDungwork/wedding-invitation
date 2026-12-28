"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseWeddingAudioOptions {
  src: string;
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
  /** Must be called synchronously inside a user click/tap handler to satisfy mobile browser autoplay rules. */
  startFromGesture: () => void;
  pause: () => void;
  toggle: () => void;
}

/**
 * Singleton-safe wedding aisle audio controller.
 * - Zero autoplay prior to explicit user interaction.
 * - Initiates playback synchronously inside the user gesture event.
 * - Applies smooth requestAnimationFrame volume fade-in (default 30%).
 * - Preserves one HTMLAudioElement instance across scrolling & re-renders.
 * - Gracefully pauses on tab hide and cleans up completely on unmount.
 */
export function useWeddingAudio({
  src,
  slug,
  enabled,
  targetVolume = 0.3,
  fadeInMs = 2200,
}: UseWeddingAudioOptions): WeddingAudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const mountedRef = useRef(true);

  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, durationMs: number, onDone?: () => void) => {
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
        // Smooth ease-out cubic curve for gentle emotional swell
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
        if (audio.paused) {
          setPlaying(false);
        }
      };

      const onPlay = () => {
        if (!mountedRef.current) return;
        setError(false);
        setPlaying(true);
      };

      audio.addEventListener("error", onError);
      audio.addEventListener("pause", onPause);
      audio.addEventListener("play", onPlay);
      audioRef.current = audio;
    } else if (audioRef.current.getAttribute("data-src") !== src) {
      audioRef.current.src = src;
      audioRef.current.setAttribute("data-src", src);
    }
    audioRef.current.setAttribute("data-src", src);
    return audioRef.current;
  }, [cancelFade, src]);

  const startFromGesture = useCallback(() => {
    if (!enabled) return;
    const audio = ensureAudioElement();
    if (!audio.paused) {
      setPlaying(true);
      return;
    }

    setError(false);
    audio.volume = 0.01;

    // Crucial: invoke play() synchronously inside the user's click event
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
            // sessionStorage may be unavailable in restricted WebViews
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
  }, [cancelFade, enabled, ensureAudioElement, fadeInMs, fadeVolume, slug, targetVolume]);

  const pause = useCallback(() => {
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
    const audio = audioRef.current;
    if (playing || (audio && !audio.paused)) {
      pause();
    } else {
      startFromGesture();
    }
  }, [enabled, pause, playing, startFromGesture]);

  // Pause cleanly when guest switches tab/app and resume softly on return
  useEffect(() => {
    mountedRef.current = true;
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          cancelFade();
          audio.pause();
          setPlaying(false);
        }
      } else if (wasPlayingBeforeHideRef.current) {
        wasPlayingBeforeHideRef.current = false;
        audio
          .play()
          .then(() => {
            if (!mountedRef.current) return;
            setPlaying(true);
            fadeVolume(audio, 0.01, targetVolume, 900);
          })
          .catch(() => {
            if (mountedRef.current) setPlaying(false);
          });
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
    startFromGesture,
    pause,
    toggle,
  };
}
