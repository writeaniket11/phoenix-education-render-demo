"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send } from "lucide-react";

type InquiryFormProps = {
  source: string;
  compact?: boolean;
};

type SubmitState = {
  message: string;
  whatsappUrl?: string;
  error?: boolean;
};

function value(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export function InquiryForm({ source, compact = false }: InquiryFormProps) {
  const [state, setState] = useState<SubmitState | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setState(null);

    const form = new FormData(event.currentTarget);
    const payload = {
      studentName: value(form, "studentName"),
      parentName: value(form, "parentName"),
      mobile: value(form, "mobile"),
      whatsapp: value(form, "whatsapp"),
      email: value(form, "email"),
      city: value(form, "city"),
      state: value(form, "state"),
      neetScore: value(form, "neetScore"),
      preferredCountry: value(form, "preferredCountry") || "India",
      preferredCourse: value(form, "preferredCourse") || "MBBS",
      budgetRange: value(form, "budgetRange"),
      message: value(form, "message"),
      source,
    };

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as SubmitState;
    setLoading(false);
    setState(response.ok ? result : { message: result.message || "Please check the form and try again.", error: true });
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className={compact ? "form" : "form-grid"}>
        <div className="field">
          <label htmlFor={`${source}-studentName`}>Student Name</label>
          <input id={`${source}-studentName`} name="studentName" required placeholder="Student full name" />
        </div>
        {!compact ? (
          <div className="field">
            <label htmlFor={`${source}-parentName`}>Parent Name</label>
            <input id={`${source}-parentName`} name="parentName" placeholder="Parent / guardian name" />
          </div>
        ) : null}
        <div className="field">
          <label htmlFor={`${source}-mobile`}>Mobile Number</label>
          <input id={`${source}-mobile`} name="mobile" required inputMode="tel" placeholder="+91 mobile number" />
        </div>
        {!compact ? (
          <div className="field">
            <label htmlFor={`${source}-email`}>Email</label>
            <input id={`${source}-email`} name="email" type="email" placeholder="student@example.com" />
          </div>
        ) : null}
        <div className="field">
          <label htmlFor={`${source}-neetScore`}>NEET Score</label>
          <input id={`${source}-neetScore`} name="neetScore" inputMode="numeric" placeholder="Example: 420" />
        </div>
        <div className="field">
          <label htmlFor={`${source}-preferredCountry`}>Preferred Country</label>
          <select id={`${source}-preferredCountry`} name="preferredCountry" defaultValue="India">
            <option>India</option>
            <option>Russia</option>
            <option>Both</option>
          </select>
        </div>
        {!compact ? (
          <>
            <div className="field">
              <label htmlFor={`${source}-city`}>City</label>
              <input id={`${source}-city`} name="city" placeholder="City" />
            </div>
            <div className="field">
              <label htmlFor={`${source}-budgetRange`}>Budget Range</label>
              <select id={`${source}-budgetRange`} name="budgetRange" defaultValue="">
                <option value="">Select budget</option>
                <option>Below Rs. 25L</option>
                <option>Rs. 25L - Rs. 50L</option>
                <option>Rs. 50L - Rs. 1Cr</option>
                <option>Above Rs. 1Cr</option>
              </select>
            </div>
          </>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={`${source}-message`}>Message</label>
        <textarea id={`${source}-message`} name="message" placeholder="Tell us your score, state, category, budget, or concern." />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <Send size={18} /> {loading ? "Submitting..." : "Request Counselling"}
      </button>
      {state ? (
        <div className={`form-status ${state.error ? "form-error" : ""}`}>
          {state.message}
          {state.whatsappUrl ? (
            <div style={{ marginTop: 10 }}>
              <a className="btn btn-green" href={state.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Send WhatsApp Message
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
