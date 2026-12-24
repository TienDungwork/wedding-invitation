import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] paper-grain flex items-center justify-center px-5 py-16">
      <div className="letterpress-frame max-w-md w-full px-8 py-12 text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-brass-text)]">
          404 · KHÔNG TÌM THẤY THIỆP
        </p>
        <h1 className="font-display text-4xl leading-[1.2] mt-4 text-[var(--ink-primary)]">
          Đường Dẫn Không Tồn Tại
        </h1>
        <div className="w-12 h-px bg-[var(--accent-brass-foil)] mx-auto my-6" />
        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Thiệp cưới bạn đang tìm có thể đã thay đổi địa chỉ hoặc chưa được kích
          hoạt. Vui lòng kiểm tra lại đường link hoặc trở về trang thiệp mẫu.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-7 rounded-[4px] bg-[var(--ink-primary)] text-[var(--ink-inverse)] text-sm font-medium tracking-[0.06em] uppercase hover:opacity-90 transition-opacity"
          >
            Về Trang Thiệp Chính
          </Link>
        </div>
      </div>
    </main>
  );
}
