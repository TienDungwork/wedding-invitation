"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

interface WishFormProps {
  wedding: WeddingConfig;
  defaultAuthorName: string | null;
  onSuccess: () => void;
}

export function WishForm({
  wedding,
  defaultAuthorName,
  onSuccess,
}: WishFormProps) {
  const { showToast } = useToast();
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [authorName, setAuthorName] = useState(defaultAuthorName ?? "");
  const [relationship, setRelationship] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNote, setSuccessNote] = useState<string | null>(null);

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessNote(null);

    if (authorName.trim().length < 2) {
      setError("Vui lòng nhập tên của bạn (tối thiểu 2 ký tự).");
      return;
    }
    if (message.trim().length < 4) {
      setError("Vui lòng nhập lời chúc (tối thiểu 4 ký tự).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: wedding.slug,
          authorName: authorName.trim(),
          relationship: relationship.trim(),
          message: message.trim(),
          website: honeypot,
          formLoadedAt,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || "Không thể gửi lời chúc lúc này.");
        return;
      }

      setMessage("");
      setRelationship("");
      setSuccessNote(data.message);
      showToast("Đã gửi lời chúc thành công");
      onSuccess();
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại sau giây lát.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-4"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="wish-website">Website</label>
        <input
          id="wish-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <h3 className="font-display text-2xl text-[var(--ink-primary)]">
        Viết Lời Chúc Gửi Hai Bạn
      </h3>

      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2 p-3.5 rounded-[4px] bg-[var(--state-error-bg)] text-xs text-[var(--state-error)]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      ) : null}

      {successNote ? (
        <div
          role="status"
          className="flex items-start gap-2 p-3.5 rounded-[4px] bg-[var(--state-success-bg)] text-xs text-[var(--state-success)]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successNote}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="wish-author"
            className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
          >
            Tên của bạn <span className="text-[var(--accent-wax)]">*</span>
          </label>
          <input
            id="wish-author"
            type="text"
            required
            maxLength={80}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Ví dụ: Gia đình Anh Tuấn"
            className="w-full min-h-[46px] px-3.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)]"
          />
        </div>
        <div>
          <label
            htmlFor="wish-relation"
            className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
          >
            Mối quan hệ{" "}
            <span className="text-xs font-normal text-[var(--ink-muted)]">
              (Tùy chọn)
            </span>
          </label>
          <input
            id="wish-relation"
            type="text"
            maxLength={60}
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            placeholder="Bạn đại học, đồng nghiệp, họ hàng..."
            className="w-full min-h-[46px] px-3.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="wish-message"
          className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
        >
          Lời chúc phúc <span className="text-[var(--accent-wax)]">*</span>
        </label>
        <textarea
          id="wish-message"
          rows={3}
          required
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chúc hai bạn trăm năm hạnh phúc..."
          className="w-full px-3.5 py-3 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-wax)] resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[var(--ink-muted)] max-w-md">
          {wedding.guestbook.moderationNotice}
        </p>
        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          className="shrink-0 text-xs uppercase tracking-[0.12em]"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Đang Gửi...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Gửi Lời Chúc</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
