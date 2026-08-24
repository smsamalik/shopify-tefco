import { readFile } from "fs/promises";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { resolveStoredFilePath } from "@/lib/uploads";
import { jsonError } from "@/lib/api-helpers";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { id } = await context.params;
  const attachment = await prisma.attachment.findUnique({ where: { id } });
  if (!attachment) return jsonError("Not found", 404);

  const subfolder = attachment.shipmentRequestId ? "bookings" : "operators";
  const filePath = resolveStoredFilePath(subfolder, attachment.storedName);

  try {
    const buffer = await readFile(filePath);
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": attachment.mimeType,
        "Content-Disposition": `inline; filename="${encodeURIComponent(attachment.originalName)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return jsonError("File not found on disk", 404);
  }
}
