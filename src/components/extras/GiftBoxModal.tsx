"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { QrCodeSvg } from "@/components/ui/QrCodeSvg";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface GiftBoxModalProps {
  wedding: WeddingConfig;
  open: boolean;
  onClose: () => void;
}

export function GiftBoxModal({ wedding, open, onClose }: GiftBoxModalProps) {
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedAcc, setCopiedAcc] = useState(false);
  const { showToast } = useToast();

  const accounts = wedding.giftBox.accounts;
  const active = accounts[activeIndex] ?? accounts[0];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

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
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={wedding.giftBox.heading}
        >
          <motion.div
            className="fixed inset-0 bg-[var(--bg-scrim)]/65 backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.24 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="relative z-10 w-full max-w-[460px] max-h-[92dvh] overflow-y-auto bg-[var(--warm-white)] border border-[var(--border-hairline)] rounded-[6px] shadow-2xl overflow-hidden focus:outline-none"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.28, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* Top full-bleed couple photo with floating close button */}
            <div className="relative w-full aspect-[4/3] bg-[var(--bg-surface)] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wedding.hero.coverImage.src}
                alt={wedding.hero.coverImage.alt}
                className="w-full h-full object-cover"
                style={{ objectPosition: wedding.hero.coverImage.focalPoint }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 hover:bg-white/95 text-[#1f1f1f] backdrop-blur-xs transition-colors cursor-pointer shadow-xs"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Bottom paper-grain gift QR & bank details */}
            <div className="bg-[var(--warm-white)] paper-grain px-5 py-6 sm:px-7 sm:py-8">
              {accounts.length > 1 ? (
                <div
                  role="tablist"
                  className="grid grid-cols-2 gap-2 p-1 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] mb-5"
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
                      className={`min-h-[40px] px-3 rounded-[3px] text-xs font-medium transition-colors cursor-pointer ${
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

              <div className="flex items-center gap-5 sm:gap-7">
                {/* Left: QR Code */}
                <div className="w-[132px] h-[132px] sm:w-[158px] sm:h-[158px] shrink-0 bg-white p-1.5 rounded-[4px] border border-[var(--border-hairline)]/60 shadow-xs flex items-center justify-center">
                  {active.pending ? (
                    <p className="text-xs text-center text-[var(--ink-muted)]">
                      Mã QR đang cập nhật
                    </p>
                  ) : active.qrImageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={active.qrImageSrc}
                      alt={`Mã QR mừng cưới ${active.sideLabel}`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <QrCodeSvg
                      value={active.qrPayload}
                      size={144}
                      label={`Mã QR mừng cưới ${active.sideLabel}`}
                    />
                  )}
                </div>

                {/* Right: Role, Name, Divider, Account Number & Bank */}
                <div className="flex-1 min-w-0 text-left">
                  <p className="font-script text-[30px] sm:text-[36px] text-[var(--ink-primary)] leading-none">
                    {active.sideLabel}
                  </p>

                  <p className="font-display text-[17px] sm:text-[21px] tracking-[0.04em] uppercase text-[var(--ink-primary)] mt-2.5 leading-snug break-words">
                    {active.accountHolder}
                  </p>

                  <div
                    className="w-full h-px bg-[var(--ink-primary)]/40 my-2.5"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    disabled={active.pending}
                    title="Nhấn để sao chép số tài khoản"
                    className="group inline-flex items-center gap-2 text-left cursor-pointer"
                  >
                    <span className="font-editorial text-[16px] sm:text-[18px] tracking-[0.04em] tabular-nums text-[var(--ink-primary)] group-hover:text-[var(--accent-wax)] transition-colors">
                      {active.accountNumber}
                    </span>
                    {active.pending ? null : copiedAcc ? (
                      <Check
                        className="w-3.5 h-3.5 text-[var(--state-success)] shrink-0"
                        strokeWidth={2}
                      />
                    ) : (
                      <Copy
                        className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-wax)] shrink-0 transition-colors"
                        strokeWidth={1.6}
                      />
                    )}
                  </button>

                  {active.pending ? null : (
                    <p className="font-editorial text-[15px] sm:text-[17px] text-[var(--ink-secondary)] mt-1">
                      {active.bankName}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
