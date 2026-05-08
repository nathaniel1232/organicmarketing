import { NextRequest, NextResponse } from "next/server";
import { getDiscoveryVideos } from "@/lib/growth";
import { OnboardingProfile } from "@/lib/types";

function safeJson(text: string) {
  try {
    return JSON.parse(text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim());
  } catch {
    return null;
  }
}

async function generateAiDiscovery(profile: Partial<OnboardingProfile>) {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "Create TikTok inspiration cards for a developer marketing an app or website. Return strict JSON array only. Do not claim live scraping. Use realistic benchmark-style ideas with hook, format, visual, metrics, and recipe."
        },
        {
          role: "user",
          content: JSON.stringify({
            profile,
            shape:
              "Array of 8 objects: id, creator, niche, title, hook, format, visual, views, saves, score, recipe array."
          })
        }
      ]
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const text = data.output_text || data.output?.[0]?.content?.[0]?.text || "";
  const parsed = safeJson(text);
  return Array.isArray(parsed) ? parsed : null;
}

export async function POST(request: NextRequest) {
  const profile = (await request.json().catch(() => ({}))) as Partial<OnboardingProfile>;
  const fallback = getDiscoveryVideos(profile);
  const aiVideos = await generateAiDiscovery(profile);

  return NextResponse.json({
    mode: aiVideos ? "ai" : "demo",
    videos: aiVideos || fallback
  });
}
