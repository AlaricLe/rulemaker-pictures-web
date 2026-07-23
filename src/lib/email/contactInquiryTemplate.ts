import type { ContactFormInput } from "@/lib/validation/contactForm";

const DIVIDER = "-".repeat(40);

/** Builds the internal inquiry notification sent to the studio inbox — format is fixed by spec, not localized. */
export function buildContactInquiryEmail(data: ContactFormInput) {
  const subject = `New Project Inquiry - ${data.projectType} - ${data.name}`;

  const text = [
    DIVIDER,
    "New Project Inquiry",
    "",
    "Full Name:",
    data.name,
    "",
    "Email:",
    data.email,
    "",
    "Phone:",
    data.phone || "-",
    "",
    "Project Type:",
    data.projectType,
    "",
    "Project Details:",
    data.message,
    DIVIDER,
  ].join("\n");

  return { subject, text };
}
