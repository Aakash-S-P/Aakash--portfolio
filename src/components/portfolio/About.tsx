import { motion } from "framer-motion";
import { GraduationCap, Building2, Calendar, MapPin, Sparkles } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import { SectionHeading } from "./SectionHeading";

const info = [
  { icon: GraduationCap, label: "Degree", value: "B.E. Computer Science Engineering" },
  { icon: Building2, label: "College", value: "Nandha College of Engineering and Technology" },
  { icon: Calendar, label: "Graduation", value: "2027" },
  { icon: MapPin, label: "Location", value: "Tamil Nadu, India" },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow="About" title="About Me" />
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-tr from-blue/30 to-purple/30 blur-2xl" />
            <div className="overflow-hidden rounded-3xl glass p-1.5">
              <img
                src={profileImg}
                alt="Aakash S P"
                loading="lazy"
                width={768}
                height={960}
                className="aspect-[4/5] w-full rounded-[1.35rem] object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="space-y-5 text-base leading-relaxed text-muted-foreground"
            >
              <p>
                I am Aakash S P, a Computer Science Engineering student at Nandha College of
                Engineering and Technology. I am passionate about software development, machine
                learning, artificial intelligence, and building technology solutions for
                real-world problems.
              </p>
              <p>
                I enjoy working with Java, Python, React, machine learning, deep learning,
                computer vision, and data analysis. My goal is to continuously improve my
                technical and problem-solving skills while developing impactful projects.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {info.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="group relative overflow-hidden rounded-2xl glass p-4 transition-all hover:-translate-y-1 hover:ring-1 hover:ring-cyan/40"
                >
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue/0 via-cyan/0 to-purple/0 opacity-0 transition-opacity duration-500 group-hover:from-blue/10 group-hover:via-cyan/5 group-hover:to-purple/10 group-hover:opacity-100" />
                  <div className="flex items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue/20 to-purple/20 ring-1 ring-white/10">
                      <Icon className="h-4 w-4 text-cyan" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {label}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-foreground">
                        {value}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
