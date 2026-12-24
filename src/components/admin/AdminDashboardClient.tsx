"use client";

import { Check, LogOut, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatWishDate } from "@/lib/utils/format";

interface DashboardData {
  slug: string;
  availableSlugs: string[];
  summary: {
    attendingSubmissions: number;
    declinedSubmissions: number;
    totalAttendingGuests: number;
  };
  rsvps: Array<{
    id: string;
    guestName: string;
    phoneMasked: string | null;
    attendanceStatus: "attending" | "declined";
    partySize: number;
    dietaryNotes: string | null;
    updatedAt: string;
  }>;
  wishes: Array<{
    id: string;
    authorName: string;
    relationship: string | null;
    message: string;
    moderationStatus: "pending" | "approved" | "rejected";
    source: "guestbook" | "rsvp";
    createdAt: string;
  }>;
}

export function AdminDashboardClient({
  initialSlug,
  availableSlugs,
}: {
  initialSlug: string;
  availableSlugs: string[];
}) {
  const [slug, setSlug] = useState(initialSlug);
  const [csrfToken, setCsrfToken] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const ensureCsrf = useCallback(async () => {
    const res = await fetch("/api/admin/csrf");
    if (res.ok) {
      const json = await res.json();
      setCsrfToken(json.csrfToken);
      return json.csrfToken as string;
    }
    return null;
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/dashboard?slug=${encodeURIComponent(slug)}`
      );
      if (res.status === 401) {
        window.location.reload();
        return;
      }
      if (!res.ok) throw new Error("Không tải được dữ liệu.");
      const json = (await res.json()) as DashboardData;
      setData(json);
    } catch {
      setError("Không thể tải dữ liệu quản trị.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    void ensureCsrf();
    void loadDashboard();
  }, [ensureCsrf, loadDashboard]);

  const handleModerate = async (
    wishId: string,
    status: "approved" | "rejected"
  ) => {
    const token = csrfToken || (await ensureCsrf());
    if (!token) return;

    const res = await fetch(`/api/admin/wishes/${encodeURIComponent(wishId)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": token,
      },
      body: JSON.stringify({ slug, status }),
    });
    if (res.ok) {
      await loadDashboard();
    }
  };

  const handleLogout = async () => {
    const token = csrfToken || (await ensureCsrf());
    await fetch("/api/admin/logout", {
      method: "POST",
      headers: token ? { "X-CSRF-Token": token } : {},
    });
    window.location.href = "/admin";
  };

  return (
    <div className="max-w-5xl mx-auto px-5 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-brass-text)]">
            HOST MODERATION WORKBENCH
          </p>
          <h1 className="font-display text-3xl text-[var(--ink-primary)] mt-1">
            Quản Lý RSVP &amp; Sổ Lưu Bút
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Chọn thiệp cưới"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="min-h-[44px] px-3 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-sm"
          >
            {availableSlugs.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <Button variant="secondary" onClick={loadDashboard} className="px-4">
            <RefreshCw className="w-4 h-4" />
            <span>Làm mới</span>
          </Button>

          <Button variant="primary" onClick={handleLogout} className="px-4">
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </Button>
        </div>
      </div>

      {error ? (
        <div className="p-4 rounded-[4px] bg-[var(--state-error-bg)] text-sm text-[var(--state-error)]">
          {error}
        </div>
      ) : null}

      {loading && !data ? (
        <p className="text-sm text-[var(--ink-muted)]">Đang tải dữ liệu...</p>
      ) : data ? (
        <>
          {/* Summary KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Tổng Khách Tham Dự
              </p>
              <p className="font-editorial text-3xl text-[var(--accent-wax)] mt-2 tabular-nums">
                {data.summary.totalAttendingGuests}
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Lượt Xác Nhận Tham Dự
              </p>
              <p className="font-editorial text-3xl text-[var(--ink-primary)] mt-2 tabular-nums">
                {data.summary.attendingSubmissions}
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Không Thể Tham Dự
              </p>
              <p className="font-editorial text-3xl text-[var(--ink-secondary)] mt-2 tabular-nums">
                {data.summary.declinedSubmissions}
              </p>
            </div>
          </div>

          {/* Wishes Moderation Queue */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">
              Kiểm Duyệt Lời Chúc ({data.wishes.length})
            </h2>
            {data.wishes.length === 0 ? (
              <p className="text-sm text-[var(--ink-muted)] italic">
                Chưa có lời chúc nào từ khách mời.
              </p>
            ) : (
              <div className="space-y-3">
                {data.wishes.map((w) => (
                  <div
                    key={w.id}
                    className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[var(--ink-primary)]">
                          {w.authorName}
                        </span>
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full uppercase tracking-wider font-medium ${
                            w.moderationStatus === "approved"
                              ? "bg-[var(--state-success-bg)] text-[var(--state-success)]"
                              : w.moderationStatus === "rejected"
                                ? "bg-[var(--state-error-bg)] text-[var(--state-error)]"
                                : "bg-[var(--state-warning-bg)] text-[var(--state-warning)]"
                          }`}
                        >
                          {w.moderationStatus}
                        </span>
                        <span className="text-xs text-[var(--ink-muted)]">
                          {formatWishDate(w.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--ink-secondary)]">
                        {w.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {w.moderationStatus !== "approved" ? (
                        <Button
                          variant="primary"
                          onClick={() => handleModerate(w.id, "approved")}
                          className="px-3.5 text-xs"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Duyệt</span>
                        </Button>
                      ) : null}
                      {w.moderationStatus !== "rejected" ? (
                        <Button
                          variant="secondary"
                          onClick={() => handleModerate(w.id, "rejected")}
                          className="px-3.5 text-xs"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Ẩn</span>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Masked RSVP Table */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">
              Danh Sách Phản Hồi RSVP ({data.rsvps.length})
            </h2>
            {data.rsvps.length === 0 ? (
              <p className="text-sm text-[var(--ink-muted)] italic">
                Chưa có phản hồi RSVP nào.
              </p>
            ) : (
              <div className="overflow-x-auto bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px]">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[var(--bg-surface)] text-xs uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--border-hairline)]">
                    <tr>
                      <th className="px-4 py-3">Khách mời</th>
                      <th className="px-4 py-3">Điện thoại (Ẩn bớt)</th>
                      <th className="px-4 py-3">Trạng thái</th>
                      <th className="px-4 py-3">Số khách</th>
                      <th className="px-4 py-3">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {data.rsvps.map((r) => (
                      <tr key={r.id}>
                        <td className="px-4 py-3 font-medium">{r.guestName}</td>
                        <td className="px-4 py-3 tabular-nums text-[var(--ink-muted)]">
                          {r.phoneMasked || "—"}
                        </td>
                        <td className="px-4 py-3">
                          {r.attendanceStatus === "attending"
                            ? "Tham dự"
                            : "Không dự"}
                        </td>
                        <td className="px-4 py-3 tabular-nums">{r.partySize}</td>
                        <td className="px-4 py-3 text-[var(--ink-secondary)]">
                          {r.dietaryNotes || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : null}

      <div className="pt-4 border-t border-[var(--border-hairline)]">
        <Link
          href="/"
          className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] underline underline-offset-4"
        >
          ← Xem trang thiệp cưới công khai
        </Link>
      </div>
    </div>
  );
}
