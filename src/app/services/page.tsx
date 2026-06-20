import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { IconMapper } from "@/components/IconMapper";
import { LeadCaptureBand } from "@/components/LeadCaptureBand";
import { PageHero } from "@/components/PageHero";
import { getServices } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description: "MBBS India, MBBS Russia, NEET counselling, college selection, document verification, and admission tracking services.",
};

export default function ServicesPage() {
  const services = getServices();
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Complete MBBS and medical admission counselling services."
        description="PHOENIX EDUCATION combines student counselling, parent guidance, documents, college comparison, and admission process tracking."
        points={["MBBS India and Russia routes", "NEET UG counselling guidance", "Document and choice filling support"]}
      />
      <section className="section">
        <div className="container grid-3">
          {services.map((service) => (
            <article className="card" key={service.id}>
              <span className="icon-tile">
                <IconMapper name={service.icon} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p style={{ marginBottom: 0 }}>{service.details}</p>
            </article>
          ))}
        </div>
      </section>
      <LeadCaptureBand source="Services Page" />
      <CTASection />
    </>
  );
}
