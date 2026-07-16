import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Send, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { SectionHeading } from "./SectionHeading";
import { socials } from "./data";

const schema = z.object({
  name: z.string().min(2, "Please enter your name").max(100, "Name must be at most 100 characters"),
  email: z.string().email("Please enter a valid email").max(254, "Email must be at most 254 characters"),
  subject: z.string().min(2, "Please add a subject").max(150, "Subject must be at most 150 characters"),
  message: z.string().min(10, "Message should be at least 10 characters").max(3000, "Message must be at most 3000 characters"),
});
type FormData = z.infer<typeof schema>;

const info = [
  { icon: User, label: "Name", value: "Aakash S P" },
  { icon: MapPin, label: "Location", value: "Tamil Nadu, India" },
  { icon: Mail, label: "Email", value: "aakashpalasamy11@gmail.com" },
];

export function Contact() {
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          website: (document.getElementById("honeypot-website") as HTMLInputElement)?.value || "",
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        toast.success(resData.message || "Message sent — thanks for reaching out!");
        reset();
      } else {
        toast.error(resData.message || "Something went wrong. Please try again later.");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="I'm always interested in learning, collaborating, and working on innovative technology projects. Feel free to contact me for internships, collaborations, projects, or opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            {info.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-3 rounded-2xl glass p-4"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue/20 to-purple/20 ring-1 ring-white/10">
                  <Icon className="h-4 w-4 text-cyan" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {label}
                  </div>
                  <div className="mt-0.5 truncate text-sm font-medium">{value}</div>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={socials.email}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue via-cyan to-purple px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium hover:ring-1 hover:ring-cyan/50"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium hover:ring-1 hover:ring-cyan/50"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 rounded-3xl glass p-6"
            noValidate
          >
            {/* Honeypot field for anti-bot protection */}
            <div className="absolute opacity-0 -z-50 w-0 h-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <label htmlFor="honeypot-website">Do not fill this out if you are a human</label>
              <input
                id="honeypot-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input
                  {...register("name")}
                  className="input-base"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input
                  {...register("email")}
                  type="email"
                  className="input-base"
                  placeholder="you@example.com"
                />
              </Field>
            </div>
            <Field label="Subject" error={errors.subject?.message}>
              <input
                {...register("subject")}
                className="input-base"
                placeholder="What's this about?"
              />
            </Field>
            <Field label="Message" error={errors.message?.message}>
              <textarea
                {...register("message")}
                rows={5}
                className="input-base resize-none"
                placeholder="Tell me a bit about your project or opportunity…"
              />
            </Field>
            <button
              type="submit"
              disabled={sending}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue via-cyan to-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-primary)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {sending ? "Sending…" : "Send Message"}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.form>
        </div>
      </div>

      <style>{`
        .input-base {
          width: 100%;
          border-radius: 0.875rem;
          background: oklch(1 0 0 / 0.04);
          border: 1px solid oklch(1 0 0 / 0.10);
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
          transition: all 0.2s ease;
        }
        .input-base::placeholder { color: oklch(0.65 0.02 255); }
        .input-base:focus {
          border-color: oklch(0.75 0.16 220 / 0.6);
          box-shadow: 0 0 0 3px oklch(0.75 0.16 220 / 0.15);
          background: oklch(1 0 0 / 0.06);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
