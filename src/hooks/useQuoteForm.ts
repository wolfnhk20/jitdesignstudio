/**
 * Multi-Step Quote Form State Management
 * Manages form state, validation, step transitions, and estimate calculation
 */

import { useState, useMemo, useRef } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  type ProjectType,
  type QuoteFormData,
  type EstimateResult,
  calculateEstimate,
  generateReferenceId,
  formatEstimateForEmail,
  formatEstimateForWhatsApp,
} from "@/lib/estimate";
import { sendQuoteEmail } from "@/server/quote";

/**
 * STEP 1 SCHEMA - Personal Details
 */
export const personalDetailsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone must be at least 10 digits")
    .regex(/^[0-9+\s()-]+$/, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your project location"),
});

export type PersonalDetailsData = z.infer<typeof personalDetailsSchema>;

/**
 * STEP 2 SCHEMA - Project Specs
 */
export const projectSpecsSchema = z.object({
  projectType: z.enum([
    "full-home",
    "single-room",
    "kitchen",
    "bath",
    "workspace",
    "consultation",
  ]),
  bhk: z.number().min(1).max(10).optional(),
  carpetArea: z.number().min(1).optional(),
  timeline: z.string().min(1, "Please select a timeline"),
  scope: z.enum(["turnkey", "design-execution", "design-only"]),
  furniture: z.enum(["retain", "fresh", "partial"]),
  vastu: z.enum(["yes", "no", "open"]),
});

export type ProjectSpecsData = z.infer<typeof projectSpecsSchema>;

/**
 * STEP 3 SCHEMA - Budget & Vision
 */
export const budgetVisionSchema = z.object({
  budgetBand: z.enum(["under-15L", "15-30L", "30-60L", "60L-1Cr", "1Cr-plus"]),
  vision: z.string().min(10, "Please tell us a bit more about your vision (at least 10 characters)"),
});

export type BudgetVisionData = z.infer<typeof budgetVisionSchema>;

/**
 * COMPLETE FORM SCHEMA (union of all steps)
 */
export const completeFormSchema = personalDetailsSchema
  .merge(projectSpecsSchema)
  .merge(budgetVisionSchema);

export type CompleteFormData = z.infer<typeof completeFormSchema>;

/**
 * FORM STEPS
 */
export type FormStep = 1 | 2 | 3;

export interface UseQuoteFormReturn {
  // Current step
  currentStep: FormStep;
  isFirstStep: boolean;
  isLastStep: boolean;

  // React Hook Form instance
  form: UseFormReturn<CompleteFormData>;

  // Navigation
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  goToStep: (step: FormStep) => void;

  // Validation
  validateCurrentStep: () => Promise<boolean>;

  // Estimate
  estimate: EstimateResult | null;
  hasEstimate: boolean;

  // Submission
  handleSubmit: (onSuccess: () => void, website?: string) => void;
  isSubmitting: boolean;
  emailSent: boolean;
  emailError: string | null;

  // Submission actions
  openEmail: () => void;
  openWhatsApp: () => void;
  copyToClipboard: () => Promise<boolean>;
}

/**
 * Multi-step quote form hook
 */
export function useQuoteForm(initialProjectType?: ProjectType): UseQuoteFormReturn {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const referenceIdRef = useRef<string>(generateReferenceId());

  // Initialize React Hook Form with complete schema
  const form = useForm<CompleteFormData>({
    resolver: zodResolver(completeFormSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      projectType: initialProjectType ?? "full-home",
      bhk: 2,
      carpetArea: 1000,
      timeline: "flexible",
      scope: "turnkey",
      furniture: "fresh",
      vastu: "no",
      budgetBand: "15-30L",
      vision: "",
    },
  });

  const formData = form.watch();
  const { projectType, carpetArea, scope, furniture, vastu } = formData;

  // Calculate estimate reactively based on current form data
  const estimate = useMemo<EstimateResult | null>(() => {
    // Only calculate if we have minimum required data
    if (!projectType) return null;

    try {
      return calculateEstimate(
        { projectType, carpetArea, scope, furniture, vastu },
        referenceIdRef.current
      );
    } catch {
      return null;
    }
  }, [
    projectType,
    carpetArea,
    scope,
    furniture,
    vastu,
  ]);

  const hasEstimate = estimate !== null;

  // Step navigation helpers
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === 3;

  /**
   * Validate current step fields only
   */
  const validateCurrentStep = async (): Promise<boolean> => {
    let fieldsToValidate: (keyof CompleteFormData)[] = [];

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["name", "email", "phone", "location"];
        break;
      case 2:
        fieldsToValidate = [
          "projectType",
          "timeline",
          "scope",
          "furniture",
          "vastu",
        ];
        // Conditionally validate bhk and carpetArea
        if (formData.projectType !== "consultation") {
          fieldsToValidate.push("carpetArea");
        }
        if (
          formData.projectType === "full-home" ||
          formData.projectType === "single-room"
        ) {
          fieldsToValidate.push("bhk");
        }
        break;
      case 3:
        fieldsToValidate = ["budgetBand", "vision"];
        break;
    }

    const result = await form.trigger(fieldsToValidate);
    return result;
  };

  /**
   * Navigate to next step (with validation)
   */
  const goToNextStep = async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;

    if (currentStep < 3) {
      setCurrentStep((prev) => (prev + 1) as FormStep);
    }
  };

  /**
   * Navigate to previous step (no validation)
   */
  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as FormStep);
    }
  };

  /**
   * Navigate to specific step (no validation)
   */
  const goToStep = (step: FormStep) => {
    setCurrentStep(step);
  };

  /**
   * Open email client with pre-filled data
   */
  const openEmail = () => {
    if (!estimate) return;

    const data = form.getValues() as QuoteFormData;
    const emailBody = formatEstimateForEmail(data, estimate);
    const subject = encodeURIComponent(
      `Project Enquiry - ${estimate.referenceId}`
    );
    const body = encodeURIComponent(emailBody);

    // Use the correct email from the contact page
    window.open(
      `mailto:contact@jitdesignstudio.in?subject=${subject}&body=${body}`,
      "_blank"
    );
  };

  /**
   * Open WhatsApp with pre-filled message
   */
  const openWhatsApp = () => {
    if (!estimate) return;

    const data = form.getValues() as QuoteFormData;
    const message = formatEstimateForWhatsApp(data, estimate);
    const encoded = encodeURIComponent(message);

    // WhatsApp number from contact page: +919657339991
    window.open(`https://wa.me/919657339991?text=${encoded}`, "_blank");
  };

  /**
   * Copy full estimate to clipboard
   */
  const copyToClipboard = async (): Promise<boolean> => {
    if (!estimate) return false;

    const data = form.getValues() as QuoteFormData;
    const text = formatEstimateForEmail(data, estimate);

    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      return success;
    }
  };

  /**
   * Handle final form submission with automatic email sending
   */
  const handleSubmit = (onSuccess: () => void, website = "") => {
    form.handleSubmit(async (data) => {
      setIsSubmitting(true);
      setEmailError(null);

      // Validate all fields one final time
      const isValid = await form.trigger();
      if (!isValid) {
        setIsSubmitting(false);
        return;
      }


      try {
        // Call server function to send emails automatically via Resend
        const result = await sendQuoteEmail({
          data: {
            formData: data,
            estimate: estimate!,
            website,
          },
        });

        if (!result?.success) {
          throw new Error("Email delivery failed");
        }

        // Success - emails sent automatically
        setEmailSent(true);
        setIsSubmitting(false);
        onSuccess();
      } catch (error) {
        // Error - log it and still proceed to success screen
        // User can use fallback mailto/WhatsApp buttons
        console.error("❌ Client-side error:", error);
        setEmailError(
          error instanceof Error
            ? error.message
            : "Failed to send automatic emails"
        );
        setEmailSent(false);
        setIsSubmitting(false);

        // Still show success screen - fallback buttons available
        onSuccess();
      }
    })();
  };

  return {
    currentStep,
    isFirstStep,
    isLastStep,
    form,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    validateCurrentStep,
    estimate,
    hasEstimate,
    handleSubmit,
    isSubmitting,
    emailSent,
    emailError,
    openEmail,
    openWhatsApp,
    copyToClipboard,
  };
}
