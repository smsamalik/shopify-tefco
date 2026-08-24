import type { Locale } from "@/lib/i18n/config";

export const shipmentStatuses = [
  "NEW_REQUEST",
  "UNDER_REVIEW",
  "QUOTATION_SENT",
  "AWAITING_CUSTOMER_APPROVAL",
  "CONFIRMED",
  "VEHICLE_ASSIGNED",
  "IN_TRANSIT",
  "DELIVERED",
  "COMPLETED",
  "CANCELLED",
] as const;

export const operatorStatuses = [
  "NEW_APPLICATION",
  "DOCUMENTS_PENDING",
  "UNDER_REVIEW",
  "VERIFICATION_REQUIRED",
  "APPROVED",
  "ONBOARDING",
  "ACTIVE",
  "SUSPENDED",
  "REJECTED",
] as const;

const shipmentStatusLabels: Record<Locale, Record<(typeof shipmentStatuses)[number], string>> = {
  en: {
    NEW_REQUEST: "New Request",
    UNDER_REVIEW: "Under Review",
    QUOTATION_SENT: "Quotation Sent",
    AWAITING_CUSTOMER_APPROVAL: "Awaiting Customer Approval",
    CONFIRMED: "Confirmed",
    VEHICLE_ASSIGNED: "Vehicle Assigned",
    IN_TRANSIT: "In Transit",
    DELIVERED: "Delivered",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  },
  ar: {
    NEW_REQUEST: "طلب جديد",
    UNDER_REVIEW: "قيد المراجعة",
    QUOTATION_SENT: "تم إرسال عرض السعر",
    AWAITING_CUSTOMER_APPROVAL: "بانتظار موافقة العميل",
    CONFIRMED: "مؤكد",
    VEHICLE_ASSIGNED: "تم تعيين المركبة",
    IN_TRANSIT: "قيد النقل",
    DELIVERED: "تم التسليم",
    COMPLETED: "مكتمل",
    CANCELLED: "ملغي",
  },
};

const operatorStatusLabels: Record<Locale, Record<(typeof operatorStatuses)[number], string>> = {
  en: {
    NEW_APPLICATION: "New Application",
    DOCUMENTS_PENDING: "Documents Pending",
    UNDER_REVIEW: "Under Review",
    VERIFICATION_REQUIRED: "Verification Required",
    APPROVED: "Approved",
    ONBOARDING: "Onboarding",
    ACTIVE: "Active",
    SUSPENDED: "Suspended",
    REJECTED: "Rejected",
  },
  ar: {
    NEW_APPLICATION: "طلب جديد",
    DOCUMENTS_PENDING: "بانتظار المستندات",
    UNDER_REVIEW: "قيد المراجعة",
    VERIFICATION_REQUIRED: "يتطلب تحققاً",
    APPROVED: "معتمد",
    ONBOARDING: "قيد التأهيل",
    ACTIVE: "نشط",
    SUSPENDED: "موقوف",
    REJECTED: "مرفوض",
  },
};

export function shipmentStatusLabel(status: string, locale: Locale): string {
  const table = shipmentStatusLabels[locale];
  return (table as Record<string, string>)[status] ?? status;
}

export function operatorStatusLabel(status: string, locale: Locale): string {
  const table = operatorStatusLabels[locale];
  return (table as Record<string, string>)[status] ?? status;
}
