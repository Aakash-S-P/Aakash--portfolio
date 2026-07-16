import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Gauge, Timer, Database } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { achievements } from "./data";
import { useCountUp } from "./useCountUp";

const icons = [Award, Gauge, Timer, Database];

function StatCard({ i }: { i: number }) {
  const a = achievements[i];
  const Icon = icons[i];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const count = useCountUp(a.numeric ?? 0, inView && !!a.numeric);
  const display = a.numeric != null ? `${count}${a.suffix ?? ""}` : a.value;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="group relative overflow-hidden rounded-3xl glass p-6 transition-all hover:-translate-y-1 hover:ring-1 hover:ring-cyan/40"
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-blue/20 to-purple/20 blur-2xl transition-opacity group-hover:opacity-80" />
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue/20 to-purple/20 ring-1 ring-white/10">
        <Icon className="h-5 w-5 text-cyan" />
      </div>
      <div className="mt-5 font-display text-4xl font-bold text-gradient sm:text-5xl">
        {display}
      </div>
      <div className="mt-2 text-sm font-semibold text-foreground">{a.label}</div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{a.description}</p>
    </motion.div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" eyebrow="Impact" title="Key Achievements" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((_, i) => (
            <StatCard key={i} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
