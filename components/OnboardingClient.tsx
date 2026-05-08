"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DEFAULT_PROFILE, LOCAL_PROFILE_KEY } from "@/lib/constants";
import { OnboardingProfile, ProductType } from "@/lib/types";

const steps = [
  {
    title: "What are you building?",
    copy: "Start with the basics. The rest can be filled in later if you just want to see the plan."
  },
  {
    title: "Who should care?",
    copy: "Short answers are fine. A rough audience is enough to generate useful hooks."
  },
  {
    title: "How will you show it?",
    copy: "Pick the content style that feels realistic for you this week."
  },
  {
    title: "What is the launch angle?",
    copy: "These details tune the roadmap, posting windows, and inspiration cards."
  }
];

const stages = ["Just an idea", "MVP is live", "Getting users", "Making money"];
const comfortLevels = ["Face + voice", "Screen + voice", "Faceless screen clips", "AI creator clips"];
const aiUgcOptions = ["Light AI support", "Main channel", "Not yet"];

function clean(value: string | undefined, fallback: string) {
  return value?.trim() ? value.trim() : fallback;
}

function normalizeProfile(profile: OnboardingProfile): OnboardingProfile {
  const product = clean(profile.productName, "My product");
  const productKind =
    profile.productType === "website" ? "website" : profile.productType === "app" ? "app" : "app or website";

  return {
    ...profile,
    productName: product,
    niche: clean(profile.niche, `${productKind} for productivity or growth`),
    audience: clean(profile.audience, "people already trying to solve this problem"),
    pain: clean(profile.pain, "they want the result but keep doing it manually"),
    promise: clean(profile.promise, `get the outcome faster with ${product}`),
    pricePoint: clean(profile.pricePoint, "free trial or low-cost offer"),
    targetRegion: clean(profile.targetRegion, "United States"),
    productStage: clean(profile.productStage, stages[1]),
    contentComfort: clean(profile.contentComfort, comfortLevels[1]),
    aiUgcPreference: clean(profile.aiUgcPreference, aiUgcOptions[0])
  };
}

function applyStepDefaults(profile: OnboardingProfile, step: number): OnboardingProfile {
  const product = clean(profile.productName, "My product");

  if (step === 1) {
    return {
      ...profile,
      audience: clean(profile.audience, "busy builders and creators"),
      pain: clean(profile.pain, "they know they should post but do not know what to say"),
      promise: clean(profile.promise, `${product} makes the next step obvious`)
    };
  }

  if (step === 2) {
    return {
      ...profile,
      productStage: clean(profile.productStage, stages[1]),
      contentComfort: clean(profile.contentComfort, comfortLevels[1]),
      aiUgcPreference: clean(profile.aiUgcPreference, aiUgcOptions[0])
    };
  }

  if (step === 3) {
    return {
      ...profile,
      pricePoint: clean(profile.pricePoint, "free trial or $5-$15 offer"),
      targetRegion: clean(profile.targetRegion, "United States")
    };
  }

  return profile;
}

export function OnboardingClient() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<OnboardingProfile>(DEFAULT_PROFILE);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCAL_PROFILE_KEY);
    if (saved) {
      setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(saved) });
    }
  }, []);

  const progress = useMemo(() => `${Math.round(((step + 1) / steps.length) * 100)}%`, [step]);

  function update<K extends keyof OnboardingProfile>(key: K, value: OnboardingProfile[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  async function saveProfile(nextProfile: OnboardingProfile) {
    const normalized = normalizeProfile(nextProfile);
    setSaving(true);
    window.localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(normalized));
    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(normalized)
    }).catch(() => null);
    router.push("/dashboard?fresh=1");
  }

  async function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      return;
    }

    await saveProfile(profile);
  }

  function skipStep() {
    const nextProfile = applyStepDefaults(profile, step);
    setProfile(nextProfile);

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      return;
    }

    void saveProfile(nextProfile);
  }

  return (
    <main className="onboarding-page">
      <section className="onboarding-shell">
        <div className="onboarding-header">
          <span className="eyebrow">Fast setup</span>
          <h1>{steps[step].title}</h1>
          <p>{steps[step].copy}</p>
          <div className="progress-track" aria-label="Onboarding progress">
            <span style={{ width: progress }} />
          </div>
        </div>

        <form className="onboarding-form" onSubmit={finish}>
          {step === 0 && (
            <div className="form-step">
              <label>
                Product name
                <input
                  value={profile.productName}
                  onChange={(event) => update("productName", event.target.value)}
                  placeholder="LaunchMate"
                  required
                />
              </label>

              <fieldset>
                <legend>What are you promoting?</legend>
                <div className="segmented-control">
                  {(["app", "website", "both"] as ProductType[]).map((type) => (
                    <button
                      className={profile.productType === type ? "is-active" : ""}
                      key={type}
                      type="button"
                      onClick={() => update("productType", type)}
                    >
                      {type === "both" ? "App + site" : type}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label>
                Product URL
                <input
                  value={profile.productUrl}
                  onChange={(event) => update("productUrl", event.target.value)}
                  placeholder="https://yourproduct.com"
                  inputMode="url"
                />
              </label>

              <label>
                Niche or category <small>Optional</small>
                <input
                  value={profile.niche}
                  onChange={(event) => update("niche", event.target.value)}
                  placeholder="habit tracker, study app, web design tool..."
                />
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="form-step">
              <label>
                Target audience <small>Optional</small>
                <input
                  value={profile.audience}
                  onChange={(event) => update("audience", event.target.value)}
                  placeholder="students, indie hackers, designers..."
                />
              </label>

              <label>
                Pain they already feel <small>Optional</small>
                <textarea
                  value={profile.pain}
                  onChange={(event) => update("pain", event.target.value)}
                  placeholder="They keep wasting time on..."
                />
              </label>

              <label>
                Product promise <small>Optional</small>
                <textarea
                  value={profile.promise}
                  onChange={(event) => update("promise", event.target.value)}
                  placeholder="It helps them get..."
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <fieldset>
                <legend>Product stage</legend>
                <div className="segmented-control segmented-control--wrap">
                  {stages.map((stage) => (
                    <button
                      className={profile.productStage === stage ? "is-active" : ""}
                      key={stage}
                      type="button"
                      onClick={() => update("productStage", stage)}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>Content style</legend>
                <div className="segmented-control segmented-control--wrap">
                  {comfortLevels.map((level) => (
                    <button
                      className={profile.contentComfort === level ? "is-active" : ""}
                      key={level}
                      type="button"
                      onClick={() => update("contentComfort", level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>AI UGC preference</legend>
                <div className="segmented-control segmented-control--wrap">
                  {aiUgcOptions.map((option) => (
                    <button
                      className={profile.aiUgcPreference === option ? "is-active" : ""}
                      key={option}
                      type="button"
                      onClick={() => update("aiUgcPreference", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label>
                Proof assets you already have <small>Optional</small>
                <textarea
                  value={profile.proofAssets}
                  onChange={(event) => update("proofAssets", event.target.value)}
                  placeholder="screenshots, demo screen recording, waitlist, testimonials, Stripe proof..."
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <label>
                Price or offer <small>Optional</small>
                <input
                  value={profile.pricePoint}
                  onChange={(event) => update("pricePoint", event.target.value)}
                  placeholder="$4 one-time, free trial, $9/mo..."
                />
              </label>

              <label>
                Target region <small>Optional</small>
                <input
                  value={profile.targetRegion}
                  onChange={(event) => update("targetRegion", event.target.value)}
                  placeholder="United States, Europe, UK..."
                />
              </label>

              <label>
                TikTok handle <small>Optional</small>
                <input
                  value={profile.tiktokHandle}
                  onChange={(event) => update("tiktokHandle", event.target.value)}
                  placeholder="@yourhandle"
                />
              </label>

              <label>
                Competitors or creators to study <small>Optional</small>
                <textarea
                  value={profile.competitors}
                  onChange={(event) => update("competitors", event.target.value)}
                  placeholder="@competitor, similar apps, creators your audience watches..."
                />
              </label>

              <div className="launch-choice">
                <CheckCircle2 size={22} />
                <span>
                  Your dashboard will include warmup tasks, account setup, niche video recipes,
                  AI UGC angles, posting windows, and a daily content sprint.
                </span>
              </div>
            </div>
          )}

          <div className="form-actions form-actions--split">
            <div>
              {step > 0 && (
                <button className="button button--secondary" type="button" onClick={() => setStep((value) => value - 1)}>
                  Back
                </button>
              )}
            </div>
            <div className="form-actions__right">
              {step > 0 && (
                <button className="button button--ghost" type="button" onClick={skipStep} disabled={saving}>
                  Skip for now
                </button>
              )}
              <button className="button button--primary" type="submit" disabled={saving}>
                {step === steps.length - 1 ? (saving ? "Creating..." : "Create my plan") : "Next"}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}
