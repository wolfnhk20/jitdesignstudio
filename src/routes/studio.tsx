import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ImageCurtain } from "@/components/motion/ImageCurtain";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { IMG, unsplashSrcSet } from "@/lib/images";

const workspace = IMG.workspace;
const nook = IMG.nook;
const dining = IMG.dining;

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Studio", path: "/studio" },
]);

export const Route = createFileRoute("/studio")({
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/studio` }],
    meta: [
      { title: "About Abhijeet & Anjali Raut | JIT Design Studio Pune" },
      {
        name: "description",
        content:
          "Meet Abhijeet & Anjali Raut at JIT Design Studio in Dhankawadi, Pune. Learn how we plan and execute homes and commercial interiors from site work to handover.",
      },
      {
        property: "og:title",
        content: "About Abhijeet & Anjali Raut | JIT Design Studio Pune",
      },
      {
        property: "og:description",
        content:
          "Meet the founders and see how we guide Pune interiors from first sketch to handover.",
      },
      { property: "og:image", content: workspace },
    ],
  }),
  component: Studio,
});

const VALUES = [
  {
    n: "01",
    t: "Start with a conversation",
    d: "Tell us what works in your home and what doesn't. We ask about routines, storage, light and the pieces you want to keep before drawing a plan.",
  },
  {
    n: "02",
    t: "Choose materials carefully",
    d: "Wood, stone, metal and fabric have to make sense for the room and the people using it. We look at how each finish will wear and how you'll care for it.",
  },
  {
    n: "03",
    t: "Make room for daily life",
    d: "A good layout leaves space for work, guests, school bags and a quiet hour at the end of the day. Those details shape the design.",
  },
  {
    n: "04",
    t: "Stay involved on site",
    d: "You should know what is being built, what it will cost and what comes next. We stay hands-on with execution through handover.",
  },
];

function Studio() {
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
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-[color:var(--gold)]">The Studio</p>
              <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
                Your home has its own habits.
                <em className="not-italic text-[color:var(--gold)]">
                  {" "}
                  We design around them.
                </em>
              </h1>
            </Reveal>
          </div>
          <Reveal
            delay={0.15}
            className="lg:col-span-4 lg:col-start-9 self-end"
          >
            <p className="text-ivory/75 text-lg leading-relaxed font-light">
              Led by {STUDIO_INFO.foundersDisplay} in Dhankawadi, Pune, we plan
              and execute homes and boutique commercial interiors from the first
              layout to final handover.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WORKSPACE IMAGE (Unsplash preserved) */}
      <section className="relative bg-ivory">
        <div className="mx-auto max-w-[1500px] px-0 md:px-10 -mt-10 md:-mt-20 relative z-10">
          <ImageCurtain>
            <div className="relative aspect-[16/9] overflow-hidden md:rounded-sm ring-1 ring-[color:var(--gold)]/20">
              <img
                src={workspace}
                srcSet={unsplashSrcSet(workspace)}
                sizes="(min-width: 1500px) 1420px, 100vw"
                alt="Studio workspace with shared tables and chairs"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </ImageCurtain>
        </div>
      </section>

      {/* FOUNDERS & STORY */}
      <section className="relative bg-ivory py-28 md:py-36">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">The Founders</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-[color:var(--midnight)] leading-tight">
              {STUDIO_INFO.foundersDisplay}
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.26em] text-charcoal/60">
              Principal Designers · Pune
            </p>
            <div className="gold-rule mt-6 w-12" />
          </Reveal>
          <Reveal
            delay={0.1}
            className="lg:col-span-7 lg:col-start-6 space-y-7 text-charcoal/85 text-lg leading-[1.75] font-light"
          >
            <p className="font-display text-3xl md:text-4xl text-[color:var(--royal)] not-italic leading-[1.2]">
              Every project stays directly with us—from the first site visit to
              the day you unlock the door.
            </p>
            <p>
              A home has to work on a busy Tuesday as effortlessly as it feels
              when guests arrive. We ask how you use each room, what you need to
              store, and which pieces already carry memory. Those answers shape
              every drawing.
            </p>
            <p>
              Some commissions begin with an empty builder flat; others transform
              a kitchen or commercial studio that has outgrown its layout. Either
              way, we stay transparent about materials, timelines, carpentry, and
              budget so you never feel left in the dark.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ON SITE TO HANDOVER DIPTYCH */}
      <section className="relative bg-[color:var(--midnight)] text-ivory py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-45" />
        <div className="absolute inset-0 grain pointer-events-none opacity-55" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow text-[color:var(--gold)]">
              On Site to Handover
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance leading-[1.06]">
              Designed on paper,{" "}
              <em className="not-italic shimmer-text">proven on site.</em>
            </h2>
            <p className="mt-5 text-ivory/75 font-light leading-relaxed">
              True finish quality happens between drawings and handover—checking
              cove lighting lines, moulding symmetry, and carpentry joints in
              person.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <ImageCurtain>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--royal)] ring-1 ring-[color:var(--gold)]/20">
                  <img
                    src={IMG.image13}
                    alt="Living room interior during final site work showing cove lighting and wall moulding installation"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top scale-[1.08]"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="eyebrow !text-[0.6rem] text-[color:var(--gold)]">
                    01 · On Site
                  </p>
                  <p className="mt-1 text-sm text-ivory/75 font-light">
                    Wall mouldings, warm cove lines, and globe sconces aligned
                    during execution.
                  </p>
                </figcaption>
              </figure>
            </ImageCurtain>

            <ImageCurtain delay={0.12}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--royal)] ring-1 ring-[color:var(--gold)]/35">
                  <img
                    src={IMG.image32}
                    alt="Completed living hall with timber slat soffit, slate TV wall and backlit Rajmudra console"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="eyebrow !text-[0.6rem] text-[color:var(--gold)]">
                    02 · Handover
                  </p>
                  <p className="mt-1 text-sm text-ivory/75 font-light">
                    Timber slat soffit, slate TV wall, and backlit heritage
                    console completed and ready to live in.
                  </p>
                </figcaption>
              </figure>
            </ImageCurtain>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative bg-[color:var(--royal)] text-ivory py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-[color:var(--gold)]">How We Work</p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl max-w-3xl text-balance">
              What guides our work.
            </h2>
          </Reveal>
          <div className="mt-20 grid gap-x-12 gap-y-16 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.08}>
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-[color:var(--gold)] text-2xl">
                    {v.n}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl">{v.t}</h3>
                </div>
                <div className="gold-rule mt-5 opacity-40" />
                <p className="mt-5 text-ivory/70 leading-relaxed font-light">
                  {v.d}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE PAIR (Unsplash preserved) */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid md:grid-cols-2 gap-8 md:gap-14 items-end">
          <ImageCurtain>
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={nook}
                srcSet={unsplashSrcSet(nook)}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt="Reading nook with an armchair"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </ImageCurtain>
          <ImageCurtain delay={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden md:mt-24">
              <img
                src={dining}
                srcSet={unsplashSrcSet(dining)}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt="Dining room interior"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mt-10 max-w-md">
              <p className="font-display italic text-2xl text-[color:var(--royal)] leading-snug">
                &ldquo;The best rooms make the ordinary parts of the day
                easier.&rdquo;
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-charcoal/60">
                — {STUDIO_INFO.foundersDisplay}
              </p>
            </div>
          </ImageCurtain>
        </div>

        <div className="mx-auto mt-24 max-w-[1300px] px-6 md:px-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border border-[color:var(--royal)] px-8 py-4 text-xs uppercase tracking-[0.3em] text-[color:var(--royal)] hover:bg-[color:var(--royal)] hover:text-ivory transition-colors"
          >
            Visit Our Studio
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-3 bg-[color:var(--midnight)] px-8 py-4 text-xs uppercase tracking-[0.3em] text-ivory hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
          >
            Get a Project Estimate <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
