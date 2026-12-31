// backend/api/contact.ts — Serverless function for the contact form
// Vercel serverless function (adapt for Netlify if needed)

import { ContactMessage } from "../frontend/src/content/schema";

export default async function handler(req: Request, res: Response) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = await req.json();
  const parsed = ContactMessage.safeParse(body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const m = parsed.data;

  // Honeypot hit — pretend success
  if (m.website) {
    return res.status(200).json({ ok: true });
  }

  // 1. Verify spam-protection token
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET!,
      response: m.token,
    }),
  }).then((r) => r.json());
  if (!check.success) {
    return res.status(400).json({ error: "Spam check failed" });
  }

  // 2. Send email
  const emailRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <contact@yourdomain.com>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: m.email,
      subject: `[Portfolio] ${m.subject}`,
      text: `From: ${m.name} <${m.email}>\n\n${m.message}`,
    }),
  });
  if (!emailRes.ok) {
    return res.status(502).json({ error: "Email provider error" });
  }

  return res.status(200).json({ ok: true });
}
