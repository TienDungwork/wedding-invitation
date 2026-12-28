"use client";

import { MapPin } from "lucide-react";
import Image from "next/image";
import type { WeddingConfig } from "@/config/schema";
import { BotanicalCornerFlourish } from "@/components/ui/BotanicalMotifs";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface LoveStoryProps {
  wedding: WeddingConfig;
}

export function LoveStory({ wedding }: LoveStoryProps) {
  const { story } = wedding;

  return (
    <section
      id="story"
      className="relative py-16 md:py-24 lg:py-32 px-5 bg-[var(--bg-canvas)] overflow-hidden"
    >
      <BotanicalCornerFlourish
        position="top-right"
        className="opacity-35 hidden md:block"
      />

      <div className="max-w-[1120px] mx-auto relative z-10">
        <EditorialReveal>
          <SectionHeader
            eyebrow={story.eyebrow}
            heading={story.heading}
            subtitle={story.subtitle}
          />
        </EditorialReveal>

        {/* Editorial Botanical Timeline Container */}
        <div className="relative mt-8 md:mt-14 pl-5 sm:pl-6 md:pl-0">
          {/* Mobile left vertical Sage hairline */}
          <div
            className="md:hidden absolute left-[7px] top-3 bottom-3 w-px bg-[var(--sage-soft)]/75"
            aria-hidden="true"
          />
          {/* Desktop center architectural vertical Sage hairline */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-[var(--sage-soft)]/70 -translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-24">
            {story.milestones.map((milestone, index) => {
              const isReversed = index % 2 === 1;
              return (
                <EditorialReveal
                  key={milestone.id}
                  delay={0.05}
                  className="relative"
                >
                  {/* Mobile timeline node marker */}
                  <div
                    className="md:hidden absolute -left-[20px] sm:-left-[24px] top-3 w-4 h-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--sage-deep)] flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--dark-forest)]" />
                  </div>
                  {/* Desktop botanical timeline node marker */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--sage-deep)] items-center justify-center z-10 shadow-xs"
                    aria-hidden="true"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--dark-forest)]" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center">
                    {/* Photo Column */}
                    <div
                      className={`md:col-span-6 ${
                        isReversed ? "md:order-2 md:pl-10" : "md:order-1 md:pr-10"
                      }`}
                    >
                      <div className="relative bg-[var(--bg-elevated)] p-2.5 sm:p-3 border border-[var(--border-hairline)] rounded-[3px] shadow-[var(--shadow-card)]">
                        <div
                          className="relative w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface)]"
                          style={{
                            aspectRatio: `${milestone.image.width} / ${milestone.image.height}`,
                            maxHeight: "480px",
                          }}
                        >
                          <Image
                            src={milestone.image.src}
                            alt={milestone.image.alt}
                            fill
                            sizes="(min-width: 768px) 44vw, 92vw"
                            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                            style={{ objectPosition: milestone.image.focalPoint }}
                          />
                        </div>
                        <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[var(--muted-olive)]">
                          <span className="tabular-nums">
                            CHƯƠNG {milestone.chapterNumber}
                          </span>
                          <span>{milestone.dateLabel}</span>
                        </div>
                      </div>
                    </div>

                    {/* Narrative Column */}
                    <div
                      className={`md:col-span-6 ${
                        isReversed
                          ? "md:order-1 md:pr-10 md:text-right"
                          : "md:order-2 md:pl-10 md:text-left"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isReversed ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="font-display italic text-3xl text-[var(--sage-soft)] select-none">
                          {milestone.chapterNumber}
                        </span>
                        <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)]">
                          {milestone.dateLabel}
                        </span>
                      </div>

                      <h3
                        className="font-display font-normal text-[var(--ink-primary)] mt-2.5 leading-[1.22]"
                        style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.35rem)" }}
                      >
                        {milestone.title}
                      </h3>

                      {milestone.subtitle ? (
                        <p className="text-xs tracking-[0.18em] uppercase text-[var(--ink-muted)] mt-1">
                          {milestone.subtitle}
                        </p>
                      ) : null}

                      <div
                        className={`w-10 h-px bg-[var(--sage-soft)] my-4 sm:my-5 ${
                          isReversed ? "md:ml-auto" : ""
                        }`}
                        aria-hidden="true"
                      />

                      <p className="font-editorial text-[15px] sm:text-[17px] leading-[1.82] text-[var(--ink-secondary)]">
                        {milestone.narrative}
                      </p>

                      {milestone.location ? (
                        <p
                          className={`mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] ${
                            isReversed ? "md:justify-end" : ""
                          }`}
                        >
                          <MapPin
                            className="w-3.5 h-3.5 text-[var(--sage-deep)] shrink-0"
                            strokeWidth={1.6}
                          />
                          <span>{milestone.location}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
