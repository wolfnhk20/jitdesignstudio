/**
 * Quotation Estimate Calculation Engine
 * Pure functions for calculating project estimates based on form data.
 */

export type ProjectType =
  | "full-home"
  | "single-room"
  | "kitchen"
  | "bath"
  | "workspace"
  | "consultation";

export type Scope = "turnkey" | "design-execution" | "design-only";

export type FurnitureHandling = "retain" | "fresh" | "partial";

export type VastuRequirement = "yes" | "no" | "open";

export type BudgetBand =
  | "under-15L"
  | "15-30L"
  | "30-60L"
  | "60L-1Cr"
  | "1Cr-plus";

export interface QuoteFormData {
  // Personal
  name: string;
  email: string;
  phone: string;
  location: string;

  // Project
  projectType: ProjectType;
  bhk?: number;
  carpetArea?: number;
  timeline: string;
  scope: Scope;
  furniture: FurnitureHandling;
  vastu: VastuRequirement;

  // Budget & Vision
  budgetBand: BudgetBand;
  vision: string;
}

export interface EstimateBreakdown {
  item: string;
  amount: number;
}

export interface EstimateResult {
  range: string;
  min: number;
  max: number;
  breakdown: EstimateBreakdown[];
  referenceId: string;
}

/**
 * BASE RATES (₹ per sq ft) - PLACEHOLDER VALUES
 * These will be replaced with actual rates from the studio
 */
const BASE_RATES: Record<ProjectType, { min: number; max: number }> = {
  "full-home": { min: 2200, max: 2800 },
  "single-room": { min: 1800, max: 3200 },
  kitchen: { min: 3500, max: 4500 },
  bath: { min: 4000, max: 5200 },
  workspace: { min: 2800, max: 3600 },
  consultation: { min: 0, max: 0 }, // Fixed fee, not per sq ft
};

/**
 * SCOPE MULTIPLIERS
 */
const SCOPE_MULTIPLIERS: Record<Scope, number> = {
  turnkey: 1.0, // Full service, base rate
  "design-execution": 0.85, // Excludes furnishing
  "design-only": 0.4, // Design fees only
};

/**
 * FURNITURE HANDLING ADJUSTMENTS (additive %)
 */
const FURNITURE_ADJUSTMENTS: Record<FurnitureHandling, number> = {
  retain: -0.05, // 5% reduction if retaining existing
  fresh: 0, // Baseline
  partial: -0.03, // 3% reduction
};

/**
 * VASTU CONSULTANT FEE (if applicable)
 */
const VASTU_FEE = 25000; // Fixed ₹25k for vastu integration

/**
 * CONSULTATION FIXED FEE
 */
const CONSULTATION_FEE = 25000; // Matches the published consultation price

/**
 * Generate unique reference ID
 * Format: JIT-YYYYMMDD-XXXX
 */
export function generateReferenceId(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `JIT-${date}-${random}`;
}

/**
 * Format currency in Indian notation (lakhs)
 * e.g., 4250000 → "₹ 42.5 L"
 */
export function formatCurrency(amount: number): string {
  if (amount < 100000) {
    return `₹ ${new Intl.NumberFormat("en-IN").format(amount)}`;
  }
  const lakhs = amount / 100000;
  return `₹ ${lakhs.toFixed(2).replace(/\.?0+$/, "")} L`;
}

/**
 * Calculate project estimate based on form data
 */
export function calculateEstimate(
  data: Pick<QuoteFormData, "projectType" | "carpetArea" | "scope" | "furniture" | "vastu">,
  existingReferenceId?: string
): EstimateResult {
  const referenceId = existingReferenceId ?? generateReferenceId();

  // Handle consultation (fixed fee, no sq ft calculation)
  if (data.projectType === "consultation") {
    return {
      range: formatCurrency(CONSULTATION_FEE),
      min: CONSULTATION_FEE,
      max: CONSULTATION_FEE,
      breakdown: [
        { item: "Design Consultation", amount: CONSULTATION_FEE },
      ],
      referenceId,
    };
  }

  // For all other project types, require carpet area
  if (!data.carpetArea || data.carpetArea <= 0) {
    // Fallback for missing carpet area (shouldn't happen with proper validation)
    return {
      range: "Contact for estimate",
      min: 0,
      max: 0,
      breakdown: [],
      referenceId,
    };
  }

  const { min: baseMin, max: baseMax } = BASE_RATES[data.projectType];
  const scopeMultiplier = SCOPE_MULTIPLIERS[data.scope];
  const furnitureAdjustment = FURNITURE_ADJUSTMENTS[data.furniture];

  // Calculate base amounts
  let minAmount = data.carpetArea * baseMin * scopeMultiplier;
  let maxAmount = data.carpetArea * baseMax * scopeMultiplier;

  // Apply furniture handling adjustment
  minAmount *= 1 + furnitureAdjustment;
  maxAmount *= 1 + furnitureAdjustment;

  // Round the work estimate to ₹10,000, then add fixed fees exactly.
  const roundToTenThousand = (amount: number) => Math.round(amount / 10000) * 10000;
  minAmount = roundToTenThousand(minAmount);
  maxAmount = roundToTenThousand(maxAmount);
  if (data.vastu === "yes") {
    minAmount += VASTU_FEE;
    maxAmount += VASTU_FEE;
  }

  // Generate breakdown
  const breakdown: EstimateBreakdown[] = [];

  if (data.scope === "design-only") {
    breakdown.push({
      item: "Design & Planning",
      amount: minAmount - (data.vastu === "yes" ? VASTU_FEE : 0),
    });
  } else {
    // Approximate breakdown for turnkey/design-execution
    const designPercent = 0.25;
    const civilPercent = 0.35;
    const finishesPercent = 0.4;

    const workTotal = minAmount - (data.vastu === "yes" ? VASTU_FEE : 0);
    const designAmount = roundToTenThousand(workTotal * designPercent);
    const civilAmount = roundToTenThousand(workTotal * civilPercent);
    breakdown.push(
      { item: "Design & Planning", amount: designAmount },
      { item: "Civil & Structural Work", amount: civilAmount },
      { item: "Finishes & Furnishing", amount: workTotal - designAmount - civilAmount }
    );
  }

  if (data.vastu === "yes") {
    breakdown.push({ item: "Vastu Consultant", amount: VASTU_FEE });
  }

  return {
    range: `${formatCurrency(minAmount)} – ${formatCurrency(maxAmount)}`,
    min: minAmount,
    max: maxAmount,
    breakdown,
    referenceId,
  };
}

/**
 * Format estimate result for email body
 */
export function formatEstimateForEmail(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  const lines = [
    "PROJECT ENQUIRY",
    "=" .repeat(50),
    "",
    `Reference: ${estimate.referenceId}`,
    `Date: ${new Date().toLocaleDateString("en-IN", { dateStyle: "long" })}`,
    "",
    "PERSONAL DETAILS",
    "-".repeat(50),
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Location: ${data.location}`,
    "",
    "PROJECT DETAILS",
    "-".repeat(50),
    `Type: ${formatProjectType(data.projectType)}`,
  ];

  if (data.bhk) lines.push(`BHK: ${data.bhk}`);
  if (data.carpetArea) lines.push(`Carpet Area: ${data.carpetArea} sq ft`);

  lines.push(
    `Timeline: ${data.timeline}`,
    `Scope: ${formatScope(data.scope)}`,
    `Furniture: ${formatFurniture(data.furniture)}`,
    `Vastu: ${formatVastu(data.vastu)}`,
    "",
    "BUDGET & ESTIMATE",
    "-".repeat(50),
    `Client Budget Band: ${formatBudgetBand(data.budgetBand)}`,
    `Preliminary Estimate: ${estimate.range}`,
    ""
  );

  if (estimate.breakdown.length > 0) {
    lines.push("BREAKDOWN", "-".repeat(50));
    estimate.breakdown.forEach((item) => {
      lines.push(`  ${item.item}: ${formatCurrency(item.amount)}`);
    });
    lines.push("");
  }

  if (data.vision) {
    lines.push("CLIENT VISION", "-".repeat(50), data.vision, "");
  }

  return lines.join("\n");
}

/**
 * Format estimate result for WhatsApp message (concise)
 */
export function formatEstimateForWhatsApp(
  data: QuoteFormData,
  estimate: EstimateResult
): string {
  return `Hi! I'm ${data.name}. I'd like to discuss a ${formatProjectType(data.projectType)} project in ${data.location}. Your website gave me a preliminary estimate of ${estimate.range}. Reference: ${estimate.referenceId}`;
}

// Helper formatters
function formatProjectType(type: ProjectType): string {
  const map: Record<ProjectType, string> = {
    "full-home": "Full Home",
    "single-room": "Single Room",
    kitchen: "Kitchen",
    bath: "Bath",
    workspace: "Workspace",
    consultation: "Consultation",
  };
  return map[type];
}

function formatScope(scope: Scope): string {
  const map: Record<Scope, string> = {
    turnkey: "Turnkey (Design + Execution + Furnishing)",
    "design-execution": "Design + Execution",
    "design-only": "Design Only",
  };
  return map[scope];
}

function formatFurniture(furniture: FurnitureHandling): string {
  const map: Record<FurnitureHandling, string> = {
    retain: "Retain existing furniture",
    fresh: "Start fresh",
    partial: "Partial retention",
  };
  return map[furniture];
}

function formatVastu(vastu: VastuRequirement): string {
  const map: Record<VastuRequirement, string> = {
    yes: "Yes, required",
    no: "Not required",
    open: "Open to discussion",
  };
  return map[vastu];
}

function formatBudgetBand(band: BudgetBand): string {
  const map: Record<BudgetBand, string> = {
    "under-15L": "Under ₹15 L",
    "15-30L": "₹15 L – ₹30 L",
    "30-60L": "₹30 L – ₹60 L",
    "60L-1Cr": "₹60 L – ₹1 Cr",
    "1Cr-plus": "₹1 Cr+",
  };
  return map[band];
}
