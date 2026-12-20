import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Expand } from "lucide-react";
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
  getAllProjectImages,
  type ProjectCategory,
} from "@/data/projects";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { IMG } from "@/lib/images";

const FILTER_OPTIONS: Array<"All" | ProjectCategory> = [
  "All",
  "Residence",
  "Commercial",
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
]);

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/portfolio` }],
    meta: [
      { title: "Interior Design Case Studies in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "Read full interior design case studies from Pune by Abhijeet & Anjali Raut—covering commercial salons, full homes, custom Mandirs, and modular Indian kitchens.",
      },
      {
        property: "og:title",
        content: "Interior Design Case Studies in Pune | JIT Design Studio",
      },
      {
        property: "og:description",
        content:
          "Story-driven residential and commercial interior case studies crafted in Pune.",
      },
      { property: "og:image", content: IMG.hero },
    ],
  }),
  component: PortfolioIndex,
});

function PortfolioIndex() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [activeCraft, setActiveCraft] = useState<{
    project: LightboxProject;
    index: number;
  } | null>(null);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const craftLightboxProject: LightboxProject = {
    title: "Signature Craft & Joinery Moments",
    place: "Pune",
    year: "2024 – 2025",
    tag: "Craft Details",
    images: CRAFT_DETAILS.map((item) => item.full),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />

      {/* HERO */}
      <section className="relative pt-44 pb-20 md:pt-56 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">
              The Portfolio · Case Studies
            </p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
              Every space has a{" "}
              <em className="not-italic shimmer-text">story worth walking through.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 self-end">
            <p className="text-ivory/75 leading-relaxed font-light">
              Explore our executed Pune residences and commercial studios—from
              the client brief and challenges to the exact materials and lighting
              chosen on site.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FILTER + EDITORIAL CASE STUDY LIST */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-14 md:mb-20 flex flex-wrap items-center gap-3 border-b border-[color:var(--gold)]/20 pb-6"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`relative px-5 py-2.5 text-xs uppercase tracking-[0.26em] transition-colors ${
                    active
                      ? "text-[color:var(--midnight)]"
                      : "text-charcoal/70 hover:text-[color:var(--midnight)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[color:var(--gold)]"
                    />
                  )}
                  <span className="relative z-10">
                    {option === "All" ? "All Stories" : `${option}s`}
                  </span>
                </button>
              );
            })}
            <span className="ml-auto text-xs uppercase tracking-[0.26em] text-charcoal/55">
              {String(visibleProjects.length).padStart(2, "0")} Case{" "}
              {visibleProjects.length === 1 ? "Study" : "Studies"}
            </span>
          </div>

          {/* Case Study Cards */}
          <div className="space-y-20 md:space-y-28">
            {visibleProjects.map((project, index) => {
              const photoCount = getAllProjectImages(project).length;
              const flipped = index % 2 === 1;
              return (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-b border-[color:var(--midnight)]/10 pb-20 md:pb-24 last:border-b-0 last:pb-0"
                >
                  <ImageCurtain
                    className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
                  >
                    <Link
                      to="/portfolio/$slug"
                      params={{ slug: project.slug }}
                      className="group relative block aspect-[4/3] overflow-hidden bg-[color:var(--midnight)]"
                    >
                      <img
                        src={project.cover}
                        alt={project.coverAlt}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05] ${
                          project.cropCoverWatermark ? "object-top scale-[1.06]" : ""
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/65 via-transparent to-transparent" />
                      <div className="absolute top-5 left-5 inline-flex items-center gap-2 bg-[color:var(--midnight)]/75 backdrop-blur px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.26em] text-[color:var(--gold)] border border-[color:var(--gold)]/30">
                        <Expand size={11} /> {photoCount} Photos ·{" "}
                        {project.chapters.length} Chapters
                      </div>
                    </Link>
                  </ImageCurtain>

                  <Reveal
                    delay={0.12}
                    className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
                  >
                    <p className="eyebrow">
                      {project.category} · {project.place} · {project.year}
                    </p>
                    <h2 className="mt-4 font-display text-3xl md:text-5xl leading-[1.06] text-[color:var(--midnight)] text-balance">
                      {project.title}
                    </h2>
                    <div className="gold-rule mt-6 w-14" />
                    <p className="mt-6 font-display italic text-xl md:text-2xl leading-snug text-[color:var(--royal)] text-pretty">
                      {project.hook}
                    </p>
                    <p className="mt-4 text-charcoal/80 font-light leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="border border-[color:var(--midnight)]/15 bg-white px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-charcoal/80">
                        {project.scope}
                      </span>
                      <span className="border border-[color:var(--midnight)]/15 bg-white px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-charcoal/80">
                        {project.spaces}
                      </span>
                    </div>

                    <Link
                      to="/portfolio/$slug"
                      params={{ slug: project.slug }}
                      className="group mt-9 inline-flex items-center gap-3 bg-[color:var(--midnight)] px-7 py-3.5 text-xs uppercase tracking-[0.26em] text-ivory transition-colors hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)]"
                    >
                      Read Case Study
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE CRAFT DETAILS */}
      <section className="relative bg-[color:var(--midnight)] text-ivory py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-45" />
        <div className="absolute inset-0 grain pointer-events-none opacity-55" />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16">
            <Reveal>
              <p className="eyebrow text-[color:var(--gold)]">
                Zoom In on the Craft
              </p>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance">
                Signature joinery &amp;{" "}
                <em className="not-italic shimmer-text">lighting details.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-sm text-ivory/70 font-light leading-relaxed">
                Tap any frame to inspect real executed details—from engraved
                Mandirs to everyday Indian kitchen storage.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRAFT_DETAILS.map((detail, idx) => (
              <StaggerItem key={detail.id}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCraft({
                      project: craftLightboxProject,
                      index: idx,
                    })
                  }
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--royal)]">
                    <img
                      src={detail.src}
                      alt={detail.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06] ${
                        detail.cropWatermark ? "object-top scale-[1.08]" : ""
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--midnight)]/85 via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full border border-[color:var(--gold)]/45 bg-[color:var(--midnight)]/65 text-[color:var(--gold)] opacity-85 transition-opacity group-hover:opacity-100">
                      <Expand size={13} />
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="eyebrow !text-[0.6rem] text-[color:var(--gold)]">
                        {detail.room}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl text-ivory leading-tight">
                        {detail.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-ivory/70 font-light leading-relaxed">
                    {detail.story}
                  </p>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[color:var(--royal)] text-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 text-center">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">Your Turn</p>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">
              Ready to write your space&apos;s{" "}
              <em className="not-italic shimmer-text">next chapter?</em>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-3 bg-[color:var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors"
              >
                Get an Estimate <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-[color:var(--gold)]/50 px-8 py-4 text-xs uppercase tracking-[0.28em] text-ivory hover:border-[color:var(--gold)] hover:text-[color:var(--gold)] transition-colors"
              >
                Book a Studio Visit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectLightbox
        project={activeCraft?.project ?? null}
        initialIndex={activeCraft?.index ?? 0}
        onClose={() => setActiveCraft(null)}
      />
    </>
  );
}
