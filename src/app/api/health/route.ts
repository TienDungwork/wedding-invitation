import { NextResponse } from "next/server";
import { getWeddingRepository } from "@/lib/db";
import { getApiNoStoreHeaders } from "@/lib/security/headers";

export async function GET() {
  try {
    const dbOk = getWeddingRepository().healthCheck();
    return NextResponse.json(
      {
        ok: dbOk,
        database: dbOk ? "connected" : "unavailable",
        timestamp: new Date().toISOString(),
      },
      { status: dbOk ? 200 : 503, headers: getApiNoStoreHeaders() }
    );
  } catch {
    return NextResponse.json(
      { ok: false, database: "error" },
      { status: 503, headers: getApiNoStoreHeaders() }
    );
  }
}
