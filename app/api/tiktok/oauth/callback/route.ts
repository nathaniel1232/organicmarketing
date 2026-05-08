import { NextRequest, NextResponse } from "next/server";
import { exchangeTikTokCode, getAppUrl, setTikTokTokenCookie } from "@/lib/tiktok";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const storedState = request.cookies.get("launchlift_tiktok_state")?.value;

  if (!code || !state || state !== storedState) {
    return NextResponse.redirect(`${getAppUrl()}/dashboard?tiktok=invalid_state`);
  }

  try {
    const token = await exchangeTikTokCode(code);
    await setTikTokTokenCookie(token.access_token);
    const response = NextResponse.redirect(`${getAppUrl()}/dashboard?tiktok=connected`);
    response.cookies.delete("launchlift_tiktok_state");
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "oauth_failed";
    return NextResponse.redirect(`${getAppUrl()}/dashboard?tiktok=${encodeURIComponent(message)}`);
  }
}
