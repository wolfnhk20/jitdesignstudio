import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Expand, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ImageCurtain } from "@/components/motion/ImageCurtain";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import {
  ProjectLightbox,
  type LightboxProject,
} from "@/components/portfolio/ProjectLightbox";
import {
  CRAFT_DETAILS,
  PROJECTS,
  STUDIO_NOTES,
  type CaseStudy,
} from "@/data/projects";
import { STUDIO_INFO } from "@/data/studio";
import { IMG, unsplashSrcSet } from "@/lib/images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const hero = IMG.hero;
const nook = IMG.nook;

const PILLARS = [
  {
    no: "01",
    title: "End-to-End Turnkey",
    desc: "From spatial drawings and material selection to site supervision and final handover.",
  },
  {
    no: "02",
    title: "Bespoke Joinery & Light",
    desc: "Custom storage, sculpted wall paneling, Mandirs, and layered warm lighting tailored to your rooms.",
  },
  {
    no: "03",
    title: "Transparent Scope",
    desc: "Clear estimates and honest conversations before carpentry, stone, or electrical work begins.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/` }],
    meta: [
      { title: "Interior Designers in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "JIT Design Studio by Abhijeet & Anjali Raut designs homes, kitchens and commercial interiors in Pune. Read real case studies and get a preliminary estimate.",
      },
      {
        property: "og:title",
        content: "Interior Designers in Pune | JIT Design Studio",
      },
      {
        property: "og:description",
        content:
          "Homes and boutique commercial spaces crafted around real daily life in Pune.",
      },
      { property: "og:image", content: hero },
    ],
  }),
  component: Home,
});

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const blurOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.85]);

  const [activeCraftIdx, setActiveCraftIdx] = useState<number | null>(null);

  const craftLightboxProject: LightboxProject = {
    title: "The Details That Stay With You",
    place: "Pune",
    year: "2024 – 2025",
    tag: "Craft Details",
    images: CRAFT_DETAILS.map((item) => item.full),
  };

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[color:var(--midnight)]"
      >
        <motion.div style={{ y }} className="absolute inset-0">
          <img
            src={hero}
            srcSet={unsplashSrcSet(hero)}
            sizes="100vw"
            alt="Warm contemporary living room interior representing JIT Design Studio in Pune"
            className="h-full w-full object-cover"
            width={1920}
            height={1280}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
        <motion.div
          style={{ opacity: blurOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[color:var(--midnight)]/85 via-[color:var(--midnight)]/55 to-[color:var(--midnight)]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--midnight)]/80 via-transparent to-transparent" />
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-20 md:px-10 md:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85 }}
            className="eyebrow text-[color:var(--gold)]"
          >
            {STUDIO_INFO.name} · Pune · {STUDIO_INFO.foundersDisplay}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.45,
              duration: 1.05,
              ease: [0.16, 0.84, 0.24, 1],
            }}
            className="mt-6 max-w-5xl font-display text-[color:var(--champagne)] text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem] text-balance drop-shadow-[0_2px_24px_rgba(8,12,30,0.6)]"
          >
            A home that feels like{" "}
            <em className="not-italic shimmer-text">yours</em> from day one.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.95 }}
            className="mt-8 max-w-xl text-[color:var(--ivory)]/90 text-base md:text-lg leading-relaxed font-light drop-shadow-[0_1px_12px_rgba(8,12,30,0.5)]"
          >
            Residential and boutique commercial interiors in Pune—planned around
            how you actually live, cook, gather, and unwind every single day.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 bg-[color:var(--gold)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] transition-colors hover:bg-ivory"
            >
              Explore Our Stories{" "}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              to="/quote"
              className="inline-flex items-center gap-3 border border-[color:var(--gold)]/60 bg-[color:var(--midnight)]/35 backdrop-blur-sm px-7 py-3.5 text-xs uppercase tracking-[0.26em] text-ivory transition-colors hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]"
            >
              Get a 60-Sec Estimate
            </Link>
            <Link
              to="/contact"
              className="link-underline ml-1 text-xs uppercase tracking-[0.28em] text-ivory/85"
            >
              Talk to us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[color:var(--gold)]/70 text-[0.6rem] tracking-[0.5em] uppercase"
        >
          Scroll
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-[color:var(--gold)]/60"
          />
        </motion.div>
      </section>

      {/* ACT I — MANIFESTO + PROOF STRIP */}
      <section className="relative bg-ivory py-24 md:py-36">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-4 lg:col-start-1">
              <p className="eyebrow">Act I · Philosophy</p>
              <div className="gold-rule mt-6 w-16" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[color:var(--midnight)] text-balance">
                The difference between a decorated room and a{" "}
                <em className="not-italic text-[color:var(--gold-deep)]">
                  lived-in home.
                </em>
              </h2>
              <p className="mt-8 text-charcoal/85 text-lg leading-relaxed font-light max-w-xl">
                Anyone can pick a trend from a catalogue. We start with what
                happens in your space on an ordinary weekday—where keys land,
                how morning light moves through the kitchen, and what deserves a
                quiet place of honour.
              </p>
              <Link
                to="/studio"
                className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[color:var(--royal)] hover:text-[color:var(--gold-deep)] transition-colors link-underline"
              >
                Meet {STUDIO_INFO.foundersDisplay} <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[color:var(--gold)]/25 pt-14">
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.no}>
                <p className="font-display text-2xl text-[color:var(--gold-deep)]">
                  {pillar.no}
                </p>
                <h3 className="mt-3 font-display text-2xl text-[color:var(--midnight)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/80 font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ACT II — SELECTED CASE STUDIES (ASYMMETRIC) */}
      <section className="relative bg-[color:var(--midnight)] py-28 md:py-36 text-ivory overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none opacity-60" />
        <div className="absolute inset-0 ambient-glow opacity-50" />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16 md:mb-20">
            <Reveal>
              <p className="eyebrow text-[color:var(--gold)]">
                Act II · Case Studies
              </p>
              <h2 className="mt-5 font-display text-5xl md:text-6xl text-balance">
                Real spaces,{" "}
                <em className="not-italic shimmer-text">told in full.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <Link
                to="/portfolio"
                className="link-underline text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]"
              >
                All case studies →
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {PROJECTS.map((project, i) => (
              <StoryCard
                key={project.slug}
                project={project}
                featured={i === 0}
                index={i}
              />
            ))}
          </div>

          {/* Kinetic marquee */}
          <div className="relative mt-24 md:mt-32 overflow-hidden border-y border-[color:var(--gold)]/20 py-6">
            <div className="flex marquee-track w-max gap-14 whitespace-nowrap">
              {[
                ..."Homes · Kitchens · Living rooms · Mandirs · Salons · Pune interiors".split(
                  " · ",
                ),
                ..."Homes · Kitchens · Living rooms · Mandirs · Salons · Pune interiors".split(
                  " · ",
                ),
                ..."Homes · Kitchens · Living rooms · Mandirs · Salons · Pune interiors".split(
                  " · ",
                ),
              ].map((w, i) => (
                <span
                  key={i}
                  className="font-display italic text-2xl md:text-4xl text-ivory/35 flex items-center gap-14"
                >
                  {w}
                  <span className="text-[color:var(--gold)]">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACT III — REAL CRAFT DETAILS */}
      <section className="relative bg-ivory py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16">
            <Reveal>
              <p className="eyebrow">Act III · Executed Craft</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[color:var(--midnight)] text-balance max-w-2xl">
                The details that{" "}
                <em className="not-italic text-[color:var(--gold-deep)]">
                  stay with you.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-sm text-charcoal/75 font-light leading-relaxed">
                Unstaged glimpses of real joinery, lighting, and storage we
                built for Pune homes. Click any frame to inspect up close.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
            {CRAFT_DETAILS.map((detail, idx) => (
              <ImageCurtain key={detail.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveCraftIdx(idx)}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--midnight)]">
                    <img
                      src={detail.src}
                      alt={detail.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06] ${
                        detail.cropWatermark ? "object-top scale-[1.08]" : ""
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/80 via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full border border-[color:var(--gold)]/45 bg-[color:var(--midnight)]/70 text-[color:var(--gold)] opacity-80 transition-opacity group-hover:opacity-100">
                      <Expand size={13} />
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="eyebrow !text-[0.6rem] text-[color:var(--gold)]">
                        {detail.room}
                      </p>
                      <h3 className="mt-1 font-display text-xl text-ivory leading-tight">
                        {detail.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-charcoal/80 font-light leading-relaxed">
                    {detail.story}
                  </p>
                </button>
              </ImageCurtain>
            ))}
          </div>
        </div>
      </section>

      {/* ACT IV — STUDIO NOTES + GOOGLE REVIEWS */}
      <section className="relative bg-ivory pb-24 md:pb-36 overflow-hidden">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 border-t border-[color:var(--gold)]/20 pt-24 md:pt-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <Reveal>
              <p className="eyebrow">Act IV · Studio Notes</p>
              <h2 className="mt-5 font-display text-4xl md:text-5xl text-[color:var(--midnight)] text-balance max-w-2xl">
                Six rules we bring into{" "}
                <em className="not-italic text-[color:var(--gold-deep)]">
                  every room.
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-charcoal/70">
                <span className="font-display text-3xl text-[color:var(--gold-deep)]">
                  06
                </span>
                <span className="h-px w-8 bg-[color:var(--gold)]" />
                Principles from our notebook
              </div>
            </Reveal>
          </div>

          <Reveal>
            <figure className="relative bg-[color:var(--midnight)] text-ivory p-10 md:p-16 overflow-hidden">
              <div className="absolute inset-0 ambient-glow opacity-60" />
              <div className="absolute inset-0 grain pointer-events-none" />
              <span className="relative font-display text-[6rem] leading-none text-[color:var(--gold)]/75">
                &ldquo;
              </span>
              <blockquote className="relative -mt-8 font-display italic text-2xl md:text-4xl leading-[1.25] text-[color:var(--champagne)] text-balance max-w-3xl">
                A place for keys by the door. A light where you read. Room for
                two people to cook. Good homes begin with the small moments.
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold)]">
                <span className="h-px w-10 bg-[color:var(--gold)]/60" />
                Studio Notebook · {STUDIO_INFO.foundersDisplay} · Pune
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 px-2 md:px-12">
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 5500, stopOnInteraction: true })]}
              >
                <CarouselContent className="-ml-6">
                  {STUDIO_NOTES.map((item) => (
                    <CarouselItem
                      key={item.no}
                      className="pl-6 md:basis-1/2 lg:basis-1/3"
                    >
                      <article className="h-full bg-[color:var(--card)] ring-1 ring-[color:var(--gold)]/20 p-8 hover-rise transition-transform">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-2xl text-[color:var(--gold-deep)]">
                            {item.no}
                          </span>
                          <span className="h-px w-10 bg-[color:var(--gold)]/50" />
                        </div>
                        <p className="mt-5 font-display italic text-xl leading-snug text-[color:var(--royal)] text-pretty">
                          {item.note}
                        </p>
                        <div className="mt-6 pt-5 border-t border-[color:var(--gold)]/20">
                          <p className="font-display text-base text-[color:var(--midnight)]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-charcoal/60">
                            {item.area}
                          </p>
                        </div>
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="border-[color:var(--gold)]/40 text-[color:var(--midnight)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]" />
                <CarouselNext className="border-[color:var(--gold)]/40 text-[color:var(--midnight)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]" />
              </Carousel>
            </div>
          </Reveal>

          {/* Honest Google Reviews Bridge */}
          <Reveal delay={0.12}>
            <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-y border-[color:var(--gold)]/25 py-6">
              <div>
                <p className="eyebrow">Worked With Us in Pune?</p>
                <p className="mt-1 text-sm text-charcoal/80 font-light">
                  Read client experiences or share yours on our Google Maps
                  profile.
                </p>
              </div>
              <a
                href={STUDIO_INFO.mapsLinkUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-[color:var(--royal)]/40 px-6 py-3 text-xs uppercase tracking-[0.24em] text-[color:var(--royal)] hover:bg-[color:var(--royal)] hover:text-ivory transition-colors"
              >
                Google Maps &amp; Reviews <ExternalLink size={13} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACT V — CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--royal)] text-ivory">
        <div className="absolute inset-0 opacity-30">
          <img
            src={nook}
            srcSet={unsplashSrcSet(nook)}
            sizes="100vw"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--midnight)] via-[color:var(--midnight)]/85 to-[color:var(--royal)]/40" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 py-28 md:py-40">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">
              Act V · Begin Your Project
            </p>
            <h2 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl text-balance max-w-3xl">
              Tell us what your space{" "}
              <em className="not-italic text-[color:var(--gold)]">
                needs to become.
              </em>
            </h2>
            <p className="mt-8 max-w-xl text-ivory/75 text-lg leading-relaxed font-light">
              Planning a full home renovation, a commercial studio, or starting
              with a bare flat? Check a preliminary estimate in 60 seconds or
              sit down with us in Dhankawadi.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to="/quote"
                className="group inline-flex items-center gap-3 bg-[color:var(--gold)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors"
              >
                Get an Instant Estimate <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="link-underline text-xs uppercase tracking-[0.28em] text-ivory/85"
              >
                Schedule a Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectLightbox
        project={activeCraftIdx !== null ? craftLightboxProject : null}
        initialIndex={activeCraftIdx ?? 0}
        onClose={() => setActiveCraftIdx(null)}
      />
    </>
  );
}

function StoryCard({
  project,
  featured,
  index,
}: {
  project: CaseStudy;
  featured: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 1.05,
        delay: (index % 2) * 0.1,
        ease: [0.16, 0.84, 0.24, 1],
      }}
      className={featured ? "md:col-span-2" : ""}
    >
      <Link
        to="/portfolio/$slug"
        params={{ slug: project.slug }}
        className="group block"
      >
        <div
          className={`relative overflow-hidden bg-[color:var(--royal)] ${
            featured ? "aspect-[16/10] md:aspect-[21/10]" : "aspect-[4/5]"
          }`}
        >
          <img
            src={project.cover}
            alt={project.coverAlt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05] ${
              project.cropCoverWatermark ? "object-top scale-[1.06]" : ""
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/92 via-[color:var(--midnight)]/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 ring-0 group-hover:ring-1 ring-inset ring-[color:var(--gold)]/45 transition-all" />
          <div className="absolute left-6 right-6 bottom-6 md:left-9 md:right-9 md:bottom-9 flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-[color:var(--gold)]/95">
                {project.category} · {project.place} · {project.year}
              </p>
              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl md:text-4xl text-ivory leading-tight">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-ivory/75 font-light leading-relaxed line-clamp-2">
                {project.hook}
              </p>
            </div>
            <span className="hidden sm:inline-flex shrink-0 items-center gap-2 border border-[color:var(--gold)]/50 bg-[color:var(--midnight)]/55 backdrop-blur-sm px-4 py-2 text-[0.65rem] uppercase tracking-[0.26em] text-[color:var(--gold)] transition-colors group-hover:bg-[color:var(--gold)] group-hover:text-[color:var(--midnight)]">
              Read Story <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
