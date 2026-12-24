import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { POST as adminAuth } from "@/app/api/admin/auth/route";
import { GET as adminCsrf } from "@/app/api/admin/csrf/route";
import { GET as adminDashboard } from "@/app/api/admin/dashboard/route";
import { POST as adminLogout } from "@/app/api/admin/logout/route";
import { PATCH as moderateWish } from "@/app/api/admin/wishes/[id]/route";
import { GET as getCalendar } from "@/app/api/calendar/route";
import { GET as getWishes, POST as postWish } from "@/app/api/wishes/route";
import { setWeddingRepositoryForTesting } from "@/lib/db";
import { SqliteWeddingRepository } from "@/lib/db/sqlite";
import { CSRF_COOKIE_NAME } from "@/lib/security/csrf";

describe("Wishes Moderation, Calendar & Protected Admin API Integration", () => {
  let repo: SqliteWeddingRepository;
  const prevPass = process.env.WEDDING_ADMIN_PASSPHRASE;
  const prevSecret = process.env.WEDDING_SESSION_SECRET;

  beforeEach(() => {
    repo = new SqliteWeddingRepository(":memory:");
    setWeddingRepositoryForTesting(repo);
    process.env.WEDDING_ADMIN_PASSPHRASE = "wedding-admin-integration-secret-2027";
    process.env.WEDDING_SESSION_SECRET =
      "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789";
  });

  afterEach(() => {
    setWeddingRepositoryForTesting(null);
    repo.close();
    if (prevPass === undefined) delete process.env.WEDDING_ADMIN_PASSPHRASE;
    else process.env.WEDDING_ADMIN_PASSPHRASE = prevPass;
    if (prevSecret === undefined) delete process.env.WEDDING_SESSION_SECRET;
    else process.env.WEDDING_SESSION_SECRET = prevSecret;
  });

  it("keeps submitted wishes pending until host approves with valid CSRF + session, and revokes token on logout", async () => {
    // 1. Guest submits a wish
    const wishRes = await postWish(
      new NextRequest("http://127.0.0.1:3000/api/wishes", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          host: "127.0.0.1:3000",
          origin: "http://127.0.0.1:3000",
        },
        body: JSON.stringify({
          slug: "demo-editorial",
          authorName: "Chú Bảo",
          relationship: "Họ nội",
          message: "Chúc hai cháu mãi hạnh phúc và bình an!",
          website: "",
          formLoadedAt: Date.now() - 4000,
        }),
      })
    );
    expect(wishRes.status).toBe(201);
    const wishJson = await wishRes.json();
    expect(wishJson.pendingModeration).toBe(true);

    // 2. Public GET /api/wishes MUST NOT show unapproved pending wish
    const publicBefore = await (
      await getWishes(
        new NextRequest("http://127.0.0.1:3000/api/wishes?slug=demo-editorial")
      )
    ).json();
    expect(
      publicBefore.items.some((w: { authorName: string }) => w.authorName === "Chú Bảo")
    ).toBe(false);

    // 3. Unauthenticated admin dashboard must return 401
    const unauthDash = await adminDashboard(
      new NextRequest("http://127.0.0.1:3000/api/admin/dashboard?slug=demo-editorial")
    );
    expect(unauthDash.status).toBe(401);

    // 4. Issue CSRF token
    const csrfRes = await adminCsrf();
    const { csrfToken } = await csrfRes.json();
    expect(csrfToken).toMatch(/^[a-f0-9]{64}$/);

    // 5. Missing CSRF header on auth must return 403
    const noCsrfAuth = await adminAuth(
      new NextRequest("http://127.0.0.1:3000/api/admin/auth", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          host: "127.0.0.1:3000",
          origin: "http://127.0.0.1:3000",
        },
        body: JSON.stringify({ passphrase: "wedding-admin-integration-secret-2027" }),
      })
    );
    expect(noCsrfAuth.status).toBe(403);

    // 6. Valid login with CSRF double-submit returns HttpOnly session cookie
    const authRes = await adminAuth(
      new NextRequest("http://127.0.0.1:3000/api/admin/auth", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          host: "127.0.0.1:3000",
          origin: "http://127.0.0.1:3000",
          "x-csrf-token": csrfToken,
          cookie: `${CSRF_COOKIE_NAME}=${csrfToken}`,
        },
        body: JSON.stringify({ passphrase: "wedding-admin-integration-secret-2027" }),
      })
    );
    expect(authRes.status).toBe(200);
    const sessionCookie = authRes.cookies.get("wedding_admin_session")?.value;
    expect(sessionCookie).toBeTruthy();

    // 7. Authenticated dashboard sees pending wish
    const dashRes = await adminDashboard(
      new NextRequest(
        "http://127.0.0.1:3000/api/admin/dashboard?slug=demo-editorial",
        {
          headers: {
            cookie: `wedding_admin_session=${sessionCookie}`,
          },
        }
      )
    );
    expect(dashRes.status).toBe(200);
    const dashJson = await dashRes.json();
    const pendingWish = dashJson.wishes.find(
      (w: { authorName: string }) => w.authorName === "Chú Bảo"
    );
    expect(pendingWish).toBeTruthy();
    expect(pendingWish.moderationStatus).toBe("pending");

    // 8. Approve wish via PATCH with CSRF + session
    const modRes = await moderateWish(
      new NextRequest(
        `http://127.0.0.1:3000/api/admin/wishes/${pendingWish.id}`,
        {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            host: "127.0.0.1:3000",
            origin: "http://127.0.0.1:3000",
            "x-csrf-token": csrfToken,
            cookie: `${CSRF_COOKIE_NAME}=${csrfToken}; wedding_admin_session=${sessionCookie}`,
          },
          body: JSON.stringify({ slug: "demo-editorial", status: "approved" }),
        }
      ),
      { params: Promise.resolve({ id: pendingWish.id }) }
    );
    expect(modRes.status).toBe(200);

    // 9. Public GET /api/wishes now includes the approved wish!
    const publicAfter = await (
      await getWishes(
        new NextRequest("http://127.0.0.1:3000/api/wishes?slug=demo-editorial")
      )
    ).json();
    expect(
      publicAfter.items.some((w: { authorName: string }) => w.authorName === "Chú Bảo")
    ).toBe(true);

    // 10. Logout revokes token server-side
    const logoutRes = await adminLogout(
      new NextRequest("http://127.0.0.1:3000/api/admin/logout", {
        method: "POST",
        headers: {
          host: "127.0.0.1:3000",
          origin: "http://127.0.0.1:3000",
          "x-csrf-token": csrfToken,
          cookie: `${CSRF_COOKIE_NAME}=${csrfToken}; wedding_admin_session=${sessionCookie}`,
        },
      })
    );
    expect(logoutRes.status).toBe(200);

    // Reusing revoked session token must fail with 401
    const postLogoutDash = await adminDashboard(
      new NextRequest(
        "http://127.0.0.1:3000/api/admin/dashboard?slug=demo-editorial",
        {
          headers: {
            cookie: `wedding_admin_session=${sessionCookie}`,
          },
        }
      )
    );
    expect(postLogoutDash.status).toBe(401);
  });

  it("downloads valid RFC-5545 .ics calendar file", async () => {
    const res = await getCalendar(
      new NextRequest(
        "http://127.0.0.1:3000/api/calendar?slug=demo-editorial&eventId=tiec-cuoi-chinh"
      )
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/calendar");
    expect(res.headers.get("content-disposition")).toContain(".ics");
    const text = await res.text();
    expect(text).toContain("BEGIN:VCALENDAR");
  });
});
