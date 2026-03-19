"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
    color: "#F59E0B",
    badge: "☁️",
    description:
      "Foundational understanding of AWS Cloud architecture, services, and billing. Validates cloud literacy essential for modern AI product management.",
    link: "#",
  },
  {
    title: "Java and Web Technology Training",
    issuer: "IBM",
    year: "2023",
    color: "#6C63FF",
    badge: "☕",
    description:
      "Comprehensive IBM-led training covering Java programming, web technologies, and enterprise application development patterns.",
    link: "#",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="section-pad bg-[var(--surface)]">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Certifications
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Credentials
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 hover:border-[var(--accent)]/50 hover:shadow-xl hover:shadow-[var(--accent)]/5 transition-all duration-300 overflow-hidden"
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-8 translate-x-8"
                style={{ backgroundColor: cert.color }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{cert.badge}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]">
                      {cert.year}
                    </span>
                    <Award size={16} style={{ color: cert.color }} />
                  </div>
                </div>
                <h3 className="text-base font-bold text-[var(--foreground)] mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium mb-3" style={{ color: cert.color }}>
                  {cert.issuer}
                </p>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
