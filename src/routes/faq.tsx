import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

const FAQS = [
  {
    q: "What happens after the first conversation?",
    a: "We visit the space, take measurements and agree on the brief. Next come layouts and design ideas for you to review. Once the plans and materials are agreed, we prepare the drawings for site work. The timeline depends on the size of the home and the work involved, so we'll discuss it with you before the project starts.",
  },
  {
    q: "How long does a full home interior take in Pune?",
    a: "A typical 2BHK or 3BHK full home interior takes roughly 8 to 14 weeks after design sign-off, depending on civil modifications, custom joinery, and material lead times. Single-room upgrades and boutique commercial spaces like salons are often faster.",
  },
  {
    q: "Which areas in Pune do you work in?",
    a: "Our studio is in Dhankawadi (South Pune) and we take on residential and commercial projects across Pune, including Bibwewadi, Katraj, Sahakarnagar, Kothrud, Kondhwa, NIBM, Koregaon Park, Kalyani Nagar, Baner, Balewadi, Aundh, Wakad, Viman Nagar, Kharadi, Hadapsar, and PCMC.",
  },
  {
    q: "How is a project estimate worked out?",
    a: "The cost depends on the rooms involved, the amount of custom work and the materials you choose. Tell us your scope and budget early. We'll explain what can fit, where the big costs are, and what still needs a site visit before we can give you a detailed proposal. If the scope changes, we'll talk through the cost before that work goes ahead.",
  },
  {
    q: "How do I get started?",
    a: "Send us a message, call or use the quote form. A little about your space, what you'd like to change, your location and your timeline is enough to start. We're based in Pune; if your project is elsewhere, tell us where and we'll let you know whether we can take it on.",
  },
  {
    q: "Is the first conversation free?",
    a: "You can contact us and tell us about your project without a charge. If you need a longer design consultation or site visit, we'll explain the scope and fee before you book it.",
  },
  {
    q: "Do you handle the work on site?",
    a: "We can discuss design and execution together, including coordination with the people making the work. If you already have a contractor or architect, tell us at the start so we can agree on responsibilities. We can also discuss Vastu requirements as part of the brief.",
  },
  {
    q: "Can we keep our existing furniture?",
    a: "Yes. Show us the pieces you want to keep when we plan the room. Their sizes, condition and placement can shape the layout. We can then decide together whether anything needs repair or reupholstery.",
  },
  {
    q: "What happens after handover?",
    a: "We'll walk through the finished space with you and explain how to care for the finishes and fittings. Warranty and aftercare depend on the materials and work in your proposal; ask us to go through those terms before you approve it.",
  },
];

const faqSchema = buildFaqSchema(FAQS);
const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
]);

export const Route = createFileRoute("/faq")({
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/faq` }],
    meta: [
      { title: "Interior Design FAQs in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "Answers to common questions about interior design in Pune: timelines, areas served, budgets, site visits, existing furniture, and what happens after handover.",
      },
      {
        property: "og:title",
        content: "Interior Design FAQs in Pune | JIT Design Studio",
      },
      {
        property: "og:description",
        content:
          "Practical answers about planning an interior design project with our Pune studio.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchema }}
      />

      <section className="relative pt-44 pb-20 md:pt-56 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">Frequently Asked</p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
              Questions worth asking
              <em className="not-italic text-[color:var(--gold)]">
                {" "}
                before you begin.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 self-end">
            <p className="text-ivory/70 font-light leading-relaxed">
              From timelines and Pune neighbourhoods to final handover, here&apos;s
              what to expect when working with {STUDIO_INFO.foundersDisplay}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <ul className="divide-y divide-[color:var(--gold)]/20 border-y border-[color:var(--gold)]/20">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    id={`faq-question-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group w-full flex items-start justify-between gap-6 py-7 md:py-9 text-left"
                  >
                    <span className="font-display text-2xl md:text-[1.7rem] leading-snug text-[color:var(--midnight)] group-hover:text-[color:var(--gold-deep)] transition-colors text-balance">
                      {f.q}
                    </span>
                    <span
                      className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${isOpen ? "bg-[color:var(--royal)] border-[color:var(--royal)] text-ivory rotate-180" : "border-[color:var(--gold)] text-[color:var(--royal)]"}`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-answer-${i}`}
                        role="region"
                        aria-labelledby={`faq-question-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 0.84, 0.24, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 pr-12 text-charcoal/85 leading-[1.85] text-[1.02rem] font-light">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="mt-20 text-center">
            <p className="font-display italic text-2xl text-[color:var(--royal)]">
              Still wondering about something?
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center gap-3 bg-[color:var(--midnight)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-ivory hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
              >
                Get a Preliminary Estimate <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-[color:var(--royal)] px-7 py-3.5 text-xs uppercase tracking-[0.28em] text-[color:var(--royal)] hover:bg-[color:var(--royal)] hover:text-ivory transition-colors"
              >
                Ask us directly
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
