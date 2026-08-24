import Link from "next/link";
import { prisma } from "@/lib/db";
import { operatorStatuses } from "@/lib/status-labels";
import { StatusBadge } from "../bookings/page";

export default async function AdminOperatorsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const where: Record<string, unknown> = {};
  if (sp.status) where.status = sp.status;
  if (sp.q) {
    where.OR = [
      { reference: { contains: sp.q } },
      { fullName: { contains: sp.q } },
      { email: { contains: sp.q } },
      { city: { contains: sp.q } },
    ];
  }

  const rows = await prisma.operatorApplication.findMany({ where, orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-navy">Owner-Operator Applications</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download, not a page route */}
        <a
          href="/api/admin/export?type=operators"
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
          {operatorStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">Filter</button>
      </form>

      <div className="mt-5 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase text-muted">
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">City</th>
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
                  <Link href={`/admin/operators/${r.id}`} className="font-semibold text-route-blue">
                    {r.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">{r.fullName}</td>
                <td className="px-4 py-3">{r.city}</td>
                <td className="px-4 py-3">{r.vehicleCategory}</td>
                <td className="px-4 py-3">
                  {r.mobile}
                  <br />
                  <span className="text-xs text-muted">{r.email}</span>
                </td>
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
