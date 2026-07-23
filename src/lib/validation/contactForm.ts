export type ContactFormInput = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, "required" | "invalid">>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/** Phone is intentionally excluded — the form treats it as optional. */
export function validateContactForm(input: Partial<ContactFormInput>): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!input.name?.trim()) errors.name = "required";

  if (!input.email?.trim()) errors.email = "required";
  else if (!isValidEmail(input.email)) errors.email = "invalid";

  if (!input.projectType?.trim()) errors.projectType = "required";

  if (!input.message?.trim()) errors.message = "required";

  return errors;
}
