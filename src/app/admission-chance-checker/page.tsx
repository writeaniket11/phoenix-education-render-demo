import type { Metadata } from "next";
import { AdmissionChanceForm } from "@/components/AdmissionChanceForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Admission Chance Checker",
  description: "Advanced MBBS admission chance checker form for NEET score, rank, category, country, budget, and counselling review.",
};

export default function AdmissionChanceCheckerPage() {
  return (
    <>
      <PageHero
        eyebrow="Admission chance checker"
        title="Analyze your MBBS admission chances before choosing colleges."
        description="Submit student, parent, NEET, budget, and country preference details for a counsellor-led profile review."
        points={["India / Russia / Both preference", "NEET score and rank analysis", "Counsellor follow-up after submission"]}
      />
      <section className="section">
        <div className="container">
          <AdmissionChanceForm />
        </div>
      </section>
    </>
  );
}
