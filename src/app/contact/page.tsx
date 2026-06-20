import { MapPin, MessageCircle, PhoneCall } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PHOENIX EDUCATION in Karad, Maharashtra for MBBS admission and NEET counselling guidance.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak with PHOENIX EDUCATION in Karad, Maharashtra."
        description="Call, WhatsApp, or submit your enquiry for MBBS admission counselling in India, Russia, and NEET guidance."
        points={["Phone CTA", "WhatsApp CTA", "Office timing and map placeholder"]}
      />
      <section className="section">
        <div className="container grid-2">
          <div className="stack">
            <div className="card">
              <h3>{siteConfig.name}</h3>
              <p>
                <MapPin size={18} /> {siteConfig.location}
              </p>
              <p>
                <PhoneCall size={18} /> <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              </p>
              <p>{siteConfig.officeHours}</p>
              <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp Counsellor
              </a>
            </div>
            <div className="map-placeholder">Google Map Embed Placeholder<br />Karad, Maharashtra</div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
