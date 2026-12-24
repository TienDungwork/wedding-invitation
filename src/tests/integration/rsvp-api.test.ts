import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GET as getRsvp, POST as postRsvp } from "@/app/api/rsvp/route";
import { setWeddingRepositoryForTesting } from "@/lib/db";
import { SqliteWeddingRepository } from "@/lib/db/sqlite";

function makeJsonReq(
  url: string,
  body: unknown,
  ip = "127.0.0.10"
): NextRequest {
  return new NextRequest(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
      host: "127.0.0.1:3000",
      origin: "http://127.0.0.1:3000",
    },
    body: JSON.stringify(body),
  });
}

describe("RSVP API Integration (/api/rsvp)", () => {
  let repo: SqliteWeddingRepository;

  beforeEach(() => {
    repo = new SqliteWeddingRepository(":memory:");
    setWeddingRepositoryForTesting(repo);
  });

  afterEach(() => {
    setWeddingRepositoryForTesting(null);
    repo.close();
  });

  it("persists a new RSVP, deduplicates updates cleanly, and hides PII on public GET", async () => {
    const loadedAt = Date.now() - 5000;

    // 1. Initial submission -> 201 Created
    const res1 = await postRsvp(
      makeJsonReq("http://127.0.0.1:3000/api/rsvp", {
        slug: "demo-editorial",
        guestName: "Nguyễn Thị Hương",
        phone: "0909 123 456",
        attendanceStatus: "attending",
        partySize: 2,
        eventIds: ["tiec-cuoi-chinh"],
        dietaryNotes: "Ăn chay 1 phần",
        wishMessage: "Chúc hai bạn trăm năm hạnh phúc!",
        website: "",
        formLoadedAt: loadedAt,
      })
    );
    expect(res1.status).toBe(201);
    const json1 = await res1.json();
    expect(json1.ok).toBe(true);
    expect(json1.receipt.isUpdate).toBe(false);
    expect(json1.receipt.phoneMasked).toBe("***-***-3456");
    expect(json1.receipt.wishRecorded).toBe(true);
    expect(json1.receipt.wishPendingModeration).toBe(true);

    // 2. Same guest resubmits with updated party size -> 200 Update (no duplicate row!)
    const res2 = await postRsvp(
      makeJsonReq("http://127.0.0.1:3000/api/rsvp", {
        slug: "demo-editorial",
        guestName: "Nguyen Thi Huong",
        phone: "0909123456",
        attendanceStatus: "attending",
        partySize: 3,
        eventIds: ["tiec-cuoi-chinh"],
        website: "",
        formLoadedAt: loadedAt,
      })
    );
    expect(res2.status).toBe(200);
    const json2 = await res2.json();
    expect(json2.receipt.isUpdate).toBe(true);
    expect(json2.receipt.partySize).toBe(3);

    // 3. Public GET returns ONLY aggregate counts (zero guest names or phones)
    const getRes = await getRsvp(
      new NextRequest("http://127.0.0.1:3000/api/rsvp?slug=demo-editorial")
    );
    expect(getRes.status).toBe(200);
    const summaryJson = await getRes.json();
    expect(summaryJson.summary.attendingSubmissions).toBe(1);
    expect(summaryJson.summary.totalAttendingGuests).toBe(3);
    expect(JSON.stringify(summaryJson)).not.toContain("Hương");
    expect(JSON.stringify(summaryJson)).not.toContain("3456");
  });

  it("blocks honeypot spam, exceeds-max-guests, and triggers 429 rate limit", async () => {
    const loadedAt = Date.now() - 5000;

    // Honeypot filled -> 400
    const spamRes = await postRsvp(
      makeJsonReq("http://127.0.0.1:3000/api/rsvp", {
        slug: "demo-editorial",
        guestName: "Bot User",
        attendanceStatus: "attending",
        partySize: 1,
        website: "https://spam.example",
        formLoadedAt: loadedAt,
      }, "127.0.0.21")
    );
    expect(spamRes.status).toBe(400);

    // Exceeds configured maxGuestsPerInvite (4) -> 400
    const capRes = await postRsvp(
      makeJsonReq("http://127.0.0.1:3000/api/rsvp", {
        slug: "demo-editorial",
        guestName: "Khách Đông",
        attendanceStatus: "attending",
        partySize: 9,
        website: "",
        formLoadedAt: loadedAt,
      }, "127.0.0.22")
    );
    expect(capRes.status).toBe(400);

    // Exhaust 6/window rate limit -> 7th returns 429 with Retry-After
    let lastStatus = 200;
    let retryAfter: string | null = null;
    for (let i = 0; i < 7; i++) {
      const r = await postRsvp(
        makeJsonReq("http://127.0.0.1:3000/api/rsvp", {
          slug: "demo-editorial",
          guestName: `Khách ${i}`,
          attendanceStatus: "attending",
          partySize: 1,
          website: "",
          formLoadedAt: loadedAt,
        }, "127.0.0.99")
      );
      lastStatus = r.status;
      retryAfter = r.headers.get("retry-after");
    }
    expect(lastStatus).toBe(429);
    expect(Number(retryAfter)).toBeGreaterThan(0);
  });
});
