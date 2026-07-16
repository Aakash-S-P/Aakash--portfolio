import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { SectionHeading } from "./SectionHeading";
import { projects, type Project } from "./data";
import { ProjectModal } from "./ProjectModal";

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useTransform(my, [0, 1], [6, -6]);
  const ry = useTransform(mx, [0, 1], [-6, 6]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 transition-shadow hover:shadow-[var(--shadow-elegant)]"
    >
      {/* gradient border */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.68 0.19 250 / 0.35), transparent 40%, oklch(0.68 0.22 300 / 0.35))",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      {/* spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mx, my],
            ([x, y]) =>
              `radial-gradient(300px circle at ${(x as number) * 100}% ${(y as number) * 100}%, oklch(0.82 0.15 200 / 0.18), transparent 60%)`
          ),
        }}
      />

      {/* preview */}
      <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-blue/20 via-cyan/10 to-purple/20 ring-1 ring-white/10">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="font-display text-4xl font-bold text-gradient opacity-80">
            {project.title
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")}
          </div>
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 backdrop-blur ring-1 ring-white/10">
          <ArrowUpRight className="h-4 w-4 text-cyan transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      <h3 className="font-display text-xl font-bold leading-tight">{project.title}</h3>
      <div className="mt-3 flex items-start gap-2 rounded-xl bg-gradient-to-r from-blue/10 to-purple/10 p-2.5 ring-1 ring-white/5">
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan" />
        <p className="text-xs text-foreground/85">{project.highlight}</p>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 5).map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-foreground/80"
          >
            {t}
          </span>
        ))}
        {project.tech.length > 5 && (
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-muted-foreground">
            +{project.tech.length - 5}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium hover:ring-1 hover:ring-cyan/50"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
        </a>
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium hover:ring-1 hover:ring-cyan/50"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live Demo
        </a>
        <button
          onClick={onOpen}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue via-cyan to-purple px-3 py-1.5 text-xs font-semibold text-primary-foreground"
        >
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" eyebrow="Work" title="Featured Projects" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:ring-1 hover:ring-cyan/50"
          >
            View All Projects
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
