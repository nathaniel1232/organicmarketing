export type ProductType = "app" | "website" | "both";

export type OnboardingProfile = {
  productName: string;
  productType: ProductType;
  productUrl: string;
  niche: string;
  audience: string;
  pain: string;
  promise: string;
  pricePoint: string;
  tiktokHandle: string;
  targetRegion: string;
  productStage: string;
  contentComfort: string;
  competitors: string;
  proofAssets: string;
  aiUgcPreference: string;
  goal: string;
};

export type MarketingMethod = {
  id: string;
  name: string;
  source: string;
  why: string;
  howToUse: string[];
};

export type UgcConcept = {
  id: string;
  title: string;
  avatarDirection: string;
  script: string;
  bRoll: string[];
  variants: string[];
};

export type VideoIdea = {
  id: string;
  hook: string;
  angle: string;
  format: string;
  script: string;
  caption: string;
  cta: string;
  score: number;
  effort: "quick" | "medium" | "deep";
  status: "queued" | "recorded" | "posted";
};

export type SprintTask = {
  id: string;
  label: string;
  detail: string;
  points: number;
};

export type ContentPillar = {
  name: string;
  promise: string;
  examples: string[];
};

export type LaunchStrategy = {
  positioning: string;
  audienceTrigger: string;
  offerFix: string;
  dailyQuota: number;
  pillars: ContentPillar[];
  ideas: VideoIdea[];
  methods: MarketingMethod[];
  ugcConcepts: UgcConcept[];
  tasks: SprintTask[];
  benchmarks: string[];
  paywallHint: string;
};

export type TikTokVideo = {
  id: string;
  title: string;
  cover_image_url?: string;
  share_url?: string;
  view_count?: number;
  like_count?: number;
  comment_count?: number;
  share_count?: number;
  create_time?: number;
};
