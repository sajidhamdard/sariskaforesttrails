import Link from "next/link";
import ResponsiveImage from "@/components/responsive-image";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Bell,
  ChevronRight,
  Coffee,
  Heart,
  Moon,
  Phone,
  Refrigerator,
  UsersRound,
  Wind,
  Wifi,
  Zap,
} from "lucide-react";
import Gallery from "@/components/gallery";
import { Footer } from "@/components/site-sections";
import SiteHeader from "@/components/site-header";
import WhatsAppButton from "@/components/whatsapp-button";
import { getPhoto } from "@/data/assets";
import {
  ROOMS,
  type Room,
  type RoomAmenity,
} from "@/data/rooms";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import { getRoomEnquiryMessage, getWhatsAppUrl } from "@/lib/whatsapp";

const amenityIcons: Record<RoomAmenity, typeof BedDouble> = {
  "King Sized Bed": BedDouble,
  "Bathroom with Shower": Bath,
  Telephone: Phone,
  "Free Wi-Fi": Wifi,
  "Electric Kettle": Coffee,
  "Blackout Curtains": Moon,
  Refrigerator,
  "Room Service": Bell,
  "Power Backup": Zap,
  "Hot & Cold ACs": Wind,
} as const;

function RoomHero({ room }: { room: Room }) {
  const photo = getPhoto(room.heroImageId);

  return (
    <>
      <nav className="room-breadcrumb content-width" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li><Link href="/#rooms">Rooms &amp; Suites</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page">{room.name}</li>
        </ol>
      </nav>
      <section className="room-hero" aria-labelledby="room-title">
        <ResponsiveImage
          photo={photo}
          alt={photo.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="room-hero__image"
        />
        <div className="room-hero__shade" />
        <div className="room-hero__content content-width">
          <p className="eyebrow eyebrow--light">{room.eyebrow}</p>
          <h1 id="room-title">{room.name}</h1>
          <p>{room.heroDescription}</p>
          <a
            className="button button--green"
            href={getWhatsAppUrl(getRoomEnquiryMessage(room.name))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get a Quote <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}

function RoomOverview({ room }: { room: Room }) {
  const photo = getPhoto(room.overviewImageId);

  return (
    <section className="section room-overview" aria-labelledby="room-overview-title">
      <div className="content-width room-overview__layout">
        <div className="room-overview__copy">
          <p className="eyebrow">A closer look</p>
          <h2 id="room-overview-title">About the {room.name}</h2>
          {room.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="room-highlights" aria-label={`${room.name} highlights`}>
            {room.highlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true"><Heart size={16} /></span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <figure className="room-overview__image image-frame">
          <ResponsiveImage
            photo={photo}
            alt={photo.alt}
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
          />
        </figure>
      </div>
    </section>
  );
}

function RoomOccupancy({ room }: { room: Room }) {
  const details = [
    { label: "Occupancy", value: room.occupancy, icon: UsersRound },
    {
      label: "Extra accommodation",
      value: room.extraAccommodation,
      icon: BedDouble,
    },
    { label: "Best for", value: room.bestFor, icon: Heart },
  ];

  return (
    <section className="room-occupancy" aria-label={`${room.name} occupancy details`}>
      <div className="content-width room-occupancy__grid">
        {details.map(({ label, value, icon: Icon }) => (
          <article className="room-fact" key={label}>
            <span className="room-fact__icon"><Icon size={21} strokeWidth={1.5} /></span>
            <div>
              <h2>{label}</h2>
              <p>{value}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RoomAmenities({ room }: { room: Room }) {
  return (
    <section className="section room-amenities" aria-labelledby="room-amenities-title">
      <div className="content-width">
        <div className="section-heading">
          <p className="eyebrow">Room amenities</p>
          <h2 id="room-amenities-title">Amenities</h2>
        </div>
        <ul className="room-amenities__grid">
          {room.amenities.map((amenity) => {
            const Icon = amenityIcons[amenity];

            return (
              <li className="room-amenity" key={amenity}>
                <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                <span>{amenity}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function RoomGallery({ room }: { room: Room }) {
  const photos = room.galleryImageIds.map((id) => getPhoto(id));

  return (
    <Gallery
      photos={photos}
      eyebrow="A closer look"
      title={`${room.name} Gallery`}
      description=""
    />
  );
}

function RoomBookingCTA({ room }: { room: Room }) {
  return (
    <section className="room-booking" aria-labelledby="room-booking-title">
      <div className="content-width room-booking__inner">
        <div>
          <p className="eyebrow eyebrow--light">Your stay begins here</p>
          <h2 id="room-booking-title">Enquire about the {room.name}</h2>
        </div>
        <a
          className="button button--light"
          href={getWhatsAppUrl(getRoomEnquiryMessage(room.name))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire About This Room <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function OtherRooms({ currentRoom }: { currentRoom: Room }) {
  const otherRooms = Object.values(ROOMS).filter(
    (room) => room.slug !== currentRoom.slug,
  );

  return (
    <section className="section other-rooms" aria-labelledby="other-rooms-title">
      <div className="content-width">
        <div className="other-rooms__heading">
          <div className="section-heading">
            <p className="eyebrow">Explore more stays</p>
            <h2 id="other-rooms-title">Other Rooms &amp; Suites</h2>
          </div>
          <Link className="text-link" href="/#rooms">
            View all rooms <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="other-rooms__grid">
          {otherRooms.map((room) => {
            const photo = getPhoto(room.heroImageId);

            return (
              <Link
                className="other-room-card"
                href={`/${room.slug}/`}
                key={room.slug}
              >
                <span className="other-room-card__image image-frame">
                  <ResponsiveImage
                    photo={photo}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </span>
                <span className="other-room-card__content">
                  <span>{room.name}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function RoomDetailPage({ room }: { room: Room }) {
  const heroPhoto = getPhoto(room.heroImageId);
  const canonicalUrl = `${SITE_URL}/${room.slug}/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HotelRoom",
        name: room.name,
        description: room.description.join(" "),
        image: `${SITE_URL}${heroPhoto.src}`,
        url: canonicalUrl,
        containedInPlace: {
          "@type": "LodgingBusiness",
          name: BUSINESS.name,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Rooms & Suites",
            item: `${SITE_URL}/#rooms`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: room.name,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader solidOnLoad />
      <main className="room-detail">
        <RoomHero room={room} />
        <RoomOverview room={room} />
        <RoomOccupancy room={room} />
        <RoomAmenities room={room} />
        <RoomGallery room={room} />
        <RoomBookingCTA room={room} />
        <OtherRooms currentRoom={room} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
