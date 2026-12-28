"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, eyebrow, children }: ModalProps) {
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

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

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={title}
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
            className="relative z-10 w-full sm:max-w-[520px] max-h-[90dvh] overflow-y-auto bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-t-[16px] sm:rounded-[8px] shadow-2xl p-6 sm:p-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.3, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 mb-6">
              <div>
                {eyebrow ? (
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-brass-text)]">
                    {eyebrow}
                  </p>
                ) : null}
                <h3 className="font-display text-2xl sm:text-3xl leading-[1.2] text-[var(--ink-primary)] mt-1">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 -mt-1 rounded-full text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
