import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getAppUrl } from "@/lib/tiktok";

export async function POST(request: NextRequest) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const body = (await request.json().catch(() => ({}))) as { email?: string; plan?: "creator" | "pro" };
  const fallbackPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID;
  const priceId =
    body.plan === "pro"
      ? process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || fallbackPriceId
      : process.env.NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID || fallbackPriceId;

  if (!priceId || !secretKey) {
    return NextResponse.json({
      url: `${getAppUrl()}/dashboard?demo_plan=pro&selected=${body.plan || "creator"}`
    });
  }

  const stripe = new Stripe(secretKey);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [
      {
        price: priceId,
        quantity: 1
      }
    ],
    customer_email: body.email || undefined,
    success_url: `${getAppUrl()}/dashboard?checkout=success`,
    cancel_url: `${getAppUrl()}/pricing?checkout=cancelled`,
    allow_promotion_codes: true,
    subscription_data: {
      metadata: {
        product: "LaunchLift",
        plan: body.plan || "creator"
      }
    }
  });

  return NextResponse.json({ url: session.url });
}
