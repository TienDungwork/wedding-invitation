"use client";

import { useEffect, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalCornerFlourish,
  BotanicalSprigDivider,
  OrganicSectionWave,
} from "@/components/ui/BotanicalMotifs";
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
      className="relative bg-[var(--bg-canvas)]"
    >
      <OrganicSectionWave fillVar="var(--bg-surface)" />

      <div className="relative bg-[var(--bg-surface)] paper-grain py-14 sm:py-20 md:py-24 px-5 overflow-hidden">
        <BotanicalCornerFlourish position="top-left" className="opacity-55" />
        <BotanicalCornerFlourish position="bottom-right" className="opacity-55" />

        <EditorialReveal className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-[var(--dark-forest)]">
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
              <BotanicalSprigDivider className="my-4" />
              <p className="font-editorial italic text-[var(--ink-secondary)] leading-relaxed">
                {countdown.postWeddingMessage}
              </p>
            </div>
          ) : snapshot?.phase === "wedding-day" ? (
            <div className="mt-5 max-w-xl mx-auto">
              <h2
                className="font-display text-[var(--dark-forest)] leading-[1.22]"
                style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.85rem)" }}
              >
                {countdown.weddingDayMessage}
              </h2>
            </div>
          ) : (
            <>
              <h2
                className="font-display font-normal text-[var(--ink-primary)] leading-[1.2] mt-2.5 text-balance"
                style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)" }}
              >
                {countdown.heading}
              </h2>
              <BotanicalSprigDivider className="mt-3.5" />
              <p className="font-editorial italic text-sm sm:text-base text-[var(--ink-secondary)] mt-3">
                {countdown.subtitle}
              </p>

              {/* Framed Warm White Botanical Editorial Timepiece */}
              <div className="mt-9 sm:mt-11 max-w-2xl mx-auto bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[4px] shadow-[var(--shadow-card)] p-2">
                <div className="border border-[var(--sage-soft)]/50 py-6 sm:py-8 grid grid-cols-4 divide-x divide-[var(--border-hairline)]">
                  {units.map((unit) => (
                    <div
                      key={unit.label}
                      className="px-1.5 sm:px-6 flex flex-col items-center justify-center"
                    >
                      <span
                        className="font-display font-normal tabular-nums text-[var(--dark-forest)] leading-[1.1]"
                        style={{ fontSize: "clamp(2rem, 5.4vw, 3.65rem)" }}
                      >
                        {unit.value}
                      </span>
                      <span className="mt-2 text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </EditorialReveal>
      </div>

      <OrganicSectionWave fillVar="var(--bg-surface)" flip />
    </section>
  );
}
