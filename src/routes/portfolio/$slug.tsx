import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ImageCurtain } from "@/components/motion/ImageCurtain";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import {
  ProjectLightbox,
  type LightboxProject,
} from "@/components/portfolio/ProjectLightbox";
import {
  PROJECTS,
  getAllProjectImages,
  getProjectBySlug,
} from "@/data/projects";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema, buildProjectSchema } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return { meta: [{ title: "Case Study | JIT Design Studio" }] };
    }
    return {
      links: [
        {
          rel: "canonical",
          href: `${STUDIO_INFO.domain}/portfolio/${project.slug}`,
        },
      ],
      meta: [
        {
          title: `${project.title} — Pune Interior Case Study | JIT Design Studio`,
        },
        { name: "description", content: project.summary },
        {
          property: "og:title",
          content: `${project.title} | JIT Design Studio`,
        },
        { property: "og:description", content: project.hook },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { project } = Route.useLoaderData();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allImages = getAllProjectImages(project);
  const lightboxProject: LightboxProject = {
    title: project.title,
    place: project.place,
    year: project.year,
    tag: project.category,
    description: project.summary,
    images: allImages.map((img) => img.src),
  };

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: project.title, path: `/portfolio/${project.slug}` },
  ]);
  const projectSchema = buildProjectSchema(project);

  // Compute starting index in flattened gallery for each chapter
  let runningOffset = 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: projectSchema }}
      />

      {/* BEAT 1: HERO & SPEC STRIP */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-65" />
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[color:var(--gold)]/85 hover:text-[color:var(--gold)] transition-colors"
            >
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>

            <p className="mt-10 eyebrow text-[color:var(--gold)]">
              Case Study · {project.category} · {project.year}
            </p>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-7xl leading-[1.02] text-balance max-w-4xl text-[color:var(--champagne)]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl font-display italic text-xl md:text-2xl leading-snug text-ivory/85">
              {project.hook}
            </p>
          </Reveal>

          {/* Spec Strip */}
          <Reveal delay={0.15}>
            <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[color:var(--gold)]/20 pt-8">
              <div>
                <dt className="eyebrow !text-[0.6rem] text-[color:var(--gold)]/80">
                  Location
                </dt>
                <dd className="mt-2 font-display text-xl text-ivory">
                  {project.place}
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.6rem] text-[color:var(--gold)]/80">
                  Scope
                </dt>
                <dd className="mt-2 font-display text-xl text-ivory">
                  {project.scope}
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.6rem] text-[color:var(--gold)]/80">
                  Spaces
                </dt>
                <dd className="mt-2 text-sm text-ivory/85 font-light leading-relaxed">
                  {project.spaces}
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.6rem] text-[color:var(--gold)]/80">
                  Handover
                </dt>
                <dd className="mt-2 font-display text-xl text-ivory">
                  {project.year}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* BEAT 2: HERO COVER */}
      <section className="relative bg-ivory">
        <div className="mx-auto max-w-[1400px] px-0 md:px-10 -mt-10 md:-mt-16 relative z-10">
          <ImageCurtain>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Open full gallery for ${project.title}`}
              className="group relative block w-full aspect-[16/10] overflow-hidden bg-[color:var(--midnight)] ring-1 ring-[color:var(--gold)]/25"
            >
              <img
                src={project.cover}
                alt={project.coverAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03] ${
                  project.cropCoverWatermark ? "object-top scale-[1.06]" : ""
                }`}
              />
              <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 bg-[color:var(--midnight)]/80 backdrop-blur border border-[color:var(--gold)]/40 px-4 py-2 text-[0.65rem] uppercase tracking-[0.26em] text-[color:var(--gold)]">
                <Expand size={12} /> View all {allImages.length} photos
              </span>
            </button>
          </ImageCurtain>
        </div>
      </section>

      {/* BEAT 3: THE STORY + MATERIAL PALETTE */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">The Story</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl text-[color:var(--midnight)] leading-[1.08]">
                Brief, challenge &amp; resolution.
              </h2>
              <div className="gold-rule mt-6 w-16" />
            </Reveal>

            <StaggerGroup className="lg:col-span-8 space-y-10">
              <StaggerItem className="border-l-2 border-[color:var(--gold)]/60 pl-6">
                <p className="eyebrow !text-[0.62rem]">01 · The Brief</p>
                <p className="mt-3 text-lg text-charcoal/85 font-light leading-relaxed">
                  {project.brief}
                </p>
              </StaggerItem>
              <StaggerItem className="border-l-2 border-[color:var(--gold)]/60 pl-6">
                <p className="eyebrow !text-[0.62rem]">02 · The Challenge</p>
                <p className="mt-3 text-lg text-charcoal/85 font-light leading-relaxed">
                  {project.challenge}
                </p>
              </StaggerItem>
              <StaggerItem className="border-l-2 border-[color:var(--gold)]/60 pl-6">
                <p className="eyebrow !text-[0.62rem]">03 · Our Solution</p>
                <p className="mt-3 text-lg text-charcoal/85 font-light leading-relaxed">
                  {project.solution}
                </p>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Material & Lighting Palette */}
          <div className="mt-20 border-t border-[color:var(--gold)]/25 pt-14">
            <Reveal>
              <p className="eyebrow">Material &amp; Lighting Palette</p>
            </Reveal>
            <StaggerGroup className="mt-6 flex flex-wrap gap-3">
              {project.materials.map((material) => (
                <StaggerItem key={material}>
                  <span className="inline-block border border-[color:var(--midnight)]/15 bg-white px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[color:var(--midnight)]">
                    {material}
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* BEAT 4: ROOM-BY-ROOM WALKTHROUGH */}
      <section className="bg-[color:var(--midnight)] text-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 space-y-24 md:space-y-32">
          {project.chapters.map((chapter) => {
            const chapterStart = runningOffset;
            runningOffset += chapter.images.length;
            const single = chapter.images.length === 1;
            return (
              <div key={chapter.no} className="space-y-10">
                <Reveal className="grid lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-6">
                    <p className="eyebrow text-[color:var(--gold)]">
                      Chapter {chapter.no}
                    </p>
                    <h2 className="mt-3 font-display text-3xl md:text-5xl text-[color:var(--champagne)] leading-tight">
                      {chapter.title}
                    </h2>
                  </div>
                  <p className="lg:col-span-6 text-ivory/75 font-light leading-relaxed">
                    {chapter.narrative}
                  </p>
                </Reveal>

                <div
                  className={
                    single
                      ? "grid grid-cols-1"
                      : "grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7"
                  }
                >
                  {chapter.images.map((image, idx) => {
                    const globalIdx = chapterStart + idx;
                    const wideFirst =
                      !single && chapter.images.length % 2 === 1 && idx === 0;
                    return (
                      <ImageCurtain
                        key={image.src + idx}
                        delay={(idx % 2) * 0.08}
                        className={wideFirst ? "md:col-span-2" : ""}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(globalIdx)}
                          aria-label={`View photo: ${image.alt}`}
                          className={`group relative block w-full overflow-hidden bg-[color:var(--royal)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)] ${
                            single || wideFirst
                              ? "aspect-[16/10]"
                              : "aspect-[4/3]"
                          }`}
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] ${
                              image.cropWatermark
                                ? "object-top scale-[1.08]"
                                : ""
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-[color:var(--midnight)]/0 group-hover:bg-[color:var(--midnight)]/20 transition-colors" />
                          <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/50 bg-[color:var(--midnight)]/70 text-[color:var(--gold)] opacity-0 group-hover:opacity-100 transition-opacity">
                            <Expand size={15} />
                          </span>
                        </button>
                      </ImageCurtain>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BEAT 5: CONVERSION BRIDGE + NEXT STORY */}
      <section className="relative bg-[color:var(--royal)] text-ivory py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-45" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-[color:var(--gold)]">
              Inspired by This Space?
            </p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl text-balance leading-[1.06]">
              Let&apos;s plan a similar story for{" "}
              <em className="not-italic shimmer-text">your space in Pune.</em>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/quote"
                search={{ type: project.quoteType }}
                className="inline-flex items-center gap-3 bg-[color:var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-[color:var(--midnight)] hover:bg-ivory transition-colors"
              >
                Get an Estimate <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="link-underline text-xs uppercase tracking-[0.28em] text-ivory/85"
              >
                Talk to {STUDIO_INFO.foundersDisplay}
              </Link>
            </div>
          </Reveal>

          {nextProject && (
            <Reveal
              delay={0.15}
              className="lg:col-span-5 lg:border-l lg:border-[color:var(--gold)]/25 lg:pl-12"
            >
              <p className="eyebrow text-[color:var(--gold)]/85">Next Story</p>
              <Link
                to="/portfolio/$slug"
                params={{ slug: nextProject.slug }}
                className="group mt-4 block"
              >
                <p className="font-display text-3xl text-ivory group-hover:text-[color:var(--gold)] transition-colors">
                  {nextProject.title}
                </p>
                <p className="mt-3 text-sm text-ivory/70 font-light leading-relaxed">
                  {nextProject.hook}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[color:var(--gold)]">
                  Read Case Study{" "}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      <ProjectLightbox
        project={lightboxIndex !== null ? lightboxProject : null}
        initialIndex={lightboxIndex ?? 0}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
