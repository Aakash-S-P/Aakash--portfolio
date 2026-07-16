import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { skillGroups } from "./data";
import { Code2, Braces, Cpu, Database, Eye, Wrench } from "lucide-react";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Programming Languages": Code2,
  "Frontend": Braces,
  "AI / Machine Learning": Cpu,
  "Data Science": Database,
  "Computer Vision": Eye,
  "Development Tools": Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Technologies and tools I work with across the stack."
        />

        {/* 3-Column Skills Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
              >
                {/* Subtle hover gradient background */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Card Header with Icon Circle */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue/10 border border-blue/20 text-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map(({ name }, i) => (
                    <span
                      key={name + i}
                      className="rounded-full border border-white/5 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-cyan/30 hover:bg-cyan/5 hover:text-white cursor-default"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
