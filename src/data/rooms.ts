import type { Metadata } from "next";
import { getPhoto } from "@/data/assets";
import { SITE_URL } from "@/lib/constants";

export type RoomAmenity =
  | "King Sized Bed"
  | "Bathroom with Shower"
  | "Telephone"
  | "Free Wi-Fi"
  | "Electric Kettle"
  | "Blackout Curtains"
  | "Refrigerator"
  | "Room Service"
  | "Power Backup"
  | "Hot & Cold ACs";

export interface Room {
  slug: string;
  name: string;
  eyebrow: string;
  heroDescription: string;
  description: readonly string[];
  occupancy: string;
  extraAccommodation: string;
  bestFor: string;
  highlights: readonly string[];
  amenities: readonly RoomAmenity[];
  heroImageId: string;
  overviewImageId: string;
  galleryImageIds: readonly string[];
  metaDescription: string;
}

export const ROOMS: Record<string, Room> = {
  "cottage-room": {
    slug: "cottage-room",
    name: "Cottage Room",
    eyebrow: "Luxury Elegant Cottage Room",
    heroDescription:
      "Step into the peaceful charm of our Cottage Room, designed for guests who wish to stay close to nature without compromising on comfort.",
    description: [
      "Step into the peaceful charm of our Cottage Room, designed for guests who wish to stay close to nature without compromising on comfort. Surrounded by greenery and calm forest vibes, this room offers a warm, earthy ambience with soft lighting, cozy interiors, and a comfortable bed for a restful stay.",
      "The room is ideal for 2 adults and 1 child, and can also accommodate 1 additional adult with an extra bed, making it a perfect choice for couples, small families, or guests travelling together.",
      "Each Cottage Room comes with a private sit-out area, where you can relax with your morning tea, enjoy the fresh air, and soak in the natural beauty of Sariska. With a spacious attached bathroom, air-conditioning, comfortable bedding, and essential in-room amenities, the Cottage Room gives you a simple yet memorable forest-stay experience.",
      "At Sariska Forest Trails, the Cottage Room is more than just a place to sleep — it is a quiet escape where you can slow down, reconnect with nature, and enjoy the timeless beauty of the forest.",
    ],
    occupancy: "2 Adults + 1 Child",
    extraAccommodation: "1 additional adult with an extra bed",
    bestFor: "Couples, small families, nature lovers and peaceful weekend stays",
    highlights: ["Private sit-out area"],
    amenities: [
      "King Sized Bed",
      "Bathroom with Shower",
      "Telephone",
      "Free Wi-Fi",
      "Electric Kettle",
      "Blackout Curtains",
      "Refrigerator",
      "Room Service",
      "Power Backup",
      "Hot & Cold ACs",
    ],
    heroImageId: "cottage-room",
    overviewImageId: "cottage-room-detail",
    galleryImageIds: [
      "cottage-room",
      "cottage-room-detail",
      "cottage-room-window",
    ],
    metaDescription:
      "Discover the Cottage Room at Sariska Forest Trails, with peaceful forest surroundings, a private sit-out and comfortable accommodation.",
  },
  "suite-room": {
    slug: "suite-room",
    name: "Suite Room",
    eyebrow: "Premium Suite Room",
    heroDescription:
      "Experience a more spacious and comfortable stay in our Suite Room at Sariska Forest Trails, thoughtfully designed for families and guests who enjoy extra space, privacy, and a closer connection with nature.",
    description: [
      "Experience a more spacious and comfortable stay in our Suite Room at Sariska Forest Trails, thoughtfully designed for families and guests who enjoy extra space, privacy, and a closer connection with nature.",
      "The Suite Room features a cozy bedroom with a comfortable double bed, elegant wooden furniture, soft lighting, and large windows that open to refreshing green views. The room also includes a separate sitting area, making it perfect for relaxing with family, enjoying morning tea, reading, or simply soaking in the peaceful forest surroundings.",
      "Ideal for 2 adults and 1 child, the Suite Room can also accommodate 1 additional adult with an extra bed, making it a great choice for small families or guests travelling together. The attached bathroom is spacious and well-equipped, offering convenience and comfort throughout your stay.",
      "Surrounded by greenery and natural calm, the Suite Room gives guests the feeling of staying in a peaceful forest retreat while still enjoying essential modern comforts. Whether you are visiting for a weekend escape, a family holiday, or a quiet nature break, this room offers the perfect blend of space, comfort, and Sariska’s timeless charm.",
    ],
    occupancy: "2 Adults + 1 Child",
    extraAccommodation: "1 additional adult with an extra bed",
    bestFor:
      "Families, couples seeking extra space, nature lovers and peaceful leisure stays",
    highlights: ["Separate sitting area", "Spacious accommodation"],
    amenities: [
      "King Sized Bed",
      "Bathroom with Shower",
      "Telephone",
      "Free Wi-Fi",
      "Electric Kettle",
      "Blackout Curtains",
      "Refrigerator",
      "Room Service",
      "Power Backup",
      "Hot & Cold ACs",
    ],
    heroImageId: "suite-room",
    overviewImageId: "suite-room-seating",
    galleryImageIds: [
      "suite-room",
      "suite-room-window",
      "suite-room-interior",
      "suite-room-seating",
      "suite-room-detail",
      "suite-room-lounge",
    ],
    metaDescription:
      "Experience a spacious Suite Room with a separate sitting area and relaxing forest views at Sariska Forest Trails.",
  },
  "family-room": {
    slug: "family-room",
    name: "Family Room",
    eyebrow: "Family Escape Cottage",
    heroDescription:
      "Enjoy a comfortable family stay in our Family Room at Sariska Forest Trails, designed for guests who want extra space, privacy, and the peaceful charm of nature all around.",
    description: [
      "Enjoy a comfortable family stay in our Family Room at Sariska Forest Trails, designed for guests who want extra space, privacy, and the peaceful charm of nature all around.",
      "Surrounded by lush greenery and forest views, the Family Room offers a warm and relaxing atmosphere with spacious interiors, comfortable bedding, large windows, wooden furniture, and a cozy sitting area. The room is ideal for families or groups who wish to stay together while still enjoying enough space to relax and unwind.",
      "This room is suitable for 4 adults and 1 child, and can also accommodate 1 additional adult with an extra bed. With its calm surroundings, natural light, and homely comfort, it is a perfect choice for family holidays, weekend getaways, and peaceful stays near Sariska.",
      "Guests can enjoy the beauty of nature right outside the room, with green pathways, shaded trees, and a quiet forest ambience that makes every moment feel refreshing. Whether you are travelling with family or close friends, the Family Room gives you a comfortable and memorable stay in the heart of nature.",
    ],
    occupancy: "4 Adults + 1 Child",
    extraAccommodation: "1 additional adult with an extra bed",
    bestFor: "Families, small groups, nature lovers and relaxed weekend stays",
    highlights: [
      "Additional space for families or groups",
      "Family-friendly accommodation",
    ],
    amenities: [
      "King Sized Bed",
      "Bathroom with Shower",
      "Telephone",
      "Free Wi-Fi",
      "Electric Kettle",
      "Blackout Curtains",
      "Refrigerator",
      "Room Service",
      "Power Backup",
      "Hot & Cold ACs",
    ],
    heroImageId: "family-room",
    overviewImageId: "family-room-window",
    galleryImageIds: [
      "family-room",
      "family-room-window",
      "family-room-bright",
      "family-room-bed",
      "family-room-interior",
    ],
    metaDescription:
      "Enjoy a comfortable family stay at Sariska Forest Trails with spacious accommodation surrounded by nature.",
  },
};

export function getRoom(slug: string): Room {
  const room = ROOMS[slug];

  if (!room) {
    throw new Error(`Unknown room slug "${slug}".`);
  }

  return room;
}

export function getRoomMetadata(room: Room): Metadata {
  const canonicalUrl = `${SITE_URL}/${room.slug}/`;
  const heroPhoto = getPhoto(room.heroImageId);
  const title = `${room.name} at Sariska Forest Trails`;

  return {
    title: { absolute: title },
    description: room.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: room.metaDescription,
      url: canonicalUrl,
      siteName: "Sariska Forest Trails",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${heroPhoto.src}`,
          alt: heroPhoto.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: room.metaDescription,
      images: [`${SITE_URL}${heroPhoto.src}`],
    },
  };
}
