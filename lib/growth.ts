import { OnboardingProfile } from "@/lib/types";

export type WarmupDay = {
  day: number;
  title: string;
  goal: string;
  checklist: string[];
};

export type PostingWindow = {
  label: string;
  time: string;
  reason: string;
};

export type DiscoveryVideo = {
  id: string;
  creator: string;
  niche: string;
  title: string;
  hook: string;
  format: string;
  visual: string;
  views: number;
  saves: number;
  score: number;
  recipe: string[];
};

export type LaunchDay = {
  day: number;
  dateLabel: string;
  theme: string;
  postOne: string;
  postTwo: string;
  status: "locked" | "today" | "queued" | "done";
};

export const accountSetupSteps = [
  {
    title: "Create a clean creator account",
    detail: "Use a new account for this product, a simple username, one-line bio, and a link-ready profile."
  },
  {
    title: "Train the feed before posting",
    detail: "Spend the first sessions watching and saving videos from your niche so TikTok sees the right context."
  },
  {
    title: "Avoid mixed signals",
    detail: "Do not browse random entertainment from the account you plan to use for product marketing."
  },
  {
    title: "Set a single audience country",
    detail: "Keep language, examples, pricing, and posting windows consistent with the market you want."
  }
];

export const targetingSteps = [
  "Write captions in the target audience's language and use local phrases.",
  "Follow and engage with creators from the target country before posting.",
  "Post during that country's active windows for at least two weeks.",
  "Use product examples, prices, and pain points that match that market.",
  "Avoid aggressive location switching. Keep the account behavior consistent."
];

export const warmupPlan: WarmupDay[] = [
  {
    day: 1,
    title: "Niche calibration",
    goal: "Teach the account what your market looks like.",
    checklist: ["Watch 25 niche videos", "Save 8 strong hooks", "Follow 5 relevant creators"]
  },
  {
    day: 2,
    title: "Signal building",
    goal: "Interact like a real future customer would.",
    checklist: ["Comment on 5 videos", "Search your main pain keyword", "Collect 3 recurring complaints"]
  },
  {
    day: 3,
    title: "Profile polish",
    goal: "Make the account conversion-ready before traffic comes in.",
    checklist: ["Add benefit-led bio", "Pin a simple intro", "Add product link when available"]
  },
  {
    day: 4,
    title: "Soft posting",
    goal: "Post without selling hard yet.",
    checklist: ["Post a founder observation", "Reply to comments", "Log first retention signals"]
  },
  {
    day: 5,
    title: "Daily sprint",
    goal: "Move into two posts per day with one clear test variable.",
    checklist: ["Post one pain demo", "Post one build proof", "Mark the best first 3 seconds"]
  }
];

export function getPostingWindows(region = "US"): PostingWindow[] {
  const normalized = region.toLowerCase();

  if (normalized.includes("eu") || normalized.includes("norway") || normalized.includes("europe")) {
    return [
      { label: "Morning commute", time: "07:30-09:00", reason: "Low-effort browsing before work or class." },
      { label: "Lunch check", time: "12:00-13:30", reason: "Good for quick founder updates and replies." },
      { label: "Evening scroll", time: "19:00-22:00", reason: "Best window for demos and longer story clips." }
    ];
  }

  return [
    { label: "US lunch", time: "11:30-13:30 ET", reason: "Fast tests for hooks and comment prompts." },
    { label: "After work", time: "17:30-19:30 ET", reason: "Good for practical demos and tool comparisons." },
    { label: "Night scroll", time: "20:30-23:00 ET", reason: "Best for founder story, challenge, and proof content." }
  ];
}

function displayRegion(profile: Partial<OnboardingProfile>) {
  return profile.targetRegion || "United States";
}

export function getLaunchCalendar(profile: OnboardingProfile): LaunchDay[] {
  const product = profile.productName || "your product";
  const audience = profile.audience || "your audience";
  return [
    {
      day: 1,
      dateLabel: "Today",
      theme: "Pain receipt",
      postOne: `Show the exact problem ${product} removes.`,
      postTwo: `Founder POV: why ${audience} need this now.`,
      status: "today"
    },
    {
      day: 2,
      dateLabel: "Tomorrow",
      theme: "Fast demo",
      postOne: `15-second screen recording of ${product} with no intro.`,
      postTwo: "Comment reply to the most obvious objection.",
      status: "queued"
    },
    {
      day: 3,
      dateLabel: "Day 3",
      theme: "Offer test",
      postOne: `Show what someone gets for ${profile.pricePoint || "the price"}.`,
      postTwo: "Before/after workflow split-screen.",
      status: "queued"
    },
    {
      day: 4,
      dateLabel: "Day 4",
      theme: "Audience callout",
      postOne: `Call out ${profile.audience || "your audience"} directly.`,
      postTwo: "Share one build mistake and the fix.",
      status: "queued"
    },
    {
      day: 5,
      dateLabel: "Day 5",
      theme: "Proof loop",
      postOne: "Show views, comments, or waitlist signal.",
      postTwo: "Ask the audience what feature to build next.",
      status: "queued"
    },
    {
      day: 6,
      dateLabel: "Day 6",
      theme: "Pattern break",
      postOne: "Use a contrarian hook from your niche.",
      postTwo: "Repost winning demo with a new first line.",
      status: "locked"
    },
    {
      day: 7,
      dateLabel: "Day 7",
      theme: "Scorecard",
      postOne: "Share the week-one results.",
      postTwo: "Turn the best comment into a new video.",
      status: "locked"
    }
  ];
}

export function getDiscoveryVideos(profile: Partial<OnboardingProfile>): DiscoveryVideo[] {
  const product = profile.productName || "Product";
  const audience = profile.audience || "builders";
  const pain = profile.pain || "they do not know what to post";
  const niche = profile.niche || "product marketing";
  const region = displayRegion(profile);

  return [
    {
      id: "disc-1",
      creator: "@shipfastdaily",
      niche: niche || "Build in public",
      title: "I built this in 5 days and got the first sale",
      hook: `I found the part ${audience} avoid: ${pain}.`,
      format: "founder challenge",
      visual: "Timeline, Stripe screenshot, product demo",
      views: 920000,
      saves: 18400,
      score: 96,
      recipe: ["Open with deadline", "Show proof", "Reveal the painful insight", "Demo one action", "Ask for feature ideas"]
    },
    {
      id: "disc-2",
      creator: "@microtoollab",
      niche: "Hook teardown",
      title: `A ${product} style landing page teardown`,
      hook: "Your product is not boring. Your first three seconds are.",
      format: "screen-record teardown",
      visual: "Cursor screen, landing page, red markup",
      views: 384000,
      saves: 9700,
      score: 91,
      recipe: ["Start with a harsh truth", "Mark one bad section", "Show the improved copy", "Tie to conversions"]
    },
    {
      id: "disc-3",
      creator: "@appgrowthdesk",
      niche: `${region} targeting`,
      title: "The account warm-up routine before I post",
      hook: "Do this before posting or TikTok will not know who to show you to.",
      format: "checklist tutorial",
      visual: "Phone screen, saved videos, notes app",
      views: 214000,
      saves: 13200,
      score: 88,
      recipe: ["Name the risk", "Give the daily routine", "Show what to save", "End with the posting rule"]
    },
    {
      id: "disc-4",
      creator: "@nicheproof",
      niche: "AI UGC + demo",
      title: "POV: you finally stop doing this manually",
      hook: `POV: ${audience} stop doing the annoying workaround.`,
      format: "AI avatar plus before-after demo",
      visual: "AI creator hook, messy workflow, one-click product result",
      views: 671000,
      saves: 15600,
      score: 93,
      recipe: ["AI creator names the pain", "Cut to real product b-roll", "Add price anchor", "Ask if they would pay"]
    },
    {
      id: "disc-5",
      creator: "@answerstack",
      niche: `${niche} search`,
      title: `The direct answer ${audience} would search for`,
      hook: `If you searched "${pain}", try this instead.`,
      format: "search answer",
      visual: "Search bar, notes app bullets, quick product screen",
      views: 312000,
      saves: 11300,
      score: 90,
      recipe: ["Put the searched phrase on screen", "Answer in one sentence", "Show the product path", "Caption the exact keyword"]
    },
    {
      id: "disc-6",
      creator: "@commentfuel",
      niche: "comment reply",
      title: "Turning one objection into a video",
      hook: `Someone will ask why ${product} is worth using. Answer it before they bounce.`,
      format: "comment reply",
      visual: "Pinned comment, face or avatar response, product proof",
      views: 186000,
      saves: 6200,
      score: 86,
      recipe: ["Use the objection as the hook", "Reply without defensiveness", "Show proof", "End with a better question"]
    },
    {
      id: "disc-7",
      creator: "@beforeafterlab",
      niche: "before-after demo",
      title: `Before and after ${product}`,
      hook: "The fastest product demo is just the old way next to the new way.",
      format: "split-screen demo",
      visual: "Messy workflow on left, clean product result on right",
      views: 548000,
      saves: 12100,
      score: 94,
      recipe: ["Show the bad workflow first", "Cut every pause", "Name the before-after result", "Keep under 22 seconds"]
    },
    {
      id: "disc-8",
      creator: "@offerclinic",
      niche: "offer test",
      title: `Would you pay for ${product}?`,
      hook: `I need brutal feedback: is this worth ${profile.pricePoint || "paying for"}?`,
      format: "pricing feedback",
      visual: "Landing page, price card, one demo moment",
      views: 427000,
      saves: 8500,
      score: 89,
      recipe: ["Ask for judgment early", "Show price after pain", "Give one outcome", "Invite comments from buyers only"]
    },
    {
      id: "disc-9",
      creator: "@buildreceipt",
      niche: "build in public",
      title: "What changed after the first users tried it",
      hook: `I was wrong about what ${audience} wanted from ${product}.`,
      format: "lesson learned",
      visual: "Old version, user feedback, new version",
      views: 255000,
      saves: 7300,
      score: 87,
      recipe: ["Admit the wrong assumption", "Show the user signal", "Show the change", "Ask what to build next"]
    },
    {
      id: "disc-10",
      creator: "@avatarangles",
      niche: "AI creator clip",
      title: "AI creator opens, real demo closes",
      hook: `Most ${niche} tools fail because they explain features before the pain.`,
      format: "AI UGC hybrid",
      visual: "AI creator intro, fast screen recording, final CTA",
      views: 603000,
      saves: 14900,
      score: 92,
      recipe: ["Keep AI face under 5 seconds", "Cut to real product", "Use subtitles", "Make the CTA about trying one action"]
    }
  ];
}
