import { formatWishDate } from "@/lib/utils/format";

export interface PublicWish {
  id: string;
  authorName: string;
  relationship: string | null;
  message: string;
  createdAt: string;
}

export function WishCard({ wish }: { wish: PublicWish }) {
  return (
    <article className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between h-full">
      <div>
        <span
          className="font-display text-4xl leading-none text-[var(--accent-brass-foil)]/70 select-none block"
          aria-hidden="true"
        >
          “
        </span>
        <p className="font-editorial text-[15px] sm:text-base leading-[1.78] text-[var(--ink-primary)] -mt-2 whitespace-pre-line">
          {wish.message}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
            {wish.authorName}
          </p>
          {wish.relationship ? (
            <p className="text-xs text-[var(--ink-muted)] truncate mt-0.5">
              {wish.relationship}
            </p>
          ) : null}
        </div>
        <time
          dateTime={wish.createdAt}
          className="text-[11px] text-[var(--ink-muted)] tabular-nums shrink-0"
        >
          {formatWishDate(wish.createdAt)}
        </time>
      </div>
    </article>
  );
}
