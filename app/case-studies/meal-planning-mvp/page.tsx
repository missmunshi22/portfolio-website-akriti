import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weekly Meal Planning MVP – Akriti Munshi",
  description:
    "User-research-driven MVP design for a weekly meal planning app targeting decision fatigue in working professionals.",
};

export default function MealPlanningMVP() {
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
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-500">
              MVP Design
            </span>
            <span className="text-[var(--muted-foreground)]">·</span>
            <span className="text-xs text-[var(--muted-foreground)]">
              Independent Project · Figma, User Research
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight mb-4">
            Weekly Meal Planning MVP
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
            A user-research-driven product design exercise tackling decision
            fatigue for working professionals — from problem discovery to
            prioritized feature set.
          </p>
        </div>

        <div className="border-t border-[var(--border)] mb-10" />

        <div className="space-y-10 text-[var(--foreground)]">
          {/* Problem */}
          <section>
            <h2 className="text-xl font-bold mb-4">The Problem</h2>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="text-[var(--muted-foreground)] leading-relaxed mb-4">
                Working professionals spend an average of 30+ minutes per day
                deciding what to eat. This &quot;decision fatigue&quot; — the depletion
                of mental energy through repeated choices — compounds throughout
                the day, affecting productivity, nutrition quality, and overall
                wellbeing.
              </p>
              <p className="text-[var(--muted-foreground)] leading-relaxed">
                Existing solutions (recipe apps, delivery platforms) solve meal
                access — but not meal <em>planning</em>. There is a gap in the
                market for a lightweight, opinionated planning tool that
                reduces the cognitive load of &quot;what should I eat this week?&quot;
              </p>
            </div>
          </section>

          {/* User Research */}
          <section>
            <h2 className="text-xl font-bold mb-4">User Research</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed mb-4">
              Conducted qualitative interviews and desk research targeting
              urban professionals aged 24–35. Key findings:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  insight: "72% of users skip meal planning because it feels \"overwhelming\"",
                  tag: "Barrier",
                },
                {
                  insight: "They want suggestions, not infinite choices",
                  tag: "Preference",
                },
                {
                  insight: "Repeating 3–4 trusted meals per week is common — just untracked",
                  tag: "Behavior",
                },
                {
                  insight: "Grocery lists tied to meal choices = major time saver",
                  tag: "Pain Point",
                },
              ].map((f) => (
                <div
                  key={f.insight}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                >
                  <span className="text-xs font-bold text-emerald-500 mb-2 block">
                    {f.tag}
                  </span>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {f.insight}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* User Personas */}
          <section>
            <h2 className="text-xl font-bold mb-4">User Personas</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  name: "Priya, 27",
                  role: "Software Engineer",
                  quote: "I want 5 easy meals for the week, pre-planned. I don't care about cooking shows.",
                  needs: ["Speed", "Simplicity", "Healthy defaults"],
                },
                {
                  name: "Arjun, 32",
                  role: "Startup Founder",
                  quote: "I just need to eat. Grocery run should take 20 min max.",
                  needs: ["Auto grocery list", "Repeatable meals", "Budget control"],
                },
              ].map((p) => (
                <div
                  key={p.name}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="mb-3">
                    <p className="font-bold text-[var(--foreground)]">{p.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{p.role}</p>
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)] italic mb-3">
                    &quot;{p.quote}&quot;
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.needs.map((n) => (
                      <span
                        key={n}
                        className="text-xs px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 font-medium"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* MVP Features */}
          <section>
            <h2 className="text-xl font-bold mb-4">MVP Feature Set</h2>
            <p className="text-[var(--muted-foreground)] mb-4">
              Prioritized using a simple Impact vs. Effort matrix, retaining
              only the features that solve the core decision-fatigue problem:
            </p>
            <div className="space-y-3">
              {[
                {
                  priority: "P0",
                  feature: "Weekly meal template (5 slots: Mon–Fri dinner)",
                  rationale: "Core value — predictability without overthinking",
                },
                {
                  priority: "P0",
                  feature: "Curated meal suggestions (≤10 options per slot)",
                  rationale: "Bounded choice = reduced cognitive load",
                },
                {
                  priority: "P1",
                  feature: "Auto-generated grocery list from the week's plan",
                  rationale: "High demand, closes the planning → shopping loop",
                },
                {
                  priority: "P1",
                  feature: "Save favorite meals & repeat last week",
                  rationale: "Accounts for 'repeat meals' behavior observed in research",
                },
                {
                  priority: "P2",
                  feature: "Calorie / macro summary (optional view)",
                  rationale: "Nice-to-have, doesn't block MVP launch",
                },
              ].map((f) => (
                <div
                  key={f.feature}
                  className="flex gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <span
                    className={`text-xs font-bold shrink-0 mt-0.5 ${
                      f.priority === "P0"
                        ? "text-red-500"
                        : f.priority === "P1"
                        ? "text-[var(--accent)]"
                        : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    {f.priority}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)] mb-0.5">
                      {f.feature}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {f.rationale}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Success Metrics */}
          <section>
            <h2 className="text-xl font-bold mb-4">Success Metrics</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { metric: "D7 Retention", target: "> 40%", desc: "Users who return after first plan" },
                { metric: "Plans Completed", target: "> 60%", desc: "% who fill all 5 meal slots" },
                { metric: "Grocery List Use", target: "> 50%", desc: "% who export/use grocery list" },
              ].map((m) => (
                <div
                  key={m.metric}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-center"
                >
                  <p className="text-2xl font-bold text-emerald-500 mb-1">{m.target}</p>
                  <p className="text-sm font-medium text-[var(--foreground)] mb-1">{m.metric}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{m.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Takeaway */}
          <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
            <h2 className="text-xl font-bold mb-3">Key Takeaway</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              The biggest product insight from this exercise: users don&apos;t want
              infinite choices — they want <em>fewer, better</em> ones. A great
              MVP doesn&apos;t solve all problems; it solves the one problem that
              unlocks all the others. For this product, that&apos;s reducing the
              &quot;blank page&quot; of weekly meal decisions.
            </p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-xl font-bold mb-3">Skills Demonstrated</h2>
            <div className="flex flex-wrap gap-2">
              {["User Research", "Persona Development", "MVP Scoping", "Feature Prioritization", "Figma", "User Journey Mapping", "Problem Discovery"].map(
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
