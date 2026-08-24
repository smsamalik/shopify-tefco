import { prisma } from "@/lib/db";
import { quoteSchema, looksLikeSpam } from "@/lib/validation";
import { generateQuoteReference } from "@/lib/reference";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { str, num, jsonError } from "@/lib/api-helpers";
import { sendEmail, quoteConfirmationEmail, internalNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (isRateLimited(`quote:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  const fd = await request.formData();
  const locale = str(fd, "locale") === "ar" ? "ar" : "en";

  const raw = {
    pickupCity: str(fd, "pickupCity"),
    deliveryCity: str(fd, "deliveryCity"),
    shipmentType: str(fd, "shipmentType"),
    vehicleType: str(fd, "vehicleType"),
    cargoDescription: str(fd, "cargoDescription"),
    weightOrSize: str(fd, "weightOrSize"),
    requiredDate: str(fd, "requiredDate"),
    name: str(fd, "name"),
    company: str(fd, "company"),
    mobile: str(fd, "mobile"),
    email: str(fd, "email"),
    notes: str(fd, "notes"),
    website: str(fd, "website") ?? "",
    formRenderedAt: num(fd, "formRenderedAt"),
  };

  if (looksLikeSpam(raw)) {
    return Response.json({ reference: generateQuoteReference(), spam: true });
  }

  const parsed = quoteSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError("Validation failed", 422, parsed.error.flatten());
  }
  const data = parsed.data;
  const reference = generateQuoteReference();

  await prisma.shipmentRequest.create({
    data: {
      reference,
      kind: "QUOTE",
      status: "NEW_REQUEST",
      locale,
      shipmentType: data.shipmentType,
      pickupCity: data.pickupCity,
      deliveryCity: data.deliveryCity,
      cargoDescription: data.cargoDescription,
      weight: data.weightOrSize,
      pickupDate: data.requiredDate,
      vehicleType: data.vehicleType || "recommend",
      customerType: data.company ? "company" : "individual",
      companyName: data.company,
      contactName: data.name,
      mobile: data.mobile,
      email: data.email,
      specialInstructions: data.notes,
      consentTerms: true,
      consentPrivacy: true,
    },
  });

  const confirmation = quoteConfirmationEmail({
    reference,
    name: data.name,
    pickupCity: data.pickupCity,
    deliveryCity: data.deliveryCity,
    locale,
  });
  await sendEmail({ to: data.email, ...confirmation });

  const notifyEmail = process.env.NOTIFY_EMAIL || "info@pentacores.com";
  const internal = internalNotificationEmail({
    kind: "Quote",
    reference,
    summaryRows: [
      ["Shipment type", data.shipmentType.toUpperCase()],
      ["Route", `${data.pickupCity} → ${data.deliveryCity}`],
      ["Contact", `${data.name} · ${data.mobile} · ${data.email}`],
    ],
  });
  await sendEmail({ to: notifyEmail, ...internal });

  return Response.json({ reference });
}
