import { NextRequest, NextResponse } from "next/server";
import { requireRedis } from "@/lib/redis";
import { serviceUnavailable } from "@/lib/service-unavailable";

export const runtime = "nodejs";
// A cached response would skip the Redis write this route exists for.
export const dynamic = "force-dynamic";

// Upstash deletes free databases after 14 days of inactivity. Vercel Cron
// calls this daily (see vercel.json) and sends CRON_SECRET as a bearer token.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const pingedAt = new Date().toISOString();
  try {
    await requireRedis().set("keep-alive", pingedAt);
  } catch (error) {
    return serviceUnavailable("Keep-alive ping failed", error);
  }

  return NextResponse.json({ pingedAt });
}
