import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const { id } = await context.params;
  const body = await request.json();
  const data: Record<string, unknown> = {};
  for (const key of ["questionEn", "answerEn", "questionAr", "answerAr"] as const) {
    if (typeof body[key] === "string") data[key] = body[key];
  }
  if (typeof body.published === "boolean") data.published = body.published;
  if (body.order !== undefined) data.order = Number(body.order);
  const updated = await prisma.faq.update({ where: { id }, data });
  return Response.json(updated);
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const { id } = await context.params;
  await prisma.faq.delete({ where: { id } });
  return Response.json({ ok: true });
}
