import { NextRequest, NextResponse } from "next/server";
import { generateStrategy } from "@/lib/strategy";
import { OnboardingProfile } from "@/lib/types";

function stripCodeFence(value: string) {
  return value.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
}

async function generateAiStrategy(profile: Partial<OnboardingProfile>) {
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
            "You create practical organic TikTok launch plans for app and website developers. Return strict JSON only. Keep hooks specific, short, and usable."
        },
        {
          role: "user",
          content: JSON.stringify({
            profile,
            requiredShape:
              "Use keys positioning, audienceTrigger, offerFix, dailyQuota, pillars, ideas, methods, ugcConcepts, tasks, benchmarks, paywallHint. ideas must contain id, hook, angle, format, script, caption, cta, score, effort, status. methods must contain id, name, source, why, howToUse array. ugcConcepts must contain id, title, avatarDirection, script, bRoll array, variants array."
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

  try {
    return JSON.parse(stripCodeFence(text));
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Partial<OnboardingProfile>;
  const fallback = generateStrategy(body);
  const aiStrategy = await generateAiStrategy(body);
  const strategy = aiStrategy
    ? {
        ...fallback,
        ...aiStrategy,
        pillars: aiStrategy.pillars || fallback.pillars,
        ideas: aiStrategy.ideas || fallback.ideas,
        methods: aiStrategy.methods || fallback.methods,
        ugcConcepts: aiStrategy.ugcConcepts || fallback.ugcConcepts,
        tasks: aiStrategy.tasks || fallback.tasks,
        benchmarks: aiStrategy.benchmarks || fallback.benchmarks
      }
    : fallback;

  return NextResponse.json({
    strategy,
    mode: aiStrategy ? "ai" : "demo"
  });
}
