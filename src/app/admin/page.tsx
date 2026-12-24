import { cookies } from "next/headers";
import { DEFAULT_WEDDING_SLUG, listWeddingSlugs } from "@/config/registry";
import { getWeddingRepository } from "@/lib/db";
import {
  getSessionCookieName,
  verifyAdminSessionToken,
} from "@/lib/security/auth";
import { isAdminAuthConfigured } from "@/lib/security/secrets";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Quản Lý RSVP & Kiểm Duyệt Lời Chúc",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const rawToken =
    cookieStore.get(getSessionCookieName())?.value ??
    cookieStore.get("__Host-wedding_admin")?.value ??
    null;

  const repo = getWeddingRepository();
  const session = rawToken
    ? verifyAdminSessionToken(rawToken, (jti) => repo.isAdminTokenRevoked(jti))
    : null;

  if (!session) {
    return (
      <main className="min-h-[100dvh] bg-[var(--bg-canvas)] paper-grain flex items-center justify-center px-5 py-12">
        <AdminLoginForm configured={isAdminAuthConfigured()} />
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <AdminDashboardClient
        initialSlug={DEFAULT_WEDDING_SLUG}
        availableSlugs={listWeddingSlugs()}
      />
    </main>
  );
}
