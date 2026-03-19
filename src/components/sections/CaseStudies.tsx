"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BarChart2, Utensils, Car } from "lucide-react";
import Link from "next/link";

const caseStudies = [
  {
    slug: "twitter-aarrr",
    icon: BarChart2,
    color: "#6C63FF",
    tag: "Product Strategy",
    company: "Twitter (X)",
    title: "AARRR Funnel Analysis",
    excerpt:
      "Mapped the complete AARRR funnel to surface acquisition gaps and retention drop-offs. Proposed product-led growth initiatives — from onboarding redesign to content discovery — with data-backed success metrics.",
    tags: ["Acquisition", "Retention", "DAU/MAU", "Growth"],
  },
  {
    slug: "meal-planning-mvp",
    icon: Utensils,
    color: "#10B981",
    tag: "MVP Design",
    company: "Independent",
    title: "Weekly Meal Planning MVP",
    excerpt:
      "Identified decision fatigue as a critical pain point for working professionals. Designed a lean MVP through user research and persona development, delivering clear user flows and wireframe-ready feature prioritization.",
    tags: ["User Research", "Figma", "Personas", "MVP"],
  },
  {
    slug: "uber-reserve",
    icon: Car,
    color: "#F59E0B",
    tag: "Product Analysis",
    company: "Uber",
    title: "Uber Reserve Deep Dive",
    excerpt:
      "Uncovered key user friction around pricing anxiety and reliability in scheduled rides. Proposed high-impact enhancements including ETA confidence indicators and proactive status notifications.",
    tags: ["UX Analysis", "Feature Design", "Pricing", "Reliability"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function CaseStudies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="case-studies" className="section-pad bg-[var(--surface)]">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Product Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Case Studies
          </h2>
          <p className="mt-3 text-[var(--muted-foreground)] max-w-lg">
            Independent product analyses and designs — each one a workout in
            structured thinking, user empathy, and metric-driven strategy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((cs, i) => {
            const Icon = cs.icon;
            return (
              <motion.div
                key={cs.slug}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                transition={{ delay: i * 0.12 }}
              >
                <Link href={`/case-studies/${cs.slug}`} className="group block h-full">
                  <div className="h-full flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 hover:border-[var(--accent)]/60 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[var(--accent)]/10 transition-all duration-300 cursor-pointer">
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: cs.color + "18",
                          border: `1.5px solid ${cs.color}30`,
                        }}
                      >
                        <Icon size={20} style={{ color: cs.color }} />
                      </div>
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: cs.color + "15",
                          color: cs.color,
                        }}
                      >
                        {cs.tag}
                      </span>
                    </div>

                    {/* Company */}
                    <p className="text-xs text-[var(--muted-foreground)] font-medium mb-1">
                      {cs.company}
                    </p>

                    {/* Title */}
                    <h3
                      className="text-lg font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--accent)] transition-colors"
                    >
                      {cs.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed flex-1 mb-4">
                      {cs.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {cs.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[var(--muted)] text-[var(--muted-foreground)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] group-hover:gap-2.5 transition-all">
                      Read Case Study
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
