import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import { roles, socials, resumeUrl } from "./data";
import { useTypedText } from "./useTypedText";

const floatIcons = ["</>", "{ }", "AI", "ML", "Py", "JS"];

export function Hero() {
  const typed = useTypedText(roles);

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground"
          >
            <Sparkles className="h-3 w-3 text-cyan" />
            Available for internships & collaborations
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm uppercase tracking-[0.35em] text-muted-foreground"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
          >
            <span className="text-gradient">AAKASH S P</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-5 flex min-h-[2.25rem] items-center gap-2 text-lg text-foreground/90 sm:text-xl"
          >
            <span className="text-muted-foreground">I'm a</span>
            <span className="font-semibold text-gradient">{typed || "\u00A0"}</span>
            <span className="inline-block h-6 w-[2px] animate-glow-pulse bg-cyan" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            I am a Computer Science student passionate about creating meaningful technology
            solutions. I am currently developing my skills in full-stack development,
            artificial intelligence, machine learning, deep learning, and data analysis. I
            enjoy solving real-world problems and transforming innovative ideas into impactful
            technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue via-cyan to-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-primary)] transition-transform hover:-translate-y-0.5"
            >
              View My Projects
              <ArrowDown className="h-4 w-4 -rotate-90 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:ring-1 hover:ring-cyan/50"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:ring-1 hover:ring-purple/50"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 flex items-center gap-3"
          >
            {[
              { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: socials.github, icon: Github, label: "GitHub" },
              { href: socials.email, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="group grid h-11 w-11 place-items-center rounded-full glass transition-all hover:-translate-y-0.5 hover:ring-1 hover:ring-cyan/50"
              >
                <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-blue/30 via-cyan/20 to-purple/30 blur-3xl" />
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute -inset-2 rounded-[2rem] bg-[conic-gradient(from_0deg,transparent,oklch(0.75_0.16_220/0.6),transparent_30%,oklch(0.68_0.22_300/0.6),transparent_60%,oklch(0.82_0.15_200/0.6),transparent)] opacity-70 blur-sm animate-spin-slow" />
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] glass p-1.5">
              <img
                src={profileImg}
                alt="Portrait of Aakash S P"
                width={768}
                height={960}
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
            {floatIcons.map((s, i) => (
              <div
                key={s + i}
                className="absolute grid h-10 w-10 place-items-center rounded-xl glass text-xs font-mono font-semibold text-cyan animate-float"
                style={{
                  top: `${[6, 20, 70, 85, 40, 55][i]}%`,
                  left: `${[-6, 92, -8, 90, 100, -10][i]}%`,
                  animationDelay: `${i * 0.6}s`,
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
        aria-label="Scroll down"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="grid h-9 w-9 place-items-center rounded-full glass animate-float">
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>
      </motion.a>
    </section>
  );
}
