/**
 * Server Function: Send Contact Form Emails via Resend
 * This runs on the server and sends both client acknowledgment and internal notification
 */

import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const contactInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().email().max(254),
  phone: z.string().min(10).max(30),
  message: z.string().trim().min(2).max(5000),
  website: z.string().max(0).optional(),
});

const toWhatsAppNumber = (rawPhone: string): string => {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);

/**
 * Server function to send contact emails
 */
export const sendContactEmail = createServerFn({ method: "POST" })
  .inputValidator(contactInputSchema)
  .handler(async ({ data }) => {
  const safeData: ContactFormData = {
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    message: escapeHtml(data.message),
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
    const FROM_EMAIL = "contact@jitdesignstudio.in"; // Verified domain email
    const CLIENT_EMAIL = data.email; // Client's actual email from form
    const INTERNAL_EMAIL =
      process.env.STUDIO_NOTIFICATION_EMAIL || "ayushkulal20@gmail.com"; // Internal team copy


    // ===========================================
    // SEND EMAIL 1: Client Acknowledgment
    // ===========================================


    const clientEmailResult = await resend.emails.send({
      from: `JIT Design Studio <${FROM_EMAIL}>`,
      to: [CLIENT_EMAIL],
      subject: `We received your message - JIT Design Studio`,
      html: getClientEmailHTML(safeData),
      text: getClientEmailText(data),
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
      from: `Contact Form <${FROM_EMAIL}>`,
      to: [INTERNAL_EMAIL],
      subject: `🔔 New Contact Form Message - ${data.name}`,
      html: getInternalEmailHTML(safeData, data.phone),
      text: getInternalEmailText(data),
      replyTo: data.email, // Reply goes directly to client
    });

    if (internalEmailResult.error) {
      console.error("❌ Internal email failed:", internalEmailResult.error);
      throw new Error("We could not notify the studio. Please contact us directly.");
    }

    // ===========================================
    // RESPONSE
    // ===========================================

    const response = {
      success: true,
      message: "Message sent successfully",
      clientEmailId: clientEmailResult.data?.id,
      internalEmailId: internalEmailResult.data?.id,
      sentTo: CLIENT_EMAIL,
    };

    return response;
  } catch (error) {
    console.error("❌ Error in sendContactEmail:", error);

    throw new Error(
      error instanceof Error ? error.message : "Failed to send message"
    );
  }
});

// ===========================================
// EMAIL TEMPLATES
// ===========================================

function getClientEmailHTML(data: ContactFormData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Us</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f0; color: #1a1a1a;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f0;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
          
          <!-- Header with gold accent -->
          <tr>
            <td style="padding: 0; background: linear-gradient(135deg, #0c141e 0%, #1a2332 100%);">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="padding: 40px 40px 30px;">
                    <h1 style="margin: 0; font-size: 32px; font-weight: 300; color: #f5f5f0; letter-spacing: -0.5px;">
                      Thank You
                    </h1>
                    <div style="margin-top: 8px; height: 2px; width: 60px; background: linear-gradient(90deg, #e9c176 0%, #d4a853 100%);"></div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body content -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #2a2a2a;">
                Hi <strong>${data.name}</strong>,
              </p>
              
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #2a2a2a;">
                We've received your message and appreciate you reaching out to JIT Design Studio.
              </p>

              <div style="margin: 30px 0; padding: 20px; background-color: #fafaf8; border-left: 3px solid #e9c176;">
                <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #8b7355; text-transform: uppercase; letter-spacing: 0.5px;">
                  Your Message
                </p>
                <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #3a3a3a; font-style: italic;">
                  "${data.message}"
                </p>
              </div>

              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #2a2a2a;">
                One of our team members will get back to you within <strong>one working day</strong>. 
                In the meantime, feel free to explore our portfolio or give us a call if your matter is urgent.
              </p>

              <!-- Contact info -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 30px 0;">
                <tr>
                  <td style="padding: 15px 0; border-top: 1px solid #e5e5e0; border-bottom: 1px solid #e5e5e0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #5a5a5a;">
                          <strong style="color: #2a2a2a;">Phone:</strong> +91 96573 39991
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #5a5a5a;">
                          <strong style="color: #2a2a2a;">Email:</strong> contact@jitdesignstudio.in
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 14px; color: #5a5a5a;">
                          <strong style="color: #2a2a2a;">Location:</strong> Dhankawadi, Pune
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin: 30px 0 0; font-size: 15px; line-height: 1.6; color: #5a5a5a; font-style: italic;">
                — The JIT Design Studio Team
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #fafaf8; border-top: 1px solid #e5e5e0;">
              <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #8a8a80; text-align: center;">
                JIT Design Studio · Dhankawadi, Pune, Maharashtra 411043<br>
                <a href="https://jitdesignstudio.in" style="color: #e9c176; text-decoration: none;">jitdesignstudio.in</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function getClientEmailText(data: ContactFormData): string {
  return `
Thank You for Contacting Us

Hi ${data.name},

We've received your message and appreciate you reaching out to JIT Design Studio.

YOUR MESSAGE:
"${data.message}"

One of our team members will get back to you within one working day. In the meantime, feel free to explore our portfolio or give us a call if your matter is urgent.

CONTACT INFORMATION:
Phone: +91 96573 39991
Email: contact@jitdesignstudio.in
Location: Dhankawadi, Pune

— The JIT Design Studio Team

JIT Design Studio
Dhankawadi, Pune, Maharashtra 411043
https://jitdesignstudio.in
  `;
}

function getInternalEmailHTML(data: ContactFormData, rawPhone: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f0; color: #1a1a1a;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f0;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="padding: 30px 40px; background: linear-gradient(135deg, #e9c176 0%, #d4a853 100%);">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #0c141e;">
                🔔 New Contact Form Message
              </h1>
            </td>
          </tr>

          <!-- Contact details -->
          <tr>
            <td style="padding: 40px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="padding: 0 0 20px;">
                    <h2 style="margin: 0 0 20px; font-size: 18px; font-weight: 600; color: #0c141e; border-bottom: 2px solid #e9c176; padding-bottom: 10px;">
                      Contact Information
                    </h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding: 8px 0; font-size: 15px;">
                          <strong style="color: #5a5a5a; display: inline-block; width: 80px;">Name:</strong>
                          <span style="color: #2a2a2a;">${data.name}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 15px;">
                          <strong style="color: #5a5a5a; display: inline-block; width: 80px;">Email:</strong>
                          <a href="mailto:${data.email}" style="color: #e9c176; text-decoration: none;">${data.email}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-size: 15px;">
                          <strong style="color: #5a5a5a; display: inline-block; width: 80px;">Phone:</strong>
                          <a href="tel:${data.phone}" style="color: #e9c176; text-decoration: none;">${data.phone}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Message -->
                <tr>
                  <td style="padding: 20px 0 0;">
                    <h2 style="margin: 0 0 15px; font-size: 18px; font-weight: 600; color: #0c141e; border-bottom: 2px solid #e9c176; padding-bottom: 10px;">
                      Message
                    </h2>
                    <div style="padding: 20px; background-color: #fafaf8; border-left: 4px solid #e9c176; font-size: 15px; line-height: 1.7; color: #2a2a2a;">
                      ${data.message.replace(/\n/g, '<br>')}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Action buttons -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 30px 0 0;">
                <tr>
                  <td>
                    <a href="mailto:${data.email}" style="display: inline-block; padding: 12px 24px; background-color: #e9c176; color: #0c141e; text-decoration: none; font-weight: 600; font-size: 14px; border-radius: 4px;">
                      Reply via Email
                    </a>
                  </td>
                  <td style="padding-left: 10px;">
                    <a href="https://wa.me/${toWhatsAppNumber(rawPhone)}?text=Hi%20${encodeURIComponent(data.name)}" style="display: inline-block; padding: 12px 24px; background-color: #0c141e; color: #f5f5f0; text-decoration: none; font-weight: 600; font-size: 14px; border-radius: 4px;">
                      WhatsApp Client
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #fafaf8; border-top: 1px solid #e5e5e0;">
              <p style="margin: 0; font-size: 12px; color: #8a8a80;">
                Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function getInternalEmailText(data: ContactFormData): string {
  return `
NEW CONTACT FORM MESSAGE

CONTACT INFORMATION:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

MESSAGE:
${data.message}

---
Reply to: ${data.email}
Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
  `;
}
