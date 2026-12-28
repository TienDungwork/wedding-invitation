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

          <div className="grid grid-cols-5 gap-2 sm:flex sm:flex-wrap sm:items-start sm:justify-center sm:gap-8 mt-4 max-w-md sm:max-w-none mx-auto">
            {dressCode.swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col items-center gap-1.5 sm:gap-2 sm:w-24"
              >
                <span
                  className="w-11 h-11 sm:w-16 sm:h-16 rounded-full border border-[var(--border-hairline)] shadow-sm ring-2 sm:ring-4 ring-[var(--bg-elevated)]"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="text-[10.5px] sm:text-xs font-medium text-[var(--ink-primary)] leading-tight">
                  {swatch.name}
                </span>
                {swatch.note ? (
                  <span className="hidden sm:inline text-[11px] text-[var(--ink-muted)] leading-tight">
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
