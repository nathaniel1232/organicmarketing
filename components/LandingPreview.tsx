import { CalendarDays, CheckCircle2, Flame, LockKeyhole, Play, Search, Sparkles } from "lucide-react";

const thumbnails = [
  { label: "Founder proof", views: "920K", tone: "pink" },
  { label: "Screen demo", views: "384K", tone: "blue" },
  { label: "AI UGC hook", views: "214K", tone: "green" },
  { label: "Price test", views: "671K", tone: "amber" }
];

export function LandingPreview() {
  return (
    <div className="saas-preview" aria-label="LaunchLift app preview">
      <div className="saas-preview__browser">
        <div className="browser-top">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-body">
          <aside className="preview-rail">
            <strong>Free Plan</strong>
            <button>Your app</button>
            <span>Audience setup guide</span>
            <span>Account creation</span>
            <span className="is-open">Account warmup</span>
            <span>Roadmap</span>
            <span>TikTok inspiration</span>
          </aside>
          <section className="preview-main">
            <div className="preview-main__header">
              <span>Account warmup</span>
              <h3>Warm up the account before posting.</h3>
              <p>Daily actions for a clean, human-looking TikTok profile.</p>
            </div>
            <div className="preview-cards">
              <article>
                <Flame size={21} />
                <strong>7 days</strong>
                <span>warmup plan</span>
              </article>
              <article>
                <CalendarDays size={21} />
                <strong>2 posts</strong>
                <span>daily sprint</span>
              </article>
              <article>
                <Search size={21} />
                <strong>10 recipes</strong>
                <span>video angles</span>
              </article>
            </div>
          </section>
        </div>
      </div>

      <div className="thumbnail-stack">
        {thumbnails.map((thumb) => (
          <article className={`thumbnail-card thumbnail-card--${thumb.tone}`} key={thumb.label}>
            <span>{thumb.label}</span>
            <Play size={22} fill="currentColor" />
            <b>{thumb.views}</b>
          </article>
        ))}
      </div>

      <div className="preview-floating preview-floating--one">
        <CheckCircle2 size={18} />
        Warmup saved
      </div>
      <div className="preview-floating preview-floating--two">
        <Sparkles size={18} />
        AI UGC angles ready
      </div>
      <div className="preview-floating preview-floating--three">
        <LockKeyhole size={18} />
        Unlock deeper tools
      </div>
    </div>
  );
}
