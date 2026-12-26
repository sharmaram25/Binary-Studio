import { site } from "@/lib/site";

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  timeline: string;
  budget: string;
  message: string;
};

export type SubmitResult = { ok: true; via: "netlify" | "formsubmit" } | { ok: false; reason: string };

/** Must match the form in public/__forms.html, which Netlify reads at deploy time. */
export const FORM_NAME = "project-enquiry";
const NETLIFY_ENDPOINT = "/__forms.html";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

async function withTimeout(input: RequestInfo, init: RequestInit, ms = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/** Netlify Forms: only available on the deployed Netlify site with form detection on. */
async function viaNetlify(enquiry: Enquiry) {
  const body = new URLSearchParams({ "form-name": FORM_NAME, ...enquiry });
  const response = await withTimeout(NETLIFY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  return response.ok;
}

/**
 * FormSubmit: emails the enquiry straight to the studio inbox from any host.
 * The first submission sends a one-time activation link to that inbox.
 */
async function viaFormSubmit(enquiry: Enquiry) {
  const response = await withTimeout(FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `New project enquiry from ${enquiry.name}`,
      _template: "table",
      _captcha: "false",
      Name: enquiry.name,
      email: enquiry.email,
      Company: enquiry.company || "-",
      "Project type": enquiry.projectType || "-",
      Timeline: enquiry.timeline || "-",
      Budget: enquiry.budget || "-",
      Message: enquiry.message,
    }),
  });
  if (!response.ok) return { ok: false, reason: `FormSubmit responded ${response.status}` };
  const data = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
  const success = data?.success === true || data?.success === "true";
  return { ok: success, reason: data?.message ?? "FormSubmit rejected the submission" };
}

export async function submitEnquiry(enquiry: Enquiry): Promise<SubmitResult> {
  try {
    if (await viaNetlify(enquiry)) return { ok: true, via: "netlify" };
  } catch {
    // Not on Netlify, or the request failed: fall through to the email relay.
  }

  try {
    const result = await viaFormSubmit(enquiry);
    if (result.ok) return { ok: true, via: "formsubmit" };
    return { ok: false, reason: result.reason };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : "Network error" };
  }
}
