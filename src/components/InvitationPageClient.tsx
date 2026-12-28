"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { ThemePreset, WeddingConfig } from "@/config/schema";
import { WaxSealEnvelope } from "@/components/envelope/WaxSealEnvelope";
import { EventSchedule } from "@/components/events/EventSchedule";
import { LocationNavigation } from "@/components/events/LocationNavigation";
import { CinematicScrollControl } from "@/components/extras/CinematicScrollControl";
import { DressCodeGuide } from "@/components/extras/DressCodeGuide";
import { FaqAccordion } from "@/components/extras/FaqAccordion";
import { FloatingMusicPill } from "@/components/extras/FloatingMusicPill";
import { FooterKeepsake } from "@/components/extras/FooterKeepsake";
import { GiftBoxModal } from "@/components/extras/GiftBoxModal";
import { ShareQrModal } from "@/components/extras/ShareQrModal";
import { TopNavChrome } from "@/components/extras/TopNavChrome";
import { YouTubeAudioBridge } from "@/components/extras/YouTubeAudioBridge";
import { GallerySection } from "@/components/gallery/GallerySection";
import { GuestbookSection } from "@/components/guestbook/GuestbookSection";
import { EditorialHero } from "@/components/hero/EditorialHero";
import { CountdownTimer } from "@/components/invitation/CountdownTimer";
import { FormalInvitation } from "@/components/invitation/FormalInvitation";
import { RsvpForm } from "@/components/rsvp/RsvpForm";
import { LoveStory } from "@/components/story/LoveStory";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { useCinematicAutoScroll } from "@/hooks/useCinematicAutoScroll";
import { useWeddingAudio } from "@/hooks/useWeddingAudio";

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

  // Sync Sage Green theme attribute onto <html>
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

  // Guided wedding-film section sequence (matches Phase 9 Section 5 specification)
  const guidedSectionIds = useMemo(() => {
    const ids: string[] = ["hero"];
    if (wedding.features.loveStoryEnabled) ids.push("story");
    if (wedding.features.countdownEnabled) ids.push("countdown");
    if (wedding.features.timelineEnabled) ids.push("timeline");
    ids.push("invitation");
    if (wedding.features.galleryEnabled) ids.push("gallery");
    if (wedding.features.mapEnabled) ids.push("location");
    if (wedding.features.dressCodeEnabled) ids.push("dresscode");
    if (wedding.features.rsvpEnabled) ids.push("rsvp");
    if (wedding.features.guestbookEnabled) ids.push("guestbook");
    return ids;
  }, [wedding.features]);

  // Singleton-safe wedding audio player (Official YouTube Lễ Đường + local MP3 fallback)
  const audio = useWeddingAudio({
    src: wedding.music.src,
    youtubeVideoId: wedding.music.youtubeVideoId,
    slug: wedding.slug,
    enabled: wedding.features.musicEnabled,
    targetVolume: 0.3,
    fadeInMs: 2200,
  });

  // Hybrid cinematic guided scroll controller (auto-starts after envelope open; yields immediately to manual scroll)
  const cinematic = useCinematicAutoScroll({
    sectionIds: guidedSectionIds,
    slug: wedding.slug,
    suspended: envelopeOpen || giftOpen || shareOpen,
  });

  // Triggered synchronously inside the click event of "Mở Thiệp Mời" / wax seal
  const handleEnvelopeOpenGesture = useCallback(
    (withMusic: boolean) => {
      // Begin unveiling Hero right behind the parting gatefold wings so there is zero blank pause
      setHeroRevealed(true);
      if (withMusic) {
        audio.startFromGesture();
      }
    },
    [audio]
  );

  // Triggered once envelope choreography concludes
  const handleEnvelopeComplete = useCallback(
    ({ withAutoScroll }: { withAutoScroll: boolean }) => {
      setEnvelopeOpen(false);
      setHeroRevealed(true);
      try {
        window.sessionStorage.setItem(`wedding_opened_${wedding.slug}`, "1");
      } catch {
        // ignore
      }
      if (withAutoScroll) {
        cinematic.start();
      }
    },
    [cinematic, wedding.slug]
  );

  const handleReplayEnvelope = useCallback(() => {
    cinematic.pause();
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      window.sessionStorage.removeItem(`wedding_opened_${wedding.slug}`);
      window.sessionStorage.removeItem(`wedding_autoscroll_${wedding.slug}`);
    } catch {
      // ignore
    }
    setEnvelopeOpen(true);
  }, [cinematic, wedding.slug]);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="min-h-[100svh] min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          {/* Interactive Sage Green Botanical Envelope Gate */}
          {wedding.features.envelopeEnabled ? (
            <WaxSealEnvelope
              wedding={wedding}
              guestName={guestName}
              visible={envelopeOpen}
              onOpenGesture={handleEnvelopeOpenGesture}
              onComplete={handleEnvelopeComplete}
            />
          ) : null}

          {/* Persistent Editorial Top Chrome */}
          <TopNavChrome
            wedding={wedding}
            activeTheme={theme}
            activeSectionId={cinematic.activeSectionId}
            onChangeTheme={setTheme}
            onOpenGift={() => setGiftOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />

          <main>
            {/* 01. HERO — Full-viewport Sage Editorial Cover & Couple Names */}
            <EditorialHero
              wedding={wedding}
              guestName={guestName}
              revealed={heroRevealed}
            />

            {/* 02. OUR STORY — Couple Introduction & Botanical Editorial Timeline */}
            {wedding.features.loveStoryEnabled ? (
              <LoveStory wedding={wedding} />
            ) : null}

            {/* 03. WEDDING COUNTDOWN — Sage Green Timepiece Band */}
            {wedding.features.countdownEnabled ? (
              <CountdownTimer wedding={wedding} />
            ) : null}

            {/* 04. WEDDING DETAILS — Ceremony Information & Day-Of Schedule */}
            {wedding.features.timelineEnabled ? (
              <EventSchedule wedding={wedding} preferredSide={preferredSide} />
            ) : null}

            {/* 05. FAMILY — Dual-Family Formal Letterpress Invitation */}
            <FormalInvitation wedding={wedding} guestName={guestName} />

            {/* 06. GALLERY — Multi-Mode Wedding Photography (Swipe, Polaroid, 35mm, Masonry, Storytelling, Lightbox) */}
            {wedding.features.galleryEnabled ? (
              <GallerySection wedding={wedding} />
            ) : null}

            {/* 07. LOCATION — Venue Cards, Deferred Interactive Map & Directions */}
            {wedding.features.mapEnabled ? (
              <LocationNavigation wedding={wedding} />
            ) : null}

            {/* 08. DRESS CODE — Sage Green Palette Swatch Guide */}
            {wedding.features.dressCodeEnabled ? (
              <DressCodeGuide wedding={wedding} />
            ) : null}

            {/* 09. RSVP — Real SQLite Attendance Confirmation */}
            {wedding.features.rsvpEnabled ? (
              <RsvpForm
                wedding={wedding}
                guestName={guestName}
                onWishSubmitted={() => setWishRefreshSignal((n) => n + 1)}
                onOpenGift={() => setGiftOpen(true)}
              />
            ) : null}

            {/* 10. WISHES — Moderated Digital Guestbook */}
            {wedding.features.guestbookEnabled ? (
              <GuestbookSection
                wedding={wedding}
                guestName={guestName}
                refreshSignal={wishRefreshSignal}
              />
            ) : null}

            {/* 11. FAQ — Helpful Guest Information */}
            {wedding.features.faqEnabled ? (
              <FaqAccordion wedding={wedding} />
            ) : null}
          </main>

          {/* 12. Archival Botanical Keepsake Footer */}
          <FooterKeepsake
            wedding={wedding}
            onReplayEnvelope={handleReplayEnvelope}
            onRestartPresentation={cinematic.restart}
            onOpenGift={() => setGiftOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />

          {/* Floating Guided Presentation Control (bottom-left, safe-area aware) */}
          <CinematicScrollControl
            status={cinematic.status}
            activeSectionId={cinematic.activeSectionId}
            activeIndex={cinematic.activeIndex}
            totalSections={cinematic.totalSections}
            visible={!envelopeOpen && !giftOpen && !shareOpen}
            onPause={cinematic.pause}
            onResume={cinematic.resume}
            onDisable={cinematic.disable}
          />

          {/* Official YouTube Audio Bridge for Lễ Đường — KAI ĐINH (mounts only after user gesture) */}
          {wedding.features.musicEnabled &&
          wedding.music.youtubeVideoId &&
          audio.mode === "youtube" ? (
            <YouTubeAudioBridge
              videoId={wedding.music.youtubeVideoId}
              title={wedding.music.title}
              artist={wedding.music.artist}
              activated={audio.youtubeActivated}
              playing={audio.playing}
              volumePct={35}
              expanded={audio.youtubeExpanded}
              onCloseExpanded={() => audio.setYoutubeExpanded(false)}
              onStateChange={audio.handleYouTubeStateChange}
            />
          ) : null}

          {/* Floating Gesture-Only Music Pill (bottom-right, safe-area aware) */}
          {wedding.features.musicEnabled && !envelopeOpen ? (
            <FloatingMusicPill
              title={wedding.music.title}
              artist={wedding.music.artist}
              playing={audio.playing}
              error={audio.error}
              hasVideoPreview={
                Boolean(wedding.music.youtubeVideoId) && audio.mode === "youtube"
              }
              videoExpanded={audio.youtubeExpanded}
              onToggle={audio.toggle}
              onToggleVideoPreview={() =>
                audio.setYoutubeExpanded(!audio.youtubeExpanded)
              }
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
