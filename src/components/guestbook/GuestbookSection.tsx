"use client";

import { Heart, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { OrganicSectionWave } from "@/components/ui/BotanicalMotifs";
import { Button } from "@/components/ui/Button";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WishCard, type PublicWish } from "./WishCard";
import { WishForm } from "./WishForm";

interface GuestbookSectionProps {
  wedding: WeddingConfig;
  guestName: string | null;
  refreshSignal: number;
}

export function GuestbookSection({
  wedding,
  guestName,
  refreshSignal,
}: GuestbookSectionProps) {
  const [wishes, setWishes] = useState<PublicWish[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWishes = useCallback(
    async (targetPage: number, append: boolean) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/wishes?slug=${encodeURIComponent(wedding.slug)}&page=${targetPage}&limit=6`
        );
        if (!res.ok) {
          throw new Error("Không thể tải sổ lưu bút.");
        }
        const data = await res.json();
        setWishes((prev) => (append ? [...prev, ...data.items] : data.items));
        setHasMore(Boolean(data.hasMore));
        setPage(targetPage);
      } catch {
        setError("Chưa tải được danh sách lời chúc. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    },
    [wedding.slug]
  );

  useEffect(() => {
    loadWishes(1, false);
  }, [loadWishes, refreshSignal]);

  return (
    <section id="guestbook" className="relative bg-[var(--bg-canvas)]">
      <OrganicSectionWave fillVar="var(--bg-surface)" />
      <div className="py-16 md:py-24 px-5 bg-[var(--bg-surface)] paper-grain">
      <div className="max-w-[1040px] mx-auto">
        <EditorialReveal>
          <SectionHeader
            eyebrow={wedding.guestbook.eyebrow}
            heading={wedding.guestbook.heading}
            subtitle={wedding.guestbook.subtitle}
          />
        </EditorialReveal>

        <div className="max-w-2xl mx-auto mb-12">
          <WishForm
            wedding={wedding}
            defaultAuthorName={guestName}
            onSuccess={() => loadWishes(1, false)}
          />
        </div>

        {/* Loading State */}
        {loading && wishes.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-48 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-hairline)] animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          /* Error Recovery State */
          <div className="text-center py-10 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px]">
            <p className="text-sm text-[var(--state-error)] mb-4">{error}</p>
            <Button variant="secondary" onClick={() => loadWishes(1, false)}>
              <RefreshCw className="w-4 h-4" />
              <span>Thử Tải Lại</span>
            </Button>
          </div>
        ) : wishes.length === 0 ? (
          /* Dignified Empty State */
          <div className="text-center py-12 px-6 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[6px] max-w-lg mx-auto">
            <Heart
              className="w-6 h-6 text-[var(--accent-brass-foil)] mx-auto mb-3"
              strokeWidth={1.5}
            />
            <p className="font-editorial italic text-[var(--ink-secondary)]">
              Hãy là người đầu tiên lưu lại lời chúc tốt đẹp trong cuốn sổ kỷ niệm này.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {wishes.map((wish) => (
                <WishCard key={wish.id} wish={wish} />
              ))}
            </div>

            {hasMore ? (
              <div className="mt-9 text-center">
                <Button
                  variant="secondary"
                  disabled={loading}
                  onClick={() => loadWishes(page + 1, true)}
                >
                  {loading ? "Đang tải..." : "Xem Thêm Lời Chúc"}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
      </div>
      <OrganicSectionWave fillVar="var(--bg-surface)" flip />
    </section>
  );
}
