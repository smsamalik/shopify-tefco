import { prisma } from "@/lib/db";
import { FaqPanel } from "./FaqPanel";
import { ServiceAreaPanel } from "./ServiceAreaPanel";
import { VehicleTypePanel } from "./VehicleTypePanel";

export default async function AdminContentPage() {
  const [faqs, areas, vehicleTypes] = await Promise.all([
    prisma.faq.findMany({ orderBy: { order: "asc" } }),
    prisma.serviceArea.findMany({ orderBy: { order: "asc" } }),
    prisma.vehicleTypeContent.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-xl font-bold text-navy">Content</h1>
        <p className="mt-1 text-sm text-muted">
          Manage FAQs, service areas and vehicle-type descriptions shown on the public site, in both English and
          Arabic.
        </p>
      </div>

      <FaqPanel initial={faqs} />
      <ServiceAreaPanel initial={areas} />
      <VehicleTypePanel initial={vehicleTypes} />
    </div>
  );
}
