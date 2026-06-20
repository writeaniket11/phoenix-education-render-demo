import { InquiryForm } from "@/components/InquiryForm";

export function LeadCaptureBand({ source = "Page Lead Capture" }: { source?: string }) {
  return (
    <section className="lead-band">
      <div className="container lead-band-inner">
        <div>
          <span className="eyebrow">Free profile review</span>
          <h2>Share your details. Get a practical counselling path.</h2>
          <p>
            PHOENIX EDUCATION will review your NEET score, budget, preferred country, and documents before suggesting
            the right admission route.
          </p>
        </div>
        <div className="card">
          <InquiryForm source={source} compact />
        </div>
      </div>
    </section>
  );
}
