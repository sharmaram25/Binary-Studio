"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { projectTypes } from "@/lib/services";
import { site } from "@/lib/site";
import { FORM_NAME, submitEnquiry, type Enquiry } from "@/lib/submit-enquiry";

const timelines = ["As soon as possible", "1–3 months", "Just exploring"];

type Field = "message" | "name" | "email";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

/** Required fields, in the order they appear. */
const FIELDS: Field[] = ["message", "name", "email"];
const DRAFT_KEY = "enquiry-draft";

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

function toEnquiry(form: HTMLFormElement): Enquiry {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    projectType: data.getAll("projectType").map(String).join(", "),
    timeline: get("timeline"),
    budget: get("budget"),
    message: get("message"),
  };
}

function validate({ name, email, message }: Enquiry): Errors {
  const errors: Errors = {};
  if (message.length < 10) errors.message = "Please tell us a little about the project. A sentence is enough.";
  if (!name) errors.name = "Please tell us your name.";
  if (!email) errors.email = "We need an email address to reply to.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please check this address. It should look like name@company.com.";
  return errors;
}

function buildMailto(enquiry: Enquiry) {
  const lines = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "-"}`,
    `Project: ${enquiry.projectType || "-"}`,
    `Timeline: ${enquiry.timeline || "-"}`,
    `Budget: ${enquiry.budget || "-"}`,
    "",
    enquiry.message,
  ];
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${enquiry.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/*
 * The draft lives in this browser tab only (sessionStorage), so a visitor who
 * goes to look at a case study halfway through comes back to what they typed.
 */
function saveDraft(form: HTMLFormElement) {
  const entries = [...new FormData(form)].filter(([key]) => key !== "form-name" && key !== "bot-field");
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(entries));
  } catch {
    // Storage can be blocked. The form works without it.
  }
}

function restoreDraft(form: HTMLFormElement) {
  let entries: [string, string][] = [];
  try {
    entries = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "[]");
  } catch {
    // Blocked or malformed: start empty.
  }
  for (const [name, value] of entries) {
    for (const el of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[name="${CSS.escape(name)}"]`)) {
      if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
        if (el.value === value) el.checked = true;
      } else if (!el.value) el.value = value;
    }
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing stored, nothing to clear.
  }
}

const chip =
  "inline-flex h-11 items-center rounded-full border border-line-strong bg-card px-4 text-[0.9375rem] transition-colors duration-150 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-bright";

function Choices({ legend, name, type, options }: { legend: ReactNode; name: string; type: "checkbox" | "radio"; options: readonly string[] }) {
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="relative cursor-pointer">
            <input type={type} name={name} value={option} className="peer sr-only" />
            <span className={chip}>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const optional = <span className="field-hint">(optional)</span>;

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [sentName, setSentName] = useState("");
  const [fallbackHref, setFallbackHref] = useState(`mailto:${site.email}`);
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  // Bring back a draft, and tick whatever the visitor asked for a quote on (?type=Website).
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    restoreDraft(form);
    const wanted = new URLSearchParams(window.location.search).getAll("type");
    form.querySelectorAll<HTMLInputElement>('[name="projectType"]').forEach((input) => {
      if (wanted.includes(input.value)) input.checked = true;
    });
  }, []);

  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  // Once a field shows an error, clear it as soon as the answer is good.
  function handleChange() {
    const form = formRef.current;
    if (!form) return;
    saveDraft(form);
    const found = validate(toEnquiry(form));
    setErrors((prev) => Object.fromEntries(FIELDS.filter((f) => prev[f] && found[f]).map((f) => [f, found[f]])));
  }

  // Check a field when the visitor leaves it, but don't scold an empty one.
  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const field = FIELDS.find((f) => f === event.target.name);
    if (!field) return;
    const enquiry = toEnquiry(event.currentTarget);
    if (field === "email") setSuggestion(suggestEmail(enquiry.email));
    if (enquiry[field]) setErrors((prev) => ({ ...prev, [field]: validate(enquiry)[field] }));
  }

  function applySuggestion() {
    const input = formRef.current?.querySelector<HTMLInputElement>('[name="email"]');
    if (!input || !suggestion) return;
    input.value = suggestion;
    setSuggestion(null);
    handleChange();
    input.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const enquiry = toEnquiry(form);

    const found = validate(enquiry);
    setErrors(found);
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Quietly accept submissions that fill the hidden honeypot.
    if (new FormData(form).get("bot-field")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setFallbackHref(buildMailto(enquiry));
    const result = await submitEnquiry(enquiry);

    if (result.ok) {
      clearDraft();
      setSentName(enquiry.name.split(/\s+/)[0]);
      setSuggestion(null);
      setStatus("success");
    } else {
      console.error("Enquiry could not be delivered:", result.reason);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[28rem] flex-col justify-center">
        <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-emerald-700 text-white">
          <Check className="h-6 w-6" />
        </span>
        <h2 ref={doneRef} tabIndex={-1} className="heading text-h2 mt-8 outline-none">
          Thank you{sentName ? `, ${sentName}` : ""}.
        </h2>
        <p className="lede mt-5 max-w-md">
          Your message has arrived. {site.founder.name} will reply personally within {site.responseTime}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/work" className="btn btn-primary">
            <Roll>Browse our work</Roll> <ArrowRight />
          </Link>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary">
            <Roll>Send another message</Roll>
          </button>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";
  const invalid = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? id(`${field}-error`) : undefined,
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={id(`${field}-error`)} className="field-error">
        {errors[field]}
      </p>
    );

  return (
    // Without JavaScript the form posts straight to Netlify, which then shows /thanks.
    <form
      ref={formRef}
      name={FORM_NAME}
      method="POST"
      action="/thanks/"
      onSubmit={handleSubmit}
      onChange={handleChange}
      onBlur={handleBlur}
      noValidate
      className="grid gap-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <Choices legend="What do you need?" name="projectType" type="checkbox" options={projectTypes} />

      <div>
        <label htmlFor={id("message")} className="field-label">
          About the project
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          required
          placeholder="What do you want to build, who is it for, and what should it achieve?"
          className="field"
          {...invalid("message")}
        />
        {errorText("message")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="field-label">
            Your name
          </label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required className="field" {...invalid("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="field-label">
            Email
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            className="field"
            {...invalid("email")}
          />
          {errorText("email")}
          {suggestion && !errors.email && (
            <p role="status" className="field-error !text-ink">
              Did you mean{" "}
              <button type="button" onClick={applySuggestion} className="text-link font-medium">
                {suggestion}
              </button>
              ?
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 border-t border-line pt-8">
        <p className="text-muted">These help us give you a more accurate first answer. Skip any you like.</p>
        <Choices legend={<>Timeline {optional}</>} name="timeline" type="radio" options={timelines} />
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={id("budget")} className="field-label">
              Budget {optional}
            </label>
            <input
              id={id("budget")}
              name="budget"
              type="text"
              autoComplete="off"
              placeholder="A rough range, in your currency"
              className="field"
            />
          </div>
          <div>
            <label htmlFor={id("company")} className="field-label">
              Company or website {optional}
            </label>
            <input id={id("company")} name="company" type="text" autoComplete="organization" className="field" />
          </div>
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-[#b42318]/25 bg-[#b42318]/[0.04] p-5 text-[0.9375rem]">
          <p className="font-medium">Your message didn’t send.</p>
          <p className="mt-1 text-muted">
            The problem is on our side, and your details are still here. Try again, or{" "}
            <a href={fallbackHref} className="text-link text-ink">
              send it by email instead
            </a>
            .
          </p>
        </div>
      )}

      <div>
        <button type="submit" disabled={submitting} className="btn btn-primary h-14 w-full text-base">
          {submitting ? (
            <>
              <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
              Sending
            </>
          ) : (
            <>
              <Roll>Send enquiry</Roll> <ArrowRight />
            </>
          )}
        </button>
        <p className="mt-4 text-center text-sm text-muted">
          No obligation. Your details are only used to reply to you. See our{" "}
          <Link href="/privacy" className="text-link">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
