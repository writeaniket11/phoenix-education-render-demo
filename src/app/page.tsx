import { ArrowRight, BadgeCheck, BookOpenCheck, MessageCircle, PhoneCall, SearchCheck } from "lucide-react";
import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { IconMapper } from "@/components/IconMapper";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustDisclaimer } from "@/components/TrustDisclaimer";
import { getFaqs, getServices, getTestimonials } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trusted MBBS Admission Consultant in Karad",
  description:
    "PHOENIX EDUCATION helps students and parents with MBBS admission in India, MBBS in Russia, and NEET counselling guidance.",
};

export default function HomePage() {
  const services = getServices();
  const testimonials = getTestimonials();
  const faqs = getFaqs();
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "PHOENIX EDUCATION",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karad",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    description:
      "Medical admission counselling for MBBS in India, MBBS in Russia, and NEET counselling guidance.",
    areaServed: ["Karad", "Maharashtra", "India"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">PHOENIX EDUCATION</span>
            <h1>Your Medical Career Starts With the Right Guidance</h1>
            <p className="hero-subtitle">
              PHOENIX EDUCATION helps students and parents with trusted MBBS and medical admission counselling in India
              and Russia.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/admission-chance-checker">
                <SearchCheck size={18} /> Check Admission Chances
              </a>
              <a className="btn btn-blue" href="/book-counselling">
                <PhoneCall size={18} /> Book Free Counselling
              </a>
              <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp Now
              </a>
            </div>
            <div className="trust-row">
              {["MBBS India Guidance", "MBBS Russia Guidance", "NEET Counselling Support", "Parent-Student Counselling"].map(
                (badge) => (
                  <span className="badge" key={badge}>
                    <BadgeCheck size={16} /> {badge}
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="hero-panel">
            <h2>Free admission profile review</h2>
            <p>Share a few details and receive a practical counselling path.</p>
            <InquiryForm source="Home Hero" compact />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="stat-grid">
            <div className="stat">
              <strong>India</strong>
              <span>State quota, AIQ, private college guidance</span>
            </div>
            <div className="stat">
              <strong>Russia</strong>
              <span>University, documents, visa and travel guidance</span>
            </div>
            <div className="stat">
              <strong>NEET</strong>
              <span>Score, rank, category and budget analysis</span>
            </div>
            <div className="stat">
              <strong>Family</strong>
              <span>Parent-student counselling for confident decisions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why choose us"
            title="Premium counselling with transparent, practical admission planning."
            description="Students and parents need clarity before choosing colleges, countries, documents, and budgets. PHOENIX EDUCATION keeps the process structured and parent-friendly."
          />
          <div className="grid-3">
            {[
              ["Profile-first advice", "We start with NEET score, rank, category, state, budget, and preferred country."],
              ["Ethical counselling", "Clear guidance without false admission guarantees or confusing shortcuts."],
              ["Round-wise tracking", "Counselling rounds, documents, follow-ups, and next steps stay organized."],
            ].map(([title, text], index) => (
              <div className="card" key={title}>
                <span className={`icon-tile ${index === 1 ? "green" : index === 2 ? "gold" : ""}`}>
                  <BookOpenCheck size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container">
          <SectionHeading
            eyebrow="Services overview"
            title="A complete admission counselling system for medical aspirants."
            description="From the first profile review to documents, choice filling, college shortlisting, and follow-up status."
          />
          <div className="grid-3">
            {services.slice(0, 6).map((service) => (
              <article className="card" key={service.id}>
                <span className="icon-tile">
                  <IconMapper name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="btn btn-light" href="/services">
                  Explore <ArrowRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <SectionHeading
              eyebrow="Admission process"
              title="Structured guidance from profile review to final reporting."
              description="Every student receives a step-by-step roadmap based on official counselling timelines and realistic options."
            />
          </div>
          <div className="timeline">
            {["Profile and NEET analysis", "College/country shortlist", "Document verification", "Choice filling and round tracking", "Admission reporting support"].map(
              (step) => (
                <div className="timeline-item card" key={step}>
                  <div>
                    <h3>{step}</h3>
                    <p style={{ marginBottom: 0 }}>Counsellor-led follow-up with clear next steps for student and parent.</p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="India vs Russia MBBS"
            title="Compare routes before you commit to a college or country."
            align="center"
          />
          <div className="comparison">
            <div className="card">
              <h3>MBBS in India</h3>
              <ul className="check-list">
                <li>NEET score and rank-based counselling</li>
                <li>State quota and All India quota guidance</li>
                <li>Private medical college budget planning</li>
                <li>Round-wise choice filling support</li>
              </ul>
            </div>
            <div className="card">
              <h3>MBBS in Russia</h3>
              <ul className="check-list">
                <li>University selection and eligibility review</li>
                <li>Document, visa, and travel guidance</li>
                <li>Parent trust checks and fee planning</li>
                <li>Study abroad readiness support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Student success" title="Trusted by students and parents making medical career decisions." />
          <div className="grid-3">
            {testimonials.map((testimonial) => (
              <article className="card" key={testimonial.id}>
                <p>“{testimonial.quote}”</p>
                <h3>{testimonial.name}</h3>
                <span className="mini-pill">{testimonial.result}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container grid-2">
          <div>
            <SectionHeading eyebrow="FAQ" title="Answers before you begin counselling." />
            <TrustDisclaimer />
          </div>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
