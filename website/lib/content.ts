import { prisma } from "@/lib/db";
import type { Locale } from "@/lib/i18n/config";

export async function getFaqs(locale: Locale) {
  const rows = await prisma.faq.findMany({ where: { published: true }, orderBy: { order: "asc" } });
  return rows.map((r) => ({
    question: locale === "ar" ? r.questionAr : r.questionEn,
    answer: locale === "ar" ? r.answerAr : r.answerEn,
  }));
}

export async function getVehicleTypes(locale: Locale) {
  const rows = await prisma.vehicleTypeContent.findMany({ where: { active: true }, orderBy: { order: "asc" } });
  return rows.map((r) => ({
    slug: r.slug,
    name: locale === "ar" ? r.nameAr : r.nameEn,
    bestUse: locale === "ar" ? r.bestUseAr : r.bestUseEn,
    cargo: locale === "ar" ? r.cargoAr : r.cargoEn,
    suitability: r.suitability,
    availabilityNote: r.availabilityNote,
  }));
}

export async function getServiceAreas(locale: Locale) {
  const rows = await prisma.serviceArea.findMany({ where: { active: true }, orderBy: { order: "asc" } });
  return rows.map((r) => (locale === "ar" ? r.nameAr : r.nameEn));
}
