"use client";

import { CalendarCheck, MessageCircle } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const slots = ["10:30 AM", "12:00 PM", "3:30 PM", "5:30 PM", "6:30 PM", "7:00 PM"];

function read(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export function BookingForm() {
  const [selectedSlot, setSelectedSlot] = useState(slots[0]);
  const [state, setState] = useState<{ message: string; error?: boolean } | null>(null);
  const [loading, setLoading] = useState(false);
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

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
      sessionType: read(form, "sessionType"),
      appointmentDate: read(form, "appointmentDate"),
      appointmentTime: selectedSlot,
      notes: read(form, "notes"),
    };

    const response = await fetch("/api/bookings", {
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
    setSelectedSlot(slots[0]);
    setState({ message: result.message });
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
          <label htmlFor="sessionType">Counselling Option</label>
          <select id="sessionType" name="sessionType" defaultValue="Free counselling call">
            <option>Free counselling call</option>
            <option>Paid detailed counselling</option>
            <option>Parent-student counselling session</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="appointmentDate">Appointment Date</label>
          <input id="appointmentDate" name="appointmentDate" type="date" min={minDate} required />
        </div>
      </div>
      <div className="field">
        <label>Appointment Time</label>
        <div className="slot-grid">
          {slots.map((slot) => (
            <button
              className={`slot-button ${selectedSlot === slot ? "active" : ""}`}
              type="button"
              key={slot}
              onClick={() => setSelectedSlot(slot)}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" placeholder="Share NEET score, state, country preference, or preferred counselling language." />
      </div>
      <div className="action-row" style={{ marginTop: 0 }}>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          <CalendarCheck size={18} /> {loading ? "Booking..." : "Book Counselling"}
        </button>
        <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> WhatsApp CTA
        </a>
      </div>
      {state ? <div className={`form-status ${state.error ? "form-error" : ""}`}>{state.message}</div> : null}
    </form>
  );
}
