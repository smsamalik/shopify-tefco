import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { jsonError } from "@/lib/api-helpers";

function toCsvValue(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => toCsvValue(row[h])).join(","));
  }
  return lines.join("\n");
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return jsonError("Unauthorized", 401);

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") === "operators" ? "operators" : "requests";

  let csv: string;
  let filename: string;

  if (type === "operators") {
    const rows = await prisma.operatorApplication.findMany({ orderBy: { createdAt: "desc" } });
    csv = toCsv(
      rows.map((r) => ({
        reference: r.reference,
        status: r.status,
        fullName: r.fullName,
        idNumber: r.idNumber,
        nationality: r.nationality,
        mobile: r.mobile,
        email: r.email,
        city: r.city,
        vehicleCategory: r.vehicleCategory,
        vehicleCount: r.vehicleCount,
        createdAt: r.createdAt.toISOString(),
      }))
    );
    filename = "pentacore-owner-operators.csv";
  } else {
    const rows = await prisma.shipmentRequest.findMany({ orderBy: { createdAt: "desc" } });
    csv = toCsv(
      rows.map((r) => ({
        reference: r.reference,
        kind: r.kind,
        status: r.status,
        shipmentType: r.shipmentType,
        pickupCity: r.pickupCity,
        deliveryCity: r.deliveryCity,
        pickupDate: r.pickupDate,
        vehicleType: r.vehicleType,
        contactName: r.contactName,
        mobile: r.mobile,
        email: r.email,
        companyName: r.companyName,
        quotedPrice: r.quotedPrice,
        createdAt: r.createdAt.toISOString(),
      }))
    );
    filename = "pentacore-shipment-requests.csv";
  }

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
