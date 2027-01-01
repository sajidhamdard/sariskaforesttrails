import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, ENQUIRY_MESSAGES } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl(ENQUIRY_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sariska Forest Trails on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="whatsapp-float__bubble" size={29} strokeWidth={2} aria-hidden="true" />
      <Phone className="whatsapp-float__phone" size={13} strokeWidth={2.5} aria-hidden="true" />
    </a>
  );
}
