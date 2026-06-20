import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Student Login",
  description: "Student dashboard login for medical admission status, uploaded documents, counsellor remarks, and next steps.",
};

export default function StudentLoginPage() {
  return (
    <section className="section section-soft">
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="eyebrow">Student dashboard</span>
        <h1 style={{ fontSize: "2.8rem" }}>Student login</h1>
        <p>View profile details, admission status, uploaded documents, counsellor remarks, suggested next steps, and appointments.</p>
        <LoginForm role="student" />
      </div>
    </section>
  );
}
