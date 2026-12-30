"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { useDune } from "@/components/dune/DuneProvider";
import type { Dictionary } from "@/app/[lang]/dictionaries";

const field =
  "w-full rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

export function ContactForm({
  email,
  ui,
}: {
  /** Destination address; when empty the form only shows the "coming soon" notice. */
  email: string;
  ui: Dictionary["contact"];
}) {
  const { triggerPulse } = useDune();
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const sender = String(data.get("name") ?? "").trim();
    triggerPulse(window.innerWidth / 2, window.innerHeight * 0.7);

    if (email) {
      const subject = encodeURIComponent(`${sender}`);
      const body = encodeURIComponent(
        `${data.get("message")}\n\n— ${sender} <${data.get("email")}>`,
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setFeedback(ui.sent.replace("{name}", sender));
    } else {
      setFeedback(ui.unavailable.replace("{name}", sender));
    }
    e.currentTarget.reset();
    setName("");
  };

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md rounded-sm border border-dashed border-primary bg-surface-card p-gutter-md">
        <div className="min-w-0">
          <span className="block font-label text-label-sm text-on-surface-variant">
            {ui.signatureLabel}
          </span>
          <span className="mt-1 block truncate font-display text-headline-sm font-bold text-primary md:text-headline-md">
            {name.trim() || ui.signaturePlaceholder}
          </span>
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-gutter-md rounded-sm border border-outline bg-surface-card p-gutter-lg shadow-dune-sm md:shadow-dune"
      >
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
          <label className="flex w-full flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">{ui.nameLabel}</span>
            <input
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={ui.namePlaceholder}
              className={field}
            />
          </label>
          <label className="flex w-full flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">{ui.emailLabel}</span>
            <div className="relative flex items-center">
              <Mail size={18} className="pointer-events-none absolute left-3 text-on-surface-variant" aria-hidden="true" />
              <input
                name="email"
                type="email"
                required
                inputMode="email"
                placeholder={ui.emailPlaceholder}
                className={`${field} pl-10`}
              />
            </div>
          </label>
        </div>
        <label className="flex w-full flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">{ui.messageLabel}</span>
          <textarea
            name="message"
            rows={4}
            required
            placeholder={ui.messagePlaceholder}
            className={field}
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
          <p role="status" aria-live="polite" className="max-w-sm font-label text-label-sm text-secondary">
            {feedback}
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-primary bg-primary px-gutter-lg py-gutter-md font-label text-label-lg font-medium text-on-primary transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Send size={18} aria-hidden="true" />
            <span>{ui.submit}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
