import { NextResponse } from "next/server";
import { site } from "@/data/site";
import { buildContactInquiryEmail } from "@/lib/email/contactInquiryTemplate";
import { getContactMailer } from "@/lib/email/transporter";
import { validateContactForm, type ContactFormInput } from "@/lib/validation/contactForm";

export const runtime = "nodejs";

function readField(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-request" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ ok: false, error: "invalid-request" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const input: ContactFormInput = {
    name: readField(record, "name"),
    email: readField(record, "email"),
    phone: readField(record, "phone"),
    projectType: readField(record, "projectType"),
    message: readField(record, "message"),
  };

  const errors = validateContactForm(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 400 });
  }

  const { subject, text } = buildContactInquiryEmail(input);

  try {
    const mailer = getContactMailer();
    await mailer.sendMail({
      to: process.env.CONTACT_TO_EMAIL || site.contact.email,
      // Most SMTP providers (Gmail included) reject or silently rewrite a "from" address
      // that isn't the authenticated account, so the visitor's address goes in Reply-To.
      from: process.env.SMTP_FROM_EMAIL
        ? `"${input.name}" <${process.env.SMTP_FROM_EMAIL}>`
        : `"${input.name}" <${process.env.SMTP_USER}>`,
      replyTo: `"${input.name}" <${input.email}>`,
      subject,
      text,
    });
  } catch (error) {
    console.error("[contact] failed to send inquiry email:", error);
    return NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
