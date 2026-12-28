"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalCornerFlourish,
  BotanicalSprigDivider,
  OrganicSectionWave,
} from "@/components/ui/BotanicalMotifs";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface FormalInvitationProps {
  wedding: WeddingConfig;
  guestName: string | null;
}

export function FormalInvitation({
  wedding,
  guestName,
}: FormalInvitationProps) {
  const { invitation, couple } = wedding;
  const enabledEvents = wedding.events.filter((e) => e.enabled);
  const displayGuest = guestName || invitation.defaultGuestName;

  return (
    <section id="invitation" className="relative bg-[var(--bg-canvas)]">
      <OrganicSectionWave fillVar="var(--bg-surface)" />

      <div className="py-16 md:py-24 lg:py-28 px-5 bg-[var(--bg-surface)] paper-grain">
        <div className="max-w-[920px] mx-auto">
          <EditorialReveal>
            <SectionHeader
              eyebrow={invitation.eyebrow}
              heading={invitation.heading}
            />
          </EditorialReveal>

          {/* Authentic Double-Border Botanical Letterpress Invitation Card */}
          <EditorialReveal delay={0.08}>
            <div className="letterpress-frame relative px-4 py-8 sm:px-12 sm:py-14 md:px-16 md:py-16 text-center overflow-hidden">
              <BotanicalCornerFlourish position="top-left" className="opacity-55" />
              <BotanicalCornerFlourish position="top-right" className="opacity-55" />
              <BotanicalCornerFlourish position="bottom-left" className="opacity-50" />
              <BotanicalCornerFlourish position="bottom-right" className="opacity-50" />

              <div className="relative z-10">
                {/* Authentic Side-by-Side Dual-Family Vietnamese Etiquette Header (2 cols on mobile & desktop) */}
                {invitation.layoutMode === "dual-vietnamese" ? (
                  <div className="grid grid-cols-2 divide-x divide-[var(--border-hairline)] pb-6 sm:pb-9 border-b border-[var(--border-hairline)]">
                    <div className="space-y-1 pr-3 sm:pr-10">
                      <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)]">
                        {invitation.groomFamily.sideLabel}
                      </p>
                      {invitation.groomFamily.fatherName ? (
                        <p className="font-editorial text-[13.5px] sm:text-[17px] font-medium text-[var(--ink-primary)] leading-snug">
                          {invitation.groomFamily.fatherName}
                        </p>
                      ) : null}
                      {invitation.groomFamily.motherName ? (
                        <p className="font-editorial text-[13.5px] sm:text-[17px] font-medium text-[var(--ink-primary)] leading-snug">
                          {invitation.groomFamily.motherName}
                        </p>
                      ) : null}
                      {invitation.groomFamily.address ? (
                        <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] pt-0.5 leading-snug">
                          {invitation.groomFamily.address}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1 pl-3 sm:pl-10">
                      <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)]">
                        {invitation.brideFamily.sideLabel}
                      </p>
                      {invitation.brideFamily.fatherName ? (
                        <p className="font-editorial text-[13.5px] sm:text-[17px] font-medium text-[var(--ink-primary)] leading-snug">
                          {invitation.brideFamily.fatherName}
                        </p>
                      ) : null}
                      {invitation.brideFamily.motherName ? (
                        <p className="font-editorial text-[13.5px] sm:text-[17px] font-medium text-[var(--ink-primary)] leading-snug">
                          {invitation.brideFamily.motherName}
                        </p>
                      ) : null}
                      {invitation.brideFamily.address ? (
                        <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] pt-0.5 leading-snug">
                          {invitation.brideFamily.address}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {/* Personalized Guest Salutation */}
                <div className="pt-6 sm:pt-9">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                    {invitation.salutationPrefix}
                  </p>
                  <p
                    className="font-display font-medium text-[var(--dark-forest)] mt-2 leading-[1.24]"
                    style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.25rem)" }}
                  >
                    {displayGuest}
                  </p>
                </div>

                <p className="font-editorial text-[15px] sm:text-[17px] leading-[1.85] text-[var(--ink-secondary)] max-w-xl mx-auto mt-4">
                  Trân trọng báo tin lễ thành hôn của hai con chúng tôi:
                </p>

                {/* Full Formal Names */}
                <div className="my-7 sm:my-8 py-6 border-y border-[var(--border-hairline)]/85">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-8">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted-olive)]">
                        {invitation.groomFamily.childRoleLabel}
                      </p>
                      <p
                        className="font-display font-normal text-[var(--ink-primary)] leading-[1.2] mt-1"
                        style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)" }}
                      >
                        {couple.partnerA.fullName}
                      </p>
                    </div>

                    <span
                      className="font-display italic text-3xl text-[var(--sage-deep)] select-none"
                      aria-hidden="true"
                    >
                      &amp;
                    </span>

                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted-olive)]">
                        {invitation.brideFamily.childRoleLabel}
                      </p>
                      <p
                        className="font-display font-normal text-[var(--ink-primary)] leading-[1.2] mt-1"
                        style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)" }}
                      >
                        {couple.partnerB.fullName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Formal Invitation Body */}
                <p className="font-editorial text-[15px] sm:text-[17px] leading-[1.85] text-[var(--ink-secondary)] max-w-xl mx-auto">
                  {invitation.formalBody}
                </p>

                {/* Multi-Event Overview Cards inside the Formal Suite */}
                <div
                  className={`grid grid-cols-1 ${
                    enabledEvents.length === 2
                      ? "md:grid-cols-2"
                      : enabledEvents.length >= 3
                        ? "md:grid-cols-3"
                        : "max-w-md mx-auto"
                  } gap-4 mt-9 text-left`}
                >
                  {enabledEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-[4px] p-5 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--muted-olive)]">
                          {ev.eyebrow}
                        </p>
                        <h3 className="font-editorial text-[17px] font-medium text-[var(--ink-primary)] mt-1.5 leading-[1.32]">
                          {ev.title}
                        </h3>
                        <div className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)]">
                          <div className="flex items-start gap-2">
                            <Calendar
                              className="w-4 h-4 text-[var(--sage-deep)] mt-0.5 shrink-0"
                              strokeWidth={1.6}
                            />
                            <div>
                              <p className="font-medium text-[var(--ink-primary)]">
                                {ev.weekdayDisplay}, {ev.dateDisplay}
                              </p>
                              {ev.lunarDateDisplay ? (
                                <p className="text-xs italic text-[var(--ink-muted)] mt-0.5">
                                  ({ev.lunarDateDisplay})
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock
                              className="w-4 h-4 text-[var(--sage-deep)] shrink-0"
                              strokeWidth={1.6}
                            />
                            <span className="tabular-nums">{ev.timeDisplay}</span>
                          </div>

                          <div className="flex items-start gap-2">
                            <MapPin
                              className="w-4 h-4 text-[var(--sage-deep)] mt-0.5 shrink-0"
                              strokeWidth={1.6}
                            />
                            <span>{ev.venueName}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <BotanicalSprigDivider className="mt-9 mb-4" />

                <p className="font-script text-2xl sm:text-3xl text-[var(--dark-forest)]">
                  {invitation.closingLine}
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>

      <OrganicSectionWave fillVar="var(--bg-surface)" flip />
    </section>
  );
}
