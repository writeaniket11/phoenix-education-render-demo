import type { Metadata } from "next";
import { DocumentUploadForm } from "@/components/DocumentUploadForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Document Upload",
  description: "Upload NEET scorecard, marksheets, Aadhaar, domicile, caste certificate, passport, photo, and other documents for review.",
};

export default function DocumentUploadPage() {
  return (
    <>
      <PageHero
        eyebrow="Document upload"
        title="Upload admission documents for counsellor verification."
        description="Keep your NEET scorecard, academic marksheets, identity documents, domicile, category certificate, passport, and photos ready."
        points={["Secure-looking document intake", "Counsellor review queue", "Admission process tracking"]}
      />
      <section className="section">
        <div className="container">
          <DocumentUploadForm />
        </div>
      </section>
    </>
  );
}
