import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uber Reserve Deep Dive – Akriti Munshi",
  description:
    "Product analysis of Uber Reserve, identifying pricing anxiety and reliability friction, with proposed feature enhancements.",
};

export default function UberReserve() {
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
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              Product Analysis
            </span>
            <span className="text-[var(--muted-foreground)]">·</span>
            <span className="text-xs text-[var(--muted-foreground)]">
              Uber
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight mb-4">
            Uber Reserve – Feature Deep Dive
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
            A product analysis of Uber Reserve&apos;s current experience —
            identifying core friction points around pricing anxiety and
            reliability, with a set of high-impact feature proposals.
          </p>
        </div>

        <div className="border-t border-[var(--border)] mb-10" />

        <div className="space-y-10 text-[var(--foreground)]">

          {/* Background */}
          <section>
            <h2 className="text-xl font-bold mb-3">Background</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Uber Reserve allows users to book a ride in advance — up to 90
              days ahead. It targets high-stakes, time-sensitive trips: airport
              runs, early morning flights, important meetings. Despite serving a
              clear need, Reserve has struggled with user trust. The feature
              frequently ranks low in NPS compared to on-demand rides.
            </p>
          </section>

          {/* Problem Areas */}
          <section>
            <h2 className="text-xl font-bold mb-4">Identified Friction Points</h2>
            <div className="space-y-4">
              {[
                {
                  title: "Pricing Anxiety",
                  icon: "💸",
                  description:
                    "Reserve shows an upfront price that is locked in, but users are uncertain if the price is fair relative to what on-demand would cost at departure time. There is no price confidence signal or comparison mechanism.",
                  severity: "High",
                },
                {
                  title: "Driver Reliability Uncertainty",
                  icon: "⏱",
                  description:
                    "Users have no visibility into whether a driver has been assigned yet, or what confidence level they should have that a driver will be available at the scheduled time. For premium trips, this ambiguity is unacceptable.",
                  severity: "High",
                },
                {
                  title: "Notification Timing",
                  icon: "🔔",
                  description:
                    "Critical pre-trip notifications (driver en-route, ETA updates) are often delayed or absent. For early morning airport trips, users set their own alarms instead of trusting the Uber notification.",
                  severity: "Medium",
                },
                {
                  title: "Cancellation Policy Opacity",
                  icon: "❌",
                  description:
                    "The cancellation policy is buried. Users are surprised by cancellation fees, eroding trust in the Reserve product overall.",
                  severity: "Medium",
                },
              ].map((problem) => (
                <div
                  key={problem.title}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{problem.icon}</span>
                      <h3 className="font-semibold text-[var(--foreground)]">
                        {problem.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        problem.severity === "High"
                          ? "bg-red-500/10 text-red-500"
                          : "bg-amber-500/10 text-amber-500"
                      }`}
                    >
                      {problem.severity}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Proposals */}
          <section>
            <h2 className="text-xl font-bold mb-4">Proposed Feature Enhancements</h2>
            <div className="space-y-4">
              {[
                {
                  title: "ETA Confidence Indicator",
                  tag: "Trust Signal",
                  color: "#6C63FF",
                  description:
                    "Show a confidence badge on the booking confirmation screen: e.g., '98% of Reserve trips at this time have on-time pickup.' Pull from historical data in the user's pickup area and time slot. Update dynamically as pickup time approaches.",
                  impact: "Reduces pre-trip anxiety, increases booking completion rate",
                },
                {
                  title: "Proactive Status Notifications",
                  tag: "Reliability",
                  color: "#10B981",
                  description:
                    "Send structured pre-trip push notifications at T-24h (booking confirmed), T-2h (driver matching in progress), T-45m (driver assigned, name + car visible), T-15m (driver en-route, live ETA). Let users configure their preferred notification cadence.",
                  impact: "Reduces trip cancellations, increases user confidence",
                },
                {
                  title: "Price Confidence Widget",
                  tag: "Transparency",
                  color: "#F59E0B",
                  description:
                    "On the Reserve booking screen, show: 'Today\'s on-demand price: ₹450. Your reserve price: ₹480. Price locked in.' This anchors the premium as a small reliability tax, not an opaque upcharge.",
                  impact: "Improves price perception, reduces booking abandonment",
                },
                {
                  title: "Cancellation Policy Redesign",
                  tag: "Clarity",
                  color: "#EC4899",
                  description:
                    "Surface the free cancellation window prominently (e.g., 'Cancel free before 5:30 AM tomorrow'). Add a countdown timer on the booking detail screen as the free window closes. Send a notification 15 minutes before the free cancellation window expires.",
                  impact: "Reduces surprise cancellation fees, builds trust",
                },
              ].map((proposal) => (
                <div
                  key={proposal.title}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-[var(--foreground)]">
                      {proposal.title}
                    </h3>
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ml-3"
                      style={{
                        backgroundColor: proposal.color + "15",
                        color: proposal.color,
                      }}
                    >
                      {proposal.tag}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-3">
                    {proposal.description}
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-semibold text-emerald-500">Impact →</span>
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {proposal.impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Prioritization */}
          <section>
            <h2 className="text-xl font-bold mb-4">Prioritization Rationale</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Using an ICE score (Impact, Confidence, Ease) framework, the{" "}
              <strong className="text-[var(--foreground)]">
                ETA Confidence Indicator
              </strong>{" "}
              and{" "}
              <strong className="text-[var(--foreground)]">
                Proactive Notifications
              </strong>{" "}
              rank highest — they address the most critical friction (reliability)
              and are implementable with existing Uber infrastructure (historical
              data + push notification systems). The Price Confidence Widget
              requires A/B testing to ensure it doesn&apos;t create price anchoring
              effects. Cancellation redesign is a quick win — high trust impact,
              low engineering lift.
            </p>
          </section>

          {/* Metrics */}
          <section>
            <h2 className="text-xl font-bold mb-4">Success Metrics</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { metric: "Reserve NPS", direction: "↑", target: "+8 points" },
                { metric: "Booking Abandonment Rate", direction: "↓", target: "−15%" },
                { metric: "Trip Cancellation Rate (Reserve)", direction: "↓", target: "−20%" },
                { metric: "Reserve Repeat Booking Rate", direction: "↑", target: "+25%" },
              ].map((m) => (
                <div
                  key={m.metric}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex items-center justify-between"
                >
                  <p className="text-sm text-[var(--muted-foreground)]">{m.metric}</p>
                  <span
                    className={`font-bold text-sm ${
                      m.direction === "↑" ? "text-emerald-500" : "text-amber-500"
                    }`}
                  >
                    {m.target}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Takeaway */}
          <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
            <h2 className="text-xl font-bold mb-3">Key Takeaway</h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Uber Reserve solves a real problem — but the product experience
              doesn&apos;t match the premium expectation users have when booking in
              advance. Trust is the core currency of this feature. Every proposed
              enhancement is fundamentally about helping users feel confident that
              their trip is handled. Build trust first; monetization follows.
            </p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-xl font-bold mb-3">Skills Demonstrated</h2>
            <div className="flex flex-wrap gap-2">
              {[
                "Product Analysis", "UX Friction Mapping", "Feature Design",
                "ICE Scoring", "Trust & Reliability", "Notification Design", "Metric Definition"
              ].map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
