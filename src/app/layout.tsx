import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lato, Playfair_Display } from "next/font/google";
import { getPhoto } from "@/data/assets";
import { BUSINESS, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const heroPhoto = getPhoto("hero");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sariska Forest Trails | Nature's Lap. Timeless Escape.",
    template: "%s | Sariska Forest Trails",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Sariska Forest Trails | Nature's Lap. Timeless Escape.",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Sariska Forest Trails",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}${heroPhoto.src}`,
        width: 2000,
        alt: heroPhoto.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sariska Forest Trails | Nature's Lap. Timeless Escape.",
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}${heroPhoto.src}`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: BUSINESS.name,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}${heroPhoto.src}`,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: "Tahla",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      id="top"
      lang="en"
      className={`${playfair.variable} ${lato.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
