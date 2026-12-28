"use client";

import {
  Check,
  Copy,
  Gift,
  MailOpen,
  Play,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalSprigDivider,
  OrganicSectionWave,
} from "@/components/ui/BotanicalMotifs";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface FooterKeepsakeProps {
  wedding: WeddingConfig;
  onReplayEnvelope: () => void;
  onRestartPresentation?: () => void;
  onOpenGift: () => void;
  onOpenShare: () => void;
}

export function FooterKeepsake({
  wedding,
  onReplayEnvelope,
  onRestartPresentation,
  onOpenGift,
  onOpenShare,
}: FooterKeepsakeProps) {
  const [copiedHash, setCopiedHash] = useState(false);
  const { showToast } = useToast();

  const handleCopyHashtag = async () => {
    const ok = await copyTextSafely(wedding.couple.hashtag);
    if (ok) {
      setCopiedHash(true);
      showToast(`Đã sao chép ${wedding.couple.hashtag}`);
      window.setTimeout(() => setCopiedHash(false), 2400);
    }
  };

  return (
    <footer className="relative bg-[var(--bg-canvas)]">
      <OrganicSectionWave fillVar="var(--bg-surface)" />

      <div className="bg-[var(--bg-surface)] paper-grain pt-14 pb-[calc(6rem+env(safe-area-inset-bottom))] px-5 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-4xl sm:text-5xl text-[var(--dark-forest)] tracking-[0.06em]">
            {wedding.couple.monogram}
          </p>

          <p className="font-editorial italic text-base text-[var(--ink-secondary)] mt-3.5">
            {wedding.couple.partnerA.shortName} &amp; {wedding.couple.partnerB.shortName} ·{" "}
            <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
          </p>

          <BotanicalSprigDivider className="my-6" />

          {/* Interactive Keepsake Actions */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-sm sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={handleCopyHashtag}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[var(--ink-primary)] hover:border-[var(--dark-forest)] transition-colors cursor-pointer"
            >
              {copiedHash ? (
                <Check className="w-3.5 h-3.5 text-[var(--state-success)] shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--muted-olive)] shrink-0" />
              )}
              <span className="truncate">{wedding.couple.hashtag}</span>
            </button>

            {wedding.features.giftBoxEnabled ? (
              <button
                type="button"
                onClick={onOpenGift}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11px] sm:text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--dark-forest)] hover:text-[var(--dark-forest)] transition-colors cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span className="truncate">{wedding.giftBox.ctaLabel}</span>
              </button>
            ) : null}

            {wedding.features.qrShareEnabled ? (
              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11px] sm:text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--dark-forest)] transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span className="truncate">Mã QR &amp; Chia Sẻ</span>
              </button>
            ) : null}

            {onRestartPresentation ? (
              <button
                type="button"
                data-cinematic-control="true"
                onClick={onRestartPresentation}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11px] sm:text-xs font-medium text-[var(--dark-forest)] hover:border-[var(--dark-forest)] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span className="truncate">Trình Chiếu Lại</span>
              </button>
            ) : null}

            {wedding.features.envelopeEnabled ? (
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[11px] sm:text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--dark-forest)] transition-colors cursor-pointer"
              >
                <MailOpen className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span>Mở Lại Phong Bì</span>
              </button>
            ) : null}
          </div>

          {wedding.meta.isDemo && wedding.meta.demoNotice ? (
            <p className="mt-8 text-xs text-[var(--ink-muted)] max-w-lg mx-auto leading-relaxed">
              {wedding.meta.demoNotice}
            </p>
          ) : null}

          <div className="mt-6 flex items-center justify-center gap-4 text-[11px] text-[var(--ink-muted)]">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 hover:text-[var(--dark-forest)] transition-colors py-2"
            >
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Quản trị lời chúc &amp; RSVP</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
