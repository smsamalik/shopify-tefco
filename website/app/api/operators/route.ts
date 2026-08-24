import { prisma } from "@/lib/db";
import { operatorApplicationSchema, looksLikeSpam, attachmentKinds } from "@/lib/validation";
import { generateOperatorReference } from "@/lib/reference";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { str, bool, num, files, jsonError } from "@/lib/api-helpers";
import { storeUploadedFile } from "@/lib/uploads";
import { sendEmail, operatorApplicationEmail, internalNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (isRateLimited(`operator:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  const fd = await request.formData();
  const locale = str(fd, "locale") === "ar" ? "ar" : "en";

  const raw = {
    fullName: str(fd, "fullName"),
    idNumber: str(fd, "idNumber"),
    nationality: str(fd, "nationality"),
    mobile: str(fd, "mobile"),
    email: str(fd, "email"),
    city: str(fd, "city"),
    ownershipStatus: str(fd, "ownershipStatus"),
    vehicleCategory: str(fd, "vehicleCategory"),
    make: str(fd, "make"),
    model: str(fd, "model"),
    year: str(fd, "year"),
    plateNumber: str(fd, "plateNumber"),
    registrationExpiry: str(fd, "registrationExpiry"),
    insuranceExpiry: str(fd, "insuranceExpiry"),
    operatingCard: str(fd, "operatingCard"),
    trailerType: str(fd, "trailerType"),
    preferredRoutes: str(fd, "preferredRoutes"),
    vehicleCount: str(fd, "vehicleCount"),
    driverAvailability: str(fd, "driverAvailability"),
    consentAccuracy: bool(fd, "consentAccuracy"),
    consentVerification: bool(fd, "consentVerification"),
    consentPrivacy: bool(fd, "consentPrivacy"),
    consentNoGuarantee: bool(fd, "consentNoGuarantee"),
    website: str(fd, "website") ?? "",
    formRenderedAt: num(fd, "formRenderedAt"),
  };

  if (looksLikeSpam(raw)) {
    return Response.json({ reference: generateOperatorReference(), spam: true });
  }

  const parsed = operatorApplicationSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError("Validation failed", 422, parsed.error.flatten());
  }
  const data = parsed.data;
  const reference = generateOperatorReference();

  const created = await prisma.operatorApplication.create({
    data: {
      reference,
      status: "NEW_APPLICATION",
      locale,
      fullName: data.fullName,
      idNumber: data.idNumber,
      nationality: data.nationality,
      mobile: data.mobile,
      email: data.email,
      city: data.city,
      ownershipStatus: data.ownershipStatus,
      vehicleCategory: data.vehicleCategory,
      make: data.make,
      model: data.model,
      year: data.year,
      plateNumber: data.plateNumber,
      registrationExpiry: data.registrationExpiry,
      insuranceExpiry: data.insuranceExpiry,
      operatingCard: data.operatingCard,
      trailerType: data.trailerType,
      preferredRoutes: data.preferredRoutes,
      vehicleCount: data.vehicleCount,
      driverAvailability: data.driverAvailability,
      consentAccuracy: data.consentAccuracy,
      consentVerification: data.consentVerification,
      consentPrivacy: data.consentPrivacy,
      consentNoGuarantee: data.consentNoGuarantee,
    },
  });

  for (const kind of attachmentKinds) {
    const kindFiles = files(fd, `document_${kind}`);
    for (const file of kindFiles.slice(0, 6)) {
      try {
        const stored = await storeUploadedFile(file, "operators");
        await prisma.attachment.create({
          data: {
            kind,
            originalName: stored.originalName,
            storedName: stored.storedName,
            mimeType: stored.mimeType,
            size: stored.size,
            operatorApplicationId: created.id,
          },
        });
      } catch {
        // Skip files that fail validation — the application itself still succeeds.
      }
    }
  }

  const confirmation = operatorApplicationEmail({ reference, fullName: data.fullName, locale });
  await sendEmail({ to: data.email, ...confirmation });

  const notifyEmail = process.env.NOTIFY_EMAIL || "info@pentacores.com";
  const internal = internalNotificationEmail({
    kind: "Owner-Operator Application",
    reference,
    summaryRows: [
      ["Name", data.fullName],
      ["City", data.city],
      ["Contact", `${data.mobile} · ${data.email}`],
      ["Vehicle category", data.vehicleCategory || "—"],
      ["Vehicle count", data.vehicleCount || "—"],
    ],
  });
  await sendEmail({ to: notifyEmail, ...internal });

  return Response.json({ reference });
}
