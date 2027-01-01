import { BUSINESS } from "./constants";

export const ENQUIRY_MESSAGES = {
  general:
    "Hello Sariska Forest Trails, I would like to know more about your resort and available facilities.",
  booking:
    "Hello Sariska Forest Trails, I would like to enquire about booking a stay. Please share the details.",
  room:
    "Hello, I am interested in booking a room at Sariska Forest Trails. Please share the details.",
  restaurant:
    "Hello, I would like to enquire about the restaurant at Sariska Forest Trails.",
  safari:
    "Hello Sariska Forest Trails, I would like to enquire about nearby jungle safari experiences.",
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getRoomEnquiryMessage(roomName: string): string {
  return `Hello Sariska Forest Trails, I am interested in booking the ${roomName}. Please share the availability and pricing details.`;
}
