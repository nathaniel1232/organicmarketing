import { NextRequest, NextResponse } from "next/server";
import { demoTikTokVideos, getTikTokTokenFromRequest, listTikTokVideos } from "@/lib/tiktok";

export async function GET(request: NextRequest) {
  const token = getTikTokTokenFromRequest(request);

  if (!token) {
    return NextResponse.json({
      mode: "demo",
      videos: demoTikTokVideos
    });
  }

  try {
    const videos = await listTikTokVideos(token);
    return NextResponse.json({
      mode: "live",
      videos
    });
  } catch (error) {
    return NextResponse.json(
      {
        mode: "error",
        error: error instanceof Error ? error.message : "Could not sync TikTok videos",
        videos: demoTikTokVideos
      },
      { status: 200 }
    );
  }
}
