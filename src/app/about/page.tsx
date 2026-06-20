import type { Metadata } from "next";
import { LeadCaptureBand } from "@/components/LeadCaptureBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustDisclaimer } from "@/components/TrustDisclaimer";

export const metadata: Metadata = {
  title: "About",
  description: "About PHOENIX EDUCATION, a transparent medical admission counselling firm in Karad, Maharashtra.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PHOENIX EDUCATION"
        title="Transparent, ethical, result-oriented medical admission counselling."
        description="PHOENIX EDUCATION supports students and parents through MBBS admission decisions in India and Russia with clarity, documentation discipline, and practical counselling."
        points={["Karad, Maharashtra based guidance", "Parent-student counselling approach", "India and Russia admission planning"]}
      />
      <section className="section">
        <div className="container grid-2">
          <div>
            <SectionHeading
              eyebrow="Mission"
              title="Help every medical aspirant make informed admission decisions."
              description="We believe students should understand eligibility, college options, budget, documents, and counselling rules before taking any major step."
            />
          </div>
          <div className="card">
            <h3>Vision</h3>
            <p>
              To become a trusted medical education counselling partner for families in Maharashtra who want ethical,
              premium, and clear guidance for MBBS and medical admissions.
            </p>
            <h3>Why families trust us</h3>
            <ul className="check-list">
              <li>Profile-based guidance instead of generic promises</li>
              <li>Transparent discussion of eligibility, risks, and budgets</li>
              <li>Documentation and counselling timeline discipline</li>
              <li>Parent-friendly explanations in every major decision</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <TrustDisclaimer />
        </div>
      </section>
      <LeadCaptureBand source="About Page" />
    </>
  );
}
