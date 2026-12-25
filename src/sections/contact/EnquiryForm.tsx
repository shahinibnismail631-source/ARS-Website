"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactForm, enquiryOptions, serviceTitle } from "@/data/contact";
import { site } from "@/data/site";
import { trackEnquiry } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";

const control =
  "mt-2 block w-full rounded-card border border-white/45 bg-black px-4 py-3 text-white transition-colors placeholder:text-white/60 hover:border-white/80 focus:border-lime aria-invalid:border-2 aria-invalid:border-white";

const never = () => () => {};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 font-bold">
      <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-lime" />
      {message}
    </p>
  );
}

type FieldProps = { name: keyof Enquiry; label: string; error?: string } & (
  | ({ multiline: true } & ComponentProps<"textarea">)
  | ({ multiline?: false } & ComponentProps<"input">)
);

function Field({ name, label, error, ...props }: FieldProps) {
  const shared = {
    id: `enquiry-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `enquiry-${name}-error` : undefined,
  };
  let input;
  if (props.multiline) {
    const { multiline: _, ...rest } = props;
    input = <textarea {...rest} {...shared} className={cn(control, "min-h-44 resize-y")} />;
  } else {
    const { multiline: _, ...rest } = props;
    input = <input {...rest} {...shared} className={cn(control, "h-13")} />;
  }
  return (
    <div>
      <label htmlFor={shared.id} className="font-bold">
        {label} <span className="font-normal text-white/70">{props.required ? "(required)" : "(optional)"}</span>
      </label>
      {input}
      <FieldError id={`enquiry-${name}-error`} message={error} />
    </div>
  );
}

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const enquiry: Enquiry = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    company: text("company"),
    service: data.getAll("service").join(", "),
    budget: text("budget"),
    message: text("message"),
  };
  return { enquiry, honeypot: text("_honey") };
}

type Status = { state: "idle" | "sending" | "success" } | { state: "error"; detail: string };

/** Sends enquiries through FormSubmit. Fields keep their own values, so nothing is lost when sending fails. */
export function EnquiryForm({ requested = [] }: { requested?: string[] }) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const busy = useRef(false);
  const result = useRef<HTMLDivElement>(null);
  // Until the script is ready, the browser's own checks and a normal form post do the job.
  const ready = useSyncExternalStore(never, () => true, () => false);
  const sending = status.state === "sending";

  const known = requested.filter((id) => enquiryOptions.some((option) => option.id === id));
  const initial = requested.length > 0 && known.length === 0 ? ["other"] : known;

  useEffect(() => {
    if (status.state === "success" || status.state === "error") result.current?.focus();
  }, [status]);

  /** Clears a message as soon as its field is right, without nagging about the others. */
  function recheck(event: FormEvent<HTMLFormElement>) {
    if (status.state === "success") setStatus({ state: "idle" });
    if (Object.keys(errors).length === 0) return;
    const current = validateEnquiry(readForm(event.currentTarget).enquiry);
    setErrors(Object.fromEntries(Object.entries(current).filter(([name]) => name in errors)));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const { enquiry, honeypot } = readForm(form);

    const found = validateEnquiry(enquiry);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      setStatus({ state: "idle" });
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    busy.current = true;
    setStatus({ state: "sending" });
    const titles = requested.map(serviceTitle).filter(Boolean).join(", ");
    const context = `${site.name} contact form${titles ? `. Arrived from a link about: ${titles}` : ""}`;
    try {
      await sendEnquiry(enquiry, context, honeypot);
      form.reset();
      trackEnquiry();
      setStatus({ state: "success" });
    } catch (error) {
      setStatus({ state: "error", detail: error instanceof Error ? error.message : String(error) });
    } finally {
      busy.current = false;
    }
  }

  return (
    <form
      action={contactForm.fallbackUrl}
      method="POST"
      noValidate={ready}
      onSubmit={submit}
      onChange={recheck}
      aria-busy={sending}
      aria-labelledby="enquiry-title"
      className="space-y-7"
    >
      <input type="hidden" name="_subject" value={contactForm.subject} />
      <input type="hidden" name="_template" value={contactForm.template} />
      {/* Hidden from people. Spam robots tend to fill it in, and FormSubmit then ignores the message. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-7 sm:grid-cols-2 sm:gap-5">
        <Field
          name="name"
          label="Full Name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Your name"
          error={errors.name}
        />
        <Field
          name="email"
          label="Email Address"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="name@example.com"
          error={errors.email}
        />
      </div>
      <Field
        name="phone"
        label="Contact Number"
        type="tel"
        maxLength={30}
        autoComplete="tel"
        placeholder="Include your country code"
        error={errors.phone}
      />
      <Field
        name="company"
        label="Company / Business Name"
        maxLength={120}
        autoComplete="organization"
        placeholder="Your business"
      />
      <fieldset aria-describedby={errors.service ? "enquiry-service-error" : undefined}>
        <legend className="font-bold">
          Service Required <span className="font-normal text-white/70">(required, choose one or more)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {enquiryOptions.map(({ id, label }) => (
            <label
              key={id}
              className={cn(
                "relative inline-flex min-h-12 cursor-pointer items-center rounded-full border px-5 font-bold transition-colors select-none hover:border-lime has-checked:border-lime has-checked:bg-lime has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-lime",
                errors.service ? "border-white" : "border-white/45",
              )}
            >
              <input
                type="checkbox"
                name="service"
                value={label}
                defaultChecked={initial.includes(id)}
                aria-describedby={errors.service ? "enquiry-service-error" : undefined}
                className="absolute inset-0 cursor-pointer appearance-none rounded-full opacity-0"
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="enquiry-service-error" message={errors.service} />
      </fieldset>
      <Field name="budget" label="Project Budget" maxLength={80} placeholder="Amount and currency, or not sure yet" />
      <Field
        multiline
        name="message"
        label="Project Details"
        required
        maxLength={4000}
        placeholder="What are you working on, who is it for and what would a good result look like?"
        error={errors.message}
      />

      <div>
        <Button
          type="submit"
          arrow={!sending}
          aria-disabled={sending}
          className="min-h-14 w-full text-subheading aria-disabled:cursor-progress aria-disabled:bg-white sm:w-auto sm:px-9"
        >
          {sending ? (
            <>
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
              Sending Your Enquiry
            </>
          ) : (
            "Send My Enquiry"
          )}
        </Button>
        <p role="status" className="sr-only">
          {sending ? "Sending your enquiry." : ""}
        </p>
        <p className="mt-5 max-w-[62ch] text-base text-white/75">
          Your details are used only to answer this enquiry. They reach my inbox through FormSubmit, which says it keeps
          submissions for 30 days. Please leave out passwords and other sensitive information.{" "}
          <Link
            href="/privacy-policy#contact-form"
            className="text-white underline decoration-lime underline-offset-4 hover:text-lime"
          >
            How your details are handled
          </Link>
        </p>
      </div>

      <div ref={result} tabIndex={-1} role={status.state === "error" ? "alert" : "status"} className="outline-none">
        {status.state === "success" && (
          <p className="flex animate-page-enter items-start gap-4 rounded-card bg-lime p-6 text-lead font-bold text-black">
            <CircleCheck aria-hidden className="mt-1 size-6 shrink-0" />
            {contactForm.success}
          </p>
        )}
        {status.state === "error" && (
          <div className="flex animate-page-enter items-start gap-4 rounded-card border-2 border-white bg-purple/30 p-6">
            <CircleAlert aria-hidden className="mt-1 size-6 shrink-0 text-lime" />
            <div>
              <p className="text-lead font-bold">{contactForm.error}</p>
              <p className="mt-2">
                What you wrote is still in the form. Email:{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-bold wrap-anywhere underline decoration-lime underline-offset-4"
                >
                  {site.email}
                </a>
              </p>
              {process.env.NODE_ENV === "development" && (
                <p className="mt-3 text-base text-white/80">Only shown while developing: {status.detail}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

/** Reads ?service=seo or ?service=seo,geo from the address. */
export function EnquiryFormFromUrl() {
  const ids = (useSearchParams().get("service") ?? "").split(",").filter((id) => serviceTitle(id));
  return <EnquiryForm requested={ids} />;
}
