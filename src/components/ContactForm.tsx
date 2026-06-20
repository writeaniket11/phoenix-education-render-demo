"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

function read(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export function ContactForm() {
  const [state, setState] = useState<{ message: string; error?: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setState(null);

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: read(form, "name"),
        mobile: read(form, "mobile"),
        email: read(form, "email"),
        message: read(form, "message"),
      }),
    });
    const result = await response.json();
    setLoading(false);
    setState(response.ok ? { message: result.message } : { message: result.message || "Please try again.", error: true });
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="mobile">Mobile Number</label>
          <input id="mobile" name="mobile" required inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required placeholder="Tell us how we can help." />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <Send size={18} /> {loading ? "Sending..." : "Send Message"}
      </button>
      {state ? <div className={`form-status ${state.error ? "form-error" : ""}`}>{state.message}</div> : null}
    </form>
  );
}
