import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { StatusBadge } from "../../bookings/page";
import { OperatorActions } from "./OperatorActions";

export default async function AdminOperatorDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await prisma.operatorApplication.findUnique({
    where: { id },
    include: { attachments: true, internalNotes: { orderBy: { createdAt: "desc" } } },
  });
  if (!record) notFound();

  const personal: [string, string | null][] = [
    ["Full name", record.fullName],
    ["ID / Iqama number", record.idNumber],
    ["Nationality", record.nationality],
    ["Mobile", record.mobile],
    ["Email", record.email],
    ["City", record.city],
  ];
  const vehicle: [string, string | null][] = [
    ["Ownership status", record.ownershipStatus],
    ["Vehicle category", record.vehicleCategory],
    ["Make", record.make],
    ["Model", record.model],
    ["Year", record.year],
    ["Plate number", record.plateNumber],
    ["Registration expiry", record.registrationExpiry],
    ["Insurance expiry", record.insuranceExpiry],
    ["Operating card", record.operatingCard],
    ["Trailer type", record.trailerType],
    ["Preferred routes", record.preferredRoutes],
    ["Vehicle count", record.vehicleCount],
    ["Driver availability", record.driverAvailability],
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-navy">{record.reference}</h1>
          <p className="mt-1 text-sm text-muted">
            Submitted {record.createdAt.toISOString().slice(0, 16).replace("T", " ")}
          </p>
        </div>
        <StatusBadge status={record.status} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Personal information</h2>
            <dl className="mt-4 divide-y divide-line">
              {personal
                .filter(([, v]) => v)
                .map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-2.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium text-ink">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>

          <div className="mt-6 rounded-xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Vehicle information</h2>
            <dl className="mt-4 divide-y divide-line">
              {vehicle
                .filter(([, v]) => v)
                .map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-2.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium text-ink">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>

          <div className="mt-6 rounded-xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Documents</h2>
            {record.attachments.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No documents uploaded.</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-2">
                {record.attachments.map((a) => (
                  <li key={a.id} className="flex items-center justify-between rounded-lg bg-paper px-3 py-2 text-sm">
                    <span>
                      <span className="font-medium text-ink">{a.kind.replace(/_/g, " ")}</span>
                      <span className="ms-2 text-muted">{a.originalName}</span>
                    </span>
                    <a
                      href={`/api/admin/documents/${a.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-route-blue hover:underline"
                    >
                      View
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 rounded-xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Internal notes</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {record.internalNotes.map((n) => (
                <li key={n.id} className="rounded-lg bg-paper p-3 text-sm">
                  <div className="text-ink">{n.body}</div>
                  <div className="mt-1 text-xs text-muted">
                    {n.author} · {n.createdAt.toISOString().slice(0, 16).replace("T", " ")}
                  </div>
                </li>
              ))}
              {record.internalNotes.length === 0 && <p className="text-sm text-muted">No notes yet.</p>}
            </ul>
          </div>
        </div>

        <OperatorActions id={record.id} status={record.status} />
      </div>
    </div>
  );
}
