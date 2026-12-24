import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_WEDDING_SLUG, getWeddingBySlug } from "@/config/registry";
import { getApiNoStoreHeaders, getClientIp } from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";
import { generateEventIcs } from "@/lib/utils/ics";

export async function GET(req: NextRequest) {
  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.CALENDAR_GET);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu tải lịch." },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  const slug = req.nextUrl.searchParams.get("slug") ?? DEFAULT_WEDDING_SLUG;
  const eventId = req.nextUrl.searchParams.get("eventId")?.trim() ?? "";

  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  const enabledEvents = wedding.events.filter((e) => e.enabled);
  const targetEvent = eventId
    ? enabledEvents.find((e) => e.id === eventId)
    : enabledEvents[0];

  if (!targetEvent) {
    return NextResponse.json(
      { error: "Không tìm thấy sự kiện tương ứng." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  const safeFileSlug = targetEvent.id.replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "event";
  const icsBody = generateEventIcs(wedding, targetEvent);

  return new NextResponse(icsBody, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="wedding-${safeFileSlug}.ics"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}
