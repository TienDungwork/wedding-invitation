"use client";

import { useEffect, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import {
  computeCountdown,
  padTwoDigits,
  type CountdownSnapshot,
} from "@/lib/utils/format";

interface CountdownTimerProps {
  wedding: WeddingConfig;
}

export function CountdownTimer({ wedding }: CountdownTimerProps) {
  const { countdown } = wedding;
  const [snapshot, setSnapshot] = useState<CountdownSnapshot | null>(null);

  useEffect(() => {
    const update = () => setSnapshot(computeCountdown(countdown.targetIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [countdown.targetIso]);

  const units = [
    { label: "Ngày", value: snapshot ? String(snapshot.days).padStart(2, "0") : "--" },
    { label: "Giờ", value: snapshot ? padTwoDigits(snapshot.hours) : "--" },
    { label: "Phút", value: snapshot ? padTwoDigits(snapshot.minutes) : "--" },
    { label: "Giây", value: snapshot ? padTwoDigits(snapshot.seconds) : "--" },
  ];

  return (
    <section
      id="countdown"
      aria-label="Đếm ngược ngày cưới"
      className="py-16 md:py-24 px-5 bg-[var(--bg-canvas)]"
    >
      <EditorialReveal className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-[var(--accent-brass-text)]">
          {countdown.eyebrow}
        </p>

        {snapshot?.phase === "completed" ? (
          <div className="mt-5 max-w-xl mx-auto">
            <h2
              className="font-display text-[var(--ink-primary)] leading-[1.22]"
              style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.85rem)" }}
            >
              {countdown.postWeddingHeading}
            </h2>
            <p className="font-editorial italic text-[var(--ink-secondary)] mt-4 leading-relaxed">
              {countdown.postWeddingMessage}
            </p>
          </div>
        ) : snapshot?.phase === "wedding-day" ? (
          <div className="mt-5 max-w-xl mx-auto">
            <h2
              className="font-display text-[var(--accent-wax)] leading-[1.22]"
              style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.85rem)" }}
            >
              {countdown.weddingDayMessage}
            </h2>
          </div>
        ) : (
          <>
            <h2
              className="font-display font-normal text-[var(--ink-primary)] leading-[1.22] mt-3"
              style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.75rem)" }}
            >
              {countdown.heading}
            </h2>
            <p className="font-editorial italic text-sm sm:text-base text-[var(--ink-secondary)] mt-2">
              {countdown.subtitle}
            </p>

            {/* Luxury Editorial Timepiece Strip */}
            <div className="mt-10 grid grid-cols-4 max-w-2xl mx-auto border-y border-[var(--border-hairline)] py-7 sm:py-9 divide-x divide-[var(--border-hairline)]">
              {units.map((unit) => (
                <div key={unit.label} className="px-2 sm:px-6 flex flex-col items-center">
                  <span
                    className="font-editorial font-normal tabular-nums text-[var(--ink-primary)] leading-[1.15]"
                    style={{ fontSize: "clamp(1.95rem, 5vw, 3.45rem)" }}
                  >
                    {unit.value}
                  </span>
                  <span className="mt-2.5 text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </EditorialReveal>
    </section>
  );
}
