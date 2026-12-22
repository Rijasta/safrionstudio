"use client";
import { useEffect, useState, type FormEvent } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import type { Service, StudioInfo } from "@/lib/types";

// CONFIRM budget bands with Safrion before launch.
const BUDGETS = ["Under ₹1L", "₹1L – ₹3L", "₹3L – ₹7L", "₹7L +", "Not sure yet"];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ services, studio, tone = "gold" }: { services: Service[]; studio: StudioInfo; tone?: "gold" | "dark" }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-select a service from ?service=slug (e.g. from a service CTA)
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = services.find((s) => s.slug === slug);
    if (match) setSelected([match.title]);
  }, [services]);

  const dark = tone === "dark";
  const field = clsx(
    "peer w-full border-0 border-b bg-transparent pb-3 pt-6 text-base outline-none transition-colors placeholder:text-transparent focus:ring-0",
    dark ? "border-paper/25 text-paper focus:border-gold" : "border-ink/30 text-ink focus:border-ink",
  );
  const label = clsx(
    "pointer-events-none absolute left-0 top-6 origin-left text-sm transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs",
    dark ? "text-paper/55" : "text-ink/60",
  );
  const chip = (on: boolean) =>
    clsx(
      "rounded-full border px-4 py-2 text-sm transition-colors",
      dark
        ? on
          ? "border-gold bg-gold text-ink"
          : "border-paper/25 hover:border-gold"
        : on
          ? "border-ink bg-ink text-gold"
          : "border-ink/30 hover:border-ink",
    );

  const toggle = (t: string) => setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      services: selected,
      budget,
    };
    const errs: Record<string, string> = {};
    if (!data.name) errs.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) errs.email = "Please enter a valid email.";
    if (!data.message) errs.message = "A line or two about the project helps.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Honeypot
    if (fd.get("website")) return;

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!endpoint) {
      // No backend configured: hand off to the visitor's email client.
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company || "-"}`,
        `Services: ${data.services.join(", ") || "-"}`,
        `Budget: ${data.budget || "-"}`,
        "",
        data.message,
      ].join("\n");
      window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(`Project enquiry: ${data.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }
    try {
      setStatus("sending");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) e.currentTarget?.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      {(["name", "email", "company"] as const).map((n) => (
        <div key={n} className={clsx("relative", n === "company" && "md:col-span-2")}>
          <input
            id={`f-${n}`}
            name={n}
            type={n === "email" ? "email" : "text"}
            autoComplete={n === "name" ? "name" : n === "email" ? "email" : "organization"}
            placeholder=" "
            className={field}
            aria-invalid={Boolean(errors[n])}
            aria-describedby={errors[n] ? `e-${n}` : undefined}
            required={n !== "company"}
          />
          <label htmlFor={`f-${n}`} className={label}>
            {n === "name" ? "Your name *" : n === "email" ? "Email address *" : "Company / brand"}
          </label>
          {errors[n] && (
            <p id={`e-${n}`} className="mt-2 text-xs font-medium text-red-700">
              {errors[n]}
            </p>
          )}
        </div>
      ))}

      <fieldset className="md:col-span-2">
        <legend className={clsx("mb-3 text-sm", dark ? "text-paper/55" : "text-ink/60")}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <button type="button" key={s.slug} aria-pressed={selected.includes(s.title)} onClick={() => toggle(s.title)} className={chip(selected.includes(s.title))}>
              {s.title}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="md:col-span-2">
        <legend className={clsx("mb-3 text-sm", dark ? "text-paper/55" : "text-ink/60")}>Project budget</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup">
          {BUDGETS.map((b) => (
            <button type="button" role="radio" key={b} aria-checked={budget === b} onClick={() => setBudget(b)} className={chip(budget === b)}>
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="relative md:col-span-2">
        <textarea
          id="f-message"
          name="message"
          rows={4}
          placeholder=" "
          className={clsx(field, "resize-none")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "e-message" : undefined}
          required
        />
        <label htmlFor="f-message" className={label}>
          Tell us about the project *
        </label>
        {errors.message && (
          <p id="e-message" className="mt-2 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <Button type="submit" variant={dark ? "gold" : "paper"} className={dark ? "" : "!bg-ink !text-paper"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </Button>
        <p aria-live="polite" className="text-sm">
          {status === "sent" && "Thank you, we'll be in touch within two working days."}
          {status === "error" && (
            <>
              Something went wrong. Please email{" "}
              <a className="underline" href={`mailto:${studio.email}`}>
                {studio.email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
