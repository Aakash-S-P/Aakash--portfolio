import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(254),
  subject: z.string().min(2).max(150),
  message: z.string().min(10).max(3000),
  website: z.string().optional(), // Honeypot field
});

// In-memory request tracker for contact submissions (IP rate limits)
const contactIpStore: Record<string, { count: number; lastSubmit: number }> = {};
const CONTACT_RATE_LIMIT = 5; // Max 5 submissions per hour
const CONTACT_COOLDOWN = 60 * 1000; // 1 minute cooldown

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          // Check Content-Type
          const contentType = request.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            return new Response(
              JSON.stringify({ success: false, message: "Invalid content type" }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              }
            );
          }

          // Safely parse JSON body
          let body;
          try {
            body = await request.json();
          } catch {
            return new Response(
              JSON.stringify({ success: false, message: "Malformed JSON payload" }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              }
            );
          }

          // Schema validation using Zod
          const parsed = contactSchema.safeParse(body);
          if (!parsed.success) {
            return new Response(
              JSON.stringify({
                success: false,
                message: "Validation failed. Please verify your inputs.",
              }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              }
            );
          }

          const { name, email, subject, message, website } = parsed.data;

          // Honeypot anti-bot validation
          if (website && website.trim() !== "") {
            console.warn("Honeypot filled by potential bot client. Silent success returned.");
            return new Response(
              JSON.stringify({
                success: true,
                message: "Message sent — thanks for reaching out!",
              }),
              {
                status: 200,
                headers: { "Content-Type": "application/json" },
              }
            );
          }

          // Rate Limiting by IP
          const ip =
            request.headers.get("x-forwarded-for") ||
            request.headers.get("x-real-ip") ||
            "unknown-ip";
          const now = Date.now();
          const record = contactIpStore[ip];

          if (record) {
            // Enforce cooldown
            if (now - record.lastSubmit < CONTACT_COOLDOWN) {
              return new Response(
                JSON.stringify({
                  success: false,
                  message: "Please wait before sending another message.",
                }),
                {
                  status: 429,
                  headers: { "Content-Type": "application/json" },
                }
              );
            }

            // Enforce hourly rate limit
            if (now - record.lastSubmit > 3600 * 1000) {
              contactIpStore[ip] = { count: 1, lastSubmit: now };
            } else if (record.count >= CONTACT_RATE_LIMIT) {
              return new Response(
                JSON.stringify({
                  success: false,
                  message: "Too many messages sent. Please try again in an hour.",
                }),
                {
                  status: 429,
                  headers: { "Content-Type": "application/json" },
                }
              );
            } else {
              record.count += 1;
              record.lastSubmit = now;
            }
          } else {
            contactIpStore[ip] = { count: 1, lastSubmit: now };
          }

          // Handle server-side email sending if Resend API key is configured
          const resendKey = process.env.RESEND_API_KEY;
          if (resendKey) {
            try {
              const emailResponse = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${resendKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  from: "Portfolio <onboarding@resend.dev>",
                  to: process.env.CONTACT_EMAIL || "aakashpalasamy11@gmail.com",
                  subject: `[Portfolio Contact] ${subject}`,
                  html: `
                    <h2>New Message from Portfolio</h2>
                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
                    <p><strong>Message:</strong></p>
                    <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
                  `,
                }),
              });

              if (!emailResponse.ok) {
                const errText = await emailResponse.text();
                console.error("Resend API failed to process mail dispatch:", errText);
              }
            } catch (err) {
              console.error("Error dispatching email via Resend Service:", err);
            }
          } else {
            console.log(
              `[Local Logs Contact Form Submission] Name: ${name}, Email: ${email}, Subject: ${subject}, Message: ${message}`
            );
          }

          return new Response(
            JSON.stringify({
              success: true,
              message: "Message sent — thanks for reaching out!",
            }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            }
          );
        } catch (error) {
          console.error("Contact API endpoint error:", error);
          return new Response(
            JSON.stringify({
              success: false,
              message: "Something went wrong. Please try again later.",
            }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            }
          );
        }
      },
    },
  },
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
