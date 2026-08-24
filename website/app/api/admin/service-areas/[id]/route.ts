import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const { id } = await context.params;
  const body = await request.json();
  const data: Record<string, unknown> = {};
  for (const key of ["nameEn", "nameAr", "region"] as const) {
    if (typeof body[key] === "string") data[key] = body[key];
  }
  if (typeof body.active === "boolean") data.active = body.active;
  const updated = await prisma.serviceArea.update({ where: { id }, data });
  return Response.json(updated);
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const { id } = await context.params;
  await prisma.serviceArea.delete({ where: { id } });
  return Response.json({ ok: true });
}
