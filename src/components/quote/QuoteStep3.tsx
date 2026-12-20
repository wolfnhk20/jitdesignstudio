/**
 * Quote Form - Step 3: Budget & Vision with Live Estimate Display
 * Budget band, vision/requirements, live estimate preview
 */

import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { Controller } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import type { CompleteFormData } from "@/hooks/useQuoteForm";
import type { EstimateResult } from "@/lib/estimate";
import { formatCurrency } from "@/lib/estimate";

interface QuoteStep3Props {
  form: UseFormReturn<CompleteFormData>;
  estimate: EstimateResult | null;
  onPrevious: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function QuoteStep3({
  form,
  estimate,
  onPrevious,
  onSubmit,
  isSubmitting,
}: QuoteStep3Props) {
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[color:var(--gold-deep)]">Step 3 of 3</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--midnight)]">
          Your budget & estimate
        </h2>
        <div className="gold-rule mt-5 w-12" />
        <p className="mt-6 text-charcoal/75 font-light leading-relaxed max-w-md">
          Here's a preliminary estimate based on the details you entered. Tell us what
          matters most to you so we can discuss the scope properly.
        </p>
      </div>

      {/* Live Estimate Display */}
      {estimate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 0.84, 0.24, 1] }}
          className="relative bg-[color:var(--midnight)] text-ivory p-8 md:p-10 overflow-hidden"
        >
          <div className="absolute inset-0 ambient-glow opacity-60" />
          <div className="relative">
            <p className="eyebrow text-[color:var(--gold)]">Preliminary Estimate</p>
            <div className="mt-4 flex items-baseline gap-3">
              <h3 className="font-display text-4xl md:text-5xl text-ivory">
                {estimate.range}
              </h3>
            </div>
            <p className="mt-4 text-sm text-ivory/70 font-light leading-relaxed max-w-lg">
              This is an indicative range based on your project scope. The final quote will
              be refined after our initial consultation and site visit.
            </p>

            {estimate.breakdown.length > 0 && (
              <div className="mt-6 pt-6 border-t border-[color:var(--gold)]/20">
                <p className="eyebrow !text-[0.6rem] text-[color:var(--gold)]/70 mb-4">
                  Breakdown
                </p>
                <ul className="space-y-2.5">
                  {estimate.breakdown.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between text-sm text-ivory/85"
                    >
                      <span className="font-light">{item.item}</span>
                      <span className="font-medium tracking-wide">
                        {formatCurrency(item.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-[color:var(--gold)]/20">
              <p className="text-xs text-ivory/60 font-light">
                Reference: <span className="text-[color:var(--gold)] tracking-wider">{estimate.referenceId}</span>
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Budget Band */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Your Budget Range</p>
        <Controller
          name="budgetBand"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                { value: "under-15L", label: "Under ₹15 L" },
                { value: "15-30L", label: "₹15 L – ₹30 L" },
                { value: "30-60L", label: "₹30 L – ₹60 L" },
                { value: "60L-1Cr", label: "₹60 L – ₹1 Cr" },
                { value: "1Cr-plus", label: "₹1 Cr+" },
              ].map((option) => (
                <label key={option.value} className="cursor-pointer">
                  <input
                    type="radio"
                    {...field}
                    value={option.value}
                    checked={field.value === option.value}
                    className="peer sr-only"
                  />
                  <span className="inline-block px-4 py-2 text-xs uppercase tracking-[0.2em] border border-[color:var(--charcoal)]/20 text-charcoal/70 hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] peer-checked:bg-[color:var(--gold)] peer-checked:text-[color:var(--midnight)] peer-checked:border-[color:var(--gold)] transition-all">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.budgetBand && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.budgetBand.message}
          </span>
        )}
      </div>

      {/* Vision / Requirements */}
      <div>
        <Controller
          name="vision"
          control={control}
          render={({ field }) => (
            <TextareaField
              {...field}
              label="Tell us what you need"
              placeholder="What isn't working in the space now? What would you like to keep or change?"
              error={errors.vision?.message}
              required
            />
          )}
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <motion.button
          whileHover={{ x: -2 }}
          whileTap={{ x: 0 }}
          type="button"
          onClick={onPrevious}
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-3 border border-[color:var(--charcoal)]/30 px-6 py-4 text-xs uppercase tracking-[0.28em] text-charcoal hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Previous
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-3 bg-[color:var(--midnight)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-ivory hover:bg-[color:var(--royal)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Processing..." : "Submit Enquiry"}
          <Send
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </motion.button>
      </div>

      <p className="text-xs text-charcoal/55 text-center">
        After submission, we'll email your project details and provide
        email and WhatsApp options if automatic delivery is unavailable.
      </p>
    </div>
  );
}

/**
 * Textarea field component
 */
interface TextareaFieldProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: () => void;
  label: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

function TextareaField({
  name,
  value,
  onChange,
  onBlur,
  label,
  placeholder,
  error,
  required = false,
}: TextareaFieldProps) {
  const cls =
    "peer w-full bg-transparent border-b border-[color:var(--charcoal)]/25 pt-6 pb-3 text-[color:var(--midnight)] focus:outline-none focus:border-[color:var(--gold-deep)] transition-colors placeholder-transparent resize-none";

  return (
    <label className="relative block">
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder || label}
        required={required}
        rows={5}
        className={cls}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      <span className="pointer-events-none absolute left-0 top-1 eyebrow !text-[0.6rem] text-charcoal/55 transition-all peer-placeholder-shown:top-7 peer-placeholder-shown:!text-sm peer-placeholder-shown:!tracking-normal peer-placeholder-shown:normal-case peer-placeholder-shown:text-charcoal/45 peer-focus:top-1 peer-focus:!text-[0.6rem] peer-focus:!tracking-[0.28em] peer-focus:uppercase peer-focus:text-[color:var(--gold-deep)]">
        {label}
      </span>
      {error && (
        <span
          id={`${name}-error`}
          className="absolute -bottom-5 left-0 text-xs text-destructive"
          role="alert"
        >
          {error}
        </span>
      )}
    </label>
  );
}
