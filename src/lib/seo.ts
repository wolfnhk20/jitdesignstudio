import { STUDIO_INFO } from "@/data/studio";
import type { CaseStudy } from "@/data/projects";

export function buildLocalBusinessSchema(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "ProfessionalService"],
    additionalType: "https://schema.org/InteriorDesigner",
    "@id": `${STUDIO_INFO.domain}/#studio`,
    name: STUDIO_INFO.name,
    url: `${STUDIO_INFO.domain}/`,
    telephone: STUDIO_INFO.phoneDisplay,
    email: STUDIO_INFO.email,
    priceRange: STUDIO_INFO.priceRange,
    founder: STUDIO_INFO.founders.map((name) => ({
      "@type": "Person",
      name,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: STUDIO_INFO.address.street,
      addressLocality: STUDIO_INFO.address.city,
      addressRegion: STUDIO_INFO.address.region,
      postalCode: STUDIO_INFO.address.postalCode,
      addressCountry: STUDIO_INFO.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STUDIO_INFO.geo.latitude,
      longitude: STUDIO_INFO.geo.longitude,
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
        opens: STUDIO_INFO.hours.opens,
        closes: STUDIO_INFO.hours.closes,
      },
    ],
    areaServed: STUDIO_INFO.serviceAreas.map((name) => ({
      "@type": "Place",
      name: `${name}, Pune`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior Design Services in Pune",
      itemListElement: STUDIO_INFO.servicesOffered.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
    hasMap: STUDIO_INFO.mapsLinkUrl,
    sameAs: [STUDIO_INFO.instagramUrl],
  });
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${STUDIO_INFO.domain}${item.path}`,
    })),
  });
}

export function buildFaqSchema(faqs: { q: string; a: string }[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  });
}

export function buildServiceSchema(
  services: { title: string; summary: string }[],
): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@id": `${STUDIO_INFO.domain}/#studio`,
    },
    areaServed: {
      "@type": "City",
      name: "Pune",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior Design Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
        },
      })),
    },
  });
}

export function buildProjectSchema(project: CaseStudy): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${STUDIO_INFO.domain}/portfolio/${project.slug}`,
    dateCreated: project.year,
    locationCreated: {
      "@type": "Place",
      name: `${project.place}, Maharashtra, India`,
    },
    creator: {
      "@id": `${STUDIO_INFO.domain}/#studio`,
    },
    genre: project.category,
  });
}
