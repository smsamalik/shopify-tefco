import Link from "next/link";
import { prisma } from "@/lib/db";
import { shipmentStatuses } from "@/lib/status-labels";

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; kind?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const where: Record<string, unknown> = {};
  if (sp.status) where.status = sp.status;
  if (sp.kind) where.kind = sp.kind;
  if (sp.q) {
    where.OR = [
      { reference: { contains: sp.q } },
      { contactName: { contains: sp.q } },
      { email: { contains: sp.q } },
      { pickupCity: { contains: sp.q } },
      { deliveryCity: { contains: sp.q } },
    ];
  }

  const rows = await prisma.shipmentRequest.findMany({ where, orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-navy">Shipment Requests</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download, not a page route */}
        <a
          href="/api/admin/export?type=requests"
          className="rounded-lg border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          Export CSV
        </a>
      </div>

      <form className="mt-4 flex flex-wrap gap-3" method="get">
        <input
          name="q"
          defaultValue={sp.q}
          placeholder="Search reference, name, city…"
          className="w-64 rounded-lg border border-line px-3 py-2 text-sm"
        />
        <select name="status" defaultValue={sp.status || ""} className="rounded-lg border border-line px-3 py-2 text-sm">
          <option value="">All statuses</option>
          {shipmentStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select name="kind" defaultValue={sp.kind || ""} className="rounded-lg border border-line px-3 py-2 text-sm">
          <option value="">All kinds</option>
          <option value="BOOKING">Booking</option>
          <option value="QUOTE">Quote</option>
        </select>
        <button className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">Filter</button>
      </form>

      <div className="mt-5 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[900px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Kind</th>
              <th className="px-4 py-3">Route</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0 hover:bg-paper">
                <td className="px-4 py-3">
                  <Link href={`/admin/bookings/${r.id}`} className="font-semibold text-route-blue">
                    {r.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">{r.kind}</td>
                <td className="px-4 py-3">
                  {r.pickupCity} → {r.deliveryCity}
                </td>
                <td className="px-4 py-3">{r.vehicleType}</td>
                <td className="px-4 py-3">{r.contactName}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-4 py-3 text-muted">{r.createdAt.toISOString().slice(0, 10)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted">
                  No results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "NEW_REQUEST"
      ? "bg-sunrise-gold/15 text-[#8a5a00]"
      : status === "COMPLETED" || status === "DELIVERED" || status === "ACTIVE" || status === "APPROVED"
        ? "bg-route-green/15 text-[#0a6b3a]"
        : status === "CANCELLED" || status === "REJECTED" || status === "SUSPENDED"
          ? "bg-signal-red/10 text-[#a5121a]"
          : "bg-route-blue/10 text-route-blue";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>{status}</span>;
}
