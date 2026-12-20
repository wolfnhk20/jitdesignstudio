/**
 * Quote Form - Progress Indicator
 * Visual 3-step progress bar with step labels
 */

import { motion } from "framer-motion";
import type { FormStep } from "@/hooks/useQuoteForm";

interface QuoteProgressProps {
  currentStep: FormStep;
  onStepClick?: (step: FormStep) => void;
}

const STEPS = [
  { step: 1 as FormStep, label: "Personal Details" },
  { step: 2 as FormStep, label: "Project Specs" },
  { step: 3 as FormStep, label: "Budget & Vision" },
];

export function QuoteProgress({ currentStep, onStepClick }: QuoteProgressProps) {
  return (
    <div className="w-full mb-10" role="navigation" aria-label="Form progress">
      {/* Step Labels */}
      <div className="flex items-center justify-between mb-4">
        {STEPS.map((s, idx) => {
          const isActive = currentStep === s.step;
          const isCompleted = currentStep > s.step;
          const isClickable = onStepClick && (isCompleted || isActive);

          return (
            <button
              key={s.step}
              type="button"
              onClick={isClickable ? () => onStepClick(s.step) : undefined}
              disabled={!isClickable}
              className={`flex-1 text-center transition-all ${
                isClickable ? "cursor-pointer" : "cursor-default"
              }`}
              aria-current={isActive ? "step" : undefined}
            >
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1 : 0.95,
                  opacity: isActive ? 1 : isCompleted ? 0.7 : 0.5,
                }}
                transition={{ duration: 0.3, ease: [0.16, 0.84, 0.24, 1] }}
              >
                <span
                  className={`block text-xs uppercase tracking-[0.25em] transition-colors ${
                    isActive
                      ? "text-[color:var(--gold-deep)] font-medium"
                      : isCompleted
                        ? "text-[color:var(--royal)]"
                        : "text-charcoal/40"
                  }`}
                >
                  {s.label}
                </span>
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 bg-[color:var(--charcoal)]/10 overflow-hidden">
        {/* Background segments */}
        <div className="absolute inset-0 flex">
          {STEPS.map((s, idx) => (
            <div
              key={s.step}
              className={`flex-1 transition-colors duration-500 ${
                currentStep > s.step
                  ? "bg-[color:var(--gold)]/30"
                  : currentStep === s.step
                    ? "bg-[color:var(--gold)]/15"
                    : "bg-transparent"
              }`}
            />
          ))}
        </div>

        {/* Active progress fill */}
        <motion.div
          className="absolute inset-y-0 left-0 bg-[color:var(--gold)]"
          initial={{ width: "0%" }}
          animate={{
            width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
          }}
          transition={{ duration: 0.6, ease: [0.16, 0.84, 0.24, 1] }}
        />

        {/* Step indicators (circles) */}
        <div className="absolute inset-0 flex items-center justify-between px-1">
          {STEPS.map((s, idx) => {
            const isActive = currentStep === s.step;
            const isCompleted = currentStep > s.step;

            return (
              <motion.div
                key={s.step}
                initial={false}
                animate={{
                  scale: isActive ? 1.2 : 1,
                }}
                transition={{ duration: 0.3, ease: [0.16, 0.84, 0.24, 1] }}
                className={`relative z-10 h-3 w-3 rounded-full border-2 transition-colors ${
                  isActive
                    ? "bg-[color:var(--gold)] border-[color:var(--gold)] shadow-[0_0_0_4px_rgba(233,193,118,0.2)]"
                    : isCompleted
                      ? "bg-[color:var(--gold)] border-[color:var(--gold)]"
                      : "bg-white border-[color:var(--charcoal)]/25"
                }`}
                aria-hidden="true"
              />
            );
          })}
        </div>
      </div>

      {/* Step counter for screen readers */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1]?.label}
      </div>
    </div>
  );
}
