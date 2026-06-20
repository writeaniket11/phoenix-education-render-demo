"use client";

import { FormEvent, useState } from "react";
import { FileUp, ShieldCheck } from "lucide-react";

const documentFields = [
  ["neetScorecard", "NEET Scorecard"],
  ["tenthMarksheet", "10th Marksheet"],
  ["twelfthMarksheet", "12th Marksheet"],
  ["aadhaarCard", "Aadhaar Card"],
  ["domicileCertificate", "Domicile Certificate"],
  ["casteCertificate", "Caste Certificate"],
  ["passport", "Passport"],
  ["passportPhoto", "Passport Size Photo"],
  ["otherDocuments", "Other Documents"],
];

export function DocumentUploadForm() {
  const [state, setState] = useState<{ message: string; error?: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setState(null);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/documents", {
      method: "POST",
      body: formData,
    });
    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setState({ message: result.message || "Please check the form and try again.", error: true });
      return;
    }

    event.currentTarget.reset();
    setState({ message: result.message });
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span className="icon-tile green">
          <ShieldCheck size={22} />
        </span>
        <div>
          <h3 style={{ marginBottom: 2 }}>Private document review queue</h3>
          <p style={{ marginBottom: 0 }}>Upload only clear scans or photos for counsellor verification.</p>
        </div>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="studentName">Student Name</label>
          <input id="studentName" name="studentName" required />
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
      <div className="document-grid">
        {documentFields.map(([name, label]) => (
          <div className="document-tile" key={name}>
            <div className="field">
              <label htmlFor={name}>{label}</label>
              <input id={name} name={name} type="file" />
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <FileUp size={18} /> {loading ? "Uploading..." : "Upload Documents"}
      </button>
      {state ? <div className={`form-status ${state.error ? "form-error" : ""}`}>{state.message}</div> : null}
    </form>
  );
}
