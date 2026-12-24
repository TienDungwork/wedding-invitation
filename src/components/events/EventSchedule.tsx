"use client";

import {
  CalendarPlus,
  Camera,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Music,
  Sparkles,
  Utensils,
  Wine,
} from "lucide-react";
import { useState } from "react";
import type { WeddingConfig, WeddingEvent } from "@/config/schema";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buildGoogleCalendarUrl } from "@/lib/utils/ics";

interface EventScheduleProps {
  wedding: WeddingConfig;
  preferredSide: "both" | "groom" | "bride";
}

function TimelineIcon({ kind }: { kind: WeddingEvent["timeline"][number]["icon"] }) {
  const cls = "w-4 h-4 text-[var(--accent-wax)]";
  switch (kind) {
    case "welcome":
      return <Sparkles className={cls} strokeWidth={1.6} />;
    case "photo":
      return <Camera className={cls} strokeWidth={1.6} />;
    case "dining":
      return <Utensils className={cls} strokeWidth={1.6} />;
    case "toast":
      return <Wine className={cls} strokeWidth={1.6} />;
    case "music":
      return <Music className={cls} strokeWidth={1.6} />;
    default:
      return <Heart className={cls} strokeWidth={1.6} />;
  }
}

export function EventSchedule({ wedding, preferredSide }: EventScheduleProps) {
  const enabledEvents = wedding.events.filter((e) => e.enabled);
  const initialIndex = Math.max(
    0,
    enabledEvents.findIndex((e) =>
      preferredSide === "both"
        ? e.type === "groom-reception"
        : e.side === preferredSide
    )
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const activeEvent = enabledEvents[selectedIndex] ?? enabledEvents[0];

  if (!activeEvent) return null;

  return (
    <section
      id="timeline"
      className="py-[72px] md:py-[112px] lg:py-[136px] px-5 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[980px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow="CHƯƠNG 03 · LỊCH TRÌNH NGÀY CƯỚI"
            heading="Thời Gian & Nghi Lễ"
            subtitle="Mỗi sự kiện đều được sắp xếp chỉn chu để Quý khách dễ dàng lưu lịch và thuận tiện di chuyển."
          />
        </EditorialReveal>

        {/* Multi-Event Switcher Tabs (only shown when > 1 enabled event) */}
        {enabledEvents.length > 1 ? (
          <div
            role="tablist"
            aria-label="Chọn sự kiện đám cưới"
            className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8"
          >
            {enabledEvents.map((ev, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`min-h-[44px] px-5 py-2 rounded-[4px] border text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[var(--ink-primary)] text-[var(--ink-inverse)] border-[var(--ink-primary)]"
                      : "bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--ink-primary)]"
                  }`}
                >
                  {ev.title}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Active Event Details + Chronological Timeline */}
        <EditorialReveal key={activeEvent.id}>
          <div className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] shadow-[var(--shadow-card)] overflow-hidden">
            {/* Event Summary Header */}
            <div className="p-6 sm:p-9 bg-[var(--bg-surface)]/75 border-b border-[var(--border-hairline)] flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent-brass-text)]">
                  {activeEvent.eyebrow}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] mt-1.5 leading-[1.24]">
                  {activeEvent.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)]">
                    <Clock className="w-4 h-4 text-[var(--accent-wax)]" strokeWidth={1.6} />
                    <span className="tabular-nums">{activeEvent.timeDisplay}</span> ·{" "}
                    {activeEvent.weekdayDisplay}, {activeEvent.dateDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[var(--accent-wax)]" strokeWidth={1.6} />
                    <span>{activeEvent.venueName}</span>
                  </span>
                </div>
                {activeEvent.lunarDateDisplay ? (
                  <p className="font-editorial italic text-xs text-[var(--ink-muted)] mt-1.5">
                    {activeEvent.lunarDateDisplay}
                  </p>
                ) : null}
              </div>

              {/* Save-the-Date / Add to Calendar Actions */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={`/api/calendar?slug=${encodeURIComponent(wedding.slug)}&eventId=${encodeURIComponent(activeEvent.id)}`}
                  download
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[4px] bg-[var(--ink-primary)] text-[var(--ink-inverse)] text-xs font-medium tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
                >
                  <CalendarPlus className="w-4 h-4" strokeWidth={1.6} />
                  <span>Tải Lịch (.ics)</span>
                </a>
                <a
                  href={buildGoogleCalendarUrl(wedding, activeEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[4px] border border-[var(--border-input)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[var(--bg-surface)] transition-colors"
                >
                  <span>Google Calendar</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Chronological Day-Of Timeline */}
            <div className="p-6 sm:p-9">
              {activeEvent.timeline.length > 0 ? (
                <ol className="relative border-l border-[var(--border-hairline)] ml-4 space-y-8">
                  {activeEvent.timeline.map((step, i) => (
                    <li key={`${step.time}-${i}`} className="pl-7 relative">
                      <span
                        className="absolute -left-[17px] top-0.5 w-8 h-8 rounded-full bg-[var(--bg-canvas)] border border-[var(--accent-brass-foil)] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <TimelineIcon kind={step.icon} />
                      </span>
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent-brass-text)] tabular-nums">
                        {step.time}
                      </p>
                      <h4 className="font-editorial text-lg font-medium text-[var(--ink-primary)] mt-1">
                        {step.title}
                      </h4>
                      {step.description ? (
                        <p className="text-sm text-[var(--ink-secondary)] mt-1 leading-relaxed max-w-xl">
                          {step.description}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-[var(--ink-muted)] italic">
                  Chi tiết khung giờ sẽ được cập nhật sớm.
                </p>
              )}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
