import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: "New President Optical House | Glasses in 10 Minutes — Basavanagudi, Bengaluru",
  description:
    "Express optician in Basavanagudi, near National College. Prescription glasses ready in about 10 minutes. ADIDAS, CR7, Ralph Lauren, Emporio Armani and more. Eye testing, lens fitting, sunglasses.",
  keywords: [
    "optician Basavanagudi",
    "glasses in 10 minutes Bengaluru",
    "eye testing Basavanagudi",
    "Ralph Lauren frames Bengaluru",
    "Emporio Armani eyewear Basavanagudi",
    "ADIDAS sunglasses Bengaluru",
    "CR7 eyewear",
    "New President Optical",
  ],
  openGraph: {
    title: "New President Optical House | Glasses ready in 10 minutes",
    description:
      "Big branded inventory. Fast, accurate eye testing. Trusted in Basavanagudi for 20+ years.",
    url: clinic.url,
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: clinic.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Optician",
  name: clinic.name,
  url: clinic.url,
  image: `${clinic.url}/images/storefront.png`,
  telephone: clinic.phones.mobile,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: clinic.phones.mobile,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "kn", "hi"],
    },
    {
      "@type": "ContactPoint",
      telephone: clinic.phones.mobile2,
      contactType: "customer service",
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      telephone: clinic.phones.landline,
      contactType: "customer service",
      areaServed: "IN",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: clinic.address.city,
    addressRegion: clinic.address.state,
    postalCode: clinic.address.zip,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.lat,
    longitude: clinic.geo.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating.score,
    reviewCount: clinic.rating.count,
  },
  paymentAccepted: clinic.payments.join(", "),
  areaServed: "Bengaluru",
  brand: clinic.brands.map((b) => ({ "@type": "Brand", name: b })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body
        className={`${display.variable} ${body.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
