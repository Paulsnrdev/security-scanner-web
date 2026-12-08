import { NextResponse } from "next/server";

// Storage failures are our problem, not the target site's — keep the real
// cause in server logs and give the user a generic 503.
export function serviceUnavailable(context: string, error: unknown) {
  console.error(`${context}:`, error);
  return NextResponse.json(
    { error: "Scan service is temporarily unavailable. Please try again later." },
    { status: 503 }
  );
}
