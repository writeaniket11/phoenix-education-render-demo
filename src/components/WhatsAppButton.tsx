import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <div className="floating-whatsapp">
      <a className="btn btn-green" href={buildWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp PHOENIX EDUCATION">
        <MessageCircle size={20} /> <span>WhatsApp Now</span>
      </a>
    </div>
  );
}
