import { prisma } from "@/lib/db";
import { bookingSchema, looksLikeSpam } from "@/lib/validation";
import { generateBookingReference } from "@/lib/reference";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { str, bool, num, files, jsonError } from "@/lib/api-helpers";
import { storeUploadedFile } from "@/lib/uploads";
import { sendEmail, bookingConfirmationEmail, internalNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (isRateLimited(`booking:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  const fd = await request.formData();
  const locale = str(fd, "locale") === "ar" ? "ar" : "en";

  const raw = {
    shipmentType: str(fd, "shipmentType"),
    pickupCity: str(fd, "pickupCity"),
    pickupAddress: str(fd, "pickupAddress"),
    deliveryCity: str(fd, "deliveryCity"),
    deliveryAddress: str(fd, "deliveryAddress"),
    additionalStops: str(fd, "additionalStops"),
    pickupDate: str(fd, "pickupDate"),
    timeWindow: str(fd, "timeWindow"),
    cargoDescription: str(fd, "cargoDescription"),
    cargoCategory: str(fd, "cargoCategory"),
    itemCount: str(fd, "itemCount"),
    weight: str(fd, "weight"),
    dimensions: str(fd, "dimensions"),
    stackable: fd.has("stackable") ? bool(fd, "stackable") : undefined,
    fragile: bool(fd, "fragile"),
    temperatureControlled: bool(fd, "temperatureControlled"),
    hazardous: bool(fd, "hazardous"),
    hazardousDetails: str(fd, "hazardousDetails"),
    loadingAssistance: bool(fd, "loadingAssistance"),
    unloadingAssistance: bool(fd, "unloadingAssistance"),
    specialInstructions: str(fd, "specialInstructions"),
    vehicleType: str(fd, "vehicleType") ?? "recommend",
    customerType: str(fd, "customerType"),
    companyName: str(fd, "companyName"),
    contactName: str(fd, "contactName"),
    mobile: str(fd, "mobile"),
    email: str(fd, "email"),
    vatNumber: str(fd, "vatNumber"),
    poNumber: str(fd, "poNumber"),
    consentTerms: bool(fd, "consentTerms"),
    consentPrivacy: bool(fd, "consentPrivacy"),
    website: str(fd, "website") ?? "",
    formRenderedAt: num(fd, "formRenderedAt"),
  };

  if (looksLikeSpam(raw)) {
    // Pretend success to avoid tipping off bots, but do not persist.
    return Response.json({ reference: generateBookingReference(), spam: true });
  }

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError("Validation failed", 422, parsed.error.flatten());
  }
  const data = parsed.data;

  const reference = generateBookingReference();
  const uploads = files(fd, "supportingDocuments");

  const created = await prisma.shipmentRequest.create({
    data: {
      reference,
      kind: "BOOKING",
      status: "NEW_REQUEST",
      locale,
      shipmentType: data.shipmentType,
      pickupCity: data.pickupCity,
      pickupAddress: data.pickupAddress,
      deliveryCity: data.deliveryCity,
      deliveryAddress: data.deliveryAddress,
      additionalStops: data.additionalStops,
      pickupDate: data.pickupDate,
      timeWindow: data.timeWindow,
      cargoDescription: data.cargoDescription,
      cargoCategory: data.cargoCategory,
      itemCount: data.itemCount,
      weight: data.weight,
      dimensions: data.dimensions,
      stackable: data.stackable,
      fragile: data.fragile,
      temperatureControlled: data.temperatureControlled,
      hazardous: data.hazardous,
      hazardousDetails: data.hazardousDetails,
      loadingAssistance: data.loadingAssistance,
      unloadingAssistance: data.unloadingAssistance,
      specialInstructions: data.specialInstructions,
      vehicleType: data.vehicleType,
      customerType: data.customerType,
      companyName: data.companyName,
      contactName: data.contactName,
      mobile: data.mobile,
      email: data.email,
      vatNumber: data.vatNumber,
      poNumber: data.poNumber,
      consentTerms: data.consentTerms,
      consentPrivacy: data.consentPrivacy,
    },
  });

  for (const file of uploads.slice(0, 12)) {
    try {
      const stored = await storeUploadedFile(file, "bookings");
      await prisma.attachment.create({
        data: {
          kind: "supporting_document",
          originalName: stored.originalName,
          storedName: stored.storedName,
          mimeType: stored.mimeType,
          size: stored.size,
          shipmentRequestId: created.id,
        },
      });
    } catch {
      // Skip files that fail validation (type/size) — the booking itself still succeeds.
    }
  }

  const confirmation = bookingConfirmationEmail({
    reference,
    contactName: data.contactName,
    pickupCity: data.pickupCity,
    deliveryCity: data.deliveryCity,
    locale,
  });
  await sendEmail({ to: data.email, ...confirmation });

  const notifyEmail = process.env.NOTIFY_EMAIL || "info@pentacores.com";
  const internal = internalNotificationEmail({
    kind: "Booking",
    reference,
    summaryRows: [
      ["Shipment type", data.shipmentType.toUpperCase()],
      ["Route", `${data.pickupCity} → ${data.deliveryCity}`],
      ["Pickup date", data.pickupDate || "—"],
      ["Vehicle type", data.vehicleType],
      ["Contact", `${data.contactName} · ${data.mobile} · ${data.email}`],
      ["Customer type", data.customerType],
      ["Company", data.companyName || "—"],
    ],
  });
  await sendEmail({ to: notifyEmail, ...internal });

  return Response.json({ reference });
}
