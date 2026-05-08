import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { TikTokVideo } from "@/lib/types";

const TIKTOK_TOKEN_COOKIE = "launchlift_tiktok_token";

type TikTokTokenResponse = {
  access_token: string;
  expires_in: number;
  open_id: string;
  refresh_expires_in: number;
  refresh_token: string;
  scope: string;
  token_type: string;
  error?: string;
  error_description?: string;
};

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export function getTikTokRedirectUri() {
  return process.env.TIKTOK_REDIRECT_URI || `${getAppUrl()}/api/tiktok/oauth/callback`;
}

export function isTikTokConfigured() {
  return Boolean(process.env.TIKTOK_CLIENT_KEY && process.env.TIKTOK_CLIENT_SECRET);
}

export function buildTikTokAuthUrl(state: string) {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;

  if (!clientKey) {
    throw new Error("Missing TIKTOK_CLIENT_KEY");
  }

  const url = new URL("https://www.tiktok.com/v2/auth/authorize/");
  const scopes = ["user.info.basic", "video.list"];

  if (process.env.TIKTOK_ENABLE_DIRECT_POST === "true") {
    scopes.push("video.publish");
  }

  url.searchParams.set("client_key", clientKey);
  url.searchParams.set("scope", scopes.join(","));
  url.searchParams.set("response_type", "code");
  url.searchParams.set("redirect_uri", getTikTokRedirectUri());
  url.searchParams.set("state", state);
  return url.toString();
}

export async function exchangeTikTokCode(code: string) {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;

  if (!clientKey || !clientSecret) {
    throw new Error("TikTok OAuth is not configured");
  }

  const body = new URLSearchParams({
    client_key: clientKey,
    client_secret: clientSecret,
    code,
    grant_type: "authorization_code",
    redirect_uri: getTikTokRedirectUri()
  });

  const response = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Cache-Control": "no-cache"
    },
    body
  });

  const data = (await response.json()) as TikTokTokenResponse;

  if (!response.ok || data.error) {
    throw new Error(data.error_description || data.error || "TikTok token exchange failed");
  }

  return data;
}

export async function setTikTokTokenCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(TIKTOK_TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 20,
    path: "/"
  });
}

export function getTikTokTokenFromRequest(request: NextRequest) {
  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  return bearer || request.cookies.get(TIKTOK_TOKEN_COOKIE)?.value || "";
}

export async function listTikTokVideos(accessToken: string): Promise<TikTokVideo[]> {
  const fields = [
    "id",
    "title",
    "cover_image_url",
    "share_url",
    "view_count",
    "like_count",
    "comment_count",
    "share_count",
    "create_time"
  ].join(",");

  const response = await fetch(`https://open.tiktokapis.com/v2/video/list/?fields=${fields}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ max_count: 20 }),
    cache: "no-store"
  });

  const data = await response.json();

  if (!response.ok || data?.error?.code !== "ok") {
    throw new Error(data?.error?.message || "Could not fetch TikTok videos");
  }

  return data.data?.videos ?? [];
}

export async function queryTikTokCreatorInfo(accessToken: string) {
  const response = await fetch("https://open.tiktokapis.com/v2/post/publish/creator_info/query/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8"
    },
    cache: "no-store"
  });

  const data = await response.json();

  if (!response.ok || data?.error?.code !== "ok") {
    throw new Error(data?.error?.message || "Could not fetch creator info");
  }

  return data.data;
}

export async function initTikTokVideoPostFromUrl({
  accessToken,
  title,
  videoUrl,
  privacyLevel = "SELF_ONLY"
}: {
  accessToken: string;
  title: string;
  videoUrl: string;
  privacyLevel?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "SELF_ONLY";
}) {
  const response = await fetch("https://open.tiktokapis.com/v2/post/publish/video/init/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify({
      post_info: {
        title,
        privacy_level: privacyLevel,
        disable_duet: false,
        disable_comment: false,
        disable_stitch: false,
        video_cover_timestamp_ms: 1000
      },
      source_info: {
        source: "PULL_FROM_URL",
        video_url: videoUrl
      }
    }),
    cache: "no-store"
  });

  const data = await response.json();

  if (!response.ok || data?.error?.code !== "ok") {
    throw new Error(data?.error?.message || "Could not initialize TikTok post");
  }

  return data.data;
}

export async function fetchTikTokPublishStatus(accessToken: string, publishId: string) {
  const response = await fetch("https://open.tiktokapis.com/v2/post/publish/status/fetch/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify({
      publish_id: publishId
    }),
    cache: "no-store"
  });

  const data = await response.json();

  if (!response.ok || data?.error?.code !== "ok") {
    throw new Error(data?.error?.message || "Could not fetch TikTok post status");
  }

  return data.data;
}

export const demoTikTokVideos: TikTokVideo[] = [
  {
    id: "demo-1",
    title: "I launched a tiny web tool with zero ads",
    view_count: 1000000,
    like_count: 84200,
    comment_count: 1730,
    share_count: 920,
    create_time: 1761820800
  },
  {
    id: "demo-2",
    title: "The landing page clip that got the first users",
    view_count: 238000,
    like_count: 18900,
    comment_count: 640,
    share_count: 310,
    create_time: 1762070400
  },
  {
    id: "demo-3",
    title: "AI creator hook plus real product demo",
    view_count: 57200,
    like_count: 4100,
    comment_count: 180,
    share_count: 96,
    create_time: 1762416000
  },
  {
    id: "demo-4",
    title: "I asked if this offer was worth paying for",
    view_count: 427000,
    like_count: 29600,
    comment_count: 910,
    share_count: 420,
    create_time: 1762502400
  },
  {
    id: "demo-5",
    title: "Turning one comment into a better product demo",
    view_count: 186000,
    like_count: 12100,
    comment_count: 520,
    share_count: 210,
    create_time: 1762588800
  },
  {
    id: "demo-6",
    title: "Day three of building in public: what changed",
    view_count: 255000,
    like_count: 16700,
    comment_count: 450,
    share_count: 190,
    create_time: 1762675200
  }
];
