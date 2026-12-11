"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { TransitionLink } from "@/components/motion/transition-link";
import { ArrowRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { site } from "@/lib/site";
import { submitEnquiry, type Enquiry } from "@/lib/submit-enquiry";

const FORM_NAME = "project-enquiry";

const projectTypes = [
  "Website",
  "Redesign",
  "Online store",
  "Web app",
  "Mobile app",
  "AI feature",
  "Not sure yet",
];

const timelines = ["As soon as possible", "1–3 months", "Exploring"];

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const MIN_MESSAGE = 20;
const FIELDS: Field[] = ["name", "email", "message"];

// Local part, then one or more domain labels, then a 2–24 letter TLD.
const EMAIL_PATTERN =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmaill.com": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotmail.co": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.co": "outlook.com",
  "yaho.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "iclod.com": "icloud.com",
  "icloud.co": "icloud.com",
};

function suggestEmail(email: string) {
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const fix = DOMAIN_TYPOS[email.slice(at + 1).toLowerCase()];
  return fix ? `${email.slice(0, at)}@${fix}` : null;
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name) errors.name = "Please tell us your name.";
  else if (name.replace(/[^\p{L}]/gu, "").length < 2) errors.name = "Please enter your full name.";

  if (!email) errors.email = "We need an email address to reply to.";
  else if (!EMAIL_PATTERN.test(email))
    errors.email = "Please enter a valid email address, like name@company.com.";

  if (!message) errors.message = "Tell us a little about the project.";
  else if (message.length < MIN_MESSAGE)
    errors.message = "A sentence or two about the project helps us reply properly.";

  return errors;
}

function toEnquiry(data: FormData): Enquiry {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    projectType: data.getAll("projectType").map(String).join(", "),
    timeline: get("timeline"),
    message: get("message"),
  };
}

function buildMailto(data: FormData) {
  const lines = [
    `Name: ${data.get("name") ?? ""}`,
    `Company: ${data.get("company") || "-"}`,
    `Project: ${data.getAll("projectType").join(", ") || "-"}`,
    `Timeline: ${data.get("timeline") || "-"}`,
    "",
    String(data.get("message") ?? ""),
  ];
  const subject = `Project enquiry from ${data.get("name") ?? "the website"}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function ValidTick({ show }: { show: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute right-3.5 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-emerald-600 text-white transition-[opacity,scale] duration-300 ease-[var(--ease-soft)] ${
        show ? "scale-100 opacity-100" : "scale-75 opacity-0"
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m2.5 6.5 2.5 2.5 4.5-5" />
      </svg>
    </span>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [progress, setProgress] = useState(0);
  const [messageLength, setMessageLength] = useState(0);
  const [submittedName, setSubmittedName] = useState("");
  const [fallbackHref, setFallbackHref] = useState(`mailto:${site.email}`);
  const [touched, setTouched] = useState<Set<Field>>(() => new Set());
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  function readForm() {
    const form = formRef.current;
    return form ? new FormData(form) : null;
  }

  // Live updates. Once a field has been visited, its message tracks what's typed.
  function handleChange() {
    const data = readForm();
    if (!data) return;
    const found = validate(data);
    setProgress(FIELDS.filter((f) => !found[f]).length / FIELDS.length);
    setMessageLength(String(data.get("message") ?? "").trim().length);
    setSuggestion(suggestEmail(String(data.get("email") ?? "").trim()));
    setErrors((prev) => {
      const next: Errors = {};
      FIELDS.forEach((f) => {
        if (touched.has(f) && found[f]) next[f] = found[f];
        else if (!touched.has(f) && prev[f] && found[f]) next[f] = found[f];
      });
      return next;
    });
  }

  // Check a field as soon as the visitor leaves it.
  function handleBlur(field: Field) {
    const data = readForm();
    if (!data) return;
    const value = String(data.get(field) ?? "").trim();
    if (!value && !touched.has(field)) return; // don't scold an untouched, empty field
    setTouched((prev) => new Set(prev).add(field));
    const found = validate(data);
    setErrors((prev) => ({ ...prev, [field]: found[field] }));
  }

  function applySuggestion() {
    const input = formRef.current?.querySelector<HTMLInputElement>('input[name="email"]');
    if (!input || !suggestion) return;
    input.value = suggestion;
    setSuggestion(null);
    setTouched((prev) => new Set(prev).add("email"));
    handleChange();
    setErrors((prev) => ({ ...prev, email: undefined }));
    input.focus();
  }

  const isValid = (field: Field) => touched.has(field) && !errors[field];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    setTouched(new Set(FIELDS));
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Quietly accept submissions that fill the hidden honeypot.
    if (data.get("bot-field")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setFallbackHref(buildMailto(data));

    const enquiry = toEnquiry(data);
    const result = await submitEnquiry(enquiry);

    if (result.ok) {
      setSubmittedName(enquiry.name.split(/\s+/)[0]);
      setStatus("success");
      form.reset();
      setProgress(0);
      setMessageLength(0);
      setTouched(new Set());
      setSuggestion(null);
    } else {
      console.error("Enquiry could not be delivered:", result.reason);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[32rem] flex-col justify-center p-2 motion-safe:animate-fade-in md:p-6">
        <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden>
          <circle cx="32" cy="32" r="30" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
          <circle cx="32" cy="32" r="30" stroke="var(--color-signal-bright)" strokeWidth="2" strokeLinecap="round" className="draw-circle" />
          <path d="m20 33 8 8 16-17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="draw-check" />
        </svg>
        <h2 className="heading text-h3 mt-10 md:text-5xl">
          Thank you{submittedName ? `, ${submittedName}` : ""}.
        </h2>
        <p className="lede mt-5 max-w-md">
          Your message has arrived. {site.founder.name} will reply personally within{" "}
          {site.responseTime}.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <TransitionLink href="/work" className="btn btn-primary">
            <Roll>Browse our work</Roll> <ArrowRight />
          </TransitionLink>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary">
            <Roll>Send another message</Roll>
          </button>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";
  const ready = progress === 1;

  return (
    <form
      ref={formRef}
      name={FORM_NAME}
      method="POST"
      action="/__forms.html"

      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-describedby={status === "error" ? id("form-error") : undefined}
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {/* Completion meter */}
      <div className="mb-10 flex items-center gap-4" aria-hidden>
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full origin-left rounded-full bg-ink transition-transform duration-700 ease-[var(--ease-soft)]"
            style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }}
          />
        </div>
        <span className="meta whitespace-nowrap text-right tabular-nums">
          {ready ? (
            <span className="text-ink">Ready to send</span>
          ) : (
            `${Math.round(progress * 3)} of 3 required`
          )}
        </span>
      </div>

      <fieldset>
        <legend className="field-label">What do you need?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label key={type} className="group relative cursor-pointer">
              <input type="checkbox" name="projectType" value={type} className="peer sr-only" />
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-card px-4 text-[0.9375rem] transition-[color,background-color,border-color] duration-300 ease-[var(--ease-soft)] hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-bright">
                <svg
                  viewBox="0 0 12 12"
                  className="-ml-1 h-3 w-0 opacity-0 transition-[margin,width,opacity] duration-300 group-has-[:checked]:ml-0 group-has-[:checked]:w-3 group-has-[:checked]:opacity-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden
                >
                  <path d="m2.5 6.5 2.5 2.5 4.5-5" />
                </svg>
                {type}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="field-label">Timeline</legend>
        <div className="mt-1 grid grid-cols-3 gap-1 rounded-full border border-line-strong bg-card p-1">
          {timelines.map((timeline) => (
            <label key={timeline} className="relative cursor-pointer">
              <input type="radio" name="timeline" value={timeline} className="peer sr-only" />
              <span className="flex h-10 items-center justify-center rounded-full px-2 text-center text-[0.8125rem] leading-tight text-muted transition-[color,background-color] duration-300 ease-[var(--ease-soft)] hover:text-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-bright sm:text-[0.875rem]">
                {timeline}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="field-label">
            Your name
          </label>
          <div className="relative">
            <input
              id={id("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              className="field pr-11"
              onBlur={() => handleBlur("name")}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? id("name-error") : undefined}
            />
            <ValidTick show={isValid("name")} />
          </div>
          {errors.name && (
            <p id={id("name-error")} className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={id("email")} className="field-label">
            Email
          </label>
          <div className="relative">
            <input
              id={id("email")}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              className="field pr-11"
              onBlur={() => handleBlur("email")}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={
                [errors.email && id("email-error"), suggestion && id("email-suggestion")].filter(Boolean).join(" ") ||
                undefined
              }
            />
            <ValidTick show={isValid("email") && !suggestion} />
          </div>
          {errors.email && (
            <p id={id("email-error")} className="field-error">
              {errors.email}
            </p>
          )}
          {suggestion && !errors.email && (
            <p id={id("email-suggestion")} className="field-error !text-ink">
              Did you mean{" "}
              <button type="button" onClick={applySuggestion} className="text-link font-medium">
                {suggestion}
              </button>
              ?
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={id("company")} className="field-label">
            Company or website <span className="field-hint">(optional)</span>
          </label>
          <input id={id("company")} name="company" type="text" autoComplete="organization" className="field" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={id("message")} className="field-label">
              About the project
            </label>
            <span
              aria-hidden
              className={`meta transition-colors duration-300 ${messageLength >= MIN_MESSAGE ? "!text-emerald-700" : ""}`}
            >
              {messageLength >= MIN_MESSAGE ? "Perfect" : `${Math.max(0, MIN_MESSAGE - messageLength)} more characters`}
            </span>
          </div>
          <textarea
            id={id("message")}
            name="message"
            rows={6}
            required
            placeholder="What are you building, who is it for, and what would make it a success?"
            className="field"
            onBlur={() => handleBlur("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? id("message-error") : undefined}
          />
          {errors.message && (
            <p id={id("message-error")} className="field-error">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {status === "error" && (
        <div
          id={id("form-error")}
          role="alert"
          className="mt-8 rounded-xl border border-[#b42318]/25 bg-[#b42318]/[0.04] p-5 text-[0.9375rem] motion-safe:animate-fade-up"
        >
          <p className="font-medium">Your message didn’t send.</p>
          <p className="mt-1 text-muted">
            The problem is on our side. Your details are still here, so you can try again, or{" "}
            <a href={fallbackHref} className="text-link text-ink">
              send it by email instead
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`btn mt-10 h-16 w-full text-base ${ready ? "btn-primary" : "btn-primary opacity-90"}`}
      >
        {submitting ? (
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
            Sending
          </span>
        ) : (
          <>
            <Roll>Send enquiry</Roll> <ArrowRight />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-sm text-muted">
        Personal reply within {site.responseTime}. Your details are only used to reply to you.
      </p>
    </form>
  );
}
