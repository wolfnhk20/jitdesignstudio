import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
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

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://jitdesignstudio.in/" }],
    meta: [
      { title: "Interior Designers in Pune | JIT Design Studio" },
      { name: "description", content: "JIT Design Studio designs homes, kitchens and commercial interiors in Pune. Explore our work and tell us what you need from your space." },
      { property: "og:title", content: "Interior Designers in Pune | JIT Design Studio" },
      { property: "og:description", content: "Homes and interiors designed around the people who use them. Explore JIT Design Studio's work in Pune." },
    ],
  }),
  component: Home,
});

const DESIGN_NOTES = [
  { quote: "If the keys land on the dining table every evening, the entry needs a better place for them.", name: "The entry", place: "Everyday storage" },
  { quote: "A kitchen works better when the people who cook in it can reach what they use most.", name: "The kitchen", place: "Cooking & storage" },
  { quote: "Measure the furniture you want to keep before you plan the furniture you want to buy.", name: "Existing pieces", place: "Planning the room" },
  { quote: "One bright ceiling light rarely does everything. Think about where you read, work and wind down.", name: "Lighting", place: "A room after dark" },
  { quote: "Leave enough room to walk around the sofa. A beautiful layout still has to let people move.", name: "The living room", place: "Space to move" },
  { quote: "Choose bathroom storage for the things you use every morning, not just the things in a photograph.", name: "The bathroom", place: "Daily use" },
];

const FEATURED = [
  { img: IMG.image32, title: "Living Room", place: "Pune", year: "2024", tag: "Hall" },
  { img: IMG.image05, title: "Salon Interiors", place: "Pune", year: "2025", tag: "Salon" },
  { img: IMG.image27, title: "Beauty Salon", place: "Pune", year: "2024", tag: "Salon" },
  { img: IMG.image30, title: "Reception Hall", place: "Pune", year: "2024", tag: "Hall" },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const blurOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.85]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[color:var(--midnight)]">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={hero} srcSet={unsplashSrcSet(hero)} sizes="100vw" alt="Living room with a sofa, artwork and plants" className="h-full w-full object-cover" width={1920} height={1280} loading="eager" fetchPriority="high" decoding="async" />
        </motion.div>
        <motion.div style={{ opacity: blurOpacity }} className="absolute inset-0 bg-gradient-to-b from-[color:var(--midnight)]/85 via-[color:var(--midnight)]/55 to-[color:var(--midnight)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--midnight)]/80 via-transparent to-transparent" />
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-20 md:px-10 md:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }}
            className="eyebrow text-[color:var(--gold)]"
          >
            JIT Design Studio Â· Pune
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-5xl font-display text-[color:var(--champagne)] text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem] text-balance drop-shadow-[0_2px_24px_rgba(8,12,30,0.6)]"
          >
            A home that feels like <em className="not-italic shimmer-text">yours</em> from day one.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
            className="mt-8 max-w-xl text-[color:var(--ivory)]/90 text-base md:text-lg leading-relaxed font-light drop-shadow-[0_1px_12px_rgba(8,12,30,0.5)]"
          >
            Interior design in Pune for the way you actually live: where you put your keys,
            how you cook, and where everyone ends up at the end of the day.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link to="/portfolio" className="group inline-flex items-center gap-3 bg-[color:var(--gold)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] transition-all hover:bg-ivory">
              View Our Work <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/contact" className="link-underline text-xs uppercase tracking-[0.28em] text-ivory/85">
              Talk to us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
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

      {/* MANIFESTO */}
      <section className="relative bg-ivory py-28 md:py-40">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4 lg:col-start-1">
            <p className="eyebrow">Our Philosophy</p>
            <div className="gold-rule mt-6 w-16" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-[color:var(--midnight)] text-balance">
              Good design starts with
              <em className="not-italic text-[color:var(--gold-deep)]"> your everyday </em>
              life at home.
            </h2>
            <p className="mt-8 text-charcoal/85 text-lg leading-relaxed font-light max-w-xl">
              We work with homeowners in Pune to make each room easier to use and more enjoyable
              to spend time in. The starting point is always the same: what works in your home now,
              and what gets in the way?
            </p>
            <Link to="/studio" className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[color:var(--royal)] hover:text-[color:var(--gold-deep)] transition-colors link-underline">
              Inside the studio <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FEATURED WORK - editorial asymmetric */}
      <section className="relative bg-[color:var(--midnight)] py-28 md:py-36 text-ivory overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none opacity-60" />
        <div className="absolute inset-0 ambient-glow opacity-50" />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16 md:mb-24">
            <Reveal>
              <p className="eyebrow text-[color:var(--gold)]">Selected Work</p>
              <h2 className="mt-5 font-display text-5xl md:text-6xl text-balance">
                Spaces made for <em className="not-italic shimmer-text">real life.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <Link to="/portfolio" className="link-underline text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]">
                The full portfolio â†’
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8">
            {FEATURED.map((f, i) => (
              <FeaturedCard key={f.title} className="" data={f} aspect="aspect-[4/5]" index={i} />
            ))}
          </div>

          {/* Kinetic marquee */}
          <div className="relative mt-24 md:mt-32 overflow-hidden border-y border-[color:var(--gold)]/20 py-6">
            <div className="flex marquee-track w-max gap-14 whitespace-nowrap">
              {[..."Homes Â· Kitchens Â· Living rooms Â· Bedrooms Â· Workspaces Â· Pune interiors".split(" Â· "), ..."Homes Â· Kitchens Â· Living rooms Â· Bedrooms Â· Workspaces Â· Pune interiors".split(" Â· "), ..."Homes Â· Kitchens Â· Living rooms Â· Bedrooms Â· Workspaces Â· Pune interiors".split(" Â· ")].map((w, i) => (
                <span key={i} className="font-display italic text-2xl md:text-4xl text-ivory/35 flex items-center gap-14">
                  {w}
                  <span className="text-[color:var(--gold)]">âœ¦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO NOTES */}
      <section className="relative bg-ivory py-28 md:py-36 overflow-hidden">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16">
            <Reveal>
              <p className="eyebrow">Studio Notes</p>
              <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-[color:var(--midnight)] text-balance max-w-2xl">
                The details that make a room <em className="not-italic text-[color:var(--gold-deep)]">work.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-charcoal/70">
                <span className="font-display text-3xl text-[color:var(--gold-deep)]">06</span>
                <span className="h-px w-8 bg-[color:var(--gold)]" />
                Things we look at in every home
              </div>
            </Reveal>
          </div>

          <Reveal>
            <figure className="relative bg-[color:var(--midnight)] text-ivory p-10 md:p-16 overflow-hidden">
              <div className="absolute inset-0 ambient-glow opacity-60" />
              <div className="absolute inset-0 grain pointer-events-none" />
              <span className="relative font-display text-[7rem] leading-none text-[color:var(--gold)]/80">"</span>
              <blockquote className="relative -mt-10 font-display italic text-2xl md:text-4xl leading-[1.25] text-[color:var(--champagne)] text-balance max-w-3xl">
                A place for keys by the door. A light where you like to read. Room for two people to cook. Start with the details you notice every day.
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[color:var(--gold)]">
                <span className="h-px w-10 bg-[color:var(--gold)]/60" />
                Studio Notebook Â· Pune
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
                  {DESIGN_NOTES.map((t) => (
                    <CarouselItem key={t.name} className="pl-6 md:basis-1/2 lg:basis-1/3">
                      <figure className="h-full bg-[color:var(--card)] ring-1 ring-[color:var(--gold)]/15 p-8 hover-rise transition-all">
                        <div className="flex gap-1 text-[color:var(--gold-deep)] text-sm">
                          {"âœ¦âœ¦âœ¦âœ¦âœ¦".split("").map((s, idx) => <span key={idx}>{s}</span>)}
                        </div>
                        <blockquote className="mt-5 font-display italic text-lg leading-snug text-[color:var(--royal)] text-pretty">
                          "{t.quote}"
                        </blockquote>
                        <figcaption className="mt-6 pt-5 border-t border-[color:var(--gold)]/20">
                          <p className="font-display text-base text-[color:var(--midnight)]">{t.name}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-charcoal/60">{t.place}</p>
                        </figcaption>
                      </figure>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="border-[color:var(--gold)]/40 text-[color:var(--midnight)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]" />
                <CarouselNext className="border-[color:var(--gold)]/40 text-[color:var(--midnight)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]" />
              </Carousel>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[color:var(--royal)] text-ivory">
        <div className="absolute inset-0 opacity-30">
          <img src={nook} srcSet={unsplashSrcSet(nook)} sizes="100vw" alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--midnight)] via-[color:var(--midnight)]/85 to-[color:var(--royal)]/40" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 py-28 md:py-40">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">Begin Your Project</p>
            <h2 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl text-balance max-w-3xl">
              Tell us what your home
              <em className="not-italic text-[color:var(--gold)]"> needs to do</em>.
            </h2>
            <p className="mt-8 max-w-xl text-ivory/75 text-lg leading-relaxed font-light">
              Planning a renovation or starting with an empty flat? Tell us about the space,
              your budget and your timeline. We'll help you work out the next step.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/contact" className="group inline-flex items-center gap-3 bg-[color:var(--gold)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors">
                Schedule a Consultation <ArrowUpRight size={16} />
              </Link>
              <Link to="/services" className="link-underline text-xs uppercase tracking-[0.28em] text-ivory/85">
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function FeaturedCard({
  data, aspect, className = "", index = 0,
}: { data: typeof FEATURED[number]; aspect: string; className?: string; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <Link to="/portfolio" className="group block">
        <div className={`relative ${aspect} overflow-hidden bg-[color:var(--royal)]`}>
          <motion.img
            src={data.img}
            alt={data.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            initial={{ scale: 1.08 }}
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/85 via-transparent to-transparent opacity-90" />
          <div className="pointer-events-none absolute inset-0 ring-0 group-hover:ring-1 ring-inset ring-[color:var(--gold)]/40 transition-all" />
          <div className="absolute left-5 right-5 bottom-5 md:left-7 md:bottom-7 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-[color:var(--gold)]/90">{data.tag} Â· {data.year}</p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl text-ivory">{data.title}</h3>
              <p className="text-ivory/65 text-sm mt-1 font-light">{data.place}</p>
            </div>
            <ArrowUpRight className="text-[color:var(--gold)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 shrink-0" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
