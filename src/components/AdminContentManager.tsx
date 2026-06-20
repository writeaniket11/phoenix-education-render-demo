"use client";

import { FormEvent, useState } from "react";
import { PlusCircle } from "lucide-react";

export function AdminContentManager() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: String(form.get("type") ?? "blog"),
        title: String(form.get("title") ?? ""),
        description: String(form.get("description") ?? ""),
        meta: String(form.get("meta") ?? ""),
      }),
    });
    const result = await response.json();
    setLoading(false);
    setMessage(result.message || (response.ok ? "Saved." : "Unable to save."));
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="form card" onSubmit={submit}>
      <h3>Add website content</h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="type">Content Type</label>
          <select id="type" name="type" defaultValue="blog">
            <option value="blog">Blog Post</option>
            <option value="service">Service</option>
            <option value="testimonial">Testimonial</option>
            <option value="college">College Data</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="title">Title / Name</label>
          <input id="title" name="title" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" required />
      </div>
      <div className="field">
        <label htmlFor="meta">Category / Location / Role</label>
        <input id="meta" name="meta" placeholder="Example: NEET Counselling, Russia, Parent" />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <PlusCircle size={18} /> {loading ? "Saving..." : "Add Content"}
      </button>
      {message ? <div className="form-status">{message}</div> : null}
    </form>
  );
}
