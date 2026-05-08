import { OnboardingProfile } from "@/lib/types";

export const APP_NAME = "LaunchLift";
export const APP_TAGLINE = "Organic launch systems for apps and websites";

export const DEFAULT_PROFILE: OnboardingProfile = {
  productName: "",
  productType: "both",
  productUrl: "",
  niche: "",
  audience: "",
  pain: "",
  promise: "",
  pricePoint: "",
  tiktokHandle: "",
  targetRegion: "United States",
  productStage: "MVP is live",
  contentComfort: "Screen + voice",
  competitors: "",
  proofAssets: "",
  aiUgcPreference: "Light AI support",
  goal: "first_revenue"
};

export const LOCAL_PROFILE_KEY = "launchlift:profile";
export const LOCAL_PLAN_KEY = "launchlift:plan";
export const LOCAL_DONE_TASKS_KEY = "launchlift:done-tasks";
export const LOCAL_WARMUP_KEY = "launchlift:warmup";
