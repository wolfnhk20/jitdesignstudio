import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { STUDIO_INFO } from "@/data/studio";

const localBusinessSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${STUDIO_INFO.domain}/#studio`,
  name: STUDIO_INFO.name,
  url: `${STUDIO_INFO.domain}/`,
  telephone: STUDIO_INFO.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: STUDIO_INFO.address.street,
    addressLocality: STUDIO_INFO.address.city,
    addressRegion: STUDIO_INFO.address.region,
    postalCode: STUDIO_INFO.address.postalCode,
    addressCountry: STUDIO_INFO.address.country,
  },
  areaServed: { "@type": "City", name: "Pune" },
  sameAs: [STUDIO_INFO.instagramUrl],
});

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[color:var(--midnight)] px-6 text-ivory">
      <div className="absolute inset-0 ambient-glow opacity-55" />
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="relative max-w-lg text-center">
        <p className="eyebrow text-[color:var(--gold)]">Error 404</p>
        <h1 className="mt-4 font-display text-6xl md:text-8xl text-[color:var(--champagne)]">
          Page not found
        </h1>
        <div className="gold-rule mx-auto mt-8 w-20" />
        <p className="mt-8 text-sm md:text-base font-light leading-relaxed text-ivory/75">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[color:var(--gold)] px-8 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] transition-colors hover:bg-ivory"
          >
            Go home
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center border border-[color:var(--gold)]/45 px-8 py-3.5 text-xs uppercase tracking-[0.28em] text-ivory transition-colors hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
          >
            View portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[color:var(--midnight)] px-6 text-ivory">
      <div className="absolute inset-0 ambient-glow opacity-55" />
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="relative max-w-lg text-center">
        <p className="eyebrow text-[color:var(--gold)]">{STUDIO_INFO.name}</p>
        <h1 className="mt-4 font-display text-4xl md:text-6xl text-[color:var(--champagne)]">
          This page didn&apos;t load
        </h1>
        <div className="gold-rule mx-auto mt-8 w-20" />
        <p className="mt-8 text-sm md:text-base font-light leading-relaxed text-ivory/75">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-[color:var(--gold)] px-8 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] transition-colors hover:bg-ivory"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-[color:var(--gold)]/45 px-8 py-3.5 text-xs uppercase tracking-[0.28em] text-ivory transition-colors hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Interior Designers in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "JIT Design Studio plans homes, kitchens and commercial interiors in Pune around the people who use them.",
      },
      { name: "author", content: STUDIO_INFO.name },
      { property: "og:title", content: "Interior Designers in Pune | JIT Design Studio" },
      {
        property: "og:description",
        content: "Explore homes and interiors designed by JIT Design Studio in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Montserrat:wght@300;400;500;600&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: localBusinessSchema }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-QVE9K1KKBQ"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-QVE9K1KKBQ');`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
