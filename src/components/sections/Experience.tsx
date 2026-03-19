"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Megaphone } from "lucide-react";

const experiences = [
  {
    company: "IBM",
    role: "Application Developer",
    period: "Dec 2023 – Present",
    location: "Bengaluru, KA",
    icon: Briefcase,
    color: "#6C63FF",
    highlights: [
      "Partner with business stakeholders to translate complex requirements into scalable technical solutions — bridging product intent and engineering execution.",
      "Manage end-to-end feature delivery: impact analysis, development, QA coordination, and documentation.",
      "Analyze operational data and system metrics to improve reliability, debug production issues, and optimize internal workflows.",
      "Coordinate across QA and operations teams to ensure seamless cross-functional execution and alignment on delivery goals.",
    ],
  },
  {
    company: "Indian Institute of Technology Kanpur",
    role: "Project Intern",
    period: "July 2022 – Sept 2022",
    location: "Kanpur, UP",
    icon: GraduationCap,
    color: "#10B981",
    highlights: [
      "Built a geolocation-based mobile application using Flutter to capture and display real-time user coordinates.",
      "Integrated Google Maps API for rich location visualization, significantly enhancing product usability.",
      "Implemented complex location tracking algorithms to support real-world navigation and seamless user experience.",
    ],
  },
  {
    company: "CollegeTips.in",
    role: "Social Media Marketing Intern",
    period: "July 2021 – Sept 2021",
    location: "Remote",
    icon: Megaphone,
    color: "#F59E0B",
    highlights: [
      "Managed digital engagement campaigns and analyzed post performance to optimize audience reach and content strategy.",
      "Authored blogs and travel itineraries, driving organic traffic and increasing student engagement metrics.",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-pad bg-[var(--background)]">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Experience
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Where I&apos;ve been
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.company}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  transition={{ delay: i * 0.15 }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 top-0 w-10 h-10 rounded-xl hidden sm:flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: exp.color + "20", border: `2px solid ${exp.color}40` }}
                  >
                    <Icon size={16} style={{ color: exp.color }} />
                  </div>

                  {/* Card */}
                  <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--accent)]/50 hover:shadow-xl hover:shadow-[var(--accent)]/5 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-[var(--foreground)]">
                          {exp.role}
                        </h3>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: exp.color }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]">
                          {exp.period}
                        </span>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1">
                          {exp.location}
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm text-[var(--muted-foreground)] leading-relaxed"
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: exp.color }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
