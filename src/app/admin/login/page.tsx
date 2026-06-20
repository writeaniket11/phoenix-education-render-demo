import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "PHOENIX EDUCATION admin login for leads, bookings, documents, content, colleges, testimonials, and follow-ups.",
};

export default function AdminLoginPage() {
  return (
    <section className="section section-soft">
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="eyebrow">Admin dashboard</span>
        <h1 style={{ fontSize: "2.8rem" }}>Counsellor login</h1>
        <p>Manage student inquiries, bookings, admission chance checker leads, documents, content, follow-ups, payment status, and notes.</p>
        <LoginForm role="admin" />
      </div>
    </section>
  );
}
