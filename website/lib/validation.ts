import { z } from "zod";

// ---- Shared primitives ----
const nonEmpty = z.string().trim().min(1);
const email = z.string().trim().email();
const mobile = z.string().trim().min(6).max(20);

// A honeypot field: real users never fill it in; bots frequently do.
// Also a minimum elapsed-time trap against instant scripted submits.
export const antiSpamSchema = z.object({
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
  formRenderedAt: z.coerce.number().optional(),
});

export const shipmentTypes = ["ftl", "ltl", "dedicated", "recurring"] as const;
export const vehicleTypeSlugs = [
  "recommend",
  "pickup",
  "van",
  "small-box-truck",
  "medium-truck",
  "heavy-truck",
  "flatbed",
  "curtain-side",
  "refrigerated",
  "trailer",
  "specialized",
] as const;

export const bookingSchema = z
  .object({
    // Step 1
    shipmentType: z.enum(shipmentTypes),
    // Step 2
    pickupCity: nonEmpty,
    pickupAddress: z.string().trim().optional(),
    deliveryCity: nonEmpty,
    deliveryAddress: z.string().trim().optional(),
    additionalStops: z.string().trim().optional(),
    pickupDate: z.string().trim().optional(),
    timeWindow: z.string().trim().optional(),
    // Step 3
    cargoDescription: z.string().trim().optional(),
    cargoCategory: z.string().trim().optional(),
    itemCount: z.string().trim().optional(),
    weight: z.string().trim().optional(),
    dimensions: z.string().trim().optional(),
    stackable: z.boolean().optional(),
    fragile: z.boolean().default(false),
    temperatureControlled: z.boolean().default(false),
    hazardous: z.boolean().default(false),
    hazardousDetails: z.string().trim().optional(),
    loadingAssistance: z.boolean().default(false),
    unloadingAssistance: z.boolean().default(false),
    specialInstructions: z.string().trim().optional(),
    // Step 4
    vehicleType: z.enum(vehicleTypeSlugs).default("recommend"),
    // Step 5
    customerType: z.enum(["individual", "company"]),
    companyName: z.string().trim().optional(),
    contactName: nonEmpty,
    mobile,
    email,
    vatNumber: z.string().trim().optional(),
    poNumber: z.string().trim().optional(),
    // Step 6
    consentTerms: z.literal(true),
    consentPrivacy: z.literal(true),
  })
  .and(antiSpamSchema);

export type BookingInput = z.infer<typeof bookingSchema>;

export const quoteSchema = z
  .object({
    pickupCity: nonEmpty,
    deliveryCity: nonEmpty,
    shipmentType: z.enum(["ftl", "ltl"]),
    vehicleType: z.string().trim().optional(),
    cargoDescription: z.string().trim().optional(),
    weightOrSize: z.string().trim().optional(),
    requiredDate: z.string().trim().optional(),
    name: nonEmpty,
    company: z.string().trim().optional(),
    mobile,
    email,
    notes: z.string().trim().optional(),
  })
  .and(antiSpamSchema);

export type QuoteInput = z.infer<typeof quoteSchema>;

export const operatorApplicationSchema = z
  .object({
    fullName: nonEmpty,
    idNumber: nonEmpty,
    nationality: nonEmpty,
    mobile,
    email,
    city: nonEmpty,

    ownershipStatus: z.string().trim().optional(),
    vehicleCategory: z.string().trim().optional(),
    make: z.string().trim().optional(),
    model: z.string().trim().optional(),
    year: z.string().trim().optional(),
    plateNumber: z.string().trim().optional(),
    registrationExpiry: z.string().trim().optional(),
    insuranceExpiry: z.string().trim().optional(),
    operatingCard: z.string().trim().optional(),
    trailerType: z.string().trim().optional(),
    preferredRoutes: z.string().trim().optional(),
    vehicleCount: z.string().trim().optional(),
    driverAvailability: z.string().trim().optional(),

    consentAccuracy: z.literal(true),
    consentVerification: z.literal(true),
    consentPrivacy: z.literal(true),
    consentNoGuarantee: z.literal(true),
  })
  .and(antiSpamSchema);

export type OperatorApplicationInput = z.infer<typeof operatorApplicationSchema>;

export const enquiryTypes = ["BUSINESS", "SHIPMENT", "OWNER_OPERATOR", "COMPLAINT"] as const;

export const contactSchema = z
  .object({
    enquiryType: z.enum(enquiryTypes),
    name: nonEmpty,
    email,
    mobile: z.string().trim().optional(),
    company: z.string().trim().optional(),
    message: z.string().trim().min(5).max(4000),
  })
  .and(antiSpamSchema);

export type ContactInput = z.infer<typeof contactSchema>;

// ---- File upload constraints (owner-operator documents) ----
export const ALLOWED_UPLOAD_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8MB per file
export const MAX_FILES_PER_SUBMISSION = 12;

export const attachmentKinds = [
  "id_document",
  "driving_licence",
  "vehicle_registration",
  "insurance",
  "vehicle_photo",
  "operating_permit",
  "other",
  "supporting_document",
] as const;

/** Checks the honeypot + time-trap fields; returns true if the submission looks bot-like. */
export function looksLikeSpam(input: { website?: string; formRenderedAt?: number }) {
  if (input.website && input.website.length > 0) return true;
  if (input.formRenderedAt) {
    const elapsed = Date.now() - input.formRenderedAt;
    // A human cannot fill a multi-field form in under 1.5s.
    if (elapsed < 1500) return true;
  }
  return false;
}
