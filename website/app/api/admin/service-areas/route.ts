import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const body = await request.json();
  const created = await prisma.serviceArea.create({
    data: {
      order: Number(body.order) || 99,
      nameEn: String(body.nameEn || ""),
      nameAr: String(body.nameAr || ""),
      region: body.region ? String(body.region) : null,
      active: true,
    },
  });
  return Response.json(created);
}
