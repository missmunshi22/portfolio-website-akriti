import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container-custom py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-semibold text-[var(--foreground)]">
            Akriti Munshi
          </span>
          <span className="text-xs text-[var(--muted-foreground)]">
            Product-Focused Professional · Bengaluru, India
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="mailto:akritimunshi2001@gmail.com"
            className="text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://linkedin.com/in/akritimunshi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://github.com/akritimunshi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
        </div>

        <p className="text-xs text-[var(--muted-foreground)]">
          © {year} Akriti Munshi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
