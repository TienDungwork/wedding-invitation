"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FaqAccordion({ wedding }: { wedding: WeddingConfig }) {
  const [openId, setOpenId] = useState<string | null>(
    wedding.faq.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="py-16 md:py-24 px-5 bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[780px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow={wedding.faq.eyebrow}
            heading={wedding.faq.heading}
          />
        </EditorialReveal>

        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {wedding.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left min-h-[56px] cursor-pointer group"
                >
                  <span className="font-editorial text-base sm:text-lg font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-wax)] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--ink-muted)] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[var(--accent-wax)]" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm sm:text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
