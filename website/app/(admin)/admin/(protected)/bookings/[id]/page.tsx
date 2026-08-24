import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { StatusBadge } from "../page";
import { BookingActions } from "./BookingActions";

export default async function AdminBookingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await prisma.shipmentRequest.findUnique({
    where: { id },
    include: { attachments: true, internalNotes: { orderBy: { createdAt: "desc" } } },
  });
  if (!record) notFound();

  const fields: [string, string | null | undefined][] = [
    ["Shipment type", record.shipmentType],
    ["Pickup city", record.pickupCity],
    ["Pickup address", record.pickupAddress],
    ["Delivery city", record.deliveryCity],
    ["Delivery address", record.deliveryAddress],
    ["Additional stops", record.additionalStops],
    ["Pickup date", record.pickupDate],
    ["Time window", record.timeWindow],
    ["Cargo description", record.cargoDescription],
    ["Cargo category", record.cargoCategory],
    ["Item count", record.itemCount],
    ["Weight", record.weight],
    ["Dimensions", record.dimensions],
    ["Stackable", record.stackable === null ? null : record.stackable ? "Yes" : "No"],
    ["Fragile", record.fragile ? "Yes" : "No"],
    ["Temperature-controlled", record.temperatureControlled ? "Yes" : "No"],
    ["Hazardous", record.hazardous ? "Yes" : "No"],
    ["Hazardous details", record.hazardousDetails],
    ["Loading assistance", record.loadingAssistance ? "Yes" : "No"],
    ["Unloading assistance", record.unloadingAssistance ? "Yes" : "No"],
    ["Special instructions", record.specialInstructions],
    ["Vehicle type", record.vehicleType],
    ["Customer type", record.customerType],
    ["Company name", record.companyName],
    ["Contact name", record.contactName],
    ["Mobile", record.mobile],
    ["Email", record.email],
    ["VAT number", record.vatNumber],
    ["PO number", record.poNumber],
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-navy">{record.reference}</h1>
          <p className="mt-1 text-sm text-muted">
            {record.kind} · Submitted {record.createdAt.toISOString().slice(0, 16).replace("T", " ")}
          </p>
        </div>
        <StatusBadge status={record.status} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Details</h2>
            <dl className="mt-4 divide-y divide-line">
              {fields
                .filter(([, v]) => v)
                .map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-2.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium text-ink">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>

          {record.attachments.length > 0 && (
            <div className="mt-6 rounded-xl border border-line bg-white p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Attachments</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {record.attachments.map((a) => (
                  <li key={a.id}>
                    <a
                      href={`/api/admin/documents/${a.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-route-blue hover:underline"
                    >
                      {a.originalName} ({Math.round(a.size / 1024)} KB)
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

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

        <BookingActions id={record.id} status={record.status} quotedPrice={record.quotedPrice} />
      </div>
    </div>
  );
}
