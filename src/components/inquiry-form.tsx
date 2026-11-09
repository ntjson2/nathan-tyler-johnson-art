"use client";

import { useState } from "react";
import {
  INQUIRY_TYPES,
  INQUIRY_TYPE_LABELS,
  type InquiryType,
} from "@/lib/validation";

interface InquiryFormProps {
  defaultType?: InquiryType;
  artworkSlug?: string;
  artworkTitle?: string;
}

type State = "idle" | "sending" | "sent" | "error";

export function InquiryForm({
  defaultType = "commission",
  artworkSlug,
  artworkTitle,
}: InquiryFormProps) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setState("sending");
    setMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          type: String(formData.get("type") ?? "other"),
          message: String(formData.get("message") ?? ""),
          artworkSlug: artworkSlug ?? "",
          company: String(formData.get("company") ?? ""),
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setState("error");
        setMessage(data.error ?? "That didn't send. Try email instead?");
        return;
      }
      setState("sent");
      form.reset();
    } catch {
      setState("error");
      setMessage("Network error. Email the studio and it will get through.");
    }
  }

  if (state === "sent") {
    return (
      <div className="border border-line bg-[#fffdf9] p-8">
        <p className="eyebrow">Received</p>
        <h3 className="mt-3 font-display text-2xl">Thank you — it&apos;s in the studio inbox.</h3>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
          Expect a reply within two or three days. If it&apos;s urgent, email
          directly and mention what you already sent.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      {artworkTitle ? (
        <p className="text-sm text-graphite">
          About: <span className="text-ink">{artworkTitle}</span>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            minLength={2}
            maxLength={120}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
          />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="type">
          What is this about?
        </label>
        <select id="type" name="type" defaultValue={defaultType} className="field">
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {INQUIRY_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="field-label" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          minLength={12}
          maxLength={4000}
          placeholder="For a commission, the most useful things are the wall dimensions, what the wall is made of, and how the light hits it."
          className="field resize-y"
        />
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn btn-primary"
        >
          {state === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        <p className="text-xs text-graphite">
          No newsletter, no resale of your address.
        </p>
      </div>

      <p aria-live="polite" className="min-h-4 text-sm text-mahogany">
        {message}
      </p>
    </form>
  );
}
