/**
 * Quote Form - Step 2: Project Specs
 * Project type, BHK, carpet area, timeline, scope, furniture, vastu
 */

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Controller } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import type { CompleteFormData } from "@/hooks/useQuoteForm";

interface QuoteStep2Props {
  form: UseFormReturn<CompleteFormData>;
  onNext: () => void;
  onPrevious: () => void;
}

export function QuoteStep2({ form, onNext, onPrevious }: QuoteStep2Props) {
  const {
    control,
    watch,
    formState: { errors },
  } = form;

  const projectType = watch("projectType");
  const showBHK =
    projectType === "full-home" || projectType === "single-room";
  const showCarpetArea = projectType !== "consultation";

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[color:var(--gold-deep)]">Step 2 of 3</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--midnight)]">
          Tell us about your project
        </h2>
        <div className="gold-rule mt-5 w-12" />
        <p className="mt-6 text-charcoal/75 font-light leading-relaxed max-w-md">
          These details help us prepare a preliminary estimate that reflects your needs.
        </p>
      </div>

      {/* Project Type */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Project Type</p>
        <Controller
          name="projectType"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                { value: "full-home", label: "Full Home" },
                { value: "single-room", label: "Single Room" },
                { value: "kitchen", label: "Kitchen" },
                { value: "bath", label: "Bath" },
                { value: "workspace", label: "Workspace" },
                { value: "consultation", label: "Consultation" },
              ].map((option) => (
                <label key={option.value} className="cursor-pointer">
                  <input
                    type="radio"
                    {...field}
                    value={option.value}
                    checked={field.value === option.value}
                    className="peer sr-only"
                  />
                  <span className="inline-block px-4 py-2 text-xs uppercase tracking-[0.2em] border border-[color:var(--charcoal)]/20 text-charcoal/70 hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] peer-checked:bg-[color:var(--midnight)] peer-checked:text-ivory peer-checked:border-[color:var(--midnight)] transition-all">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.projectType && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.projectType.message}
          </span>
        )}
      </div>

      {/* BHK (conditional) */}
      {showBHK && (
        <div>
          <p className="eyebrow text-charcoal/55 mb-3">BHK Configuration</p>
          <Controller
            name="bhk"
            control={control}
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <label key={num} className="cursor-pointer">
                    <input
                      type="radio"
                      value={num}
                      checked={field.value === num}
                      onChange={() => field.onChange(num)}
                      className="peer sr-only"
                    />
                    <span className="inline-block px-4 py-2 text-xs uppercase tracking-[0.2em] border border-[color:var(--charcoal)]/20 text-charcoal/70 hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] peer-checked:bg-[color:var(--gold)] peer-checked:text-[color:var(--midnight)] peer-checked:border-[color:var(--gold)] transition-all">
                      {num} BHK
                    </span>
                  </label>
                ))}
              </div>
            )}
          />
          {errors.bhk && (
            <span className="text-xs text-destructive mt-2 block" role="alert">
              {errors.bhk.message}
            </span>
          )}
        </div>
      )}

      {/* Carpet Area (conditional) */}
      {showCarpetArea && (
        <div>
          <Controller
            name="carpetArea"
            control={control}
            render={({ field }) => (
              <NumberField
                {...field}
                value={field.value || 0}
                onChange={(val) => field.onChange(val)}
                label="Carpet Area (sq ft)"
                error={errors.carpetArea?.message}
                required
              />
            )}
          />
        </div>
      )}

      {/* Timeline */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Project Timeline</p>
        <Controller
          name="timeline"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                { value: "flexible", label: "Flexible" },
                { value: "3-6-months", label: "3–6 Months" },
                { value: "6-12-months", label: "6–12 Months" },
                { value: "12-plus-months", label: "12+ Months" },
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
        {errors.timeline && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.timeline.message}
          </span>
        )}
      </div>

      {/* Scope */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Project Scope</p>
        <Controller
          name="scope"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                {
                  value: "turnkey",
                  label: "Turnkey",
                  desc: "Design + Execution + Furnishing",
                },
                {
                  value: "design-execution",
                  label: "Design + Execution",
                  desc: "No furnishing",
                },
                {
                  value: "design-only",
                  label: "Design Only",
                  desc: "Drawings & consultation",
                },
              ].map((option) => (
                <label key={option.value} className="cursor-pointer flex-1 min-w-[180px]">
                  <input
                    type="radio"
                    {...field}
                    value={option.value}
                    checked={field.value === option.value}
                    className="peer sr-only"
                  />
                  <span className="block px-4 py-3 text-xs border border-[color:var(--charcoal)]/20 text-charcoal/70 hover:border-[color:var(--gold)] peer-checked:bg-[color:var(--midnight)] peer-checked:text-ivory peer-checked:border-[color:var(--midnight)] transition-all">
                    <span className="block uppercase tracking-[0.2em] font-medium">
                      {option.label}
                    </span>
                    <span className="block mt-1 text-[0.65rem] opacity-70 normal-case tracking-normal">
                      {option.desc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.scope && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.scope.message}
          </span>
        )}
      </div>

      {/* Furniture Handling */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Existing Furniture</p>
        <Controller
          name="furniture"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                { value: "fresh", label: "Start Fresh" },
                { value: "retain", label: "Retain Existing" },
                { value: "partial", label: "Partial Retention" },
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
        {errors.furniture && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.furniture.message}
          </span>
        )}
      </div>

      {/* Vastu Requirement */}
      <div>
        <p className="eyebrow text-charcoal/55 mb-3">Vastu Consultation</p>
        <Controller
          name="vastu"
          control={control}
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {[
                { value: "no", label: "Not Required" },
                { value: "open", label: "Open to Discussion" },
                { value: "yes", label: "Yes, Required" },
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
        {errors.vastu && (
          <span className="text-xs text-destructive mt-2 block" role="alert">
            {errors.vastu.message}
          </span>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <motion.button
          whileHover={{ x: -2 }}
          whileTap={{ x: 0 }}
          type="button"
          onClick={onPrevious}
          className="group inline-flex items-center justify-center gap-3 border border-[color:var(--charcoal)]/30 px-6 py-4 text-xs uppercase tracking-[0.28em] text-charcoal hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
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
 * Number input field component
 */
interface NumberFieldProps {
  name: string;
  value: number;
  onChange: (value: number) => void;
  onBlur: () => void;
  label: string;
  error?: string;
  required?: boolean;
}

function NumberField({
  name,
  value,
  onChange,
  onBlur,
  label,
  error,
  required = false,
}: NumberFieldProps) {
  const cls =
    "peer w-full bg-transparent border-b border-[color:var(--charcoal)]/25 pt-6 pb-3 text-[color:var(--midnight)] focus:outline-none focus:border-[color:var(--gold-deep)] transition-colors placeholder-transparent";

  return (
    <label className="relative block max-w-xs">
      <input
        name={name}
        type="number"
        value={value || ""}
        onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
        onBlur={onBlur}
        placeholder={label}
        required={required}
        min={1}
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
