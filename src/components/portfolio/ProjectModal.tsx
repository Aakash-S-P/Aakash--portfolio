import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, X } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "./data";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] grid place-items-center p-4"
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl glass p-6 shadow-[var(--shadow-elegant)]"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:ring-1 hover:ring-cyan/50"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-2 text-xs uppercase tracking-[0.3em] text-cyan">Project</div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{project.title}</h3>
            <div className="mt-4 flex items-start gap-2 rounded-2xl bg-gradient-to-r from-blue/10 to-purple/10 p-3 ring-1 ring-white/10">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <p className="text-sm text-foreground/90">{project.highlight}</p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-5">
              <div className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                Technologies
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full glass px-3 py-1 text-xs font-medium text-foreground/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium hover:ring-1 hover:ring-cyan/50"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue via-cyan to-purple px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
