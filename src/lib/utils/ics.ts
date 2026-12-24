import type { WeddingConfig, WeddingEvent } from "@/config/schema";

function formatUtcIcsDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid event ISO timestamp");
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function generateEventIcs(
  wedding: WeddingConfig,
  event: WeddingEvent
): string {
  const uid = `${event.id}-${wedding.slug}@wedding-invitation.local`;
  const dtStamp = formatUtcIcsDate(new Date().toISOString());
  const dtStart = formatUtcIcsDate(event.isoStart);
  const dtEnd = formatUtcIcsDate(event.isoEnd);

  const summary = `${event.title} — ${wedding.couple.partnerA.shortName} & ${wedding.couple.partnerB.shortName}`;
  const location = event.hallName
    ? `${event.venueName} (${event.hallName}), ${event.address}`
    : `${event.venueName}, ${event.address}`;
  const descriptionParts = [
    `Trân trọng kính mời Quý khách tới dự ${event.title} của ${wedding.couple.partnerA.shortName} & ${wedding.couple.partnerB.shortName}.`,
    event.dressCodeNote ? `Dress code: ${event.dressCodeNote}` : null,
    event.parkingNote ? `Gửi xe: ${event.parkingNote}` : null,
    `Bản đồ: ${event.googleMapsUrl}`,
  ].filter(Boolean);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Digital Wedding Invitation//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(uid)}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join("\n"))}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];

  return lines.join("\r\n");
}

export function buildGoogleCalendarUrl(
  wedding: WeddingConfig,
  event: WeddingEvent
): string {
  const start = formatUtcIcsDate(event.isoStart);
  const end = formatUtcIcsDate(event.isoEnd);
  const text = `${event.title} — ${wedding.couple.partnerA.shortName} & ${wedding.couple.partnerB.shortName}`;
  const location = `${event.venueName}, ${event.address}`;
  const details = `Trân trọng kính mời Quý khách tới dự ${event.title}. Bản đồ: ${event.googleMapsUrl}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text,
    dates: `${start}/${end}`,
    location,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
