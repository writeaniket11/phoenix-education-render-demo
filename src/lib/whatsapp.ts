import { siteConfig } from "@/lib/config";

type WhatsAppLead = {
  name?: string;
  neetScore?: string | number | null;
  preferredCountry?: string | null;
};

export function buildWhatsAppMessage(lead: WhatsAppLead = {}) {
  const name = lead.name?.toString().trim() || "___";
  const score = lead.neetScore?.toString().trim() || "___";
  const country = lead.preferredCountry?.toString().trim() || "___";

  return `Hello PHOENIX EDUCATION, I want guidance for MBBS/Medical admission. My name is ${name}, NEET score is ${score}, preferred country is ${country}.`;
}

export function buildWhatsAppUrl(lead: WhatsAppLead = {}) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage(lead))}`;
}
