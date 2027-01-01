import Link from "next/link";
import ResponsiveImage from "@/components/responsive-image";
import type { ReactNode } from "react";
import {
  Accessibility,
  Bath,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  CarFront,
  Cctv,
  CigaretteOff,
  Coffee,
  Flame,
  Headset,
  Luggage,
  PartyPopper,
  Sparkles,
  Utensils,
  UtensilsCrossed,
  UsersRound,
  Wind,
  Wifi,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { getPhoto, resortLogo } from "@/data/assets";
import { BUSINESS } from "@/lib/constants";
import {
  ENQUIRY_MESSAGES,
  getRoomEnquiryMessage,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-heading__copy">{description}</p>}
    </div>
  );
}

function EnquiryLink({
  message,
  children,
  className = "button button--green",
}: {
  message: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function AboutSection() {
  const photo = getPhoto("resort-garden");

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="content-width about-layout">
        <div className="about-copy">
          <p className="eyebrow">A stay shaped by nature</p>
          <h2 id="about-title">Escape to the Heart of Nature</h2>
          <p>
            Nestled amidst the scenic Aravalli Hills and surrounded by lush
            forests, Sariska Forest Trails is your perfect retreat into nature.
            Experience the charm of thoughtfully designed cottages that combine
            rustic elegance with modern comfort.
          </p>
          <p>
            Wake up to the melodies of birds, breathe in the fresh forest air,
            and soak in the peaceful beauty of the countryside. Whether you&apos;re
            looking for an adventurous wildlife escape or a relaxing getaway,
            discover an experience filled with comfort, nature and warm
            hospitality.
          </p>
          <a className="text-link" href="#experiences">
            Discover the surroundings <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <figure className="about-image image-frame">
          <ResponsiveImage
            photo={photo}
            alt={photo.alt}
            fill
            sizes="(max-width: 800px) 100vw, 52vw"
          />
        </figure>
      </div>
    </section>
  );
}

const rooms = [
  {
    name: "Cottage Room",
    href: "/cottage-room/",
    photo: "cottage-room",
    description:
      "A welcoming cottage room that brings the calm of the outdoors into a comfortable, thoughtfully designed stay.",
  },
  {
    name: "Suite Room",
    href: "/suite-room/",
    photo: "suite-room",
    description:
      "A restful suite setting, designed for slow mornings, quiet evenings and time well spent together.",
  },
  {
    name: "Family Room",
    href: "/family-room/",
    photo: "family-room",
    description:
      "A relaxed space to gather, unwind and enjoy the peaceful surroundings of Sariska.",
  },
] as const;

export function RoomsSection() {
  return (
    <section className="section rooms-section" id="rooms" aria-labelledby="rooms-title">
      <div className="content-width">
        <div className="rooms-intro">
          <SectionHeading
            id="rooms-title"
            eyebrow="Stay a little closer to nature"
            title="Stay in Comfort, Surrounded by Nature"
            description="Discover thoughtfully designed spaces where comfort meets the charm of the wilderness."
          />
          <span className="section-index" aria-hidden="true">01 / 03</span>
        </div>
        <div className="room-grid">
          {rooms.map((room, index) => {
            const photo = getPhoto(room.photo);

            return (
              <article className="room-card" key={room.name}>
                <Link
                  className="room-card__image image-frame"
                  href={room.href}
                >
                  <ResponsiveImage
                    photo={photo}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />
                  <span className="room-card__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                </Link>
                <div className="room-card__content">
                  <div>
                    <h3>{room.name}</h3>
                    <p>{room.description}</p>
                  </div>
                  <div className="room-card__actions">
                    <Link className="text-link" href={room.href}>
                      Explore room <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                    <EnquiryLink
                      message={getRoomEnquiryMessage(room.name)}
                      className="button button--small button--green"
                    >
                      Get a Quote
                    </EnquiryLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SwimmingPoolSection() {
  const photo = getPhoto("pool");

  return (
    <section className="pool-section" id="pool" aria-labelledby="pool-title">
      <div className="pool-layout">
        <div className="pool-image image-frame">
          <ResponsiveImage
            photo={photo}
            alt={photo.alt}
            fill
            sizes="(max-width: 820px) 100vw, 58vw"
          />
        </div>
        <div className="pool-copy">
          <p className="eyebrow eyebrow--light">A refreshing pause</p>
          <h2 id="pool-title">Refresh.<br />Relax.<br />Reconnect.</h2>
          <p>
            Refresh, relax and unwind at the swimming pool of Sariska Forest
            Trails, surrounded by lush greenery and the scenic Aravalli Hills.
          </p>
          <EnquiryLink
            message={ENQUIRY_MESSAGES.general}
            className="button button--outline-light"
          >
            Get a Quote <ArrowUpRight size={16} aria-hidden="true" />
          </EnquiryLink>
        </div>
      </div>
    </section>
  );
}

export function RestaurantSection() {
  const photo = getPhoto("restaurant");

  return (
    <section className="section restaurant-section" id="restaurant" aria-labelledby="restaurant-title">
      <div className="content-width restaurant-layout">
        <div className="restaurant-copy">
          <p className="eyebrow">Where every meal is memorable</p>
          <h2 id="restaurant-title">
            <span className="restaurant-title__word">Multi-Cuisine</span>{" "}
            <span className="restaurant-title__word">In-House</span> Restaurant
          </h2>
          <p>
            Enjoy a delightful dining experience at Sariska Forest Trails
            Restaurant, where delicious food meets the serenity of nature. With
            elegant interiors, comfortable seating, and beautiful forest views,
            it&apos;s the perfect place to relax with family and friends.
          </p>
          <p>
            From hearty breakfasts before your safari to relaxing dinners after
            a day of exploration, every meal is served with warm hospitality in
            a peaceful, nature-inspired setting.
          </p>
          <EnquiryLink message={ENQUIRY_MESSAGES.restaurant}>
            Get a Quote <ArrowUpRight size={16} aria-hidden="true" />
          </EnquiryLink>
        </div>
        <figure className="restaurant-image image-frame">
          <ResponsiveImage
            photo={photo}
            alt={photo.alt}
            fill
            sizes="(max-width: 800px) 100vw, 54vw"
          />
          <figcaption>Gather around the table</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function GardenSection() {
  const photo = getPhoto("garden-deck");

  return (
    <section className="garden-section" id="garden" aria-labelledby="garden-title">
      <ResponsiveImage
        photo={photo}
        alt={photo.alt}
        fill
        sizes="100vw"
        className="garden-section__image"
      />
      <div className="garden-section__shade" />
      <div className="garden-section__content">
        <p className="eyebrow eyebrow--light">Gather beneath open skies</p>
        <h2 id="garden-title">A Serene Outdoor Venue for Dining &amp; Celebrations</h2>
        <p>
          Experience the beauty of nature in our Open Garden, a spacious outdoor
          venue surrounded by lush greenery and scenic views. Perfect for
          breakfast, high tea, candlelight dinners, family gatherings, birthday
          parties, weddings and corporate events.
        </p>
        <EnquiryLink
          message={ENQUIRY_MESSAGES.general}
          className="button button--outline-light"
        >
          Enquire about the garden <ArrowUpRight size={16} aria-hidden="true" />
        </EnquiryLink>
      </div>
    </section>
  );
}

export function ExperiencesSection() {
  const photo = getPhoto("cottage-path");

  return (
    <section className="section experiences-section" id="experiences" aria-labelledby="experiences-title">
      <div className="content-width experiences-layout">
        <div className="experiences-image image-frame">
          <ResponsiveImage
            photo={photo}
            alt={photo.alt}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <span className="experiences-image__label">Sariska, Rajasthan</span>
        </div>
        <div className="experiences-copy">
          <p className="eyebrow">Follow the call of the wild</p>
          <h2 id="experiences-title">Adventure Begins with Jungle Safari</h2>
          <p>
            Explore the wild beauty of Sariska with an exciting Jungle Safari.
            Discover scenic forest trails, magnificent wildlife and
            unforgettable memories in the heart of nature.
          </p>
          <p className="fine-print">
            Safari experiences are separate from your resort stay. Please enquire
            for details.
          </p>
          <EnquiryLink message={ENQUIRY_MESSAGES.safari}>
            Enquire on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </EnquiryLink>
        </div>
      </div>
    </section>
  );
}

const amenities = [
  { label: "Free High-Speed Wi-Fi", icon: Wifi },
  { label: "Complimentary Self Parking", icon: CarFront },
  { label: "Wheelchair Accessible Parking", icon: Accessibility },
  { label: "24-Hour Front Desk", icon: Headset },
  { label: "Daily Housekeeping", icon: Sparkles },
  { label: "Conference Centre", icon: Building2 },
  { label: "Fire Safety Systems", icon: Flame },
  { label: "In-Room Dining", icon: UtensilsCrossed },
  { label: "Multi-Cuisine Restaurant", icon: Utensils },
  { label: "Banquet & Event Spaces", icon: PartyPopper },
  { label: "Family-Friendly Hotel", icon: UsersRound },
  { label: "Non-Smoking Rooms", icon: CigaretteOff },
  { label: "Air-Conditioned Rooms", icon: Wind },
  { label: "CCTV Security", icon: Cctv },
  { label: "Complimentary Toiletries", icon: Bath },
  { label: "Tea/Coffee Maker", icon: Coffee },
  { label: "Premium Bedding", icon: BedDouble },
  { label: "Work Desk", icon: BriefcaseBusiness },
  { label: "Luggage Storage", icon: Luggage },
  { label: "Power Backup", icon: Zap },
];

export function AmenitiesSection() {
  return (
    <section className="section amenities-section" id="amenities" aria-labelledby="amenities-title">
      <div className="content-width">
        <div className="amenities-heading">
          <SectionHeading
            id="amenities-title"
            eyebrow="Thoughtful comforts"
            title="Everything You Need for a Comfortable Stay"
            description="Enjoy a comfortable and convenient stay with thoughtfully curated amenities and personalized services for business and leisure travellers."
          />
          <span className="amenities-heading__ornament" aria-hidden="true">
            <BedDouble size={30} strokeWidth={1} />
          </span>
        </div>
        <ul className="amenities-grid">
          {amenities.map(({ label, icon: Icon }) => (
            <li className="amenity" key={label}>
              <Icon size={20} strokeWidth={1.45} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Likhitha P",
    review:
      "Good property with a peaceful environment. The rooms were clean and the staff took care of everything properly. Best part is the natural surroundings and calm atmosphere.",
  },
  {
    name: "Uma Puligolla",
    review:
      "Sariska Forest Trails is a very calm and relaxing place. Rooms were neat, service was good and the whole property gives a nice forest feel. Perfect if you want to spend some quiet time away from city noise.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
      <div className="content-width">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Guest stories"
          title="Memories That Stay With You"
          description="Discover what our guests have to say about their experiences at Sariska Forest Trails."
          centered
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <figure className="testimonial" key={testimonial.name}>
              <span className="testimonial__quote" aria-hidden="true">“</span>
              <blockquote>{testimonial.review}</blockquote>
              <figcaption>
                <span className="testimonial__initial" aria-hidden="true">
                  {testimonial.name.charAt(0)}
                </span>
                <span>
                  <strong>{testimonial.name}</strong>
                  <small>Guest review</small>
                </span>
                <span className="testimonial__number" aria-hidden="true">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="content-width contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Let the trails lead you here</p>
          <h2 id="contact-title">Your Nature Escape Awaits</h2>
          <p className="contact-copy__intro">
            Get in touch with us to plan a peaceful stay in the heart of Sariska.
          </p>
          <address className="contact-details">
            <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>
              <span className="contact-details__icon"><Phone size={18} /></span>
              <span><small>Call us</small>{BUSINESS.phone}</span>
            </a>
            <a href={`mailto:${BUSINESS.email}`}>
              <span className="contact-details__icon"><Mail size={18} /></span>
              <span><small>Email us</small>{BUSINESS.email}</span>
            </a>
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
              <span className="contact-details__icon"><MapPin size={18} /></span>
              <span><small>Find us</small>{BUSINESS.address}</span>
            </a>
          </address>
          <EnquiryLink message={ENQUIRY_MESSAGES.general}>
            WhatsApp us <ArrowUpRight size={16} aria-hidden="true" />
          </EnquiryLink>
        </div>
        <div className="contact-map">
          <iframe
            title="Map showing Sariska Forest Trails in Koondla, Rajasthan"
            src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={16} aria-hidden="true" />
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Rooms", href: "/#rooms" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Restaurant", href: "/#restaurant" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="Sariska Forest Trails home">
              <ResponsiveImage
                photo={resortLogo}
                alt={resortLogo.alt}
                width={700}
                height={700}
                sizes="130px"
              />
            </Link>
            <p>
              A peaceful retreat in the Aravalli Hills, where forest
              surroundings and warm hospitality make room for a timeless escape.
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h2>Stay</h2>
            <ul>
              <li><Link href="/cottage-room/">Cottage Room</Link></li>
              <li><Link href="/suite-room/">Suite Room</Link></li>
              <li><Link href="/family-room/">Family Room</Link></li>
              <li><Link href="/#pool">Swimming Pool</Link></li>
              <li><Link href="/#garden">Garden Lounge</Link></li>
            </ul>
          </div>
          <div className="footer-column footer-contact">
            <h2>Get in touch</h2>
            <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>{BUSINESS.phone}</a>
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            <p>{BUSINESS.address}</p>
            <EnquiryLink
              message={ENQUIRY_MESSAGES.general}
              className="footer-whatsapp"
            >
              Message us on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </EnquiryLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2027 Sariska Forest Trails. All Rights Reserved.</span>
          <Link href="/">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
