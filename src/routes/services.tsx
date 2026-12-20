import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { ImageCurtain } from "@/components/motion/ImageCurtain";
import {
  ArrowUpRight,
  Compass,
  Hammer,
  Sparkles,
  Home as HomeIcon,
  Store,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { IMG, unsplashSrcSet } from "@/lib/images";
import type { ProjectType } from "@/lib/estimate";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/seo";

const SERVICES: Array<{
  no: string;
  title: string;
  img: string;
  tagline: string;
  summary: string;
  bullets: string[];
  icon: typeof HomeIcon;
  quoteType: ProjectType;
  caseStudySlug?: string;
}> = [
  {
    no: "01",
    title: "Full Home Interiors",
    img: IMG.servDining,
    tagline: "For the whole home",
    summary:
      "From the first floor plan to final site handover, we plan rooms that flow together and make sense for your day-to-day life.",
    bullets: [
      "Layouts & concepts",
      "Custom cabinetry",
      "Lighting plans",
      "Project coordination",
    ],
    icon: HomeIcon,
    quoteType: "full-home",
    caseStudySlug: "maratha-heritage-residence",
  },
  {
    no: "02",
    title: "Kitchens & Wardrobes",
    img: IMG.image24,
    tagline: "Storage that earns its space",
    summary:
      "We plan kitchens around Indian cooking routines and wardrobes around what you actually own—down to lighting, hardware, and daily reach.",
    bullets: [
      "Kitchen layouts",
      "Walk-ins & wardrobes",
      "Cabinet hardware",
      "Illuminated spice ledges",
    ],
    icon: Hammer,
    quoteType: "kitchen",
    caseStudySlug: "sage-teal-apartment",
  },
  {
    no: "03",
    title: "Bedrooms & Private Rooms",
    img: IMG.image19,
    tagline: "Space to unwind",
    summary:
      "A bedroom should feel restful and handle practical storage without clutter. We plan furniture, lighting, and finishes together.",
    bullets: [
      "Main & guest bedrooms",
      "Children's rooms",
      "Feature headboard walls",
      "Layered warm lighting",
    ],
    icon: Sparkles,
    quoteType: "single-room",
    caseStudySlug: "sage-teal-apartment",
  },
  {
    no: "04",
    title: "Bath & Wet Areas",
    img: IMG.servBath,
    tagline: "Built for daily use",
    summary:
      "We work through layout, lighting, fittings, and finishes so the bathroom feels effortless to use and easy to maintain.",
    bullets: [
      "Material sourcing",
      "Fixture design",
      "Waterproofing oversight",
      "Custom vanities",
    ],
    icon: Compass,
    quoteType: "bath",
  },
  {
    no: "05",
    title: "Commercial & Salon Studios",
    img: IMG.image26,
    tagline: "Spaces built for brands",
    summary:
      "Salons, bridal suites, clinics, and boutique studios designed to impress clients on arrival while keeping daily staff workflows smooth.",
    bullets: [
      "Client arrival zoning",
      "Custom styling stations",
      "Feature brand walls",
      "Display & task lighting",
    ],
    icon: Store,
    quoteType: "workspace",
    caseStudySlug: "rv-salon-studio",
  },
];

const PROCESS = [
  [
    "Conversation",
    "Tell us about the space, the people using it and the problems you want to solve.",
  ],
  [
    "Brief & Site",
    "We visit, measure and agree on what the project needs to include.",
  ],
  [
    "Concept",
    "You review layouts, references and material ideas before details are fixed.",
  ],
  [
    "Drawing",
    "We prepare the working drawings needed to build and install the design.",
  ],
  [
    "Make",
    "The design takes shape on site, with decisions and progress shared along the way.",
  ],
  [
    "Move-in",
    "We check the finished space together and help you settle in.",
  ],
] as const;

const MARQUEE = [
  "Full homes",
  "Crafted in Pune",
  "Kitchens",
  "Turnkey",
  "Wardrobes",
  "Salons & studios",
  "Bedrooms",
  "Everyday living",
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);
const serviceSchema = buildServiceSchema(SERVICES);

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/services` }],
    meta: [
      { title: "Home & Commercial Interior Design Services in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "Explore full home interiors, modular kitchens, wardrobes, bedrooms, bathrooms, and commercial salon studios by JIT Design Studio in Pune.",
      },
      {
        property: "og:title",
        content: "Interior Design Services in Pune | JIT Design Studio",
      },
      {
        property: "og:description",
        content:
          "From full homes and kitchens to boutique salons, see how we plan and deliver your space.",
      },
      { property: "og:image", content: IMG.detail2 },
    ],
  }),
  component: Services,
});

function Services() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceSchema }}
      />

      {/* HERO (Unsplash preserved) */}
      <section
        ref={heroRef}
        className="relative min-h-[92svh] flex items-end pt-36 pb-20 md:pt-44 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img
            src={IMG.detail2}
            srcSet={unsplashSrcSet(IMG.detail2)}
            sizes="100vw"
            alt=""
            className="h-full w-full object-cover opacity-35"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--midnight)]/70 via-[color:var(--midnight)]/80 to-[color:var(--midnight)]" />
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="relative mx-auto max-w-[1400px] w-full px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">Our Services</p>
            <h1 className="mt-7 font-display text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[6rem] leading-[0.98] text-balance">
              <span className="block text-[color:var(--champagne)]">
                From one room{" "}
              </span>
              <span className="block text-[color:var(--champagne)]">
                to the whole space,{" "}
              </span>
              <span className="block">let&apos;s make it </span>
              <span className="block shimmer-text italic">work for you.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2} className="lg:col-span-4">
            <div className="gold-rule w-16 mb-6" />
            <p className="text-ivory/80 text-base md:text-lg font-light leading-relaxed">
              Need a kitchen with smarter storage, a full home interior, or a
              boutique commercial studio? We start with what isn&apos;t working
              and design from there.
            </p>
            <div className="mt-8 flex items-center gap-6 text-[0.62rem] uppercase tracking-[0.32em] text-ivory/60">
              <span>
                <span className="text-[color:var(--gold)] font-display text-base">
                  05
                </span>{" "}
                Services
              </span>
              <span className="h-3 w-px bg-ivory/20" />
              <span>
                <span className="text-[color:var(--gold)] font-display text-base">
                  06
                </span>{" "}
                Steps
              </span>
            </div>
          </Reveal>
        </div>

        {/* Marquee ribbon */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-[color:var(--gold)]/20 bg-[color:var(--midnight)]/60 backdrop-blur-sm py-4">
          <div className="flex marquee-track w-max gap-12 whitespace-nowrap">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((w, i) => (
              <span
                key={i}
                className="font-display italic text-2xl md:text-3xl text-ivory/40 flex items-center gap-12"
              >
                {w}
                <span className="text-[color:var(--gold)]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CHAPTERS */}
      <section className="relative bg-ivory">
        {SERVICES.map((s, i) => (
          <ServiceChapter key={s.no} s={s} flipped={i % 2 === 1} />
        ))}
      </section>

      {/* PROCESS */}
      <section className="relative bg-[color:var(--midnight)] text-ivory py-28 md:py-40 overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-50" />
        <div className="absolute inset-0 grain pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">
              How a Project Unfolds
            </p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl lg:text-7xl max-w-3xl text-balance text-[color:var(--champagne)]">
              A clear path from idea to{" "}
              <em className="not-italic shimmer-text">finished space.</em>
            </h2>
          </Reveal>

          <div className="relative mt-20 md:mt-28">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: [0.16, 0.84, 0.24, 1] }}
              style={{ originY: 0 }}
              className="absolute left-[34px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[color:var(--gold)]/55 to-transparent"
            />
            <div className="space-y-14 md:space-y-24">
              {PROCESS.map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <div
                    className={`relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
                  >
                    <div
                      className={`pl-20 md:pl-0 ${i % 2 === 1 ? "md:text-left md:pl-16" : "md:text-right md:pr-16"}`}
                    >
                      <p className="font-display text-[color:var(--gold)]/70 text-sm tracking-[0.3em]">
                        ACT {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-3xl md:text-5xl text-ivory">
                        {t}
                      </h3>
                      <p className="mt-4 text-ivory/65 font-light leading-relaxed max-w-md md:inline-block">
                        {d}
                      </p>
                    </div>
                    <span className="absolute left-0 md:left-1/2 top-2 md:top-1/2 -translate-y-1/2 md:-translate-x-1/2 grid place-items-center h-[68px] w-[68px] rounded-full bg-[color:var(--midnight)] border border-[color:var(--gold)]/55 font-display text-[color:var(--gold)] text-lg z-10">
                      <span className="absolute inset-0 rounded-full pulse-ring border border-[color:var(--gold)]/40" />
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="hidden md:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT TIERS */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal>
            <p className="eyebrow">Engagement</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[color:var(--midnight)] max-w-2xl text-balance">
              Ways to work with us.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Consultation",
                price: "By scope",
                note: "Discuss before booking",
                lines: [
                  "Studio or site visit",
                  "Concept direction",
                  "Next steps",
                ],
                quoteType: "consultation" as ProjectType,
              },
              {
                name: "Single Room",
                price: "By room",
                note: "Quoted after brief",
                lines: [
                  "Room layout",
                  "Custom cabinetry",
                  "Materials & finishes",
                ],
                quoteType: "single-room" as ProjectType,
                featured: true,
              },
              {
                name: "Full Home",
                price: "By home",
                note: "Quoted after brief",
                lines: [
                  "Whole-home plan",
                  "Material selection",
                  "Site coordination",
                ],
                quoteType: "full-home" as ProjectType,
              },
            ].map((t) => (
              <Reveal key={t.name}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.7, ease: [0.16, 0.84, 0.24, 1] }}
                  className={`relative flex flex-col justify-between h-full p-8 md:p-6 xl:p-10 border ${t.featured ? "bg-[color:var(--midnight)] text-ivory border-[color:var(--gold)]/50 gold-glow" : "bg-white border-[color:var(--midnight)]/10"}`}
                >
                  <div>
                    {t.featured && (
                      <span className="absolute -top-3 left-8 bg-[color:var(--gold)] text-[color:var(--midnight)] text-[0.6rem] tracking-[0.3em] uppercase px-3 py-1">
                        Popular starting point
                      </span>
                    )}
                    <p
                      className={`eyebrow ${t.featured ? "text-[color:var(--gold)]" : ""}`}
                    >
                      {t.name}
                    </p>
                    <div className="mt-6 flex flex-wrap items-baseline gap-3">
                      <span
                        className={`font-display text-4xl md:text-2xl lg:text-3xl xl:text-5xl break-words ${t.featured ? "text-[color:var(--champagne)]" : "text-[color:var(--midnight)]"}`}
                      >
                        {t.price}
                      </span>
                      <span
                        className={`text-xs uppercase tracking-[0.2em] ${t.featured ? "text-ivory/55" : "text-charcoal/60"}`}
                      >
                        {t.note}
                      </span>
                    </div>
                    <div className="gold-rule mt-6 w-12" />
                    <ul className="mt-6 space-y-3">
                      {t.lines.map((l) => (
                        <li
                          key={l}
                          className={`flex items-start gap-3 text-sm font-light ${t.featured ? "text-ivory/80" : "text-charcoal/85"}`}
                        >
                          <span className="mt-2 h-px w-4 bg-[color:var(--gold)] shrink-0" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/quote"
                    search={{ type: t.quoteType }}
                    className={`mt-10 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.24em] transition-colors ${
                      t.featured
                        ? "bg-[color:var(--gold)] text-[color:var(--midnight)] hover:bg-ivory"
                        : "border border-[color:var(--midnight)]/25 text-[color:var(--midnight)] hover:bg-[color:var(--midnight)] hover:text-ivory"
                    }`}
                  >
                    Estimate This Scope <ArrowUpRight size={14} />
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[color:var(--royal)] text-ivory py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none opacity-50" />
        <div className="absolute inset-0 ambient-glow opacity-40" />
        <div className="relative mx-auto max-w-[1100px] px-6 md:px-10 text-center">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">Begin</p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl text-balance text-[color:var(--champagne)]">
              Tell us about the space{" "}
              <em className="not-italic shimmer-text">you have in mind</em>.
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-3 bg-[color:var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors hover-rise"
              >
                Get an Instant Estimate <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-[color:var(--gold)]/50 px-8 py-4 text-xs uppercase tracking-[0.28em] text-ivory hover:border-[color:var(--gold)] hover:text-[color:var(--gold)] transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ServiceChapter({
  s,
  flipped,
}: {
  s: (typeof SERVICES)[number];
  flipped: boolean;
}) {
  const [hover, setHover] = useState(false);
  const Icon = s.icon;

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative border-b border-[color:var(--midnight)]/10 py-20 md:py-32 overflow-hidden"
    >
      <motion.span
        aria-hidden
        animate={{ y: hover ? -10 : 0, opacity: hover ? 0.12 : 0.05 }}
        transition={{ duration: 1.2, ease: [0.16, 0.84, 0.24, 1] }}
        className={`pointer-events-none absolute font-display text-[18rem] md:text-[28rem] leading-none text-[color:var(--midnight)] -top-10 ${flipped ? "right-[-2rem]" : "left-[-2rem]"} select-none`}
      >
        {s.no}
      </motion.span>

      <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <ImageCurtain className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <Link
            to={s.caseStudySlug ? "/portfolio/$slug" : "/portfolio"}
            params={s.caseStudySlug ? { slug: s.caseStudySlug } : undefined}
            className="group block relative overflow-hidden aspect-[5/4] bg-[color:var(--royal)]"
          >
            <motion.img
              src={s.img}
              srcSet={unsplashSrcSet(s.img)}
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt={s.title}
              loading="lazy"
              decoding="async"
              animate={{ scale: hover ? 1.06 : 1 }}
              transition={{ duration: 1.4, ease: [0.16, 0.84, 0.24, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/60 via-transparent to-transparent" />
            <div className="absolute top-5 left-5 text-[0.6rem] uppercase tracking-[0.32em] text-[color:var(--gold)] flex items-center gap-3">
              <span className="h-px w-10 bg-[color:var(--gold)]" />
              Chapter {s.no}
            </div>
            <div className="absolute bottom-5 right-5 grid place-items-center h-12 w-12 rounded-full bg-[color:var(--gold)] text-[color:var(--midnight)]">
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
          </Link>
        </ImageCurtain>

        <Reveal
          delay={0.15}
          className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
        >
          <div className="flex items-center gap-3 text-[color:var(--gold-deep)]">
            <Icon size={18} />
            <span className="eyebrow !text-[color:var(--gold-deep)]">
              {s.tagline}
            </span>
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-[color:var(--midnight)] text-balance leading-[1.05]">
            {s.title}
          </h2>
          <div className="gold-rule mt-6 w-16" />
          <p className="mt-6 text-charcoal/85 text-base md:text-lg font-light leading-relaxed">
            {s.summary}
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
            {s.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-sm text-charcoal/85 font-light"
              >
                <span className="mt-[0.55rem] inline-block h-px w-4 bg-[color:var(--gold)] shrink-0" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              to="/quote"
              search={{ type: s.quoteType }}
              className="inline-flex items-center gap-2 bg-[color:var(--midnight)] px-5 py-3 text-xs uppercase tracking-[0.24em] text-ivory hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
            >
              Get an Estimate <ArrowUpRight size={14} />
            </Link>
            {s.caseStudySlug && (
              <Link
                to="/portfolio/$slug"
                params={{ slug: s.caseStudySlug }}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[color:var(--royal)] hover:text-[color:var(--gold-deep)] link-underline"
              >
                See Case Study
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
