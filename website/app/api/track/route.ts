import { prisma } from "@/lib/db";
import { isRateLimited, clientKeyFromRequest } from "@/lib/rate-limit";
import { jsonError } from "@/lib/api-helpers";

export async function GET(request: Request) {
  if (isRateLimited(`track:${clientKeyFromRequest(request)}`)) {
    return jsonError("Too many requests. Please try again later.", 429);
  }

  const { searchParams } = new URL(request.url);
  const reference = searchParams.get("reference")?.trim().toUpperCase();
  const email = searchParams.get("email")?.trim().toLowerCase();

  if (!reference || !email) {
    return jsonError("Reference and email are required.", 400);
  }

  const record = await prisma.shipmentRequest.findFirst({
    where: { reference, email: { equals: email } },
    select: { reference: true, status: true, pickupCity: true, deliveryCity: true, updatedAt: true, kind: true },
  });

  if (!record) {
    // Same shape whether "not found" or "email mismatch" — avoids leaking which reference numbers exist.
    return jsonError("No matching request found for that reference and email.", 404);
  }

  return Response.json(record);
}
