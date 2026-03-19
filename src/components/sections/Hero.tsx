"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, Download, Linkedin } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 dark:opacity-10 animate-blob"
          style={{
            background:
              "radial-gradient(circle, #6C63FF 0%, #C084FC 50%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-15 dark:opacity-[0.07] animate-blob"
          style={{
            background:
              "radial-gradient(circle, #C084FC 0%, #6C63FF 50%, transparent 70%)",
            filter: "blur(80px)",
            animationDelay: "2s",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container-custom relative z-10 pt-24 pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Location Badge */}
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]">
              <MapPin size={12} className="text-[var(--accent)]" />
              Bengaluru, Karnataka, India
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--foreground)] leading-[1.05] mb-4"
          >
            Akriti{" "}
            <span className="gradient-text">Munshi</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl font-medium text-[var(--muted-foreground)] mb-6"
          >
            Product-Focused Professional &nbsp;·&nbsp; AI Product Management Enthusiast
          </motion.p>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg text-[var(--muted-foreground)] max-w-xl leading-relaxed mb-10"
          >
            Application Developer at{" "}
            <span className="text-[var(--foreground)] font-medium">IBM</span>,
            bridging engineering precision with product thinking. I turn complex
            user needs into scalable, intuitive product solutions — grounded in
            data, driven by empathy.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => {
                document
                  .querySelector("#case-studies")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-all duration-200 shadow-lg shadow-[var(--accent)]/25"
            >
              View Case Studies
              <ArrowRight size={15} />
            </button>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--foreground)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
            >
              <Download size={15} />
              Download Resume
            </a>
            <a
              href="https://linkedin.com/in/akritimunshi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--muted-foreground)] bg-[var(--surface)] hover:border-[#0A66C2] hover:text-[#0A66C2] transition-all duration-200"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
          </motion.div>

          {/* Stat pills */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-4"
          >
            {[
              { label: "Years at IBM", value: "2+" },
              { label: "PM Projects", value: "3" },
              { label: "AWS Certified", value: "✓" },
              { label: "Stack", value: "Flutter · Python · SQL" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--surface)] border border-[var(--border)]"
              >
                <span className="font-bold text-[var(--accent)]">
                  {s.value}
                </span>
                <span className="text-xs text-[var(--muted-foreground)]">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
