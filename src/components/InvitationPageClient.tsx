"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ThemePreset, WeddingConfig } from "@/config/schema";
import { WaxSealEnvelope } from "@/components/envelope/WaxSealEnvelope";
import { EventSchedule } from "@/components/events/EventSchedule";
import { LocationNavigation } from "@/components/events/LocationNavigation";
import { DressCodeGuide } from "@/components/extras/DressCodeGuide";
import { FaqAccordion } from "@/components/extras/FaqAccordion";
import { FloatingMusicPill } from "@/components/extras/FloatingMusicPill";
import { FooterKeepsake } from "@/components/extras/FooterKeepsake";
import { GiftBoxModal } from "@/components/extras/GiftBoxModal";
import { ShareQrModal } from "@/components/extras/ShareQrModal";
import { TopNavChrome } from "@/components/extras/TopNavChrome";
import { GallerySection } from "@/components/gallery/GallerySection";
import { GuestbookSection } from "@/components/guestbook/GuestbookSection";
import { EditorialHero } from "@/components/hero/EditorialHero";
import { CountdownTimer } from "@/components/invitation/CountdownTimer";
import { FormalInvitation } from "@/components/invitation/FormalInvitation";
import { RsvpForm } from "@/components/rsvp/RsvpForm";
import { LoveStory } from "@/components/story/LoveStory";
import { ToastProvider } from "@/components/ui/ToastProvider";

interface InvitationPageClientProps {
  wedding: WeddingConfig;
  guestName: string | null;
  preferredSide: "both" | "groom" | "bride";
}

export function InvitationPageClient({
  wedding,
  guestName,
  preferredSide,
}: InvitationPageClientProps) {
  const [theme, setTheme] = useState<ThemePreset>(wedding.theme.preset);
  const [envelopeOpen, setEnvelopeOpen] = useState(
    wedding.features.envelopeEnabled
  );
  const [heroRevealed, setHeroRevealed] = useState(
    !wedding.features.envelopeEnabled
  );
  const [giftOpen, setGiftOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [wishRefreshSignal, setWishRefreshSignal] = useState(0);

  // Persistent Audio Player State (strictly zero autoplay before user gesture)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);

  // Sync theme token attribute onto <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Remember whether envelope was already opened in this session so reload feels smooth
  useEffect(() => {
    if (!wedding.features.envelopeEnabled) return;
    try {
      const openedKey = `wedding_opened_${wedding.slug}`;
      if (window.sessionStorage.getItem(openedKey) === "1") {
        setEnvelopeOpen(false);
        setHeroRevealed(true);
      }
    } catch {
      // sessionStorage may be blocked in strict private WebViews
    }
  }, [wedding.features.envelopeEnabled, wedding.slug]);

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(wedding.music.src);
      audio.loop = true;
      audio.preload = "none";
      audio.volume = 0.55;
      audio.addEventListener("error", () => {
        setMusicError(true);
        setMusicPlaying(false);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [wedding.music.src]);

  const startMusicFromGesture = useCallback(() => {
    if (!wedding.features.musicEnabled) return;
    const audio = ensureAudioElement();
    setMusicError(false);
    audio
      .play()
      .then(() => {
        setMusicPlaying(true);
        try {
          window.sessionStorage.setItem(`wedding_music_${wedding.slug}`, "on");
        } catch {
          // ignore
        }
      })
      .catch(() => {
        setMusicPlaying(false);
      });
  }, [ensureAudioElement, wedding.features.musicEnabled, wedding.slug]);

  const toggleMusic = useCallback(() => {
    if (!wedding.features.musicEnabled) return;
    const audio = ensureAudioElement();
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      try {
        window.sessionStorage.setItem(`wedding_music_${wedding.slug}`, "off");
      } catch {
        // ignore
      }
    } else {
      startMusicFromGesture();
    }
  }, [
    ensureAudioElement,
    musicPlaying,
    startMusicFromGesture,
    wedding.features.musicEnabled,
    wedding.slug,
  ]);

  // Pause audio cleanly when user switches tab/app and resume if it was playing
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          audio.pause();
          setMusicPlaying(false);
        }
      } else if (wasPlayingBeforeHideRef.current) {
        wasPlayingBeforeHideRef.current = false;
        audio
          .play()
          .then(() => setMusicPlaying(true))
          .catch(() => setMusicPlaying(false));
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      audioRef.current?.pause();
    };
  }, []);

  const handleEnvelopeComplete = useCallback(
    (withMusic: boolean) => {
      setEnvelopeOpen(false);
      setHeroRevealed(true);
      try {
        window.sessionStorage.setItem(`wedding_opened_${wedding.slug}`, "1");
      } catch {
        // ignore
      }
      if (withMusic) {
        startMusicFromGesture();
      }
    },
    [startMusicFromGesture, wedding.slug]
  );

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      window.sessionStorage.removeItem(`wedding_opened_${wedding.slug}`);
    } catch {
      // ignore
    }
    setEnvelopeOpen(true);
  }, [wedding.slug]);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          {/* Interactive Wax-Seal Envelope Gate */}
          {wedding.features.envelopeEnabled ? (
            <WaxSealEnvelope
              wedding={wedding}
              guestName={guestName}
              visible={envelopeOpen}
              onComplete={handleEnvelopeComplete}
            />
          ) : null}

          {/* Persistent Editorial Top Chrome */}
          <TopNavChrome
            wedding={wedding}
            activeTheme={theme}
            onChangeTheme={setTheme}
            onOpenGift={() => setGiftOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />

          <main>
            {/* 01. Editorial Magazine Hero */}
            <EditorialHero
              wedding={wedding}
              guestName={guestName}
              revealed={heroRevealed}
            />

            {/* 02. Formal Letterpress Invitation & Dual-Family Suite */}
            <FormalInvitation wedding={wedding} guestName={guestName} />

            {/* 03. Smart Wedding Countdown */}
            {wedding.features.countdownEnabled ? (
              <CountdownTimer wedding={wedding} />
            ) : null}

            {/* 04. Our Love Story Editorial Timeline */}
            {wedding.features.loveStoryEnabled ? (
              <LoveStory wedding={wedding} />
            ) : null}

            {/* 05. Multi-Mode Photo Gallery (Swipe, Polaroid, 35mm Film, Masonry, Storytelling, Lightbox) */}
            {wedding.features.galleryEnabled ? (
              <GallerySection wedding={wedding} />
            ) : null}

            {/* 06. Wedding Events & Day-Of Timeline */}
            {wedding.features.timelineEnabled ? (
              <EventSchedule wedding={wedding} preferredSide={preferredSide} />
            ) : null}

            {/* 07. Location & Navigation (Deferred Maps, Google Maps, Directions, Parking) */}
            {wedding.features.mapEnabled ? (
              <LocationNavigation wedding={wedding} />
            ) : null}

            {/* 08. Dress Code Guide */}
            {wedding.features.dressCodeEnabled ? (
              <DressCodeGuide wedding={wedding} />
            ) : null}

            {/* 09. Live RSVP Confirmation */}
            {wedding.features.rsvpEnabled ? (
              <RsvpForm
                wedding={wedding}
                guestName={guestName}
                onWishSubmitted={() => setWishRefreshSignal((n) => n + 1)}
              />
            ) : null}

            {/* 10. Moderated Wishes Guestbook */}
            {wedding.features.guestbookEnabled ? (
              <GuestbookSection
                wedding={wedding}
                guestName={guestName}
                refreshSignal={wishRefreshSignal}
              />
            ) : null}

            {/* 11. Frequently Asked Questions */}
            {wedding.features.faqEnabled ? (
              <FaqAccordion wedding={wedding} />
            ) : null}
          </main>

          {/* 12. Archival Keepsake Footer */}
          <FooterKeepsake
            wedding={wedding}
            onReplayEnvelope={handleReplayEnvelope}
            onOpenGift={() => setGiftOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />

          {/* Floating Gesture-Only Music Pill */}
          {wedding.features.musicEnabled && !envelopeOpen ? (
            <FloatingMusicPill
              title={wedding.music.title}
              artist={wedding.music.artist}
              playing={musicPlaying}
              error={musicError}
              onToggle={toggleMusic}
            />
          ) : null}

          {/* Modals */}
          {wedding.features.giftBoxEnabled ? (
            <GiftBoxModal
              wedding={wedding}
              open={giftOpen}
              onClose={() => setGiftOpen(false)}
            />
          ) : null}

          {wedding.features.qrShareEnabled ? (
            <ShareQrModal
              wedding={wedding}
              open={shareOpen}
              onClose={() => setShareOpen(false)}
            />
          ) : null}
        </div>
      </ToastProvider>
    </MotionConfig>
  );
}
