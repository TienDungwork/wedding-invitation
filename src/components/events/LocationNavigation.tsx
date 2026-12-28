"use client";

import {
  Car,
  Check,
  Copy,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  Navigation,
} from "lucide-react";
import { useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { OrganicSectionWave } from "@/components/ui/BotanicalMotifs";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/ToastProvider";
import { copyTextSafely } from "@/lib/utils/clipboard";

interface LocationNavigationProps {
  wedding: WeddingConfig;
}

export function LocationNavigation({ wedding }: LocationNavigationProps) {
  const mapLocations =
    wedding.locations && wedding.locations.length > 0
      ? wedding.locations
      : wedding.events.filter((e) => e.enabled);
  const [loadedMaps, setLoadedMaps] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleCopyAddress = async (id: string, address: string) => {
    const ok = await copyTextSafely(address);
    if (ok) {
      setCopiedId(id);
      showToast("Đã sao chép địa chỉ tổ chức");
      window.setTimeout(() => setCopiedId(null), 2400);
    } else {
      showToast("Không thể tự động sao chép, vui lòng chọn trực tiếp.", "info");
    }
  };

  return (
    <section id="location" className="relative bg-[var(--bg-canvas)]">
      <OrganicSectionWave fillVar="var(--bg-surface)" />
      <div className="py-16 md:py-24 px-5 bg-[var(--bg-surface)] paper-grain">
      <div className="max-w-[1120px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow="CHƯƠNG 06 · ĐỊA ĐIỂM & CHỈ ĐƯỜNG"
            heading="Bản Đồ Đến Nơi Tổ Chức"
            subtitle="Chạm mở bản đồ tương tác hoặc chỉ đường trực tiếp qua Google Maps để di chuyển thuận tiện nhất."
          />
        </EditorialReveal>

        <div
          className={`grid grid-cols-1 ${
            mapLocations.length === 2
              ? "lg:grid-cols-2"
              : mapLocations.length >= 3
                ? "md:grid-cols-2 lg:grid-cols-3"
                : "max-w-2xl mx-auto"
          } gap-6`}
        >
          {mapLocations.map((ev) => {
            const isMapActive = Boolean(loadedMaps[ev.id]);
            const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
              `${ev.mapCoordinates.lat},${ev.mapCoordinates.lng}`
            )}&z=16&output=embed`;

            return (
              <EditorialReveal key={ev.id}>
                <article className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full">
                  {/* Deferred Non-Scroll-Trapping Interactive Map Header */}
                  <div className="relative h-[190px] sm:h-[240px] bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] overflow-hidden">
                    {isMapActive ? (
                      <iframe
                        title={`Bản đồ ${ev.venueName}`}
                        src={embedSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center paper-grain relative">
                        {/* Decorative subtle architectural map grid */}
                        <div
                          className="absolute inset-0 opacity-30 pointer-events-none"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)",
                            backgroundSize: "36px 36px",
                          }}
                          aria-hidden="true"
                        />
                        <div className="relative z-10 w-12 h-12 rounded-full bg-[var(--bg-elevated)] border border-[var(--accent-brass-foil)] flex items-center justify-center shadow-sm mb-3">
                          <MapPin
                            className="w-5 h-5 text-[var(--accent-wax)]"
                            strokeWidth={1.6}
                          />
                        </div>
                        <p className="relative z-10 font-editorial font-medium text-[var(--ink-primary)] text-base">
                          {ev.venueName}
                        </p>
                        <p className="relative z-10 text-xs text-[var(--ink-muted)] mt-1 tabular-nums">
                          {ev.mapCoordinates.lat.toFixed(4)}° N,{" "}
                          {ev.mapCoordinates.lng.toFixed(4)}° E
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setLoadedMaps((prev) => ({ ...prev, [ev.id]: true }))
                          }
                          className="relative z-10 mt-4 inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-input)] text-xs font-medium tracking-[0.1em] uppercase text-[var(--ink-primary)] hover:border-[var(--accent-wax)] hover:text-[var(--accent-wax)] transition-colors cursor-pointer shadow-xs"
                        >
                          <MapIcon className="w-3.5 h-3.5" strokeWidth={1.6} />
                          <span>Tải Bản Đồ Tương Tác</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Venue Information & Action Buttons */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-brass-text)]">
                        {ev.dateDisplay ? `${ev.eyebrow} · ${ev.dateDisplay}` : ev.eyebrow}
                      </p>
                      <h3 className="font-display text-2xl text-[var(--ink-primary)] mt-1 leading-[1.24]">
                        {ev.venueName}
                      </h3>
                      {ev.hallName ? (
                        <p className="text-sm font-medium text-[var(--accent-wax)] mt-1">
                          {ev.hallName}
                        </p>
                      ) : null}

                      <p className="text-sm text-[var(--ink-secondary)] mt-3 leading-relaxed">
                        {ev.address}
                      </p>

                      {ev.parkingNote ? (
                        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-[4px] bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] leading-relaxed">
                          <Car
                            className="w-4 h-4 text-[var(--accent-brass-text)] shrink-0 mt-0.5"
                            strokeWidth={1.6}
                          />
                          <span>{ev.parkingNote}</span>
                        </div>
                      ) : null}
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
                      <a
                        href={ev.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-[4px] bg-[var(--accent-wax)] hover:bg-[var(--accent-wax-hover)] text-[var(--ink-inverse)] text-xs font-medium tracking-[0.1em] uppercase transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Chỉ Đường</span>
                      </a>
                      <a
                        href={ev.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 rounded-[4px] border border-[var(--border-input)] text-[var(--ink-primary)] text-[11px] sm:text-xs font-medium tracking-[0.08em] uppercase hover:bg-[var(--bg-surface)] transition-colors whitespace-nowrap"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyAddress(ev.id, ev.address)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[4px] border border-[var(--border-hairline)] sm:border-transparent text-[11px] sm:text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === ev.id ? (
                          <Check className="w-3.5 h-3.5 text-[var(--state-success)] shrink-0" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                        )}
                        <span>
                          {copiedId === ev.id ? "Đã Sao Chép" : "Sao Chép"}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
      </div>
      <OrganicSectionWave fillVar="var(--bg-surface)" flip />
    </section>
  );
}
