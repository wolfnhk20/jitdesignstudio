import { Link } from "@tanstack/react-router";
import { Instagram, Mail, Phone, MapPin, Clock } from "lucide-react";
import { OwlMark } from "@/components/layout/Logo";
import { STUDIO_INFO } from "@/data/studio";

const FOOTER_LINKS = [
  { to: "/studio", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative bg-[color:var(--midnight)] text-ivory">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[color:var(--gold)]/50 to-transparent" />

      <div className="mx-auto max-w-[1300px] px-6 md:px-10 py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand + description */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center">
                <OwlMark size={40} />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg tracking-wide">
                  {STUDIO_INFO.name}
                </span>
                <span className="eyebrow !text-[0.55rem] text-[color:var(--gold)]/80">
                  Pune · Interiors
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-ivory/65 font-light max-w-xs">
              Interior design in Pune for homes, kitchens and workspaces. We plan each room
              around the people who use it.
            </p>
            <div className="mt-5 flex items-center gap-4 text-ivory/70">
              <a
                href={STUDIO_INFO.phoneHref}
                aria-label="Call"
                className="hover:text-[color:var(--gold)] transition-colors"
              >
                <Phone size={16} />
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                aria-label="Email"
                className="hover:text-[color:var(--gold)] transition-colors"
              >
                <Mail size={16} />
              </a>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-[color:var(--gold)] transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <p className="eyebrow text-[color:var(--gold)]">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-[color:var(--gold)] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + address */}
          <div className="md:col-span-3">
            <p className="eyebrow text-[color:var(--gold)]">Get in touch</p>
            <ul className="mt-5 space-y-4 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 text-[color:var(--gold)] shrink-0" />
                <span className="leading-relaxed">
                  {STUDIO_INFO.address.lines[0]}
                  <br />
                  {STUDIO_INFO.address.lines[1]}
                  <br />
                  {STUDIO_INFO.address.lines[2]}
                </span>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-[color:var(--gold)] transition-colors"
                >
                  <Phone size={15} className="text-[color:var(--gold)]" />{" "}
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="flex items-center gap-3 hover:text-[color:var(--gold)] transition-colors"
                >
                  <Mail size={15} className="text-[color:var(--gold)]" /> {STUDIO_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="mt-0.5 text-[color:var(--gold)] shrink-0" />
                <span className="leading-relaxed">
                  {STUDIO_INFO.hours.weekdays}
                  <br />
                  {STUDIO_INFO.hours.sunday}
                </span>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="md:col-span-3">
            <p className="eyebrow text-[color:var(--gold)]">Find the studio</p>
            <div className="relative mt-5 aspect-[4/3] overflow-hidden ring-1 ring-[color:var(--gold)]/25 hover:ring-[color:var(--gold)]/60 transition">
              <iframe
                title={`${STUDIO_INFO.name} location`}
                src={STUDIO_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.4] contrast-110 pointer-events-none"
              />
              <a
                href={STUDIO_INFO.mapsLinkUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${STUDIO_INFO.name} on Google Maps`}
                className="absolute inset-0 z-10"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[color:var(--gold)]/15 pt-6 text-[0.7rem] text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name} · All rights reserved.</p>
          <p className="font-display italic text-[color:var(--gold)]/70">
            Designing for the way you live.
          </p>
        </div>
      </div>
    </footer>
  );
}
