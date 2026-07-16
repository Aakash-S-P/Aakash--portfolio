import { motion } from "framer-motion";

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-12 flex flex-col items-center text-center"
    >
      <div className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
        <span className="text-cyan">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      <div className="mt-4 h-[2px] w-24 rounded-full bg-gradient-to-r from-blue via-cyan to-purple" />
      {subtitle && (
        <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
