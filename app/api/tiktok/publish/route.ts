import { NextRequest, NextResponse } from "next/server";
import { getTikTokTokenFromRequest, initTikTokVideoPostFromUrl } from "@/lib/tiktok";

type PublishBody = {
  title?: string;
  videoUrl?: string;
  privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "SELF_ONLY";
};

export async function POST(request: NextRequest) {
  const token = getTikTokTokenFromRequest(request);

  if (!token) {
    return NextResponse.json(
      {
        error: "Connect TikTok with video.publish enabled before posting."
      },
      { status: 401 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as PublishBody;

  if (!body.title || !body.videoUrl) {
    return NextResponse.json(
      {
        error: "title and videoUrl are required"
      },
      { status: 400 }
    );
  }

  const result = await initTikTokVideoPostFromUrl({
    accessToken: token,
    title: body.title,
    videoUrl: body.videoUrl,
    privacyLevel: body.privacyLevel
  });

  return NextResponse.json({ result });
}
