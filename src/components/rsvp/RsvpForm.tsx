"use client";

import { AlertCircle, Check, Loader2, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { BotanicalCornerFlourish } from "@/components/ui/BotanicalMotifs";
import { Button } from "@/components/ui/Button";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/ToastProvider";
import { RsvpReceipt, type RsvpReceiptData } from "./RsvpReceipt";

interface RsvpFormProps {
  wedding: WeddingConfig;
  guestName: string | null;
  onWishSubmitted?: () => void;
}

export function RsvpForm({
  wedding,
  guestName,
  onWishSubmitted,
}: RsvpFormProps) {
  const enabledEvents = wedding.events.filter((e) => e.enabled);
  const { showToast } = useToast();

  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState(guestName ?? "");
  const [phone, setPhone] = useState("");
  const [attendance, setAttendance] = useState<"attending" | "declined">(
    "attending"
  );
  const [partySize, setPartySize] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    enabledEvents.slice(0, 2).map((e) => e.id)
  );
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [wishMessage, setWishMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<RsvpReceiptData | null>(null);
  const [summaryCount, setSummaryCount] = useState<number | null>(null);

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/api/rsvp?slug=${encodeURIComponent(wedding.slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.summary) {
          setSummaryCount(data.summary.totalAttendingGuests);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [wedding.slug, receipt]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    // Client-side immediate validation for smooth UX (server re-validates strictly)
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.guestName = "Vui lòng nhập họ và tên của bạn.";
    }
    if (phone.trim().length > 0) {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        nextErrors.phone = "Số điện thoại cần từ 7 đến 15 chữ số.";
      }
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: wedding.slug,
          guestName: name.trim(),
          phone: phone.trim(),
          attendanceStatus: attendance,
          partySize: attendance === "attending" ? partySize : 0,
          eventIds: attendance === "attending" ? selectedEvents : [],
          dietaryNotes: dietaryNotes.trim(),
          wishMessage: wishMessage.trim(),
          website: honeypot,
          formLoadedAt,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data?.error || "Không thể gửi xác nhận lúc này. Vui lòng thử lại."
        );
        return;
      }

      setReceipt(data.receipt as RsvpReceiptData);
      showToast(
        data.receipt?.isUpdate
          ? "Đã cập nhật xác nhận tham dự"
          : "Đã ghi nhận xác nhận tham dự"
      );
      if (data.receipt?.wishRecorded && onWishSubmitted) {
        onWishSubmitted();
      }
    } catch {
      setFormError(
        "Mất kết nối mạng tạm thời. Dữ liệu bạn nhập vẫn được giữ nguyên — hãy thử gửi lại."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="py-[72px] md:py-[112px] lg:py-[136px] px-5 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[740px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow={wedding.rsvp.eyebrow}
            heading={wedding.rsvp.heading}
            subtitle={wedding.rsvp.subtitle}
          />
        </EditorialReveal>

        {summaryCount !== null && summaryCount > 0 ? (
          <p className="text-center text-xs tracking-[0.14em] uppercase text-[var(--ink-muted)] -mt-6 mb-8 tabular-nums">
            Hiện có {summaryCount} khách mời đã xác nhận chung vui
          </p>
        ) : null}

        <EditorialReveal delay={0.06}>
          {receipt ? (
            <RsvpReceipt
              receipt={receipt}
              events={enabledEvents}
              onEdit={() => {
                setReceipt(null);
                setFormLoadedAt(Date.now());
              }}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] shadow-[var(--shadow-card)] p-6 sm:p-10 space-y-6 overflow-hidden"
            >
              <BotanicalCornerFlourish
                position="top-right"
                className="opacity-35"
              />
              {/* Hidden honeypot input (must stay empty for genuine guests) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="rsvp-website">Website</label>
                <input
                  id="rsvp-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {formError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-[4px] bg-[var(--state-error-bg)] border border-[var(--state-error)]/25 text-sm text-[var(--state-error)]"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              ) : null}

              {/* Guest Full Name */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-sm font-medium text-[var(--ink-primary)] mb-2"
                >
                  Họ và tên Quý khách{" "}
                  <span className="text-[var(--accent-wax)]">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.guestName)}
                  aria-describedby={
                    fieldErrors.guestName ? "rsvp-name-err" : undefined
                  }
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập họ và tên của bạn"
                  className="w-full min-h-[48px] px-4 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)] transition-colors"
                />
                {fieldErrors.guestName ? (
                  <p
                    id="rsvp-name-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--state-error)]"
                  >
                    {fieldErrors.guestName}
                  </p>
                ) : null}
              </div>

              {/* Optional Phone */}
              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="block text-sm font-medium text-[var(--ink-primary)] mb-2"
                >
                  Số điện thoại{" "}
                  <span className="text-xs font-normal text-[var(--ink-muted)]">
                    (Không bắt buộc — giúp gia đình tiện liên hệ &amp; tránh gửi trùng)
                  </span>
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  inputMode="tel"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={
                    fieldErrors.phone ? "rsvp-phone-err" : undefined
                  }
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full min-h-[48px] px-4 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)] transition-colors"
                />
                {fieldErrors.phone ? (
                  <p
                    id="rsvp-phone-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--state-error)]"
                  >
                    {fieldErrors.phone}
                  </p>
                ) : null}
              </div>

              {/* Attendance Radio Cards */}
              <fieldset>
                <legend className="block text-sm font-medium text-[var(--ink-primary)] mb-2.5">
                  Quý khách có thể thu xếp tham dự không?{" "}
                  <span className="text-[var(--accent-wax)]">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        val: "attending" as const,
                        label: "Hân hạnh tham dự",
                        sub: "Sẽ có mặt chung vui cùng hai bạn",
                      },
                      {
                        val: "declined" as const,
                        label: "Rất tiếc không thể dự",
                        sub: "Gửi lời chúc phúc từ xa",
                      },
                    ] as const
                  ).map((opt) => {
                    const selected = attendance === opt.val;
                    return (
                      <label
                        key={opt.val}
                        className={`relative flex items-start gap-3 p-4 min-h-[60px] rounded-[4px] border cursor-pointer transition-all ${
                          selected
                            ? "border-[var(--accent-wax)] bg-[var(--bg-surface)]/75 ring-1 ring-[var(--accent-wax)]"
                            : "border-[var(--border-input)] hover:border-[var(--ink-primary)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendanceStatus"
                          value={opt.val}
                          checked={selected}
                          onChange={() => {
                            setAttendance(opt.val);
                            if (opt.val === "attending" && partySize < 1) {
                              setPartySize(1);
                            }
                          }}
                          className="mt-1 accent-[var(--accent-wax)]"
                        />
                        <span>
                          <span className="block text-sm font-medium text-[var(--ink-primary)]">
                            {opt.label}
                          </span>
                          <span className="block text-xs text-[var(--ink-muted)] mt-0.5">
                            {opt.sub}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Party Size Stepper & Multi-Event Selection (only when attending) */}
              {attendance === "attending" ? (
                <div className="space-y-6 pt-1">
                  <div>
                    <label className="block text-sm font-medium text-[var(--ink-primary)] mb-2">
                      Tổng số lượng khách tham dự (bao gồm bạn)
                    </label>
                    <div className="inline-flex items-center border border-[var(--border-input)] rounded-[4px] bg-[var(--bg-canvas)]">
                      <button
                        type="button"
                        onClick={() =>
                          setPartySize((n) => Math.max(1, n - 1))
                        }
                        disabled={partySize <= 1}
                        aria-label="Giảm số lượng khách"
                        className="w-12 h-12 flex items-center justify-center text-[var(--ink-primary)] disabled:opacity-35 hover:bg-[var(--bg-surface)] cursor-pointer transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="min-w-[96px] text-center text-base font-medium tabular-nums text-[var(--ink-primary)]">
                        {partySize} khách
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPartySize((n) =>
                            Math.min(wedding.rsvp.maxGuestsPerInvite, n + 1)
                          )
                        }
                        disabled={partySize >= wedding.rsvp.maxGuestsPerInvite}
                        aria-label="Tăng số lượng khách"
                        className="w-12 h-12 flex items-center justify-center text-[var(--ink-primary)] disabled:opacity-35 hover:bg-[var(--bg-surface)] cursor-pointer transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-1.5">
                      Tối đa {wedding.rsvp.maxGuestsPerInvite} khách theo mỗi thiệp mời.
                    </p>
                  </div>

                  {enabledEvents.length > 1 ? (
                    <fieldset>
                      <legend className="block text-sm font-medium text-[var(--ink-primary)] mb-2.5">
                        Quý khách dự kiến tham dự sự kiện nào?
                      </legend>
                      <div className="space-y-2">
                        {enabledEvents.map((ev) => {
                          const checked = selectedEvents.includes(ev.id);
                          return (
                            <label
                              key={ev.id}
                              className={`flex items-center gap-3 p-3.5 rounded-[4px] border cursor-pointer transition-colors ${
                                checked
                                  ? "border-[var(--accent-wax)]/75 bg-[var(--bg-surface)]/55"
                                  : "border-[var(--border-hairline)] hover:border-[var(--border-input)]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(ev.id)}
                                className="sr-only"
                              />
                              <span
                                className={`w-5 h-5 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors ${
                                  checked
                                    ? "bg-[var(--accent-wax)] border-[var(--accent-wax)] text-[var(--ink-inverse)]"
                                    : "border-[var(--border-input)] bg-white"
                                }`}
                                aria-hidden="true"
                              >
                                {checked ? (
                                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                                ) : null}
                              </span>
                              <span className="text-sm text-[var(--ink-primary)]">
                                <span className="font-medium">{ev.title}</span>{" "}
                                <span className="text-xs text-[var(--ink-muted)]">
                                  ({ev.dateDisplay} · {ev.timeDisplay})
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ) : null}

                  <div>
                    <label
                      htmlFor="rsvp-dietary"
                      className="block text-sm font-medium text-[var(--ink-primary)] mb-2"
                    >
                      Ghi chú đặc biệt{" "}
                      <span className="text-xs font-normal text-[var(--ink-muted)]">
                        (Không bắt buộc)
                      </span>
                    </label>
                    <input
                      id="rsvp-dietary"
                      type="text"
                      maxLength={240}
                      value={dietaryNotes}
                      onChange={(e) => setDietaryNotes(e.target.value)}
                      placeholder={wedding.rsvp.dietaryPlaceholder}
                      className="w-full min-h-[48px] px-4 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)] transition-colors"
                    />
                  </div>
                </div>
              ) : null}

              {/* Optional Accompanying Wish */}
              <div>
                <label
                  htmlFor="rsvp-wish"
                  className="block text-sm font-medium text-[var(--ink-primary)] mb-2"
                >
                  Gửi kèm lời chúc{" "}
                  <span className="text-xs font-normal text-[var(--ink-muted)]">
                    (Không bắt buộc)
                  </span>
                </label>
                <textarea
                  id="rsvp-wish"
                  rows={3}
                  maxLength={500}
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder={wedding.rsvp.wishPlaceholder}
                  className="w-full px-4 py-3 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)] transition-colors resize-y"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="accent"
                  fullWidth
                  disabled={submitting}
                  className="min-h-[50px] text-xs uppercase tracking-[0.14em]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang Gửi Phản Hồi...</span>
                    </>
                  ) : (
                    <span>Gửi Xác Nhận Tham Dự</span>
                  )}
                </Button>
                <p className="text-center text-xs text-[var(--ink-muted)] mt-3">
                  Hạn phản hồi: {wedding.rsvp.deadlineDisplay} · Thông tin cá nhân của Quý khách luôn được bảo mật tuyệt đối.
                </p>
              </div>
            </form>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
