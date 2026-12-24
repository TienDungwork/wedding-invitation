"use client";

import type { WeddingConfig } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function DressCodeGuide({ wedding }: { wedding: WeddingConfig }) {
  const { dressCode } = wedding;

  return (
    <section
      id="dresscode"
      className="py-16 md:py-24 px-5 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[820px] mx-auto text-center">
        <EditorialReveal>
          <SectionHeader
            eyebrow={dressCode.eyebrow}
            heading={dressCode.heading}
            subtitle={dressCode.description}
          />

          <div className="flex flex-wrap items-start justify-center gap-5 sm:gap-8 mt-4">
            {dressCode.swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col items-center gap-2 w-24"
              >
                <span
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[var(--border-hairline)] shadow-sm ring-4 ring-[var(--bg-elevated)]"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[var(--ink-primary)]">
                  {swatch.name}
                </span>
                {swatch.note ? (
                  <span className="text-[11px] text-[var(--ink-muted)] leading-tight">
                    {swatch.note}
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          {dressCode.avoidNote ? (
            <p className="mt-8 text-xs italic font-editorial text-[var(--ink-muted)]">
              * {dressCode.avoidNote}
            </p>
          ) : null}
        </EditorialReveal>
      </div>
    </section>
  );
}
