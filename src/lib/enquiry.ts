import { contactForm } from "@/data/contact";

/** Link to the contact page with these service ids (from services.ts) already ticked. */
export function enquiryHref(serviceIds: string[] = []) {
  return `/contact${serviceIds.length ? `?service=${serviceIds.join(",")}` : ""}#enquiry`;
}

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Helps honest visitors. It is not a security check: FormSubmit still decides what it accepts. */
export function validateEnquiry({ name, email, phone, service, message }: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!name) errors.name = "Enter your full name.";
  if (!email) errors.email = "Enter your email address so I can reply.";
  else if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@.,;]{2,}$/.test(email))
    errors.email = "Check your email address. It should look like name@example.com.";
  // Optional, and written in many ways around the world, so only obvious slips are caught.
  if (phone && (!/^[\d\s+().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6))
    errors.phone = "Check your contact number. Use digits, with your country code first.";
  if (!service) errors.service = "Choose at least one service, or Other if you are not sure.";
  if (!message) errors.message = "Tell me a little about your project.";
  return errors;
}

/** Sends the enquiry and resolves only when FormSubmit itself confirms it. Anything else throws. */
export async function sendEnquiry(enquiry: Enquiry, context: string, honeypot: string) {
  const response = await fetch(contactForm.ajaxUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
    body: JSON.stringify({
      ...enquiry,
      phone: enquiry.phone || "Not provided",
      company: enquiry.company || "Not provided",
      budget: enquiry.budget || "Not provided",
      context,
      _subject: contactForm.subject,
      _replyto: enquiry.email,
      _template: contactForm.template,
      _honey: honeypot,
      _url: window.location.origin + window.location.pathname,
    }),
  });
  const result: { success?: string | boolean; message?: string } | null = await response.json().catch(() => null);
  // FormSubmit answers "false" with status 200 when a form is not activated, so the status alone proves nothing.
  if (!response.ok || String(result?.success) !== "true") {
    throw new Error(result?.message ?? `FormSubmit answered with status ${response.status}`);
  }
}
