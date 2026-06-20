"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, SearchCheck } from "lucide-react";

function read(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export function AdmissionChanceForm() {
  const [state, setState] = useState<{ message: string; whatsappUrl?: string; error?: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setState(null);

    const form = new FormData(event.currentTarget);
    const payload = {
      studentName: read(form, "studentName"),
      parentName: read(form, "parentName"),
      mobile: read(form, "mobile"),
      whatsapp: read(form, "whatsapp"),
      email: read(form, "email"),
      city: read(form, "city"),
      state: read(form, "state"),
      neetScore: read(form, "neetScore"),
      neetRank: read(form, "neetRank"),
      category: read(form, "category"),
      twelfthPercentage: read(form, "twelfthPercentage"),
      preferredCourse: read(form, "preferredCourse"),
      preferredCountry: read(form, "preferredCountry"),
      budgetRange: read(form, "budgetRange"),
      message: read(form, "message"),
      source: "Admission Chance Checker",
    };

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setState({ message: result.message || "Please check the form and try again.", error: true });
      return;
    }

    event.currentTarget.reset();
    setState({
      message: "Thank you. Our counsellor will analyze your profile and contact you shortly.",
      whatsappUrl: result.whatsappUrl,
    });
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="studentName">Student Name</label>
          <input id="studentName" name="studentName" required />
        </div>
        <div className="field">
          <label htmlFor="parentName">Parent Name</label>
          <input id="parentName" name="parentName" />
        </div>
        <div className="field">
          <label htmlFor="mobile">Mobile Number</label>
          <input id="mobile" name="mobile" required inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="whatsapp">WhatsApp Number</label>
          <input id="whatsapp" name="whatsapp" inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" name="city" />
        </div>
        <div className="field">
          <label htmlFor="state">State</label>
          <input id="state" name="state" />
        </div>
        <div className="field">
          <label htmlFor="neetScore">NEET Score</label>
          <input id="neetScore" name="neetScore" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="neetRank">NEET Rank</label>
          <input id="neetRank" name="neetRank" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue="">
            <option value="">Select category</option>
            <option>Open</option>
            <option>OBC</option>
            <option>SC</option>
            <option>ST</option>
            <option>EWS</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="twelfthPercentage">12th Percentage</label>
          <input id="twelfthPercentage" name="twelfthPercentage" inputMode="decimal" />
        </div>
        <div className="field">
          <label htmlFor="preferredCourse">Preferred Course</label>
          <select id="preferredCourse" name="preferredCourse" defaultValue="MBBS">
            <option>MBBS</option>
            <option>BDS</option>
            <option>BAMS</option>
            <option>BHMS</option>
            <option>Allied Medical</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="preferredCountry">Preferred Country</label>
          <select id="preferredCountry" name="preferredCountry" defaultValue="Both">
            <option>India</option>
            <option>Russia</option>
            <option>Both</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budgetRange">Budget Range</label>
          <select id="budgetRange" name="budgetRange" defaultValue="">
            <option value="">Select budget</option>
            <option>Below Rs. 25L</option>
            <option>Rs. 25L - Rs. 50L</option>
            <option>Rs. 50L - Rs. 1Cr</option>
            <option>Above Rs. 1Cr</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Share state quota preference, college type, or parent concerns." />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <SearchCheck size={18} /> {loading ? "Analyzing..." : "Analyze My Profile"}
      </button>
      {state ? (
        <div className={`form-status ${state.error ? "form-error" : ""}`}>
          {state.message}
          {state.whatsappUrl ? (
            <div style={{ marginTop: 10 }}>
              <a className="btn btn-green" href={state.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Continue on WhatsApp
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
