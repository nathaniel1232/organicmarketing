import { DEFAULT_PROFILE } from "@/lib/constants";
import { LaunchStrategy, OnboardingProfile, VideoIdea } from "@/lib/types";

const formats = [
  "screen-record voiceover",
  "founder face-to-camera",
  "comment reply",
  "before-after demo",
  "micro case study",
  "duet/stitch prompt"
];

function clean(value: string | undefined, fallback: string) {
  return value?.trim() ? value.trim() : fallback;
}

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeIdea(
  index: number,
  hook: string,
  angle: string,
  script: string,
  caption: string,
  cta: string,
  score: number
): VideoIdea {
  return {
    id: `idea-${index}`,
    hook,
    angle,
    format: formats[index % formats.length],
    script,
    caption,
    cta,
    score,
    effort: index % 5 === 0 ? "deep" : index % 2 === 0 ? "quick" : "medium",
    status: "queued"
  };
}

export function generateStrategy(profileInput: Partial<OnboardingProfile>): LaunchStrategy {
  const profile: OnboardingProfile = {
    ...DEFAULT_PROFILE,
    ...profileInput
  };

  const product = clean(profile.productName, "your product");
  const audience = clean(profile.audience, "busy people");
  const niche = clean(profile.niche, `${audience} tools`);
  const pain = clean(profile.pain, "they want the result but keep falling off");
  const promise = clean(profile.promise, "get the outcome with less friction");
  const price = clean(profile.pricePoint, "a simple paid offer");
  const region = clean(profile.targetRegion, "United States");
  const stage = clean(profile.productStage, "MVP live");
  const comfort = clean(profile.contentComfort, "screen recordings and simple voiceover");
  const proof = clean(profile.proofAssets, "product demo, founder story, and early user feedback");
  const competitors = clean(profile.competitors, "similar products and creators in the niche");
  const productKind =
    profile.productType === "both"
      ? "app or website"
      : profile.productType === "website"
        ? "website"
        : "app";

  const ideas = [
    makeIdea(
      1,
      `I built ${product} because ${audience} keep hitting this exact wall`,
      "Founder origin with a very specific pain",
      `Open with the pain: "${pain}." Show the old way for 2 seconds, then show ${product}. End by naming the tiny result: "${promise}."`,
      `${product} is for ${audience} who want ${promise}.`,
      `Try ${product} today and comment "demo" if you want the build breakdown.`,
      91
    ),
    makeIdea(
      2,
      `This tiny ${productKind} feature fixes the part everyone ignores`,
      "Feature-led demo",
      `Start on the exact screen where the user gets stuck. Circle one feature, show the tap/click path, then show the after-state. Keep every shot under 2 seconds.`,
      `The feature is small on purpose. The behavior change is the product.`,
      `Save this if you are building for ${audience}.`,
      88
    ),
    makeIdea(
      3,
      `POV: you pay ${price} to stop dealing with this`,
      "Price contrast",
      `Show the frustrating manual workflow first. Put the price on screen only after the pain is clear. Close with one clean result screen and no extra explanation.`,
      `${price} works when the pain is obvious in the first 3 seconds.`,
      `Would you pay for this or keep doing it manually?`,
      86
    ),
    makeIdea(
      4,
      `${stage}: here is how I would market ${product} with zero ads`,
      "Authority and proof",
      `Share one lesson: the video is not about the product, it is about the moment before someone needs it. Use ${proof}. Show a hook, a demo, and the offer in 20 seconds.`,
      `Organic growth starts with the user's existing frustration.`,
      `Follow the sprint and build your own version.`,
      94
    ),
    makeIdea(
      5,
      `I found the ${audience} problem hiding in plain sight`,
      "Niche observation",
      `Use three fast examples from comments, forums, reviews, or your own DMs. Then show the product as the obvious response, not as a pitch.`,
      `The best product videos feel like pattern recognition.`,
      `Drop a niche and I will turn it into hooks.`,
      83
    ),
    makeIdea(
      6,
      `Before ${product}: chaos. After ${product}: one clean next step`,
      "Before-after transformation",
      `Split the screen. Left side is the messy workflow. Right side is the product flow. Say only what changes in the user's day.`,
      `Before-after beats feature lists almost every time.`,
      `Send this to a builder who needs cleaner demos.`,
      89
    ),
    makeIdea(
      7,
      `Nobody tells new builders this about TikTok launches`,
      "Builder education",
      `Explain that the first 20 posts are market research for ${niche}. Show a notes table: hook, promise, watch time, comments. Tie it back to your next iteration.`,
      `Your analytics become product research when you track the right thing.`,
      `Start with one post today, then log what people actually reacted to.`,
      81
    ),
    makeIdea(
      8,
      `The first version of ${product} was embarrassingly simple`,
      "Build-in-public vulnerability",
      `Show a rough first screen, then the current version. Explain the one customer signal that changed the product.`,
      `Simple products are easier to explain, sell, and improve.`,
      `Comment "ship" if you want the first-post template.`,
      84
    ),
    makeIdea(
      9,
      `If ${audience} had a shortcut button, it would look like this`,
      "Metaphor demo",
      `Use a tactile opening: a button, switch, or one tap. Immediately cut to the product solving the core pain. Keep the copy concrete.`,
      `Make the promise feel like a button press.`,
      `Try the shortcut and tell me what feels missing.`,
      87
    ),
    makeIdea(
      10,
      `I watched people fail at this for a week, then built ${product}`,
      "Research story",
      `Open with observation, not opinion. Show the pattern, the mistake, and the product response. End with a question that invites comments.`,
      `Research stories create trust before the demo starts.`,
      `What should I test next?`,
      82
    ),
    makeIdea(
      11,
      `${sentenceCase(pain)}. Here is the 15-second fix`,
      "Pain-first direct response",
      `Put the pain as text on screen. Use a single continuous product recording. The audio should name one promise and one outcome.`,
      `A direct hook still works when the pain is specific.`,
      `Use it once and decide from the result, not the pitch.`,
      90
    ),
    makeIdea(
      12,
      `This is what I would post if I were launching ${product} from zero`,
      "Meta launch plan",
      `Show three hooks on screen. Pick the strongest. Record the demo. Explain why it should get comments, saves, or clicks.`,
      `Make the launch strategy visible and people will follow the journey.`,
      `Steal the format for your own ${productKind}.`,
      93
    )
  ];

  return {
    positioning: `${product} should be sold as a ${niche} shortcut for ${audience}: ${promise}. The TikTok angle is not "look at my ${productKind}", it is "here is the annoying moment this removes."`,
    audienceTrigger: `Lead with "${pain}" in plain language for ${region}. The more it sounds like a private complaint, the stronger the first 3 seconds become.`,
    offerFix: `Keep the offer lightweight: ${price}. Push one first action and one proof asset, not a long feature tour.`,
    dailyQuota: 2,
    pillars: [
      {
        name: "Pain Receipts",
        promise: "Show the frustrating moment before the product.",
        examples: ["comments", "bad workflows", "manual workarounds"]
      },
      {
        name: "Proof Demos",
        promise: "Show one outcome happening fast.",
        examples: ["screen recordings", "timer tests", "before-after views"]
      },
      {
        name: "Founder Sprint",
        promise: "Make the audience root for the build.",
        examples: ["daily progress", "failed hooks", "customer notes"]
      },
      {
        name: "Niche Takes",
        promise: "Teach the market something useful.",
        examples: ["pricing lessons", "organic growth", "product psychology"]
      }
    ],
    methods: [
      {
        id: "method-creative-center",
        name: "Creative Center teardown",
        source: "TikTok Creative Center / Top Ads",
        why: `Use high-performing ads in ${niche} as structure references, then replace the product with ${product}.`,
        howToUse: [
          `Search ${niche}, ${audience}, and ${competitors}`,
          "Save 5 videos with strong first-frame hooks",
          "Rewrite each hook around your exact pain and promise"
        ]
      },
      {
        id: "method-search-insights",
        name: "Search-demand content",
        source: "Creator Search Insights",
        why: `TikTok is also a search engine. Use searched topics to make ${product} discoverable after the first spike.`,
        howToUse: [
          `Search the pain: ${pain}`,
          "Turn low-supply topics into direct answer videos",
          "Put the searched phrase in caption and on-screen text"
        ]
      },
      {
        id: "method-creative-codes",
        name: "First-six-second hook test",
        source: "TikTok Creative Codes",
        why: "The first seconds do most of the attention work. Every post should test one opening line, visual, or pattern break.",
        howToUse: [
          "Open with pain, surprise, or a concrete result",
          "Show the product by second 4",
          "Refresh hooks before changing the whole video"
        ]
      },
      {
        id: "method-ai-ugc",
        name: "AI UGC variation loop",
        source: "TikTok Symphony / AI avatar tools",
        why: `Use AI UGC to make fast variations when ${comfort.toLowerCase()} is not enough volume.`,
        howToUse: [
          "Keep avatar clips short and pair them with real product b-roll",
          "Generate 3 hook variants from one script",
          "Post only the version that still feels native and specific"
        ]
      }
    ],
    ugcConcepts: [
      {
        id: "ugc-1",
        title: `${audience} testimonial-style explainer`,
        avatarDirection: `Casual creator in ${region}, direct-to-camera, slightly frustrated but relieved.`,
        script: `I kept seeing ${audience} deal with this: ${pain}. ${product} is the simple fix because it helps you ${promise}. I would try it once before doing the old workflow again.`,
        bRoll: ["screen recording of the product", "before/after workflow", "pricing or signup screen"],
        variants: ["frustrated opener", "skeptical opener", "quick proof opener"]
      },
      {
        id: "ugc-2",
        title: "Founder proof plus AI narrator",
        avatarDirection: "AI narrator opens the problem, then cut to real founder/product footage.",
        script: `Most ${productKind} launches fail after shipping, not while building. This one is for ${audience} who need ${promise}, and the first test is simple: can this video make the pain obvious in 3 seconds?`,
        bRoll: [proof, "analytics screenshot", "product walkthrough"],
        variants: ["challenge format", "build-in-public format", "direct response format"]
      }
    ],
    ideas,
    tasks: [
      {
        id: "task-1",
        label: "Record two pain-led demos",
        detail: "Use idea 1 and idea 11. Keep both under 25 seconds.",
        points: 30
      },
      {
        id: "task-2",
        label: "Log every comment question",
        detail: "Turn each real question into a reply video or product copy test.",
        points: 25
      },
      {
        id: "task-3",
        label: "Post one founder proof clip",
        detail: `Tie your strongest proof asset to why ${audience} should care now.`,
        points: 20
      },
      {
        id: "task-4",
        label: "Refresh the call to action",
        detail: "Use one CTA for clicks and one CTA for comments. Compare after 48 hours.",
        points: 25
      }
    ],
    benchmarks: [
      `${audience} problem app`,
      `${productKind} demo for ${audience}`,
      `founder built ${productKind}`,
      `${pain} solution`,
      `organic launch SaaS`
    ],
    paywallHint: `The strongest paid unlock is not more generic ideas. It is a weekly sprint that turns the user's product, TikTok results, and comments into tomorrow's scripts.`
  };
}

export function getTopIdeas(strategy: LaunchStrategy, limit = 3) {
  return [...strategy.ideas].sort((a, b) => b.score - a.score).slice(0, limit);
}
