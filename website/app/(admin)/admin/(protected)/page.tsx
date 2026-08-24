import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function AdminOverview() {
  const [newRequests, inProgress, newApplications, unhandledMessages, totalRequests, totalOperators] =
    await Promise.all([
      prisma.shipmentRequest.count({ where: { status: "NEW_REQUEST" } }),
      prisma.shipmentRequest.count({
        where: { status: { in: ["UNDER_REVIEW", "QUOTATION_SENT", "AWAITING_CUSTOMER_APPROVAL", "CONFIRMED", "VEHICLE_ASSIGNED", "IN_TRANSIT"] } },
      }),
      prisma.operatorApplication.count({ where: { status: "NEW_APPLICATION" } }),
      prisma.contactMessage.count({ where: { handled: false } }),
      prisma.shipmentRequest.count(),
      prisma.operatorApplication.count(),
    ]);

  const recent = await prisma.shipmentRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 8,
    select: { id: true, reference: true, status: true, pickupCity: true, deliveryCity: true, contactName: true, createdAt: true, kind: true },
  });

  return (
    <div>
      <h1 className="text-xl font-bold text-navy">Overview</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="New requests" value={newRequests} href="/admin/bookings?status=NEW_REQUEST" />
        <StatCard label="In progress" value={inProgress} href="/admin/bookings" />
        <StatCard label="New applications" value={newApplications} href="/admin/operators?status=NEW_APPLICATION" />
        <StatCard label="Unhandled messages" value={unhandledMessages} href="/admin/bookings" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total shipment requests" value={totalRequests} href="/admin/bookings" muted />
        <StatCard label="Total owner-operators" value={totalOperators} href="/admin/operators" muted />
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Recent shipment requests</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase text-muted">
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Kind</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r) => (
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
                  <td className="px-4 py-3">{r.contactName}</td>
                  <td className="px-4 py-3">{r.status}</td>
                  <td className="px-4 py-3 text-muted">{r.createdAt.toISOString().slice(0, 10)}</td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-muted">
                    No shipment requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, href, muted }: { label: string; value: number; href: string; muted?: boolean }) {
  return (
    <Link
      href={href}
      className={`rounded-xl border border-line p-5 ${muted ? "bg-white" : "bg-white hover:border-route-blue hover:shadow-md"}`}
    >
      <div className="text-2xl font-extrabold text-navy">{value}</div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted">{label}</div>
    </Link>
  );
}
