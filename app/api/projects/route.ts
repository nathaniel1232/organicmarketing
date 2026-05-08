import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { OnboardingProfile } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Partial<OnboardingProfile> & {
    userId?: string;
  };
  const admin = getSupabaseAdmin();

  if (!admin || !body.userId) {
    return NextResponse.json({
      ok: true,
      mode: "local"
    });
  }

  const { error, data } = await admin
    .from("projects")
    .insert({
      user_id: body.userId,
      product_name: body.productName,
      product_type: body.productType,
      product_url: body.productUrl,
      niche: body.niche,
      audience: body.audience,
      pain: body.pain,
      promise: body.promise,
      price_point: body.pricePoint,
      tiktok_handle: body.tiktokHandle,
      target_region: body.targetRegion,
      product_stage: body.productStage,
      content_comfort: body.contentComfort,
      competitors: body.competitors,
      proof_assets: body.proofAssets,
      ai_ugc_preference: body.aiUgcPreference,
      goal: body.goal
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, mode: "supabase", projectId: data.id });
}
