import { NextResponse } from "next/server";
import { buildTikTokAuthUrl, isTikTokConfigured } from "@/lib/tiktok";

export async function GET() {
  if (!isTikTokConfigured()) {
    return NextResponse.redirect(new URL("/dashboard?tiktok=missing_env", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
  }

  const state = crypto.randomUUID();
  const response = NextResponse.redirect(buildTikTokAuthUrl(state));
  response.cookies.set("launchlift_tiktok_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 10,
    path: "/"
  });

  return response;
}
