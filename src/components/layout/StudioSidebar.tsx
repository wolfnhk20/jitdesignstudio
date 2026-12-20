import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

export function StudioSidebar() {
  return (
    <>
      <div className="bg-[color:var(--midnight)] text-ivory p-8 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-60" />
        <div className="relative">
          <p className="eyebrow text-[color:var(--gold)]">The Studio</p>
          <h3 className="mt-4 font-display text-3xl">Visit us in Dhankawadi</h3>
          <div className="gold-rule mt-5 w-12" />
          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex items-start gap-4">
              <MapPin
                size={16}
                className="text-[color:var(--gold)] mt-1 shrink-0"
              />
              <span className="text-ivory/85 leading-relaxed">
                {STUDIO_INFO.address.singleLine}
              </span>
            </li>
            <li>
              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-center gap-4 text-ivory/85 hover:text-[color:var(--gold)] transition-colors"
              >
                <Phone size={16} className="text-[color:var(--gold)]" />{" "}
                {STUDIO_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="flex items-center gap-4 text-ivory/85 hover:text-[color:var(--gold)] transition-colors"
              >
                <Mail size={16} className="text-[color:var(--gold)]" />{" "}
                {STUDIO_INFO.email}
              </a>
            </li>
            <li>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-ivory/85 hover:text-[color:var(--gold)] transition-colors"
              >
                <Instagram size={16} className="text-[color:var(--gold)]" />{" "}
                {STUDIO_INFO.instagramHandle}
              </a>
            </li>
          </ul>

          <div className="gold-rule mt-10 opacity-40" />
          <p className="mt-8 eyebrow text-[color:var(--gold)]/85">
            Studio Hours
          </p>
          <p className="mt-3 text-ivory/80 text-sm leading-relaxed font-light">
            {STUDIO_INFO.hours.weekdays}
            <br />
            {STUDIO_INFO.hours.sunday}
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="relative aspect-[4/3] mt-8 overflow-hidden ring-1 ring-[color:var(--gold)]/30">
        <iframe
          title={`Map to ${STUDIO_INFO.name}`}
          src={STUDIO_INFO.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale-[0.3] contrast-110"
        />
        <div className="pointer-events-none absolute inset-0 mix-blend-multiply bg-[color:var(--royal)]/10" />
      </div>
    </>
  );
}
