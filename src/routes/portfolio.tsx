import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight, Expand } from "lucide-react";
import { IMG, FULL } from "@/lib/images";
import { ProjectLightbox, type LightboxProject } from "@/components/portfolio/ProjectLightbox";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://jitdesignstudio.in/portfolio" }],
    meta: [
      { title: "Interior Design Portfolio in Pune | JIT Design Studio" },
      { name: "description", content: "Browse JIT Design Studio's Pune interior design portfolio, including a salon and residential spaces. Open each gallery for more photos." },
      { property: "og:title", content: "Interior Design Portfolio in Pune | JIT Design Studio" },
      { property: "og:description", content: "Browse our salon and home interior galleries from Pune." },
      { property: "og:image", content: IMG.hero },
    ],
  }),
  component: Portfolio,
});

type Project = LightboxProject & { cover: string; ratio: string };

const PROJECTS: Project[] = [
  // REAL PROJECT 1 - Salon
  {
    cover: IMG.image26,
    title: "The Beauty Salon",
    place: "Pune",
    year: "2025",
    tag: "Commercial",
    description: "A Pune salon with warm lighting, mirrors and room for clients and staff to move comfortably.",
    images: [FULL.image01, FULL.image02, FULL.image03, FULL.image04, FULL.image05, FULL.image06, FULL.image07, FULL.image08, FULL.image25, FULL.image26, FULL.image27, FULL.image28],
    ratio: "aspect-[4/5]"
  },
  // REAL PROJECT 2 - Full Home
  {
    cover: IMG.image32,
    title: "Full Home Interior",
    place: "Pune",
    year: "2024",
    tag: "Residence",
    description: "A Pune home with living areas and private rooms planned as one connected interior.",
    images: [FULL.image32, FULL.image31, FULL.image30, FULL.image24, FULL.image21, FULL.image19, FULL.image15, FULL.image09],
    ratio: "aspect-[4/5]"
  },
  // PROJECT 3
  {
    cover: IMG.image16,
    title: "Contemporary Living",
    place: "Pune",
    year: "2024",
    tag: "Residence",
    description: "Living spaces in Pune with warm finishes and a straightforward, comfortable layout.",
    images: [FULL.image16, FULL.image17],
    ratio: "aspect-[4/5]"
  },
];

function Portfolio() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <>
      {/* HERO */}
      <section className="relative pt-44 pb-20 md:pt-56 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">The Portfolio</p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
              See how each space <em className="not-italic shimmer-text">came together.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 self-end">
            <p className="text-ivory/70 leading-relaxed font-light">
              Browse our Pune interiors, from homes to a salon. Open a project to see more of
              the rooms, finishes and details.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SYMMETRIC GRID */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {PROJECTS.map((p, i) => (
              <ProjectTile key={p.title} p={p} index={i} onOpen={() => setActive(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[color:var(--royal)] text-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 text-center">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">Looking ahead</p>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">
              Have a space in mind?
              <em className="not-italic shimmer-text"> Let's talk about it.</em>
            </h2>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-3 bg-[color:var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors">
              Start a project <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <ProjectLightbox project={active} onClose={() => setActive(null)} />
    </>
  );
}

function ProjectTile({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[color:var(--royal)] ${p.ratio} text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)]`}
    >
      <img
        src={p.cover}
        alt={p.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.08]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)] via-[color:var(--midnight)]/30 to-transparent opacity-90" />
      <div className="pointer-events-none absolute inset-0 ring-0 group-hover:ring-1 ring-inset ring-[color:var(--gold)]/50 transition-all" />

      {/* Image count badge */}
      <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 bg-[color:var(--midnight)]/70 backdrop-blur px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.25em] text-[color:var(--gold)] border border-[color:var(--gold)]/30">
        <Expand size={11} /> {p.images.length} photos
      </div>

      {/* Hover overlay - "Open Gallery" */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="font-display italic text-[color:var(--champagne)] text-xl md:text-2xl tracking-wide drop-shadow-[0_2px_18px_rgba(8,12,30,0.7)]">
          Open the gallery →
        </span>
      </div>

      <div className="absolute left-5 right-5 bottom-5 md:left-7 md:bottom-7 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-[color:var(--gold)]/90">{p.tag} · {p.year}</p>
          <h3 className="mt-2 font-display text-2xl md:text-[1.65rem] text-ivory text-balance leading-tight">{p.title}</h3>
          <p className="text-ivory/65 text-sm mt-1 font-light">{p.place}</p>
        </div>
        <ArrowUpRight className="text-[color:var(--gold)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 shrink-0" />
      </div>
    </motion.button>
  );
}
