import { NextRequest, NextResponse } from "next/server";
import { fetchTikTokPublishStatus, getTikTokTokenFromRequest } from "@/lib/tiktok";

export async function POST(request: NextRequest) {
  const token = getTikTokTokenFromRequest(request);
  const body = (await request.json().catch(() => ({}))) as { publishId?: string };

  if (!token) {
    return NextResponse.json({ error: "Connect TikTok first." }, { status: 401 });
  }

  if (!body.publishId) {
    return NextResponse.json({ error: "publishId is required" }, { status: 400 });
  }

  const status = await fetchTikTokPublishStatus(token, body.publishId);
  return NextResponse.json({ status });
}
