import type { Metadata } from "next";
import { getDefaultWedding } from "@/config/registry";
import { sanitizeGuestQueryParam } from "@/lib/security/sanitize";
import { InvitationPageClient } from "@/components/InvitationPageClient";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const wedding = getDefaultWedding();
  const params = await searchParams;
  const rawGuest = Array.isArray(params.guest) ? params.guest[0] : params.guest;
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
    twitter: {
      card: "summary_large_image",
      title,
      description: wedding.seo.description,
      images: [wedding.seo.ogImage],
    },
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const wedding = getDefaultWedding();
  const params = await searchParams;
  const rawGuest = Array.isArray(params.guest) ? params.guest[0] : params.guest;
  const rawSide = Array.isArray(params.side) ? params.side[0] : params.side;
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
