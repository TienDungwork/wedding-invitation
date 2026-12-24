"use client";

import { Check, Copy, Gift, MailOpen, QrCode, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface FooterKeepsakeProps {
  wedding: WeddingConfig;
  onReplayEnvelope: () => void;
  onOpenGift: () => void;
  onOpenShare: () => void;
}

export function FooterKeepsake({
  wedding,
  onReplayEnvelope,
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
    <footer className="bg-[var(--bg-surface)] paper-grain border-t border-[var(--border-hairline)] pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] px-5 text-center">
      <div className="max-w-2xl mx-auto">
        <p className="font-display text-4xl sm:text-5xl text-[var(--ink-primary)] tracking-[0.06em]">
          {wedding.couple.monogram}
        </p>

        <p className="font-editorial italic text-base text-[var(--ink-secondary)] mt-4">
          {wedding.couple.partnerA.shortName} &amp; {wedding.couple.partnerB.shortName} ·{" "}
          <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
        </p>

        <div className="w-12 h-px bg-[var(--accent-brass-foil)] mx-auto my-6" />

        {/* Interactive Keepsake Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyHashtag}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-medium tracking-[0.08em] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            {copiedHash ? (
              <Check className="w-3.5 h-3.5 text-[var(--state-success)]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[var(--accent-brass-text)]" />
            )}
            <span>{wedding.couple.hashtag}</span>
          </button>

          {wedding.features.giftBoxEnabled ? (
            <button
              type="button"
              onClick={onOpenGift}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-wax)] hover:text-[var(--accent-wax)] transition-colors cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>{wedding.giftBox.ctaLabel}</span>
            </button>
          ) : null}

          {wedding.features.qrShareEnabled ? (
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Mã QR &amp; Chia Sẻ</span>
            </button>
          ) : null}

          {wedding.features.envelopeEnabled ? (
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <MailOpen className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Mở Lại Phong Bì</span>
            </button>
          ) : null}
        </div>

        {/* Discreet Demo Notice & Admin Entry */}
        {wedding.meta.isDemo && wedding.meta.demoNotice ? (
          <p className="mt-8 text-xs text-[var(--ink-muted)] max-w-lg mx-auto leading-relaxed">
            {wedding.meta.demoNotice}
          </p>
        ) : null}

        <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-[var(--ink-muted)]">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors py-2"
          >
            <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Quản trị lời chúc &amp; RSVP</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
