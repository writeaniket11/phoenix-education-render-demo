import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "MBBS in Russia Consultant",
  description: "Russia MBBS admission guidance for university selection, eligibility, documents, visa, travel, and parent trust checks.",
};

export default function RussiaPage() {
  return (
    <>
      <PageHero
        eyebrow="MBBS in Russia"
        title="Russia MBBS admission guidance with parent-friendly planning."
        description="Compare universities, review eligibility, prepare documents, and understand visa and travel steps before choosing an overseas route."
        points={["University selection guidance", "Eligibility and document readiness", "Visa and travel guidance section"]}
      />
      <section className="section">
        <div className="container grid-2">
          <div>
            <SectionHeading
              eyebrow="Russia route"
              title="Plan overseas medical education with clarity and documentation discipline."
              description="PHOENIX EDUCATION helps families evaluate university options, budget, eligibility, document requirements, and the practical realities of studying MBBS abroad."
            />
            <div className="timeline">
              {["Eligibility guidance", "University selection", "Documents required", "Visa and travel guidance", "Parent trust review"].map(
                (item) => (
                  <div className="timeline-item card" key={item}>
                    <div>
                      <h3>{item}</h3>
                      <p style={{ marginBottom: 0 }}>Counsellor-led support for each important overseas admission step.</p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="card">
            <h3>Russia MBBS CTA Form</h3>
            <InquiryForm source="MBBS Russia Page" />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
