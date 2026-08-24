import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";
import { operatorStatuses } from "@/lib/status-labels";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { id } = await context.params;
  const body = await request.json();

  const data: Record<string, unknown> = {};
  if (body.status && (operatorStatuses as readonly string[]).includes(body.status)) {
    data.status = body.status;
  }

  const updated = await prisma.operatorApplication.update({ where: { id }, data });

  if (typeof body.note === "string" && body.note.trim()) {
    await prisma.internalNote.create({
      data: { operatorApplicationId: id, body: body.note.trim(), author: session.email },
    });
  }

  return Response.json({ ok: true, status: updated.status });
}
