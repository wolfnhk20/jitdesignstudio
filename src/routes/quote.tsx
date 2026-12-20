import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { StudioSidebar } from "@/components/layout/StudioSidebar";
import { useQuoteForm } from "@/hooks/useQuoteForm";
import type { ProjectType } from "@/lib/estimate";
import { QuoteProgress } from "@/components/quote/QuoteProgress";
import { QuoteStep1 } from "@/components/quote/QuoteStep1";
import { QuoteStep2 } from "@/components/quote/QuoteStep2";
import { QuoteStep3 } from "@/components/quote/QuoteStep3";
import { QuoteSuccess } from "@/components/quote/QuoteSuccess";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema } from "@/lib/seo";

const VALID_PROJECT_TYPES: ProjectType[] = [
  "full-home",
  "single-room",
  "kitchen",
  "bath",
  "workspace",
  "consultation",
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Get a Quote", path: "/quote" },
]);

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): { type?: ProjectType } => {
    const raw = search.type;
    if (typeof raw === "string" && VALID_PROJECT_TYPES.includes(raw as ProjectType)) {
      return { type: raw as ProjectType };
    }
    return {};
  },
  head: () => ({
    links: [{ rel: "canonical", href: `${STUDIO_INFO.domain}/quote` }],
    meta: [
      { title: "Get an Interior Design Estimate in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "Tell us about your space, scope and budget to get a preliminary interior design estimate from JIT Design Studio in Pune.",
      },
      {
        property: "og:title",
        content: "Get an Interior Design Estimate in Pune | JIT Design Studio",
      },
      {
        property: "og:description",
        content: "Share your project details and see a preliminary estimate.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const search = Route.useSearch();
  const [showSuccess, setShowSuccess] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const quoteForm = useQuoteForm(search.type);

  const {
    currentStep,
    form,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    estimate,
    handleSubmit,
    isSubmitting,
    emailSent,
    emailError,
    openEmail,
    openWhatsApp,
    copyToClipboard,
  } = quoteForm;

  const onSubmit = () => {
    handleSubmit(() => {
      setShowSuccess(true);
    }, honeypot);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />

      {/* Hero Section */}
      <section className="relative pt-44 pb-20 md:pt-56 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">Get a Quote</p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
              Tell us about the space
              <em className="not-italic text-[color:var(--gold)]">
                {" "}
                you want to change.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 self-end">
            <p className="text-ivory/70 leading-relaxed font-light">
              Share the basics of your project and see a preliminary estimate.
              We&apos;ll review the details with you before any work begins.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Multi-Step Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative bg-white shadow-[0_30px_80px_-40px_rgba(8,12,30,0.35)] ring-1 ring-[color:var(--charcoal)]/10">
                {/* Gold Corner Decorations */}
                <span className="pointer-events-none absolute -top-px -left-px h-8 w-8 border-t-2 border-l-2 border-[color:var(--gold)]" />
                <span className="pointer-events-none absolute -top-px -right-px h-8 w-8 border-t-2 border-r-2 border-[color:var(--gold)]" />
                <span className="pointer-events-none absolute -bottom-px -left-px h-8 w-8 border-b-2 border-l-2 border-[color:var(--gold)]" />
                <span className="pointer-events-none absolute -bottom-px -right-px h-8 w-8 border-b-2 border-r-2 border-[color:var(--gold)]" />

                <div className="p-8 md:p-12">
                  {!showSuccess ? (
                    <>
                      {/* Progress Indicator */}
                      <QuoteProgress
                        currentStep={currentStep}
                        onStepClick={goToStep}
                      />

                      {/* Step Content */}
                      <form onSubmit={(e) => e.preventDefault()}>
                        {/* Honeypot field for bots */}
                        <input
                          type="text"
                          name="website"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className="hidden"
                        />
                        {currentStep === 1 && (
                          <QuoteStep1 form={form} onNext={goToNextStep} />
                        )}
                        {currentStep === 2 && (
                          <QuoteStep2
                            form={form}
                            onNext={goToNextStep}
                            onPrevious={goToPreviousStep}
                          />
                        )}
                        {currentStep === 3 && (
                          <QuoteStep3
                            form={form}
                            estimate={estimate}
                            onPrevious={goToPreviousStep}
                            onSubmit={onSubmit}
                            isSubmitting={isSubmitting}
                          />
                        )}
                      </form>
                    </>
                  ) : (
                    <QuoteSuccess
                      estimate={estimate}
                      emailSent={emailSent}
                      emailError={emailError}
                      clientEmail={form.getValues("email")}
                      onOpenEmail={openEmail}
                      onOpenWhatsApp={openWhatsApp}
                      onCopyToClipboard={copyToClipboard}
                    />
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Studio Details Sidebar */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <StudioSidebar />
          </Reveal>
        </div>
      </section>
    </>
  );
}
