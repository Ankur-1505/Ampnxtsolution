/**
 * AmpNxt Solutions — Central Site Configuration
 *
 * Phone number note (from PROJECT_CONTEXT.md):
 * - 9867238419: Business contact
 * - 7666212704: Historical/public CTA
 * - 7304070930: Website enquiry / WhatsApp backend
 * Confirm final public CTA vs WhatsApp backend number before live deployment.
 */
export const SITE_CONFIG = {
  brandName: "AmpNxt Solutions",
  tagline: "Your Next Audio Upgrade Starts Here",
  corePromise: "Premium audio. Precisely engineered for your space.",
  description:
    "AmpNxt Solutions in Ghatkopar East, Mumbai delivers premium audio equipment, tested pre-owned amplifiers & AV receivers (Marantz, Denon, Yamaha, NAD), custom Dolby Atmos home theatre setups, and technical support with Pan-India boxed delivery.",
  url: "https://ampnxtsolutions.theoctagon.in",
  email: "ankurvish988@gmail.com",
  callNumberDisplay: "098672 38419",
  callNumberHref: "+919867238419",
  whatsappNumber: "919867238419", // Switch to 917304070930 if routing enquiries to backend WhatsApp
  address: {
    line1: "Shop No. 20, Ambe Dham, Patel Chowk",
    line2: "Opp. Jai Saibaba Nagar, Pant Nagar",
    city: "Ghatkopar East, Mumbai",
    state: "Maharashtra",
    postalCode: "400077",
    country: "India",
    plusCode: "3WM5+PX Mumbai, Maharashtra",
    full: "Shop No. 20, Ambe Dham, Patel Chowk, Opp. Jai Saibaba Nagar, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
  },
  hours: {
    weekdays: "Mon – Sat: 11:00 AM – 9:30 PM",
    sunday: "Sun: 10:00 AM – 4:30 PM",
    summary: "Open 7 Days • Mon–Sat 11 AM–9:30 PM, Sun 10 AM–4:30 PM",
  },
  rating: {
    score: "4.9",
    count: "11+",
    googleProfileUrl: "https://share.google/U70HMT9ZSFFCZmG8G",
    googleMapsUrl:
      "https://maps.google.com/maps?q=Ambe+Dham+Patel+Chowk+Saibaba+Nagar+Pant+Nagar+Ghatkopar+East+Mumbai+400077",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Ambe+Dham+Patel+Chowk+Saibaba+Nagar+Pant+Nagar+Ghatkopar+East+Mumbai+400077&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  social: {
    instagram: "https://www.instagram.com/sigma_vision_electronics/",
    facebook: "https://www.facebook.com/profile.php?id=61586450412563",
  },
  brands: [
    "MARANTZ",
    "DENON",
    "YAMAHA",
    "NAD",
    "ONKYO",
    "SONY",
    "HARMAN KARDON",
    "BOSE",
    "JBL",
    "KEF",
  ],
  servicePillars: [
    "Premium Equipment",
    "Tested Pre-Owned",
    "Custom Home Theatre",
    "Repair & Technical Support",
  ] as const,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ElectronicsStore",
  name: SITE_CONFIG.brandName,
  slogan: SITE_CONFIG.tagline,
  description: SITE_CONFIG.description,
  telephone: SITE_CONFIG.callNumberHref,
  email: SITE_CONFIG.email,
  url: SITE_CONFIG.url,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: [
    "Mumbai",
    "Ghatkopar East",
    "Powai",
    "Chembur",
    "Vikhroli",
    "Mulund",
    "Thane",
    "India",
  ],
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
      opens: "11:00",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "10:00",
      closes: "16:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "11",
  },
};
