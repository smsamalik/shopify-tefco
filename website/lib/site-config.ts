// Central, editable configuration for details that are not yet finalized.
// Everything here is sourced from environment variables so operations staff
// can update contact details without touching code — see .env.example.

export const siteConfig = {
  name: "Pentacore Logistics",
  nameAr: "بنتاكور للخدمات اللوجستية",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pentacores.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@pentacores.com",

  // Left blank until supplied by Pentacore — components must render an
  // editable placeholder state rather than inventing a value.
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  crNumber: process.env.NEXT_PUBLIC_CR_NUMBER || "",
  vatNumber: process.env.NEXT_PUBLIC_VAT_NUMBER || "",
  transportLicense: process.env.NEXT_PUBLIC_TRANSPORT_LICENSE || "",

  address: {
    en: {
      line1: "3rd Floor, Lasani Building",
      line2: "Street 78, Al Olaya",
      city: "Riyadh 12214",
      country: "Saudi Arabia",
    },
    ar: {
      line1: "الطابق الثالث، مبنى لاساني",
      line2: "شارع 78، العليا",
      city: "الرياض 12214",
      country: "المملكة العربية السعودية",
    },
    // Approximate coordinates for Al Olaya, Riyadh — refine once the exact
    // building location is confirmed.
    lat: 24.6939,
    lng: 46.6853,
  },
} as const;
