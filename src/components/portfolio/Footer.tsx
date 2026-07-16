import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { socials } from "./data";

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-white/10 pt-10 pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-48 bg-[radial-gradient(ellipse_at_center,oklch(0.68_0.19_250/0.15),transparent_70%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-semibold">
            Designed & Built by <span className="text-gradient">Aakash S P</span>
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            © 2026 Aakash S P. All Rights Reserved.
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[
            { href: socials.github, icon: Github, label: "GitHub" },
            { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: socials.email, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
              className="grid h-10 w-10 place-items-center rounded-full glass transition-all hover:-translate-y-0.5 hover:ring-1 hover:ring-cyan/50"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-r from-blue via-cyan to-purple text-primary-foreground shadow-[var(--glow-primary)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
