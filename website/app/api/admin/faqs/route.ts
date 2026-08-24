import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);
  const body = await request.json();
  const created = await prisma.faq.create({
    data: {
      order: Number(body.order) || 99,
      questionEn: String(body.questionEn || ""),
      answerEn: String(body.answerEn || ""),
      questionAr: String(body.questionAr || ""),
      answerAr: String(body.answerAr || ""),
      published: true,
    },
  });
  return Response.json(created);
}
