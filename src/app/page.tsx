import { ArrowRight, ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/responsive-image";
import Gallery from "@/components/gallery";
import SiteHeader from "@/components/site-header";
import WhatsAppButton from "@/components/whatsapp-button";
import {
  AboutSection,
  AmenitiesSection,
  ContactSection,
  ExperiencesSection,
  Footer,
  GardenSection,
  RestaurantSection,
  RoomsSection,
  SwimmingPoolSection,
  TestimonialsSection,
} from "@/components/site-sections";
import { getPhoto, resortPhotos } from "@/data/assets";
import { BUSINESS, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import { ENQUIRY_MESSAGES, getWhatsAppUrl } from "@/lib/whatsapp";

export default function HomePage() {
  const heroPhoto = getPhoto("hero");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS.name,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <ResponsiveImage
            photo={heroPhoto}
            alt={heroPhoto.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="hero__image"
          />
          <div className="hero__shade" />
          <div className="hero__content content-width">
            <p className="eyebrow eyebrow--light">Welcome to Sariska Forest Trails</p>
            <h1 id="hero-title">Nature&apos;s Lap.<br />Timeless Escape.</h1>
            <p className="hero__copy">
              Experience the beauty of the Aravalli Hills, peaceful forest
              surroundings, warm hospitality and unforgettable moments at
              Sariska Forest Trails.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#rooms">
                Explore Our Stay <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="button button--outline-light"
                href={getWhatsAppUrl(ENQUIRY_MESSAGES.booking)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Your Stay <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <AboutSection />
        <RoomsSection />
        <SwimmingPoolSection />
        <RestaurantSection />
        <GardenSection />
        <ExperiencesSection />
        <AmenitiesSection />
        <Gallery photos={resortPhotos} />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
