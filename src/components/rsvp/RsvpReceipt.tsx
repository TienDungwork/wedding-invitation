"use client";

import { CheckCircle2, Edit3, Users } from "lucide-react";
import type { WeddingEvent } from "@/config/schema";
import { Button } from "@/components/ui/Button";

export interface RsvpReceiptData {
  id: string;
  guestName: string;
  phoneMasked: string | null;
  attendanceStatus: "attending" | "declined";
  partySize: number;
  eventIds: string[];
  isUpdate: boolean;
  wishRecorded: boolean;
  wishPendingModeration: boolean;
  updatedAt: string;
}

interface RsvpReceiptProps {
  receipt: RsvpReceiptData;
  events: WeddingEvent[];
  onEdit: () => void;
}

export function RsvpReceipt({ receipt, events, onEdit }: RsvpReceiptProps) {
  const selectedEventTitles = events
    .filter((ev) => receipt.eventIds.includes(ev.id))
    .map((ev) => ev.title);

  return (
    <div
      className="letterpress-frame p-7 sm:p-10 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="w-12 h-12 rounded-full bg-[var(--state-success-bg)] text-[var(--state-success)] mx-auto flex items-center justify-center">
        <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} />
      </div>

      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--state-success)] mt-4">
        {receipt.isUpdate
          ? "ĐÃ CẬP NHẬT PHẢN HỒI THÀNH CÔNG"
          : "ĐÃ GHI NHẬN XÁC NHẬN THAM DỰ"}
      </p>

      <h3 className="font-display text-3xl text-[var(--ink-primary)] mt-2 leading-[1.24]">
        Cảm ơn {receipt.guestName}!
      </h3>

      <p className="font-editorial italic text-sm sm:text-base text-[var(--ink-secondary)] mt-3 max-w-md mx-auto leading-relaxed">
        {receipt.attendanceStatus === "attending"
          ? "Chúng tôi vô cùng hân hạnh và mong chờ được đón tiếp bạn trong ngày trọng đại."
          : "Cảm ơn bạn đã báo trước. Dù không thể có mặt trực tiếp, tình cảm và lời chúc của bạn luôn rất đáng quý."}
      </p>

      <div className="mt-7 p-5 rounded-[4px] bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-left max-w-md mx-auto space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[var(--ink-muted)]">Trạng thái:</span>
          <span className="font-medium text-[var(--ink-primary)]">
            {receipt.attendanceStatus === "attending"
              ? "Sẽ tham dự"
              : "Rất tiếc không thể tham dự"}
          </span>
        </div>
        {receipt.attendanceStatus === "attending" ? (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[var(--ink-muted)]">Số lượng khách:</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] tabular-nums">
              <Users className="w-4 h-4 text-[var(--accent-wax)]" strokeWidth={1.6} />
              {receipt.partySize} khách
            </span>
          </div>
        ) : null}
        {receipt.phoneMasked ? (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[var(--ink-muted)]">Số điện thoại:</span>
            <span className="font-medium text-[var(--ink-primary)] tabular-nums">
              {receipt.phoneMasked}
            </span>
          </div>
        ) : null}
        {selectedEventTitles.length > 0 ? (
          <div className="pt-2 border-t border-[var(--border-hairline)]">
            <p className="text-xs text-[var(--ink-muted)] mb-1">
              Sự kiện đã đăng ký:
            </p>
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              {selectedEventTitles.join(" · ")}
            </p>
          </div>
        ) : null}
      </div>

      {receipt.wishRecorded ? (
        <p className="mt-5 text-xs text-[var(--state-warning)] bg-[var(--state-warning-bg)] border border-[var(--state-warning)]/20 rounded-[4px] px-4 py-2.5 max-w-md mx-auto">
          {receipt.wishPendingModeration
            ? "Lời chúc của bạn đã được lưu và sẽ hiển thị công khai trên sổ lưu bút sau khi cô dâu chú rể duyệt."
            : "Lời chúc của bạn đã được đăng lên sổ lưu bút!"}
        </p>
      ) : null}

      <div className="mt-7">
        <Button variant="secondary" onClick={onEdit}>
          <Edit3 className="w-4 h-4" strokeWidth={1.6} />
          <span>Chỉnh Sửa Phản Hồi</span>
        </Button>
      </div>
    </div>
  );
}
