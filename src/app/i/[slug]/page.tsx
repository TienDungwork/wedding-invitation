import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWeddingBySlug, listWeddingSlugs } from "@/config/registry";
import { sanitizeGuestQueryParam } from "@/lib/security/sanitize";
import { InvitationPageClient } from "@/components/InvitationPageClient";

interface SlugPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export function generateStaticParams() {
  return listWeddingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return { title: "Không tìm thấy thiệp cưới" };
  }

  const query = await searchParams;
  const rawGuest = Array.isArray(query.guest) ? query.guest[0] : query.guest;
  const guestName = sanitizeGuestQueryParam(rawGuest);

  const title = guestName
    ? `Kính mời ${guestName} · ${wedding.seo.title}`
    : wedding.seo.title;

  return {
    title,
    description: wedding.seo.description,
    robots: wedding.seo.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      title,
      description: wedding.seo.description,
      images: [
        {
          url: wedding.seo.ogImage,
          width: 1200,
          height: 630,
          alt: wedding.seo.title,
        },
      ],
    },
  };
}

export default async function WeddingSlugPage({
  params,
  searchParams,
}: SlugPageProps) {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    notFound();
  }

  const query = await searchParams;
  const rawGuest = Array.isArray(query.guest) ? query.guest[0] : query.guest;
  const rawSide = Array.isArray(query.side) ? query.side[0] : query.side;
  const guestName = sanitizeGuestQueryParam(rawGuest);
  const preferredSide =
    rawSide === "groom" || rawSide === "bride" ? rawSide : "both";

  return (
    <InvitationPageClient
      wedding={wedding}
      guestName={guestName}
      preferredSide={preferredSide}
    />
  );
}
