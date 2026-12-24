import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_WEDDING_SLUG, getWeddingBySlug } from "@/config/registry";
import { getWeddingRepository } from "@/lib/db";
import {
  getApiNoStoreHeaders,
  getClientIp,
  verifySameOriginRequest,
} from "@/lib/security/headers";
import { checkRateLimit, RATE_LIMITS } from "@/lib/security/rate-limit";
import {
  hashClientIdentifier,
  normalizeVietnameseName,
  protectPhoneNumber,
  sanitizePlainText,
} from "@/lib/security/sanitize";
import { RsvpSubmissionSchema } from "@/lib/validation/rsvp";

export async function GET(req: NextRequest) {
  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.RSVP_GET);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu. Vui lòng thử lại sau ít phút." },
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
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  const summary = getWeddingRepository().getRsvpSummary(wedding.slug);
  return NextResponse.json(
    { slug: wedding.slug, summary },
    { status: 200, headers: getApiNoStoreHeaders() }
  );
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json(
      { error: "Nguồn yêu cầu không được phép." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp, RATE_LIMITS.RSVP_POST);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Bạn đã gửi nhiều phản hồi trong thời gian ngắn. Vui lòng chờ vài phút rồi thử lại.",
      },
      {
        status: 429,
        headers: {
          ...getApiNoStoreHeaders(),
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không đúng định dạng JSON." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const parsed = RsvpSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Vui lòng kiểm tra lại thông tin phản hồi.",
        fieldErrors,
      },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const data = parsed.data;

  // Honeypot anti-spam trap
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu này." },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  // Minimum human form-fill elapsed guard (when client timestamp provided)
  if (typeof data.formLoadedAt === "number") {
    const elapsedMs = Date.now() - data.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < 800) {
      return NextResponse.json(
        { error: "Vui lòng kiểm tra lại thông tin trước khi gửi." },
        { status: 400, headers: getApiNoStoreHeaders() }
      );
    }
  }

  const wedding = getWeddingBySlug(data.slug);
  if (!wedding) {
    return NextResponse.json(
      { error: "Không tìm thấy thiệp cưới tương ứng." },
      { status: 404, headers: getApiNoStoreHeaders() }
    );
  }

  if (!wedding.features.rsvpEnabled) {
    return NextResponse.json(
      { error: "Tính năng xác nhận tham dự hiện đang tạm đóng." },
      { status: 403, headers: getApiNoStoreHeaders() }
    );
  }

  const effectivePartySize =
    data.attendanceStatus === "declined" ? 0 : data.partySize;
  if (effectivePartySize > wedding.rsvp.maxGuestsPerInvite) {
    return NextResponse.json(
      {
        error: `Mỗi thiệp mời cho phép tối đa ${wedding.rsvp.maxGuestsPerInvite} khách tham dự.`,
        fieldErrors: {
          partySize: `Tối đa ${wedding.rsvp.maxGuestsPerInvite} khách cho mỗi thiệp mời.`,
        },
      },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const enabledEventIds = new Set(
    wedding.events.filter((e) => e.enabled).map((e) => e.id)
  );
  const validEventIds =
    data.attendanceStatus === "declined"
      ? []
      : data.eventIds.filter((id) => enabledEventIds.has(id));

  const guestName = sanitizePlainText(data.guestName, 80);
  const normalizedName = normalizeVietnameseName(guestName);
  if (normalizedName.length < 2) {
    return NextResponse.json(
      {
        error: "Họ và tên không hợp lệ.",
        fieldErrors: { guestName: "Vui lòng nhập họ và tên hợp lệ." },
      },
      { status: 400, headers: getApiNoStoreHeaders() }
    );
  }

  const { phoneHash, phoneMasked } = protectPhoneNumber(data.phone);
  const dedupeKey = phoneHash ? `p:${phoneHash}` : `n:${normalizedName}`;
  const dietaryNotes = data.dietaryNotes
    ? sanitizePlainText(data.dietaryNotes, 240)
    : null;
  const wishMessage = data.wishMessage
    ? sanitizePlainText(data.wishMessage, 500)
    : null;

  try {
    const result = getWeddingRepository().upsertRsvp({
      weddingSlug: wedding.slug,
      guestName,
      normalizedName,
      dedupeKey,
      phoneMasked,
      phoneHash,
      attendanceStatus: data.attendanceStatus,
      partySize: effectivePartySize,
      eventIds: validEventIds,
      dietaryNotes: dietaryNotes || null,
      wishMessage: wishMessage || null,
      clientFingerprintHash: hashClientIdentifier(clientIp),
      autoApproveWish: wedding.guestbook.autoApprove,
    });

    return NextResponse.json(
      {
        ok: true,
        receipt: {
          id: result.id,
          guestName,
          phoneMasked,
          attendanceStatus: result.attendanceStatus,
          partySize: result.partySize,
          eventIds: validEventIds,
          isUpdate: result.isUpdate,
          wishRecorded: result.wishRecorded,
          wishPendingModeration: result.wishStatus === "pending",
          updatedAt: result.updatedAt,
        },
      },
      {
        status: result.isUpdate ? 200 : 201,
        headers: getApiNoStoreHeaders(),
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Hệ thống đang bận. Vui lòng thử gửi lại sau giây lát." },
      { status: 500, headers: getApiNoStoreHeaders() }
    );
  }
}
