/**
 * Single source of truth for JIT Design Studio contact & location metadata.
 */

export const STUDIO_INFO = {
  name: "JIT Design Studio",
  domain: "https://jitdesignstudio.in",
  email: "contact@jitdesignstudio.in",
  phoneDisplay: "+91 96573 39991",
  phoneHref: "tel:+919657339991",
  whatsappNumber: "919657339991",
  instagramHandle: "@jit_design_studio",
  instagramUrl: "https://www.instagram.com/jit_design_studio/",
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
  hours: {
    weekdays: "Mon – Sat · 10:30 am – 7:30 pm",
    sunday: "Sun · By appointment",
  },
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Konark+Vihar+Sambhajinagar+Dhankawadi+Pune+411043&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps?q=Konark+Vihar+Sambhajinagar+Dhankawadi+Pune+411043",
} as const;
