"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Users, TrendingUp, Award } from "lucide-react";

const stats = [
  {
    icon: Layers,
    value: "2+",
    label: "Years at IBM",
    sub: "Application Developer",
  },
  {
    icon: Users,
    value: "3",
    label: "PM Projects",
    sub: "Strategy & Analysis",
  },
  {
    icon: TrendingUp,
    value: "AWS",
    label: "Cloud Certified",
    sub: "Amazon Web Services",
  },
  {
    icon: Award,
    value: "IIT",
    label: "Kanpur Intern",
    sub: "Research Project",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-pad bg-[var(--surface)]">
      <div className="container-custom" ref={ref}>
        {/* Section Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            About
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight">
            Engineer at heart,{" "}
            <span className="gradient-text">product thinker</span> by choice.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Story */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            transition={{ delay: 0.1 }}
            className="space-y-5 text-[var(--muted-foreground)] leading-relaxed text-[15px]"
          >
            <p>
              My journey started with <strong className="text-[var(--foreground)]">code</strong> — building a
              geolocation app at IIT Kanpur, writing COBOL at IBM, integrating
              APIs, debugging production systems at 2 AM. But somewhere in
              every sprint, what captivated me most wasn&apos;t the code itself
              — it was the <em>why</em> behind what we were building.
            </p>
            <p>
              At <strong className="text-[var(--foreground)]">IBM</strong>, I
              began sitting closer to the business side — translating
              stakeholder requirements, running end-to-end feature delivery,
              and analyzing operational data to improve reliability. I started
              asking: <em>What does the user actually need?</em> Not just what
              the ticket said.
            </p>
            <p>
              That curiosity led me to product management. I started doing
              independent PM projects — AARRR funnel analysis for Twitter,
              user-research-driven MVP design for a meal planning tool, and a
              deep-dive into Uber Reserve&apos;s UX. Each one sharpened my
              ability to translate ambiguity into clarity.
            </p>
            <p>
              I&apos;m now actively building expertise in{" "}
              <strong className="text-[var(--foreground)]">
                AI Product Management
              </strong>{" "}
              — a space where my technical depth and product instinct naturally
              converge.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="group p-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent)]/10 transition-all duration-300"
                >
                  <Icon
                    size={20}
                    className="text-[var(--accent)] mb-3 group-hover:scale-110 transition-transform"
                  />
                  <p className="text-2xl font-bold text-[var(--foreground)]">
                    {s.value}
                  </p>
                  <p className="text-sm font-medium text-[var(--foreground)]">
                    {s.label}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    {s.sub}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
