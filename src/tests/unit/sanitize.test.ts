import { describe, expect, it } from "vitest";
import { getDefaultWedding } from "@/config/registry";
import {
  isSafeHttpUrl,
  normalizeVietnameseName,
  protectPhoneNumber,
  sanitizeGuestQueryParam,
  sanitizePlainText,
} from "@/lib/security/sanitize";
import { computeCountdown } from "@/lib/utils/format";
import { generateEventIcs } from "@/lib/utils/ics";

describe("Sanitization, PII Protection, Countdown & Calendar Utilities", () => {
  it("strips XSS and unsafe markup from ?guest= query parameters", () => {
    expect(sanitizeGuestQueryParam("<script>alert(1)</script>Anh Nam")).toBe(
      "alert(1)Anh Nam"
    );
    expect(sanitizeGuestQueryParam("  Gia đình   Chị Lan & Anh Hùng  ")).toBe(
      "Gia đình Chị Lan & Anh Hùng"
    );
    expect(sanitizeGuestQueryParam("<b></b>")).toBeNull();
  });

  it("normalizes Vietnamese diacritics consistently for RSVP deduplication", () => {
    expect(normalizeVietnameseName("Nguyễn Minh Quân")).toBe("nguyen minh quan");
    expect(normalizeVietnameseName("  Đặng   Thị   Ánh Tuyết ")).toBe(
      "dang thi anh tuyet"
    );
  });

  it("masks phone numbers and produces deterministic irreversible HMAC hash", () => {
    const a = protectPhoneNumber("0901-234-567");
    const b = protectPhoneNumber("0901 234 567");
    expect(a.phoneMasked).toBe("***-***-4567");
    expect(a.phoneHash).toBeTruthy();
    expect(a.phoneHash).toBe(b.phoneHash);
    expect(a.phoneHash).not.toContain("0901");
  });

  it("strips angle brackets from plain text", () => {
    expect(sanitizePlainText("Chúc <img src=x> trăm năm!", 200)).toBe(
      "Chúc img src=x trăm năm!"
    );
  });

  it("blocks javascript: and data: protocols in URL validator", () => {
    expect(isSafeHttpUrl("https://maps.google.com/?q=10,106")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<h1>hi</h1>")).toBe(false);
  });

  it("transitions countdown through upcoming, wedding-day, and completed phases", () => {
    const target = "2027-10-16T18:00:00+07:00";
    const targetMs = new Date(target).getTime();

    const upcoming = computeCountdown(target, targetMs - 90_061_000);
    expect(upcoming.phase).toBe("upcoming");
    expect(upcoming.days).toBe(1);
    expect(upcoming.hours).toBe(1);
    expect(upcoming.minutes).toBe(1);

    const weddingDay = computeCountdown(target, targetMs + 2 * 60 * 60 * 1000);
    expect(weddingDay.phase).toBe("wedding-day");

    const completed = computeCountdown(target, targetMs + 24 * 60 * 60 * 1000);
    expect(completed.phase).toBe("completed");
  });

  it("generates valid RFC-5545 .ics calendar payload", () => {
    const wedding = getDefaultWedding();
    const ics = generateEventIcs(wedding, wedding.events[0]);
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("DTSTART:");
    expect(ics).toContain("END:VCALENDAR");
  });
});
