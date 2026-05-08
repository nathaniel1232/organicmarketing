import { NextRequest, NextResponse } from "next/server";
import { getTikTokTokenFromRequest, queryTikTokCreatorInfo } from "@/lib/tiktok";

export async function GET(request: NextRequest) {
  const token = getTikTokTokenFromRequest(request);

  if (!token) {
    return NextResponse.json(
      {
        error: "Connect TikTok before querying creator posting settings."
      },
      { status: 401 }
    );
  }

  const creator = await queryTikTokCreatorInfo(token);
  return NextResponse.json({ creator });
}
