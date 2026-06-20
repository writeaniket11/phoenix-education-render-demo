import { MessageCircle, PhoneCall, SearchCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-section">
          <span className="eyebrow">Admission clarity</span>
          <h2>Start with a profile review before making a college decision.</h2>
          <p>
            Share your NEET score, rank, state, budget, and preferred country. A counsellor will review your options and
            explain the practical next step for India, Russia, or both.
          </p>
          <div className="action-row">
            <a className="btn btn-gold" href="/admission-chance-checker">
              <SearchCheck size={18} /> Check Admission Chances
            </a>
            <a className="btn btn-light" href="/book-counselling">
              <PhoneCall size={18} /> Book Free Counselling
            </a>
            <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp Now
            </a>
          </div>
          <p style={{ marginTop: 18, marginBottom: 0, fontSize: "0.9rem" }}>{siteConfig.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
