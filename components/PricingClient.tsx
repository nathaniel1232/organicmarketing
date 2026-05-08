"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Check, CircleDollarSign, Rocket, Zap } from "lucide-react";

const plans = [
  {
    id: "free",
    icon: Rocket,
    name: "Starter",
    price: "Free",
    cta: "Get Started for Free",
    copy: "For setting up the account and getting the first warm-up streak moving.",
    features: ["Warm-up account strategy", "Daily checklist for warm-up", "Starter posting calendar"]
  },
  {
    id: "creator",
    icon: Zap,
    name: "Creator",
    price: "$9.99",
    suffix: "/month",
    cta: "Start Creator Plan",
    copy: "For one active launch sprint and daily TikTok organic execution.",
    features: [
      "Everything in Free",
      "Reach US audience playbook",
      "AI viral idea discovery",
      "Competitor recipe cards",
      "Daily posting accountability"
    ]
  },
  {
    id: "pro",
    icon: BriefcaseBusiness,
    name: "Pro",
    price: "$29.99",
    suffix: "/month",
    cta: "Start Pro Plan",
    copy: "For developers managing several apps, websites, or client launches.",
    features: [
      "Everything in Creator",
      "Market up to 3 products",
      "Cross-product content planning",
      "Weekly growth scorecards",
      "Priority support"
    ]
  }
] as const;

export function PricingClient() {
  const [loading, setLoading] = useState<string | null>(null);

  async function startCheckout(plan: "creator" | "pro") {
    setLoading(plan);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ plan })
    });
    const data = await response.json();
    window.location.href = data.url || "/dashboard?demo_plan=pro";
  }

  return (
    <main className="pricing-page">
      <section className="pricing-shell">
        <Link href="/" className="back-link">
          Back
        </Link>
        <div className="pricing-hero">
          <span className="pricing-badge">
            <CircleDollarSign size={27} /> Pricing
          </span>
          <h1>One platform for organic marketing growth.</h1>
          <p>Simple pricing for every LaunchLift tool.</p>
        </div>

        <div className="pricing-grid pricing-grid--three">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <article className={plan.id === "pro" ? "price-card price-card--pro" : "price-card"} key={plan.id}>
                <span className="plan-name">
                  <Icon size={24} /> {plan.name}
                </span>
                <strong>
                  {plan.price}
                  {"suffix" in plan && <small>{plan.suffix}</small>}
                </strong>
                <p>{plan.copy}</p>
                {plan.id === "free" ? (
                  <Link href="/onboarding" className="button button--ghost button--full">
                    {plan.cta} <ArrowRight size={18} />
                  </Link>
                ) : (
                  <button
                    className="button button--ghost button--full"
                    onClick={() => startCheckout(plan.id)}
                    disabled={loading === plan.id}
                  >
                    {loading === plan.id ? "Opening checkout..." : plan.cta} <ArrowRight size={18} />
                  </button>
                )}
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} /> {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
