"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Crown,
  Eye,
  Flame,
  Globe2,
  Layers3,
  Lightbulb,
  Link2,
  LockKeyhole,
  Play,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  UserPlus,
  Video
} from "lucide-react";
import { Brand } from "@/components/Brand";
import {
  DEFAULT_PROFILE,
  LOCAL_DONE_TASKS_KEY,
  LOCAL_PLAN_KEY,
  LOCAL_PROFILE_KEY,
  LOCAL_WARMUP_KEY
} from "@/lib/constants";
import { compactNumber } from "@/lib/format";
import {
  accountSetupSteps,
  DiscoveryVideo,
  getDiscoveryVideos,
  getLaunchCalendar,
  getPostingWindows,
  targetingSteps,
  warmupPlan
} from "@/lib/growth";
import { generateStrategy } from "@/lib/strategy";
import { LaunchStrategy, OnboardingProfile, TikTokVideo } from "@/lib/types";

type AnalyzeResponse = {
  strategy: LaunchStrategy;
  mode: "ai" | "demo";
};

type VideosResponse = {
  mode: "demo" | "live" | "error";
  videos: TikTokVideo[];
};

type DiscoveryResponse = {
  mode: "demo" | "ai";
  videos: DiscoveryVideo[];
};

type ToolId =
  | "overview"
  | "audience"
  | "account"
  | "warmup"
  | "roadmap"
  | "inspiration"
  | "posting"
  | "settings";

const toolConfig: Array<{
  id: ToolId;
  title: string;
  subtitle: string;
  icon: typeof Rocket;
  access: "open" | "preview" | "locked";
}> = [
  {
    id: "overview",
    title: "Your app",
    subtitle: "plan snapshot",
    icon: Layers3,
    access: "open"
  },
  {
    id: "audience",
    title: "Audience setup guide",
    subtitle: "country + buyer signals",
    icon: Target,
    access: "preview"
  },
  {
    id: "account",
    title: "Account creation",
    subtitle: "clean profile setup",
    icon: UserPlus,
    access: "open"
  },
  {
    id: "warmup",
    title: "Account warmup",
    subtitle: "7 day routine",
    icon: Flame,
    access: "open"
  },
  {
    id: "roadmap",
    title: "Roadmap",
    subtitle: "daily sprint",
    icon: CalendarDays,
    access: "preview"
  },
  {
    id: "inspiration",
    title: "TikTok inspiration",
    subtitle: "video recipes",
    icon: Search,
    access: "preview"
  },
  {
    id: "posting",
    title: "Ideal posting times",
    subtitle: "test windows",
    icon: Clock3,
    access: "preview"
  },
  {
    id: "settings",
    title: "Settings",
    subtitle: "account and billing",
    icon: Settings,
    access: "open"
  }
];

function getSavedProfile() {
  if (typeof window === "undefined") {
    return null;
  }

  const saved = window.localStorage.getItem(LOCAL_PROFILE_KEY);

  if (!saved) {
    return null;
  }

  const parsed = { ...DEFAULT_PROFILE, ...JSON.parse(saved) } as OnboardingProfile;
  const productName = parsed.productName?.trim() || "";

  if (!productName) {
    return null;
  }

  return parsed;
}

function DiscoveryCard({ video }: { video: DiscoveryVideo }) {
  return (
    <article className="inspiration-card">
      <div className="inspiration-card__media">
        <span>{video.niche}</span>
        <strong>{video.score}</strong>
        <div>
          <Play size={22} fill="currentColor" />
          <b>{compactNumber(video.views)}</b>
        </div>
      </div>
      <div className="inspiration-card__body">
        <span className="creator-pill">{video.creator}</span>
        <h3>{video.hook}</h3>
        <p>{video.visual}</p>
        <div className="recipe-list">
          {video.recipe.slice(0, 4).map((step) => (
            <span key={step}>{step}</span>
          ))}
        </div>
        <div className="discovery-card__meta">
          <span>
            <Eye size={15} /> {compactNumber(video.views)}
          </span>
          <span>
            <Bookmark size={15} /> {compactNumber(video.saves)}
          </span>
        </div>
      </div>
    </article>
  );
}

function SyncedVideoCard({ video }: { video: TikTokVideo }) {
  const thumbStyle = video.cover_image_url
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(7, 11, 16, 0.1), rgba(7, 11, 16, 0.78)), url(${video.cover_image_url})`
      }
    : undefined;

  return (
    <article className="synced-video-card">
      <div className="synced-video-card__thumb" style={thumbStyle}>
        <Play size={22} fill="currentColor" />
        <strong>{compactNumber(video.view_count || 0)}</strong>
      </div>
      <div>
        <h3>{video.title}</h3>
        <span>
          {compactNumber(video.like_count || 0)} likes · {compactNumber(video.comment_count || 0)} comments
        </span>
        {video.share_url && (
          <a href={video.share_url} target="_blank" rel="noreferrer">
            Open video <ArrowRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}

function MiniCalendar({ doneCount, warmupComplete }: { doneCount: number; warmupComplete: boolean }) {
  const days = Array.from({ length: 31 }, (_, index) => index + 1);

  return (
    <article className="warmup-calendar-card">
      <div className="warmup-calendar-card__date">
        <span>Friday</span>
        <strong>May</strong>
        <b>08</b>
      </div>
      <div className="warmup-calendar-card__month">
        <div className="calendar-nav">
          <button aria-label="Previous month" type="button">
            <ChevronLeft size={20} />
          </button>
          <strong>May 2026</strong>
          <button aria-label="Next month" type="button">
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="calendar-weekdays">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
            <span key={`${day}-${index}`}>{day}</span>
          ))}
        </div>
        <div className="calendar-days">
          {days.map((day) => (
            <span className={day === 8 ? "is-today" : day <= Math.min(doneCount, 7) ? "is-done" : ""} key={day}>
              {day}
            </span>
          ))}
        </div>
      </div>
      <div className={warmupComplete ? "warmup-calendar-card__status is-complete" : "warmup-calendar-card__status"}>
        {warmupComplete ? "Warmup completed" : "Saved for today"}
      </div>
    </article>
  );
}

export function DashboardClient() {
  const [profile, setProfile] = useState<OnboardingProfile>(DEFAULT_PROFILE);
  const [strategy, setStrategy] = useState<LaunchStrategy>(() => generateStrategy(DEFAULT_PROFILE));
  const [videos, setVideos] = useState<TikTokVideo[]>([]);
  const [discoveryVideos, setDiscoveryVideos] = useState<DiscoveryVideo[]>(() => getDiscoveryVideos(DEFAULT_PROFILE));
  const [loadingStrategy, setLoadingStrategy] = useState(false);
  const [discovering, setDiscovering] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [plan, setPlan] = useState<"free" | "pro">("free");
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [doneWarmup, setDoneWarmup] = useState<string[]>([]);
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const [activeTool, setActiveTool] = useState<ToolId>("account");

  useEffect(() => {
    const savedProfile = getSavedProfile();

    if (!savedProfile) {
      setHasProfile(false);
      return;
    }

    const savedTasks = window.localStorage.getItem(LOCAL_DONE_TASKS_KEY);
    const savedWarmup = window.localStorage.getItem(LOCAL_WARMUP_KEY);
    setHasProfile(true);
    setProfile(savedProfile);
    setDoneTasks(savedTasks ? JSON.parse(savedTasks) : []);
    setDoneWarmup(savedWarmup ? JSON.parse(savedWarmup) : []);
    void refreshStrategy(savedProfile);
    void refreshDiscovery(savedProfile);
    void syncVideos();

    const search = new URLSearchParams(window.location.search);
    if (search.get("demo_plan") === "pro" || window.localStorage.getItem(LOCAL_PLAN_KEY) === "pro") {
      window.localStorage.setItem(LOCAL_PLAN_KEY, "pro");
      setPlan("pro");
    }
  }, []);

  const allWarmupItems = useMemo(() => warmupPlan.flatMap((day) => day.checklist), []);
  const warmupComplete = doneWarmup.length >= allWarmupItems.length;
  const warmupScore = Math.round((doneWarmup.length / allWarmupItems.length) * 100);
  const calendarDays = useMemo(() => getLaunchCalendar(profile), [profile]);
  const postingWindows = useMemo(() => getPostingWindows(profile.targetRegion || "United States"), [profile.targetRegion]);

  async function refreshStrategy(nextProfile = profile) {
    setLoadingStrategy(true);
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nextProfile)
    });
    const data = (await response.json()) as AnalyzeResponse;
    setStrategy(data.strategy);
    setLoadingStrategy(false);
  }

  async function refreshDiscovery(nextProfile = profile) {
    setDiscovering(true);
    const response = await fetch("/api/discovery", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nextProfile)
    });
    const data = (await response.json()) as DiscoveryResponse;
    setDiscoveryVideos(data.videos);
    setDiscovering(false);
  }

  async function syncVideos() {
    setSyncing(true);
    const response = await fetch("/api/tiktok/videos");
    const data = (await response.json()) as VideosResponse;
    setVideos(data.videos);
    setSyncing(false);
  }

  async function upgrade(planType: "creator" | "pro") {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planType })
    });
    const data = await response.json();
    window.location.href = data.url || `/dashboard?demo_plan=pro&selected=${planType}`;
  }

  function toggleWarmup(item: string) {
    setDoneWarmup((current) => {
      const next = current.includes(item) ? current.filter((id) => id !== item) : [...current, item];
      window.localStorage.setItem(LOCAL_WARMUP_KEY, JSON.stringify(next));
      return next;
    });
  }

  function markTodayDone() {
    const todayItems = warmupPlan[0]?.checklist ?? [];
    setDoneWarmup((current) => {
      const next = Array.from(new Set([...current, ...todayItems]));
      window.localStorage.setItem(LOCAL_WARMUP_KEY, JSON.stringify(next));
      return next;
    });
  }

  function markAlreadyWarmed() {
    setDoneWarmup(allWarmupItems);
    window.localStorage.setItem(LOCAL_WARMUP_KEY, JSON.stringify(allWarmupItems));
  }

  function toggleTask(taskId: string) {
    setDoneTasks((current) => {
      const next = current.includes(taskId) ? current.filter((id) => id !== taskId) : [...current, taskId];
      window.localStorage.setItem(LOCAL_DONE_TASKS_KEY, JSON.stringify(next));
      return next;
    });
  }

  if (hasProfile === null) {
    return (
      <main className="growth-app growth-app--centered">
        <section className="empty-plan">
          <Brand />
          <span className="eyebrow">Loading</span>
          <h1>Opening your growth program.</h1>
        </section>
      </main>
    );
  }

  if (!hasProfile) {
    return (
      <main className="growth-app growth-app--centered">
        <section className="empty-plan">
          <Brand />
          <span className="eyebrow">Growth program</span>
          <h1>Build a TikTok plan for your app or website.</h1>
          <p>
            Add your product, niche, audience, offer, proof assets, and target market. LaunchLift will
            turn it into a warmup program and content system.
          </p>
          <Link href="/onboarding" className="button button--primary">
            Build my plan <ArrowRight size={18} />
          </Link>
        </section>
      </main>
    );
  }

  const productName = profile.productName || "Your app";

  return (
    <main className="growth-app">
      <aside className="tool-sidebar" aria-label="LaunchLift tools">
        <Brand compact />
        <div className="plan-label">{plan === "pro" ? "Pro Plan" : "Free Plan"}</div>
        <button
          className={activeTool === "overview" ? "product-chip is-active" : "product-chip"}
          type="button"
          onClick={() => setActiveTool("overview")}
        >
          {productName}
        </button>

        <nav className="tool-list">
          {toolConfig
            .filter((tool) => tool.id !== "overview")
            .map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTool === tool.id;
              const locked = tool.access === "locked" && plan !== "pro";
              return (
                <button
                  className={isActive ? "tool-card is-active" : "tool-card"}
                  type="button"
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                >
                  <Icon size={19} />
                  <span>
                    <strong>{tool.title}</strong>
                    <small>{locked ? "Upgrade to unlock" : tool.subtitle}</small>
                  </span>
                  {locked && <LockKeyhole size={16} />}
                </button>
              );
            })}
        </nav>

        <div className="upgrade-panel">
          <strong>Unlock everything</strong>
          <span>Creator and Pro add deeper inspiration, saved experiments, and weekly roadmap refreshes.</span>
          <button className="button button--primary button--full" type="button" onClick={() => upgrade("creator")}>
            Upgrade to Creator
          </button>
          <button className="button button--secondary button--full" type="button" onClick={() => upgrade("pro")}>
            Upgrade to Pro
          </button>
        </div>
      </aside>

      <section className="tool-workspace">
        <div className="workspace-avatar" aria-hidden="true">
          {productName.slice(0, 1).toUpperCase()}
        </div>
        {activeTool === "overview" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Your growth program</span>
              <h1>{productName}</h1>
              <p>{strategy.positioning}</p>
            </div>
            <div className="overview-grid">
              <article>
                <strong>{warmupScore}%</strong>
                <span>account warmup</span>
              </article>
              <article>
                <strong>{strategy.dailyQuota}</strong>
                <span>daily videos</span>
              </article>
              <article>
                <strong>{discoveryVideos.length}</strong>
                <span>inspiration recipes</span>
              </article>
              <article>
                <strong>{videos.length}</strong>
                <span>synced videos</span>
              </article>
            </div>
            <div className="method-grid">
              {strategy.methods.map((method) => (
                <article className="method-card" key={method.id}>
                  <span>{method.source}</span>
                  <h3>{method.name}</h3>
                  <p>{method.why}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTool === "account" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Account creation</span>
              <h1>Create a clean TikTok account for {productName}.</h1>
              <p>
                Do this before posting. The goal is to make the profile look focused, human, and
                easy for TikTok to classify.
              </p>
            </div>
            <div className="setup-list setup-list--large">
              {accountSetupSteps.map((step, index) => (
                <div className="setup-item" key={step.title}>
                  <b>{index + 1}</b>
                  <span>
                    <strong>{step.title}</strong>
                    <small>{step.detail}</small>
                  </span>
                </div>
              ))}
            </div>
            <div className="action-row">
              <Link href="/api/tiktok/oauth/start" className="button button--secondary">
                <Link2 size={18} /> Connect TikTok
              </Link>
              <button className="button button--primary" type="button" onClick={() => setActiveTool("warmup")}>
                Go to warmup <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {activeTool === "warmup" && (
          <section className="tool-panel tool-panel--warmup">
            <div className="warmup-hero">
              <span className="eyebrow">Account warmup</span>
              <h1>Warm up the account before posting.</h1>
              <p>
                For the first 7 days after creating your TikTok account, do daily warmup actions so
                the profile looks like normal human activity instead of a cold promo account.
              </p>
              <ul>
                <li>Scroll in your niche for about 15 minutes every day.</li>
                <li>Like, comment, and follow naturally in moderation.</li>
                <li>Save relevant ad and creator formats for later inspiration.</li>
                <li>After 7 days, move into the roadmap and start producing consistently.</li>
              </ul>
            </div>

            <div className="warmup-layout">
              <MiniCalendar doneCount={doneWarmup.length} warmupComplete={warmupComplete} />
              <article className="warmup-checklist-panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">Daily checklist</span>
                    <h2>{warmupComplete ? "Ready for roadmap" : `${warmupScore}% complete`}</h2>
                  </div>
                  <Flame size={24} />
                </div>
                <div className="warmup-days">
                  {warmupPlan.map((day) => (
                    <div className="warmup-day" key={day.day}>
                      <div>
                        <b>Day {day.day}</b>
                        <strong>{day.title}</strong>
                        <small>{day.goal}</small>
                      </div>
                      {day.checklist.map((item) => (
                        <button className="warmup-check" type="button" key={item} onClick={() => toggleWarmup(item)}>
                          <span className={doneWarmup.includes(item) ? "task-check is-done" : "task-check"}>
                            <CheckCircle2 size={16} />
                          </span>
                          {item}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="warmup-actions">
              <button className="button button--secondary" type="button" onClick={markTodayDone}>
                Save today&apos;s warmup
              </button>
              <button className="button button--primary" type="button" onClick={markAlreadyWarmed}>
                Already warmed up
              </button>
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setActiveTool("roadmap")}
                disabled={!warmupComplete}
              >
                Continue to roadmap
              </button>
            </div>
          </section>
        )}

        {activeTool === "audience" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Audience setup guide</span>
              <h1>Make TikTok understand who should see {productName}.</h1>
              <p>{strategy.audienceTrigger}</p>
            </div>
            <div className="target-list target-list--cards">
              {targetingSteps.map((step) => (
                <span key={step}>
                  <Target size={17} /> {step}
                </span>
              ))}
            </div>
          </section>
        )}

        {activeTool === "roadmap" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Roadmap</span>
              <h1>Seven days of content tests for {productName}.</h1>
              <p>Use this after warmup. Each day tests a different angle instead of posting at random.</p>
            </div>
            <div className="calendar-grid">
              {calendarDays.map((day) => (
                <article className={`calendar-card calendar-card--${day.status}`} key={day.day}>
                  <span>{day.dateLabel}</span>
                  <h3>{day.theme}</h3>
                  <p>{day.postOne}</p>
                  <p>{day.postTwo}</p>
                </article>
              ))}
            </div>
            <div className="task-list task-list--roadmap">
              {strategy.tasks.map((task) => (
                <button className="task-item" key={task.id} type="button" onClick={() => toggleTask(task.id)}>
                  <span className={doneTasks.includes(task.id) ? "task-check is-done" : "task-check"}>
                    <CheckCircle2 size={18} />
                  </span>
                  <span>
                    <strong>{task.label}</strong>
                    <small>{task.detail}</small>
                  </span>
                  <b>{task.points}</b>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeTool === "inspiration" && (
          <section className="tool-panel">
            <div className="tool-panel__header tool-panel__header--split">
              <div>
                <span className="eyebrow">TikTok inspiration</span>
                <h1>Study videos, then rebuild the format for {productName}.</h1>
                <p>
                  These are benchmark-style recipes based on the niche details you gave. Treat them as
                  structure, not scripts to copy word-for-word.
                </p>
              </div>
              <button className="button button--primary" onClick={() => refreshDiscovery()} disabled={discovering}>
                <Search size={18} /> {discovering ? "Finding..." : "Find more"}
              </button>
            </div>
            <div className="inspiration-grid">
              {discoveryVideos.map((video) => (
                <DiscoveryCard video={video} key={video.id} />
              ))}
            </div>
            <section className="synced-video-section">
              <div className="section-heading section-heading--compact">
                <span className="eyebrow">Video library</span>
                <h2>TikTok-style examples you can compare against.</h2>
              </div>
              <div className="synced-video-grid">
                {videos.slice(0, 6).map((video) => (
                  <SyncedVideoCard video={video} key={video.id} />
                ))}
              </div>
            </section>
            <section className="ugc-section">
              <div className="section-heading section-heading--compact">
                <span className="eyebrow">AI UGC angles</span>
                <h2>Fast creator-style variations for {productName}.</h2>
              </div>
              <div className="ugc-grid">
                {strategy.ugcConcepts.map((concept) => (
                  <article className="ugc-card" key={concept.id}>
                    <div className="ugc-card__avatar">
                      <Sparkles size={22} />
                      <span>AI UGC</span>
                    </div>
                    <h3>{concept.title}</h3>
                    <p>{concept.avatarDirection}</p>
                    <blockquote>{concept.script}</blockquote>
                    <div className="ugc-card__variants">
                      {concept.variants.map((variant) => (
                        <small key={variant}>{variant}</small>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </section>
        )}

        {activeTool === "posting" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Ideal posting times</span>
              <h1>Post when {profile.targetRegion || "your market"} is active.</h1>
              <p>Start with these windows, then replace them with your own account data once posts are live.</p>
            </div>
            <div className="posting-window-list posting-window-list--large">
              {postingWindows.map((window) => (
                <div className="posting-window" key={window.label}>
                  <strong>{window.time}</strong>
                  <span>{window.label}</span>
                  <small>{window.reason}</small>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTool === "settings" && (
          <section className="tool-panel">
            <div className="tool-panel__header">
              <span className="eyebrow">Settings</span>
              <h1>Account and billing.</h1>
              <p>Manage your plan, product profile, TikTok connection, and saved progress.</p>
            </div>
            <div className="settings-grid">
              <article>
                <ShieldCheck size={24} />
                <strong>Product profile</strong>
                <span>{productName}</span>
                <Link href="/onboarding" className="button button--secondary">
                  Edit details
                </Link>
              </article>
              <article>
                <Link2 size={24} />
                <strong>TikTok connection</strong>
                <span>{videos.length} videos loaded</span>
                <button className="button button--secondary" onClick={syncVideos} disabled={syncing}>
                  {syncing ? "Syncing..." : "Sync videos"}
                </button>
              </article>
              <article>
                <Crown size={24} />
                <strong>Billing</strong>
                <span>{plan === "pro" ? "Pro Plan" : "Free Plan"}</span>
                <button className="button button--primary" type="button" onClick={() => upgrade("creator")}>
                  Upgrade
                </button>
              </article>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}
