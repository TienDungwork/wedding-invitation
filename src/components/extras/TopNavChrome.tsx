"use client";

import { Gift, Menu, Palette, QrCode, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ThemePreset, WeddingConfig } from "@/config/schema";

interface TopNavChromeProps {
  wedding: WeddingConfig;
  activeTheme: ThemePreset;
  activeSectionId?: string;
  onChangeTheme: (preset: ThemePreset) => void;
  onOpenGift: () => void;
  onOpenShare: () => void;
}

const THEME_LABELS: Array<{ id: ThemePreset; label: string; dot: string }> = [
  { id: "sage-editorial", label: "Sage Editorial", dot: "#879B83" },
  { id: "cinematic-memory", label: "Forest 35mm", dot: "#465B49" },
  { id: "modern-romantic", label: "Botanical Mist", dot: "#A8B9A0" },
];

export function TopNavChrome({
  wedding,
  activeTheme,
  activeSectionId,
  onChangeTheme,
  onOpenGift,
  onOpenShare,
}: TopNavChromeProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { id: "story", label: "Câu Chuyện", enabled: wedding.features.loveStoryEnabled },
    { id: "countdown", label: "Đếm Ngược", enabled: wedding.features.countdownEnabled },
    { id: "timeline", label: "Lịch Trình", enabled: wedding.features.timelineEnabled },
    { id: "invitation", label: "Gia Đình", enabled: true },
    { id: "gallery", label: "Album Ảnh", enabled: wedding.features.galleryEnabled },
    { id: "location", label: "Địa Điểm", enabled: wedding.features.mapEnabled },
    { id: "rsvp", label: "RSVP", enabled: wedding.features.rsvpEnabled },
    { id: "guestbook", label: "Lời Chúc", enabled: wedding.features.guestbookEnabled },
  ].filter((item) => item.enabled);

  // On mobile (< 1024px) at scroll top, float transparently over the full-bleed Hero photo
  const isTransparentHeroMobile = !scrolled && !drawerOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        isTransparentHeroMobile
          ? "bg-transparent lg:bg-[var(--bg-canvas)]/90 lg:backdrop-blur-md lg:border-b lg:border-[var(--border-hairline)]/85"
          : "bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]/85"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Monogram Home Link */}
        <a
          href="#hero"
          className={`inline-flex items-center gap-2 min-h-[44px] pr-2 shrink-0 transition-colors ${
            isTransparentHeroMobile
              ? "text-[var(--warm-white)] lg:text-[var(--ink-primary)] drop-shadow-[0_1px_4px_rgba(24,33,26,0.45)] lg:drop-shadow-none"
              : "text-[var(--ink-primary)]"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isTransparentHeroMobile
                ? "bg-[var(--sage-pale)] lg:bg-[var(--sage-deep)]"
                : "bg-[var(--sage-deep)]"
            }`}
            aria-hidden="true"
          />
          <span className="font-display text-xl sm:text-2xl tracking-[0.06em]">
            {wedding.couple.monogram}
          </span>
          <span
            className={`hidden sm:inline text-[11px] tracking-[0.18em] uppercase border-l pl-2.5 tabular-nums ${
              isTransparentHeroMobile
                ? "text-[var(--warm-white)]/85 border-white/30 lg:text-[var(--muted-olive)] lg:border-[var(--border-hairline)]"
                : "text-[var(--muted-olive)] border-[var(--border-hairline)]"
            }`}
          >
            {wedding.couple.weddingDateDisplay}
          </span>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav
          aria-label="Điều hướng thiệp cưới"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {navLinks.map((link) => {
            const isCurrent = activeSectionId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative text-[11.5px] font-medium tracking-[0.14em] uppercase transition-colors py-2 ${
                  isCurrent
                    ? "text-[var(--dark-forest)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--dark-forest)]"
                }`}
              >
                {link.label}
                {isCurrent ? (
                  <span
                    className="absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[var(--sage-deep)] rounded-full"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right Actions (Theme Preview, Gift, Share QR, Mobile Menu) */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 relative">
          {wedding.theme.allowGuestThemePreview ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((v) => !v)}
                aria-label="Đổi sắc độ bảng màu Sage"
                aria-expanded={themeMenuOpen}
                className={`inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-colors cursor-pointer ${
                  isTransparentHeroMobile
                    ? "text-[var(--warm-white)] hover:bg-white/15 lg:text-[var(--ink-secondary)] lg:hover:bg-[var(--bg-surface)] lg:hover:text-[var(--dark-forest)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--dark-forest)]"
                }`}
                title="Đổi sắc độ hiển thị"
              >
                <Palette className="w-[18px] h-[18px]" strokeWidth={1.6} />
              </button>

              {themeMenuOpen ? (
                <div className="absolute right-0 mt-2 w-52 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] shadow-[var(--shadow-card)] p-1.5 z-50">
                  <p className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    Sắc Độ Sage Green
                  </p>
                  {THEME_LABELS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onChangeTheme(item.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 min-h-[40px] rounded-[4px] text-xs font-medium text-left transition-colors cursor-pointer ${
                        activeTheme === item.id
                          ? "bg-[var(--bg-surface)] text-[var(--dark-forest)]"
                          : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-soft)]"
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: item.dot }}
                      />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {wedding.features.giftBoxEnabled ? (
            <button
              type="button"
              onClick={onOpenGift}
              aria-label="Mở hộp mừng cưới"
              className={`inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-colors cursor-pointer ${
                isTransparentHeroMobile
                  ? "text-[var(--warm-white)] hover:bg-white/15 lg:text-[var(--ink-secondary)] lg:hover:bg-[var(--bg-surface)] lg:hover:text-[var(--dark-forest)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--dark-forest)]"
              }`}
              title="Hộp mừng cưới"
            >
              <Gift className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
          ) : null}

          {wedding.features.qrShareEnabled ? (
            <button
              type="button"
              onClick={onOpenShare}
              aria-label="Chia sẻ và mã QR thiệp cưới"
              className={`inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-colors cursor-pointer ${
                isTransparentHeroMobile
                  ? "text-[var(--warm-white)] hover:bg-white/15 lg:text-[var(--ink-secondary)] lg:hover:bg-[var(--bg-surface)] lg:hover:text-[var(--dark-forest)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--dark-forest)]"
              }`}
              title="Chia sẻ thiệp & mã QR"
            >
              <QrCode className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? "Đóng menu" : "Mở menu điều hướng"}
            aria-expanded={drawerOpen}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-colors cursor-pointer ${
              isTransparentHeroMobile
                ? "text-[var(--warm-white)] hover:bg-white/15"
                : "text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
            }`}
          >
            {drawerOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Panel */}
      {drawerOpen ? (
        <nav
          aria-label="Menu di động"
          className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/98 backdrop-blur-md px-4 py-3.5 shadow-lg"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center min-h-[44px] px-3 rounded-[4px] text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  activeSectionId === link.id
                    ? "bg-[var(--bg-surface)] text-[var(--dark-forest)]"
                    : "text-[var(--ink-primary)] hover:bg-[var(--bg-surface-soft)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
