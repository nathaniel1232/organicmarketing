import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Globe2,
  ListChecks,
  Search,
  Sparkles,
  Video
} from "lucide-react";
import { Brand } from "@/components/Brand";
import { LandingPreview } from "@/components/LandingPreview";
import { APP_TAGLINE } from "@/lib/constants";

const proofPoints = ["Account warmup", "Viral video recipes", "AI UGC scripts", "Posting calendar"];

const workflow = [
  {
    icon: ListChecks,
    title: "Warm up the account",
    copy: "Follow the setup and warm-up routine before asking TikTok to push product videos."
  },
  {
    icon: Globe2,
    title: "Target the right market",
    copy: "Keep language, behavior, examples, and posting windows aligned with the country you want."
  },
  {
    icon: Search,
    title: "Study winning formats",
    copy: "Use visual benchmark cards to break down hooks, proof, visuals, and repeatable recipes."
  },
  {
    icon: CalendarCheck,
    title: "Post every day",
    copy: "Run a seven-day sprint with two daily videos, tracking the tests that actually move."
  }
];

const featureBlocks = [
  {
    icon: Flame,
    title: "Warm up the account first",
    copy: "A 7-day routine that gets the profile behaving like a real niche account before you push offers."
  },
  {
    icon: Video,
    title: "Study formats, not random tips",
    copy: "Break down hooks, visuals, proof, captions, and CTA patterns from videos your audience already watches."
  },
  {
    icon: Sparkles,
    title: "AI UGC without cringe",
    copy: "Generate creator-style scripts that still use your real product footage, proof, and offer."
  }
];

export default function Home() {
  return (
    <main className="site-page">
      <section className="hero-section">
        <nav className="top-nav">
          <Brand />
          <div className="top-nav__actions">
            <Link href="/pricing" className="nav-link">
              Pricing
            </Link>
            <Link href="/signin" className="button button--ghost">
              Sign in
            </Link>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{APP_TAGLINE}</span>
            <h1>
              Turn your app into a TikTok growth program.
            </h1>
            <p>
              LaunchLift builds a step-by-step organic marketing plan from your product details:
              account setup, warmup, viral format research, AI UGC scripts, and daily posting tasks.
            </p>
            <div className="hero-actions">
              <Link href="/onboarding" className="button button--primary">
                Build my growth plan <ArrowRight size={18} />
              </Link>
            </div>
            <div className="proof-list" aria-label="Proof points">
              {proofPoints.map((point) => (
                <span key={point}>
                  <CheckCircle2 size={17} /> {point}
                </span>
              ))}
            </div>
          </div>

          <LandingPreview />
        </div>
      </section>

      <section className="section-band">
        <div className="section-heading">
          <span className="eyebrow">How it works</span>
          <h2>From product details to a focused TikTok program.</h2>
        </div>
        <div className="workflow-grid">
          {workflow.map((item) => {
            const Icon = item.icon;
            return (
              <article className="workflow-card" key={item.title}>
                <Icon size={23} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="feature-band">
        {featureBlocks.map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title}>
              <Icon size={25} />
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </article>
          );
        })}
      </section>

      <section className="split-band">
        <div>
          <span className="eyebrow">Built for app and website makers</span>
          <h2>Start with the free warmup program, then unlock deeper tools.</h2>
        </div>
        <p>
          The first win is getting a clean account and a clear plan. Creator and Pro add deeper
          inspiration, saved experiments, multi-product planning, and more AI-generated scripts.
        </p>
        <Link href="/pricing" className="button button--primary">
          See pricing <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
