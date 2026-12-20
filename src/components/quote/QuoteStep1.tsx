/**
 * Quote Form - Step 1: Personal Details
 * Name, email, phone, project location
 */

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Controller } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import type { CompleteFormData } from "@/hooks/useQuoteForm";

interface QuoteStep1Props {
  form: UseFormReturn<CompleteFormData>;
  onNext: () => void;
}

export function QuoteStep1({ form, onNext }: QuoteStep1Props) {
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[color:var(--gold-deep)]">Step 1 of 3</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--midnight)]">
          Let's begin with you
        </h2>
        <div className="gold-rule mt-5 w-12" />
        <p className="mt-6 text-charcoal/75 font-light leading-relaxed max-w-md">
          A few details so we can reach you and prepare for our first conversation.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              label="Your Name"
              error={errors.name?.message}
              required
            />
          )}
        />
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              type="email"
              label="Email Address"
              error={errors.email?.message}
              required
            />
          )}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              type="tel"
              label="Phone Number"
              error={errors.phone?.message}
              required
            />
          )}
        />
        <Controller
          name="location"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              label="Project Location"
              placeholder="e.g., Koregaon Park, Pune"
              error={errors.location?.message}
              required
            />
          )}
        />
      </div>

      <div className="flex justify-end pt-4">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          type="button"
          onClick={onNext}
          className="group inline-flex items-center justify-center gap-3 bg-[color:var(--midnight)] px-8 py-4 text-xs uppercase tracking-[0.28em] text-ivory hover:bg-[color:var(--royal)] transition-colors"
        >
          Next Step
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </motion.button>
      </div>
    </div>
  );
}

/**
 * Form field component (reuses existing contact page pattern)
 */
interface FormFieldProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

function FormField({
  name,
  value,
  onChange,
  onBlur,
  label,
  type = "text",
  placeholder,
  error,
  required = false,
}: FormFieldProps) {
  const cls =
    "peer w-full bg-transparent border-b border-[color:var(--charcoal)]/25 pt-6 pb-3 text-[color:var(--midnight)] focus:outline-none focus:border-[color:var(--gold-deep)] transition-colors placeholder-transparent";

  return (
    <label className="relative block">
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder || label}
        required={required}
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
