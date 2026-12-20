/**
 * Email Templates for Quote Submissions
 * HTML and plain text versions for client and internal team
 */

import type { QuoteFormData, EstimateResult } from "@/lib/estimate";
import { formatCurrency } from "@/lib/estimate";

/**
 * CLIENT ACKNOWLEDGMENT EMAIL
 * Sent to the client confirming receipt of their enquiry
 */
export function getClientEmailHTML(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your JIT Design Studio Estimate</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f3f0; color: #0c141e;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f3f0; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 0; box-shadow: 0 4px 20px rgba(8, 12, 30, 0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #0c141e; padding: 40px 40px 30px; text-align: center;">
              <h1 style="margin: 0; font-size: 32px; font-weight: 400; color: #e9c176; font-family: 'Bodoni Moda', Georgia, serif; letter-spacing: 0.05em;">
                JIT · <em style="font-style: italic; font-weight: 300;">Design Studio</em>
              </h1>
              <p style="margin: 10px 0 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; color: rgba(233, 193, 118, 0.7);">
                Pune · Est. Interiors
              </p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding: 40px 40px 20px;">
              <h2 style="margin: 0 0 20px; font-size: 24px; font-weight: 400; color: #0c141e; font-family: 'Bodoni Moda', Georgia, serif;">
                Thank you, ${data.name}
              </h2>
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #34343c; font-weight: 300;">
                We've received your project enquiry and are excited to learn more about the home you're picturing. Here's the preliminary estimate we discussed:
              </p>
            </td>
          </tr>

          <!-- Estimate Box -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0c141e; padding: 30px; border-radius: 0;">
                <tr>
                  <td>
                    <p style="margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; color: #e9c176;">
                      Your Preliminary Estimate
                    </p>
                    <p style="margin: 0 0 15px; font-size: 32px; font-weight: 400; color: #f5f3f0; font-family: 'Bodoni Moda', Georgia, serif;">
                      ${estimate.range}
                    </p>
                    <p style="margin: 0 0 20px; font-size: 13px; line-height: 1.5; color: rgba(245, 243, 240, 0.7); font-weight: 300;">
                      This is an indicative range based on your project details. The final quote will be refined after our initial consultation and site visit.
                    </p>
                    ${
                      estimate.breakdown.length > 0
                        ? `
                    <div style="border-top: 1px solid rgba(233, 193, 118, 0.2); padding-top: 20px; margin-top: 20px;">
                      <p style="margin: 0 0 12px; font-size: 10px; text-transform: uppercase; letter-spacing: 0.3em; color: rgba(233, 193, 118, 0.7);">
                        Breakdown
                      </p>
                      ${estimate.breakdown
                        .map(
                          (item) => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                          <span style="font-size: 14px; color: rgba(245, 243, 240, 0.85); font-weight: 300;">${item.item}</span>
                          <span style="font-size: 14px; color: rgba(245, 243, 240, 0.85); font-weight: 400;">${formatCurrency(item.amount)}</span>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                    `
                        : ""
                    }
                    <div style="border-top: 1px solid rgba(233, 193, 118, 0.2); padding-top: 15px; margin-top: 20px;">
                      <p style="margin: 0; font-size: 12px; color: rgba(245, 243, 240, 0.6); font-weight: 300;">
                        Reference: <span style="color: #e9c176; letter-spacing: 0.05em;">${estimate.referenceId}</span>
                      </p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- What's Next -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <h3 style="margin: 0 0 15px; font-size: 18px; font-weight: 400; color: #0c141e; font-family: 'Bodoni Moda', Georgia, serif;">
                What happens next?
              </h3>
              <ol style="margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.8; color: #34343c; font-weight: 300;">
                <li style="margin-bottom: 10px;">We'll review your details and reach out within one working day to schedule an initial consultation.</li>
                <li style="margin-bottom: 10px;">During our first meeting, we'll discuss your vision, timeline, and any specific requirements in detail.</li>
                <li style="margin-bottom: 10px;">If we're a good fit, we'll arrange a site visit to refine the estimate and begin the design process.</li>
              </ol>
            </td>
          </tr>

          <!-- Contact Info -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f9f8f6; border-top: 1px solid #e5e2dd;">
              <p style="margin: 0 0 15px; font-size: 14px; line-height: 1.6; color: #34343c; font-weight: 300;">
                In the meantime, feel free to reach out if you have any questions:
              </p>
              <p style="margin: 0 0 5px; font-size: 14px; color: #34343c;">
                <strong style="font-weight: 500;">Phone:</strong> <a href="tel:+919657339991" style="color: #0c141e; text-decoration: none;">+91 96573 39991</a>
              </p>
              <p style="margin: 0 0 5px; font-size: 14px; color: #34343c;">
                <strong style="font-weight: 500;">Email:</strong> <a href="mailto:contact@jitdesignstudio.in" style="color: #0c141e; text-decoration: none;">contact@jitdesignstudio.in</a>
              </p>
              <p style="margin: 0; font-size: 14px; color: #34343c;">
                <strong style="font-weight: 500;">Instagram:</strong> <a href="https://www.instagram.com/jit_design_studio/" style="color: #0c141e; text-decoration: none;">@jit_design_studio</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #0c141e;">
              <p style="margin: 0 0 10px; font-size: 12px; color: rgba(245, 243, 240, 0.6); font-weight: 300;">
                JIT Design Studio · Dhankawadi, Pune, Maharashtra 411043
              </p>
              <p style="margin: 0; font-size: 11px; color: rgba(245, 243, 240, 0.4);">
                © ${new Date().getFullYear()} JIT Design Studio. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function getClientEmailText(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  return `
JIT DESIGN STUDIO
Pune · Est. Interiors

Thank you, ${data.name}!

We've received your project enquiry and are excited to learn more about the home you're picturing. Here's the preliminary estimate we discussed:

YOUR PRELIMINARY ESTIMATE
${estimate.range}

This is an indicative range based on your project details. The final quote will be refined after our initial consultation and site visit.

${
  estimate.breakdown.length > 0
    ? `
BREAKDOWN
${estimate.breakdown.map((item) => `  ${item.item}: ${formatCurrency(item.amount)}`).join("\n")}
`
    : ""
}
Reference: ${estimate.referenceId}

WHAT HAPPENS NEXT?

1. We'll review your details and reach out within one working day to schedule an initial consultation.
2. During our first meeting, we'll discuss your vision, timeline, and any specific requirements in detail.
3. If we're a good fit, we'll arrange a site visit to refine the estimate and begin the design process.

CONTACT US

Phone: +91 96573 39991
Email: contact@jitdesignstudio.in
Instagram: @jit_design_studio

---
JIT Design Studio
Dhankawadi, Pune, Maharashtra 411043
© ${new Date().getFullYear()} JIT Design Studio. All rights reserved.
  `.trim();
}

/**
 * INTERNAL TEAM NOTIFICATION EMAIL
 * Sent to the studio with full enquiry details
 */
export function getInternalEmailHTML(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Quote Enquiry - ${estimate.referenceId}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, monospace; background-color: #f5f3f0; color: #0c141e;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f3f0; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="650" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 2px solid #e9c176;">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #0c141e; padding: 25px 30px;">
              <h1 style="margin: 0; font-size: 20px; font-weight: 600; color: #e9c176; text-transform: uppercase; letter-spacing: 0.15em;">
                🔔 New Quote Enquiry
              </h1>
              <p style="margin: 5px 0 0; font-size: 13px; color: rgba(245, 243, 240, 0.7);">
                ${estimate.referenceId} · ${new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })}
              </p>
            </td>
          </tr>

          <!-- Estimate Summary -->
          <tr>
            <td style="padding: 30px; background-color: #f9f8f6; border-bottom: 1px solid #e5e2dd;">
              <h2 style="margin: 0 0 15px; font-size: 16px; font-weight: 600; color: #0c141e; text-transform: uppercase; letter-spacing: 0.1em;">
                Preliminary Estimate
              </h2>
              <p style="margin: 0; font-size: 28px; font-weight: 700; color: #e9c176; font-family: 'Bodoni Moda', Georgia, serif;">
                ${estimate.range}
              </p>
            </td>
          </tr>

          <!-- Client Details -->
          <tr>
            <td style="padding: 30px;">
              <h3 style="margin: 0 0 20px; font-size: 14px; font-weight: 600; color: #0c141e; text-transform: uppercase; letter-spacing: 0.1em;">
                Client Details
              </h3>
              <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px; border-collapse: collapse;">
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; width: 150px; border: 1px solid #e5e2dd;">Name</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${data.name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Email</td>
                  <td style="padding: 10px; border: 1px solid #e5e2dd;"><a href="mailto:${data.email}" style="color: #0c141e; text-decoration: none;">${data.email}</a></td>
                </tr>
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Phone</td>
                  <td style="padding: 10px; border: 1px solid #e5e2dd;"><a href="tel:${data.phone}" style="color: #0c141e; text-decoration: none;">${data.phone}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Location</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${data.location}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Project Details -->
          <tr>
            <td style="padding: 0 30px 30px;">
              <h3 style="margin: 0 0 20px; font-size: 14px; font-weight: 600; color: #0c141e; text-transform: uppercase; letter-spacing: 0.1em;">
                Project Specifications
              </h3>
              <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px; border-collapse: collapse;">
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; width: 150px; border: 1px solid #e5e2dd;">Type</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatProjectType(data.projectType)}</td>
                </tr>
                ${
                  data.bhk
                    ? `
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">BHK</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${data.bhk} BHK</td>
                </tr>
                `
                    : ""
                }
                ${
                  data.carpetArea
                    ? `
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Carpet Area</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${data.carpetArea} sq ft</td>
                </tr>
                `
                    : ""
                }
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Timeline</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatTimeline(data.timeline)}</td>
                </tr>
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Scope</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatScope(data.scope)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Furniture</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatFurniture(data.furniture)}</td>
                </tr>
                <tr style="background-color: #f9f8f6;">
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Vastu</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatVastu(data.vastu)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: 600; color: #34343c; border: 1px solid #e5e2dd;">Budget Band</td>
                  <td style="padding: 10px; color: #0c141e; border: 1px solid #e5e2dd;">${formatBudgetBand(data.budgetBand)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Estimate Breakdown -->
          ${
            estimate.breakdown.length > 0
              ? `
          <tr>
            <td style="padding: 0 30px 30px;">
              <h3 style="margin: 0 0 20px; font-size: 14px; font-weight: 600; color: #0c141e; text-transform: uppercase; letter-spacing: 0.1em;">
                Estimate Breakdown
              </h3>
              <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px; border-collapse: collapse;">
                ${estimate.breakdown
                  .map(
                    (item, idx) => `
                <tr style="${idx % 2 === 0 ? "background-color: #f9f8f6;" : ""}">
                  <td style="padding: 10px; color: #34343c; border: 1px solid #e5e2dd;">${item.item}</td>
                  <td style="padding: 10px; font-weight: 600; color: #0c141e; text-align: right; border: 1px solid #e5e2dd;">${formatCurrency(item.amount)}</td>
                </tr>
                `
                  )
                  .join("")}
              </table>
            </td>
          </tr>
          `
              : ""
          }

          <!-- Client Vision -->
          <tr>
            <td style="padding: 0 30px 30px;">
              <h3 style="margin: 0 0 15px; font-size: 14px; font-weight: 600; color: #0c141e; text-transform: uppercase; letter-spacing: 0.1em;">
                Client Vision
              </h3>
              <div style="padding: 20px; background-color: #f9f8f6; border-left: 3px solid #e9c176; font-size: 14px; line-height: 1.6; color: #34343c; font-style: italic;">
                "${data.vision}"
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 25px 30px; text-align: center; background-color: #0c141e;">
              <p style="margin: 0; font-size: 12px; color: rgba(245, 243, 240, 0.6);">
                Auto-generated quote enquiry notification · ${estimate.referenceId}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function getInternalEmailText(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  return `
🔔 NEW QUOTE ENQUIRY
${estimate.referenceId} · ${new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })}

PRELIMINARY ESTIMATE
${estimate.range}

CLIENT DETAILS
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Location: ${data.location}

PROJECT SPECIFICATIONS
Type: ${formatProjectType(data.projectType)}
${data.bhk ? `BHK: ${data.bhk} BHK` : ""}
${data.carpetArea ? `Carpet Area: ${data.carpetArea} sq ft` : ""}
Timeline: ${formatTimeline(data.timeline)}
Scope: ${formatScope(data.scope)}
Furniture: ${formatFurniture(data.furniture)}
Vastu: ${formatVastu(data.vastu)}
Budget Band: ${formatBudgetBand(data.budgetBand)}

${
  estimate.breakdown.length > 0
    ? `
ESTIMATE BREAKDOWN
${estimate.breakdown.map((item) => `  ${item.item}: ${formatCurrency(item.amount)}`).join("\n")}
`
    : ""
}

CLIENT VISION
"${data.vision}"

---
Auto-generated quote enquiry notification · ${estimate.referenceId}
  `.trim();
}

// Helper formatters
function formatProjectType(type: string): string {
  const map: Record<string, string> = {
    "full-home": "Full Home",
    "single-room": "Single Room",
    kitchen: "Kitchen",
    bath: "Bath",
    workspace: "Workspace",
    consultation: "Consultation",
  };
  return map[type] || type;
}

function formatScope(scope: string): string {
  const map: Record<string, string> = {
    turnkey: "Turnkey (Design + Execution + Furnishing)",
    "design-execution": "Design + Execution",
    "design-only": "Design Only",
  };
  return map[scope] || scope;
}

function formatFurniture(furniture: string): string {
  const map: Record<string, string> = {
    retain: "Retain existing furniture",
    fresh: "Start fresh",
    partial: "Partial retention",
  };
  return map[furniture] || furniture;
}

function formatVastu(vastu: string): string {
  const map: Record<string, string> = {
    yes: "Yes, required",
    no: "Not required",
    open: "Open to discussion",
  };
  return map[vastu] || vastu;
}

function formatBudgetBand(band: string): string {
  const map: Record<string, string> = {
    "under-15L": "Under ₹15 L",
    "15-30L": "₹15 L – ₹30 L",
    "30-60L": "₹30 L – ₹60 L",
    "60L-1Cr": "₹60 L – ₹1 Cr",
    "1Cr-plus": "₹1 Cr+",
  };
  return map[band] || band;
}

function formatTimeline(timeline: string): string {
  const map: Record<string, string> = {
    flexible: "Flexible",
    "3-6-months": "3–6 Months",
    "6-12-months": "6–12 Months",
    "12-plus-months": "12+ Months",
  };
  return map[timeline] || timeline;
}
