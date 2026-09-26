"use server";

import { z } from "zod";
import { Resend } from "resend";
import { site } from "@/data/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email"),
  message: z.string().trim().min(10, "Message is a bit short").max(4000),
  company: z.string().max(0).optional(), // honeypot
});

export type ContactState = { ok: boolean; message: string } | null;

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    message: form.get("message"),
    company: form.get("company") ?? "",
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, message: `The form isn't configured yet. Please email ${site.email} directly.` };

  try {
    const { name, email, message } = parsed.data;
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (error) throw error;
    return { ok: true, message: "Thanks! I'll get back to you soon." };
  } catch {
    return { ok: false, message: `Something went wrong. Please email ${site.email} directly.` };
  }
}
