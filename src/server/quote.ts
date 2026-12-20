/**
 * Server Function: Send Quote Emails via Resend
 * This runs on the server and sends both client and internal emails
 */

import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";
import { calculateEstimate, type QuoteFormData } from "@/lib/estimate";
import {
  getClientEmailHTML,
  getClientEmailText,
  getInternalEmailHTML,
  getInternalEmailText,
} from "@/server/email-templates";

const quoteInputSchema = z.object({
  formData: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().email().max(254),
    phone: z.string().min(10).max(30),
    location: z.string().trim().min(2).max(200),
    projectType: z.enum(["full-home", "single-room", "kitchen", "bath", "workspace", "consultation"]),
    bhk: z.number().min(1).max(10).optional(),
    carpetArea: z.number().min(1).max(100000).optional(),
    timeline: z.string().min(1).max(80),
    scope: z.enum(["turnkey", "design-execution", "design-only"]),
    furniture: z.enum(["retain", "fresh", "partial"]),
    vastu: z.enum(["yes", "no", "open"]),
    budgetBand: z.enum(["under-15L", "15-30L", "30-60L", "60L-1Cr", "1Cr-plus"]),
    vision: z.string().trim().min(10).max(5000),
  }),
  estimate: z.object({ referenceId: z.string().regex(/^JIT-\d{8}-[A-Z0-9]{4}$/) }),
  website: z.string().max(0).optional(),
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);

/**
 * Server function to send quote emails
 */
export const sendQuoteEmail = createServerFn({ method: "POST" })
  .inputValidator(quoteInputSchema)
  .handler(async ({ data }) => {
  const { formData } = data;
  const estimate = {
    ...calculateEstimate(formData),
    referenceId: data.estimate.referenceId,
  };
  const safeFormData: QuoteFormData = {
    ...formData,
    name: escapeHtml(formData.name),
    email: escapeHtml(formData.email),
    phone: escapeHtml(formData.phone),
    location: escapeHtml(formData.location),
    timeline: escapeHtml(formData.timeline),
    vision: escapeHtml(formData.vision),
  };


  try {
    // Initialize Resend with API key from environment
    const resendApiKey = process.env.RESEND_API_KEY;


    if (!resendApiKey) {
      console.error("❌ RESEND_API_KEY not found in environment variables");
      throw new Error("Email service not configured. Please contact us directly.");
    }

    const resend = new Resend(resendApiKey);

    // ===========================================
    // EMAIL CONFIGURATION
    // ===========================================

    // ✅ PRODUCTION EMAILS (using verified jitdesignstudio.in domain)
    const FROM_EMAIL = "contact@jitdesignstudio.in"; // Verified domain email
    const CLIENT_EMAIL = formData.email; // Client's actual email from form
    const INTERNAL_EMAIL =
      process.env.STUDIO_NOTIFICATION_EMAIL || "ayushkulal20@gmail.com"; // Internal team copy

    // 🧪 TEST FALLBACK (if domain not working, use Resend's test domain)
    // const FROM_EMAIL = "onboarding@resend.dev"; // Resend's test domain
    // const CLIENT_EMAIL = formData.email;
    // const INTERNAL_EMAIL = "ayushkulal20@gmail.com";


    // ===========================================
    // SEND EMAIL 1: Client Acknowledgment
    // ===========================================


    const clientEmailResult = await resend.emails.send({
      from: `JIT Design Studio <${FROM_EMAIL}>`,
      to: [CLIENT_EMAIL],
      subject: `Your Project Estimate - ${estimate.referenceId}`,
      html: getClientEmailHTML(safeFormData, estimate),
      text: getClientEmailText(formData, estimate),
      replyTo: FROM_EMAIL,
    });

    if (clientEmailResult.error) {
      console.error("❌ Client email failed:", clientEmailResult.error);
      throw new Error(`Failed to send client email: ${clientEmailResult.error.message}`);
    }


    // ===========================================
    // SEND EMAIL 2: Internal Team Notification
    // ===========================================


    const internalEmailResult = await resend.emails.send({
      from: `Quote System <${FROM_EMAIL}>`,
      to: [INTERNAL_EMAIL],
      subject: `🔔 New Quote Enquiry - ${estimate.referenceId} - ${formData.name}`,
      html: getInternalEmailHTML(safeFormData, estimate),
      text: getInternalEmailText(formData, estimate),
      replyTo: formData.email, // Reply goes directly to client
    });

    if (internalEmailResult.error) {
      console.error("❌ Internal email failed:", internalEmailResult.error);
      throw new Error("We could not notify the studio. Please use the email or WhatsApp option.");
    }

    // ===========================================
    // RESPONSE
    // ===========================================

    const response = {
      success: true,
      message: "Emails sent successfully",
      clientEmailId: clientEmailResult.data?.id,
      internalEmailId: internalEmailResult.data?.id,
      sentTo: CLIENT_EMAIL,
      referenceId: estimate.referenceId,
    };

    return response;
  } catch (error) {
    console.error("❌ Error in sendQuoteEmail:", error);

    throw new Error(
      error instanceof Error ? error.message : "Failed to send emails"
    );
  }
});
