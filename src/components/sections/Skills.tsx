"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillGroups = [
  {
    title: "Product & Design Tools",
    emoji: "🎨",
    skills: ["Jira", "Figma", "Lovable", "N8N", "Android Studio", "VS Code", "Teradata"],
  },
  {
    title: "Languages",
    emoji: "💻",
    skills: ["Python", "Java", "Dart", "C", "C++", "SQL", "COBOL", "HTML/CSS"],
  },
  {
    title: "Platforms & Databases",
    emoji: "☁️",
    skills: ["AWS", "Flutter", "DB2", "SQL Server", "Virtual Machines"],
  },
  {
    title: "PM Methodologies",
    emoji: "📊",
    skills: ["AARRR Framework", "User Research", "MVP Design", "User Journey Mapping", "Stakeholder Management", "Data Analysis"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="section-pad bg-[var(--background)]">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Toolkit
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Skills & Technologies
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{group.emoji}</span>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
