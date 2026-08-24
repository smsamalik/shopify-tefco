import { prisma } from "@/lib/db";
import { contactSchema, looksLikeSpam } from "@/lib/validation";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { str, num, jsonError } from "@/lib/api-helpers";
import { sendEmail, internalNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (isRateLimited(`contact:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  const fd = await request.formData();
  const locale = str(fd, "locale") === "ar" ? "ar" : "en";

  const raw = {
    enquiryType: str(fd, "enquiryType"),
    name: str(fd, "name"),
    email: str(fd, "email"),
    mobile: str(fd, "mobile"),
    company: str(fd, "company"),
    message: str(fd, "message"),
    website: str(fd, "website") ?? "",
    formRenderedAt: num(fd, "formRenderedAt"),
  };

  if (looksLikeSpam(raw)) {
    return Response.json({ ok: true, spam: true });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError("Validation failed", 422, parsed.error.flatten());
  }
  const data = parsed.data;

  await prisma.contactMessage.create({
    data: {
      enquiryType: data.enquiryType,
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      company: data.company,
      message: data.message,
      locale,
    },
  });

  const notifyEmail = process.env.NOTIFY_EMAIL || "info@pentacores.com";
  const internal = internalNotificationEmail({
    kind: "Contact Message",
    summaryRows: [
      ["Type", data.enquiryType],
      ["From", `${data.name} · ${data.email}${data.mobile ? ` · ${data.mobile}` : ""}`],
      ["Company", data.company || "—"],
      ["Message", data.message],
    ],
  });
  await sendEmail({ to: notifyEmail, ...internal });

  return Response.json({ ok: true });
}
