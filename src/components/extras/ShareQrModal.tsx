"use client";

import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { QrCodeSvg } from "@/components/ui/QrCodeSvg";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface ShareQrModalProps {
  wedding: WeddingConfig;
  open: boolean;
  onClose: () => void;
}

export function ShareQrModal({ wedding, open, onClose }: ShareQrModalProps) {
  const { showToast } = useToast();
  const [baseUrl, setBaseUrl] = useState("");
  const [customGuest, setCustomGuest] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(`${window.location.origin}${window.location.pathname}`);
    }
  }, [open]);

  const shareUrl = useMemo(() => {
    if (!baseUrl) return "";
    const trimmed = customGuest.trim();
    if (!trimmed) return baseUrl;
    const url = new URL(baseUrl);
    url.searchParams.set("guest", trimmed);
    return url.toString();
  }, [baseUrl, customGuest]);

  const handleCopy = async () => {
    if (!shareUrl) return;
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setCopied(true);
      showToast("Đã sao chép đường link thiệp cưới");
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleNativeShare = async () => {
    if (!shareUrl) return;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: wedding.seo.title,
          text: wedding.seo.description,
          url: shareUrl,
        });
        return;
      } catch {
        // User canceled or unsupported -> fallback to copy
      }
    }
    await handleCopy();
  };

  const facebookShareUrl = shareUrl
    ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    : "#";

  const zaloShareUrl = shareUrl
    ? `https://zalo.me/share/?url=${encodeURIComponent(shareUrl)}`
    : "#";

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="CHIA SẺ THIỆP MỜI"
      title="Mã QR & Đường Link Cá Nhân Hóa"
    >
      <div className="space-y-5">
        <div className="flex flex-col items-center">
          {shareUrl ? (
            <QrCodeSvg
              value={shareUrl}
              size={184}
              label="Mã QR dẫn đến thiệp cưới"
              downloadFileName={`thiep-cuoi-${wedding.slug}.png`}
              showDownload
            />
          ) : null}
        </div>

        {/* Personalized Guest Link Generator */}
        <div>
          <label
            htmlFor="share-guest-input"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1.5"
          >
            Cá nhân hóa tên khách mời (Tùy chọn)
          </label>
          <input
            id="share-guest-input"
            type="text"
            maxLength={50}
            value={customGuest}
            onChange={(e) => setCustomGuest(e.target.value)}
            placeholder="Nhập tên khách mời cần gửi..."
            className="w-full min-h-[44px] px-3.5 rounded-[4px] bg-[var(--bg-canvas)] border border-[var(--border-input)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        {/* Read-only URL preview + copy */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            aria-label="Đường dẫn thiệp cưới"
            className="flex-1 min-h-[44px] px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] truncate"
          />
          <Button variant="primary" onClick={handleCopy} className="shrink-0 px-4">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "Đã chép" : "Sao chép"}</span>
          </Button>
        </div>

        {/* Share Channels (Zalo, Facebook, Native Share) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
          <a
            href={zaloShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              // Zalo web share also benefits from link on clipboard for direct chat paste
              void copyTextSafely(shareUrl);
            }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[4px] border border-[var(--border-input)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors"
          >
            <span>Chia sẻ Zalo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href={facebookShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[4px] border border-[var(--border-input)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors"
          >
            <span>Facebook</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[4px] bg-[var(--accent-wax)] text-[var(--ink-inverse)] text-xs font-medium hover:bg-[var(--accent-wax-hover)] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Chia Sẻ Nhanh</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
