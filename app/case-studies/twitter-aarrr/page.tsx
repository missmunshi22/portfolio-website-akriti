import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Twitter AARRR Funnel Analysis – Akriti Munshi",
  description:
    "A product strategy analysis mapping Twitter's AARRR funnel to identify gaps in acquisition, activation, retention, referral, and revenue.",
};

export default function TwitterAARRR() {
  return (
    <main className="min-h-screen bg-[var(--background)] pt-24 pb-20">
      <div className="container-custom max-w-3xl">
        {/* Back */}
        <Link
          href="/#case-studies"
          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors mb-10"
        >
          <ArrowLeft size={15} />
          Back to Case Studies
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Product Strategy
            </span>
            <span className="text-[var(--muted-foreground)]">·</span>
            <span className="text-xs text-[var(--muted-foreground)]">
              Twitter (X)
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight mb-4">
            AARRR Funnel Analysis – Twitter (X)
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
            A structured product strategy analysis mapping every stage of
            Twitter&apos;s user lifecycle to surface growth opportunities and
            retention challenges.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--border)] mb-10" />

        {/* Content */}
        <div className="prose-custom space-y-10 text-[var(--foreground)]">

          {/* Overview */}
          <section>
            <h2 className="text-xl font-bold mb-3">Overview</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Twitter (now X) is a platform that acutely illustrates the tension between
              a massive user base and monetization struggles. Despite 350M+ monthly
              active users, the platform has historically battled stagnant DAU growth,
              weak ad revenues, and a notoriously difficult onboarding. This case study
              applies the AARRR pirate funnel to identify where users are being lost
              and proposes product interventions at each stage.
            </p>
          </section>

          {/* AARRR Funnel */}
          {[
            {
              letter: "A",
              stage: "Acquisition",
              color: "#6C63FF",
              problem:
                "Organic reach is limited; discoverability for new topics and creators is poor. SEO-indexed tweet pages drive traffic but fail to convert visitors to signed-up users.",
              solution:
                "Introduce topic-based landing pages (e.g., /explore/AI) optimized for search. Implement a frictionless 'preview mode' for signed-out users before the sign-up wall. A/B test personalized onboarding prompts based on referral source.",
              metric: "Sign-up conversion rate from organic sessions",
            },
            {
              letter: "A",
              stage: "Activation",
              color: "#10B981",
              problem:
                "New users face a blank slate — no posts, no network, no content context. The 'cold start' problem causes ~60% of new users to churn within the first week.",
              solution:
                "Rebuild the onboarding as a curated 'first feed' experience: push 5 must-follow accounts based on declared interests, show trending content in user's language, and require at least one meaningful engagement (like/reply/repost) before completing setup.",
              metric: "% of new users who engage with ≥3 pieces of content in session 1",
            },
            {
              letter: "R",
              stage: "Retention",
              color: "#F59E0B",
              problem:
                "Retention cohorts show steep drop-off after day 7 and day 30. Users who don't form a following > 5 accounts rarely return. Notifications are often low-relevance, causing opt-outs.",
              solution:
                "Implement a 'Your Weekly Digest' email highlighting posts from followed accounts that the user missed. Introduce an 'Interest Graph' that dynamically adjusts the home feed based on engagement patterns. Smart notification throttling based on user activity windows.",
              metric: "D7 and D30 retention cohort rates; DAU/MAU ratio",
            },
            {
              letter: "R",
              stage: "Referral",
              color: "#EC4899",
              problem:
                "Sharing mechanism is passive. There is no structured incentive for virality or creator-driven growth loops.",
              solution:
                "Introduce 'Quote threads' — a structured Quote Tweet that invites followers to respond in-thread, creating visible social graphs. Build creator badges tied to follower milestone sharing (e.g., 'I just hit 1K followers on X!'). Referral rewards for Premium subscriptions.",
              metric: "Viral coefficient (K-factor) for new account sign-ups",
            },
            {
              letter: "R",
              stage: "Revenue",
              color: "#6366F1",
              problem:
                "Ad revenue is declining; Twitter Blue adoption is slow. Revenue diversification is lacking.",
              solution:
                "Improve ad relevance via interest-graph targeting instead of keyword. Introduce a 'Boost' self-serve product for creators to promote content to their niche. Offer tiered Premium plans (Basic: X Blue lite, Pro: analytics + scheduling + long-form).",
              metric: "ARPU, Premium conversion rate, ad CPM",
            },
          ].map((stage) => (
            <section key={stage.stage + stage.letter}>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: stage.color }}
                >
                  {stage.letter}
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">
                  {stage.stage}
                </h2>
              </div>
              <div className="space-y-3 pl-12">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-red-500 mb-1">Problem</p>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {stage.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500 mb-1">Proposed Solution</p>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {stage.solution}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)] mb-1">Success Metric</p>
                  <p className="text-sm text-[var(--foreground)] font-medium">
                    {stage.metric}
                  </p>
                </div>
              </div>
            </section>
          ))}

          {/* Takeaway */}
          <section className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-6">
            <h2 className="text-xl font-bold mb-3 text-[var(--foreground)]">Key Takeaway</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Twitter&apos;s core challenge is a broken activation loop and an
              overcrowded attention economy. Fixing the first-week experience —
              through curated onboarding, smarter content discovery, and reducing
              the &quot;blank slate&quot; effect — is the highest-leverage intervention. Without
              strong Day 1–7 retention, paid acquisition and revenue strategies are
              fundamentally capped.
            </p>
          </section>

          {/* Skills Used */}
          <section>
            <h2 className="text-xl font-bold mb-3">Skills Demonstrated</h2>
            <div className="flex flex-wrap gap-2">
              {["AARRR Framework", "Funnel Analysis", "Growth Strategy", "User Research", "Metric Definition", "Product-Led Growth"].map(
                (s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]"
                  >
                    {s}
                  </span>
                )
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
