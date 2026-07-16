import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { education } from "./data";

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading index="06" eyebrow="Journey" title="Education" />
        <div className="relative">
          {/* line */}
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan/60 via-blue/40 to-purple/60 md:left-1/2" />
          <div className="space-y-8">
            {education.map((e, i) => {
              const right = i % 2 === 1;
              return (
                <motion.div
                  key={e.degree + i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="relative pl-14 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
                >
                  {/* node */}
                  <span
                    className="absolute left-3.5 top-4 grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-blue via-cyan to-purple shadow-[0_0_20px_oklch(0.75_0.16_220/0.6)] md:left-1/2 md:-translate-x-1/2"
                  />
                  <div className={right ? "md:col-start-2 md:pl-8" : "md:col-start-1 md:pr-8 md:text-right"}>
                    <div className="group rounded-2xl glass p-5 transition-all hover:-translate-y-1 hover:ring-1 hover:ring-cyan/40">
                      <div className="flex items-center gap-2 text-xs text-cyan">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {e.period}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-semibold">
                        {e.degree}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
                      {e.location && (
                        <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" /> {e.location}
                        </p>
                      )}
                    </div>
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
