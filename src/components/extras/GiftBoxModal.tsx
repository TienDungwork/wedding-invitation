"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { Modal } from "@/components/ui/Modal";
import { QrCodeSvg } from "@/components/ui/QrCodeSvg";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface GiftBoxModalProps {
  wedding: WeddingConfig;
  open: boolean;
  onClose: () => void;
}

export function GiftBoxModal({ wedding, open, onClose }: GiftBoxModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedAcc, setCopiedAcc] = useState(false);
  const { showToast } = useToast();

  const accounts = wedding.giftBox.accounts;
  const active = accounts[activeIndex] ?? accounts[0];
  if (!active) return null;

  const handleCopyNumber = async () => {
    const cleanNum = active.accountNumber.replace(/\s+/g, "");
    const ok = await copyTextSafely(cleanNum);
    if (ok) {
      setCopiedAcc(true);
      showToast("Đã sao chép số tài khoản");
      window.setTimeout(() => setCopiedAcc(false), 2400);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={wedding.giftBox.eyebrow}
      title={wedding.giftBox.heading}
    >
      <p className="font-editorial italic text-sm text-[var(--ink-secondary)] leading-relaxed mb-5">
        {wedding.giftBox.subtitle}
      </p>

      {accounts.length > 1 ? (
        <div
          role="tablist"
          className="grid grid-cols-2 gap-2 p-1 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] mb-6"
        >
          {accounts.map((acc, idx) => (
            <button
              key={acc.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => {
                setActiveIndex(idx);
                setCopiedAcc(false);
              }}
              className={`min-h-[42px] px-3 rounded-[3px] text-xs font-medium transition-colors cursor-pointer ${
                idx === activeIndex
                  ? "bg-[var(--ink-primary)] text-[var(--ink-inverse)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {acc.sideLabel}
            </button>
          ))}
        </div>
      ) : null}

      <div className="bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[6px] p-5 text-center space-y-4">
        <QrCodeSvg
          value={active.qrPayload}
          size={180}
          label={`Mã QR mừng cưới ${active.sideLabel}`}
          downloadFileName={`mung-cuoi-${active.id}.png`}
          showDownload
        />

        <div className="space-y-1.5 text-sm pt-2 border-t border-[var(--border-hairline)]">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--accent-brass-text)] font-medium">
            {active.bankName}
          </p>
          <p className="font-semibold text-[var(--ink-primary)]">
            {active.accountHolder}
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <span className="font-editorial text-lg tracking-[0.06em] tabular-nums text-[var(--ink-primary)]">
              {active.accountNumber}
            </span>
            <button
              type="button"
              onClick={handleCopyNumber}
              aria-label="Sao chép số tài khoản"
              className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-[4px] border border-[var(--border-input)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              {copiedAcc ? (
                <Check className="w-3.5 h-3.5 text-[var(--state-success)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedAcc ? "Đã chép" : "Sao chép"}</span>
            </button>
          </div>
          {active.branch ? (
            <p className="text-xs text-[var(--ink-muted)]">{active.branch}</p>
          ) : null}
        </div>
      </div>

      {wedding.giftBox.demoDisclaimer ? (
        <p className="mt-4 text-[11px] text-center text-[var(--state-warning)] bg-[var(--state-warning-bg)] rounded-[4px] px-3 py-2">
          {wedding.giftBox.demoDisclaimer}
        </p>
      ) : null}
    </Modal>
  );
}
