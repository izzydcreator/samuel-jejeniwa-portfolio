"use client";

import { ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const endpoint = portfolioConfig.contact.formEndpoint.trim();
    const configuredEndpoint = endpoint.startsWith("https://formspree.io/f/") && !endpoint.includes("YOUR_ID");

    if (!configuredEndpoint) {
      const name = String(data.get("name") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const message = String(data.get("message") ?? "").trim();
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
      window.location.href = `mailto:${portfolioConfig.personal.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form service returned an error");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setFormError(portfolioConfig.contact.errorMessage);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="field-label">
          Your name
          <input name="name" type="text" placeholder="Name" autoComplete="name" minLength={2} required />
        </label>
        <label className="field-label">
          Email address
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
      </div>
      <label className="field-label">
        A little about the project
        <textarea name="message" placeholder="What are you thinking about making?" rows={5} minLength={10} required />
      </label>
      <div className="form-bottom">
        <p className="form-helper">A real person reads every message. No mailing lists.</p>
        <button className="button button-dark form-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? <LoaderCircle size={16} className="spin" /> : <Send size={15} />}
          {status === "sending" ? "Sending" : "Send message"}
          {status !== "sending" ? <ArrowUpRight size={15} /> : null}
        </button>
      </div>
      <div aria-live="polite" className="form-status">
        {status === "success" ? (
          <span className="status-success"><CheckCircle2 size={16} /> {portfolioConfig.contact.successMessage}</span>
        ) : null}
        {status === "error" ? <span className="status-error">{formError}</span> : null}
      </div>
    </form>
  );
}
