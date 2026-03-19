"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section-pad bg-[var(--background)]">
      <div className="container-custom" ref={ref}>
        <div className="relative rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-10 sm:p-16 text-center">
          {/* Background gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, #6C63FF18 0%, transparent 70%)",
            }}
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="relative z-10"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-4 block">
              Contact
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--foreground)] mb-4 leading-tight">
              Let&apos;s build something{" "}
              <span className="gradient-text">remarkable</span>.
            </h2>
            <p className="max-w-md mx-auto text-[var(--muted-foreground)] mb-10 text-lg">
              Whether you&apos;re looking for a product thinker, collaborator, or
              just want to nerd out about AI and growth — I&apos;d love to chat.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:akritimunshi2001@gmail.com"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-all duration-200 shadow-lg shadow-[var(--accent)]/30"
              >
                <Mail size={16} />
                akritimunshi2001@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/akritimunshi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--foreground)] bg-[var(--background)] hover:border-[#0A66C2] hover:text-[#0A66C2] transition-all duration-200"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
