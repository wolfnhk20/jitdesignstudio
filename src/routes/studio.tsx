import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { IMG, unsplashSrcSet } from "@/lib/images";
const workspace = IMG.workspace;
const nook = IMG.nook;
const dining = IMG.dining;

export const Route = createFileRoute("/studio")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://jitdesignstudio.in/studio" }],
    meta: [
      { title: "About Our Pune Interior Design Studio | JIT Design Studio" },
      { name: "description", content: "Meet JIT Design Studio in Dhankawadi, Pune. Learn how we plan interiors around your routines, your existing pieces and the way you want to live." },
      { property: "og:title", content: "About Our Pune Interior Design Studio | JIT Design Studio" },
      { property: "og:description", content: "Get to know the studio and how we approach each home in Pune." },
      { property: "og:image", content: workspace },
    ],
  }),
  component: Studio,
});

const VALUES = [
  { n: "01", t: "Start with a conversation", d: "Tell us what works in your home and what doesn't. We ask about routines, storage, light and the pieces you want to keep before drawing a plan." },
  { n: "02", t: "Choose materials carefully", d: "Wood, stone, metal and fabric have to make sense for the room and the people using it. We look at how each finish will wear and how you'll care for it." },
  { n: "03", t: "Make room for daily life", d: "A good layout leaves space for work, guests, school bags and a quiet hour at the end of the day. Those details shape the design." },
  { n: "04", t: "Stay involved", d: "You should know what is being designed, what it will cost and what comes next. We keep the conversation open as the work moves forward." },
];

function Studio() {
  return (
    <>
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
                <em className="not-italic text-[color:var(--gold)]"> We design around them.</em>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9 self-end">
            <p className="text-ivory/75 text-lg leading-relaxed font-light">
              We're an interior design studio in Dhankawadi, Pune. We plan homes around the
              people who live in them, from the first layout to the finishes you touch every day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WORKSPACE IMAGE */}
      <section className="relative bg-ivory">
        <div className="mx-auto max-w-[1500px] px-0 md:px-10 -mt-10 md:-mt-20 relative z-10">
          <div className="relative aspect-[16/9] overflow-hidden md:rounded-sm ring-1 ring-[color:var(--gold)]/20">
            <img src={workspace} srcSet={unsplashSrcSet(workspace)} sizes="(min-width: 1500px) 1420px, 100vw" alt="Studio workspace with shared tables and chairs" className="h-full w-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="relative bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Our Story</p>
            <div className="gold-rule mt-5 w-12" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6 space-y-7 text-charcoal/85 text-lg leading-[1.75] font-light">
            <p className="font-display text-3xl md:text-4xl text-[color:var(--royal)] not-italic leading-[1.2]">
              We begin by getting to know the space and the people in it.
            </p>
            <p>
              A home has to work on a busy Tuesday as well as it does when guests come over.
              We ask how you use each room, what you need to store, and which pieces already
              feel like home. Those answers guide the plan.
            </p>
            <p>
              Some projects start with an empty apartment. Others start with a kitchen that no
              longer fits the family. Either way, we work through the practical decisions with
              you before choosing the details that give a space its character.
            </p>
            <p>
              You'll have room to ask questions about the drawings, materials, budget and site
              work. We want you to understand the decisions behind the design.
            </p>
          </Reveal>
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
                  <span className="font-display text-[color:var(--gold)] text-2xl">{v.n}</span>
                  <h3 className="font-display text-2xl md:text-3xl">{v.t}</h3>
                </div>
                <div className="gold-rule mt-5 opacity-40" />
                <p className="mt-5 text-ivory/70 leading-relaxed font-light">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE PAIR */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid md:grid-cols-2 gap-8 md:gap-14 items-end">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden">
              <img src={nook} srcSet={unsplashSrcSet(nook)} sizes="(min-width: 768px) 50vw, 100vw" alt="Reading nook with an armchair" className="h-full w-full object-cover" loading="lazy" decoding="async" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden md:mt-24">
              <img src={dining} srcSet={unsplashSrcSet(dining)} sizes="(min-width: 768px) 50vw, 100vw" alt="Dining room interior" className="h-full w-full object-cover" loading="lazy" decoding="async" />
            </div>
            <div className="mt-10 max-w-md">
              <p className="font-display italic text-2xl text-[color:var(--royal)] leading-snug">
                "The best rooms make the ordinary parts of the day easier."
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-charcoal/60">- Studio Notebook</p>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-24 max-w-[1300px] px-6 md:px-10 text-center">
          <Link to="/contact" className="inline-flex items-center gap-3 border border-[color:var(--royal)] px-8 py-4 text-xs uppercase tracking-[0.3em] text-[color:var(--royal)] hover:bg-[color:var(--royal)] hover:text-ivory transition-colors">
            Visit Our Studio
          </Link>
        </div>
      </section>
    </>
  );
}
