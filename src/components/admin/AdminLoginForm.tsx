"use client";

import { AlertCircle, Lock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [passphrase, setPassphrase] = useState("");
  const [csrfToken, setCsrfToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/csrf")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.csrfToken) setCsrfToken(d.csrfToken);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!csrfToken) {
      setError("Chưa khởi tạo mã bảo mật phiên. Vui lòng tải lại trang.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
        body: JSON.stringify({ passphrase }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || "Đăng nhập không thành công.");
        return;
      }
      window.location.reload();
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="letterpress-frame max-w-md w-full p-8 sm:p-10">
      <div className="w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] mx-auto flex items-center justify-center mb-4">
        <Lock className="w-5 h-5 text-[var(--accent-wax)]" strokeWidth={1.6} />
      </div>
      <h1 className="font-display text-3xl text-center text-[var(--ink-primary)]">
        Cổng Quản Trị Gia Đình
      </h1>
      <p className="text-xs text-center text-[var(--ink-muted)] mt-2 leading-relaxed">
        Dành riêng cho cô dâu chú rể kiểm duyệt sổ lưu bút và theo dõi danh sách khách RSVP.
      </p>

      {!configured ? (
        <div className="mt-6 p-4 rounded-[4px] bg-[var(--state-warning-bg)] text-xs text-[var(--state-warning)] leading-relaxed">
          Máy chủ chưa thiết lập biến môi trường{" "}
          <code className="font-mono font-semibold">WEDDING_ADMIN_PASSPHRASE</code>{" "}
          (tối thiểu 12 ký tự). Hãy cấu hình trong <code className="font-mono">.env.local</code> để kích hoạt đăng nhập quản trị.
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 p-3.5 rounded-[4px] bg-[var(--state-error-bg)] text-xs text-[var(--state-error)]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-passphrase"
            className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
          >
            Mật khẩu quản trị
          </label>
          <input
            id="admin-passphrase"
            type="password"
            required
            minLength={12}
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            placeholder="Nhập mật khẩu tối thiểu 12 ký tự"
            className="w-full min-h-[48px] px-3.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-input)] text-base"
          />
        </div>
        <Button
          type="submit"
          variant="accent"
          fullWidth
          disabled={loading || !configured}
        >
          {loading ? "Đang xác thực..." : "Đăng Nhập"}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/"
          className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] underline underline-offset-4"
        >
          ← Quay lại thiệp cưới
        </Link>
      </div>
    </div>
  );
}
