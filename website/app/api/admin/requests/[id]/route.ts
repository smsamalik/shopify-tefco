import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";
import { shipmentStatuses } from "@/lib/status-labels";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { id } = await context.params;
  const body = await request.json();

  const data: Record<string, unknown> = {};
  if (body.status && (shipmentStatuses as readonly string[]).includes(body.status)) {
    data.status = body.status;
  }
  if (typeof body.quotedPrice === "string") data.quotedPrice = body.quotedPrice;
  if (typeof body.internalRef === "string") data.internalRef = body.internalRef;
  if (typeof body.assignedVehicle === "string") data.assignedVehicle = body.assignedVehicle;
  if (typeof body.assignedOperator === "string") data.assignedOperator = body.assignedOperator;

  const updated = await prisma.shipmentRequest.update({ where: { id }, data });

  if (typeof body.note === "string" && body.note.trim()) {
    await prisma.internalNote.create({
      data: { shipmentRequestId: id, body: body.note.trim(), author: session.email },
    });
  }

  return Response.json({ ok: true, status: updated.status });
}
