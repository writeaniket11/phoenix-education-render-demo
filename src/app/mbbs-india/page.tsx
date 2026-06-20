import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "MBBS Admission in India",
  description: "India MBBS admission guidance for NEET score, rank, state quota, All India quota, private colleges, and documents.",
};

export default function IndiaPage() {
  return (
    <>
      <PageHero
        eyebrow="MBBS in India"
        title="India MBBS admission guidance based on NEET score, rank, quota, and budget."
        description="Get practical counselling for state quota, All India quota, private medical colleges, documents, and round-wise choice filling."
        points={["NEET score/rank-based counselling", "State quota and AIQ planning", "Private medical college guidance"]}
      />
      <section className="section">
        <div className="container grid-2">
          <div>
            <SectionHeading
              eyebrow="India route"
              title="Choose colleges with a clear counselling strategy."
              description="Indian medical admission requires correct registration, documents, choice filling, fee planning, and round tracking. We help families understand what is realistic before deadlines arrive."
            />
            <div className="grid-2">
              <div className="card">
                <h3>Quota guidance</h3>
                <p>State quota, All India quota, category, domicile, and private college options are reviewed for each profile.</p>
              </div>
              <div className="card">
                <h3>Documents required</h3>
                <p>NEET scorecard, admit card, 10th/12th marksheets, Aadhaar, domicile, caste certificate if applicable, and photos.</p>
              </div>
            </div>
          </div>
          <div className="card">
            <h3>India MBBS CTA Form</h3>
            <InquiryForm source="MBBS India Page" />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
