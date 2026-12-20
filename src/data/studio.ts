/**
 * Single source of truth for JIT Design Studio contact, location & SEO metadata.
 */

export const STUDIO_INFO = {
  name: "JIT Design Studio",
  founders: ["Abhijeet Raut", "Anjali Raut"],
  foundersDisplay: "Abhijeet & Anjali Raut",
  domain: "https://jitdesignstudio.in",
  email: "contact@jitdesignstudio.in",
  phoneDisplay: "+91 96573 39991",
  phoneHref: "tel:+919657339991",
  whatsappNumber: "919657339991",
  instagramHandle: "@jit_design_studio",
  instagramUrl: "https://www.instagram.com/jit_design_studio/",
  priceRange: "₹₹–₹₹₹",
  address: {
    street: "Pune – Satara Rd, Konark Vihar, Sambhajinagar, Dhankawadi",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411043",
    country: "IN",
    lines: [
      "Pune – Satara Rd, Konark Vihar,",
      "Sambhajinagar, Dhankawadi,",
      "Pune, Maharashtra 411043",
    ],
    singleLine:
      "Pune – Satara Rd, Konark Vihar, Sambhajinagar, Dhankawadi, Pune, Maharashtra 411043",
  },
  geo: {
    latitude: 18.4666,
    longitude: 73.8567,
  },
  hours: {
    weekdays: "Mon – Sat · 10:30 am – 7:30 pm",
    sunday: "Sun · By appointment",
    opens: "10:30",
    closes: "19:30",
  },
  serviceAreas: [
    "Dhankawadi",
    "Bibwewadi",
    "Katraj",
    "Sahakarnagar",
    "Kothrud",
    "Kondhwa",
    "NIBM",
    "Koregaon Park",
    "Kalyani Nagar",
    "Baner",
    "Balewadi",
    "Aundh",
    "Wakad",
    "Viman Nagar",
    "Kharadi",
    "Hadapsar",
    "PCMC",
  ],
  servicesOffered: [
    "Full Home Interiors",
    "Modular Kitchens & Wardrobes",
    "Bedrooms & Private Rooms",
    "Bath & Wet Areas",
    "Commercial, Salon & Boutique Studios",
  ],
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Konark+Vihar+Sambhajinagar+Dhankawadi+Pune+411043&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps?q=Konark+Vihar+Sambhajinagar+Dhankawadi+Pune+411043",
} as const;
