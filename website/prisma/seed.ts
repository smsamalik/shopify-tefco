import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const vehicleTypes = [
  {
    slug: "pickup",
    order: 1,
    nameEn: "Pickup & Light Commercial Vehicle",
    nameAr: "مركبة تجارية خفيفة (بيك أب)",
    bestUseEn: "Small urban and intercity loads, quick pickups",
    bestUseAr: "الحمولات الصغيرة داخل المدن وبين المدن، والاستلام السريع",
    cargoEn: "Cartons, small pallets, light equipment",
    cargoAr: "كراتين، طرود صغيرة، معدات خفيفة",
    suitability: "LTL",
    availabilityNote: null,
  },
  {
    slug: "van",
    order: 2,
    nameEn: "Cargo Van",
    nameAr: "فان نقل بضائع",
    bestUseEn: "Enclosed protection for smaller commercial shipments",
    bestUseAr: "حماية مغلقة للشحنات التجارية الصغيرة",
    cargoEn: "Retail goods, parcels, documents",
    cargoAr: "بضائع تجزئة، طرود، مستندات",
    suitability: "LTL",
    availabilityNote: null,
  },
  {
    slug: "small-box-truck",
    order: 3,
    nameEn: "Small Box Truck",
    nameAr: "شاحنة صندوق صغيرة",
    bestUseEn: "Multi-stop distribution and mid-size commercial loads",
    bestUseAr: "التوزيع متعدد النقاط والحمولات التجارية المتوسطة",
    cargoEn: "Palletized goods, furniture, retail stock",
    cargoAr: "بضائع على طبليات، أثاث، مخزون تجزئة",
    suitability: "FTL/LTL",
    availabilityNote: null,
  },
  {
    slug: "medium-truck",
    order: 4,
    nameEn: "Medium Truck",
    nameAr: "شاحنة متوسطة",
    bestUseEn: "Larger commercial loads within and between cities",
    bestUseAr: "الحمولات التجارية الأكبر داخل المدن وبينها",
    cargoEn: "Construction materials, packaged goods, equipment",
    cargoAr: "مواد بناء، بضائع معبأة، معدات",
    suitability: "FTL/LTL",
    availabilityNote: null,
  },
  {
    slug: "heavy-truck",
    order: 5,
    nameEn: "Heavy Truck",
    nameAr: "شاحنة ثقيلة",
    bestUseEn: "High-volume and heavy intercity freight",
    bestUseAr: "الشحن الثقيل وعالي الحجم بين المدن",
    cargoEn: "Bulk goods, industrial materials, machinery",
    cargoAr: "بضائع سائبة، مواد صناعية، آليات",
    suitability: "FTL",
    availabilityNote: null,
  },
  {
    slug: "flatbed",
    order: 6,
    nameEn: "Flatbed Truck",
    nameAr: "شاحنة مسطحة",
    bestUseEn: "Oversized, irregular or machinery loads",
    bestUseAr: "الحمولات كبيرة الحجم أو غير المنتظمة الشكل والآليات",
    cargoEn: "Steel, pipes, machinery, building materials",
    cargoAr: "حديد، أنابيب، آليات، مواد بناء",
    suitability: "FTL",
    availabilityNote: null,
  },
  {
    slug: "curtain-side",
    order: 7,
    nameEn: "Curtain-Side Truck",
    nameAr: "شاحنة ستارة جانبية",
    bestUseEn: "Side-loading efficiency with weather protection",
    bestUseAr: "تحميل جانبي سريع مع حماية من العوامل الجوية",
    cargoEn: "Palletized and boxed commercial goods",
    cargoAr: "بضائع تجارية على طبليات وفي صناديق",
    suitability: "FTL/LTL",
    availabilityNote: null,
  },
  {
    slug: "refrigerated",
    order: 8,
    nameEn: "Refrigerated Vehicle",
    nameAr: "مركبة مبرّدة",
    bestUseEn: "Temperature-controlled cargo",
    bestUseAr: "البضائع التي تتطلب تحكماً بدرجة الحرارة",
    cargoEn: "Perishable and temperature-sensitive goods",
    cargoAr: "بضائع قابلة للتلف وحساسة لدرجة الحرارة",
    suitability: "FTL/LTL",
    availabilityNote: "subject to availability",
  },
  {
    slug: "trailer",
    order: 9,
    nameEn: "Tractor & Trailer",
    nameAr: "شاحنة مقطورة (تريلا)",
    bestUseEn: "Long-haul, full-capacity intercity freight",
    bestUseAr: "الشحن بين المدن لمسافات طويلة وبطاقة كاملة",
    cargoEn: "Full container loads, bulk industrial cargo",
    cargoAr: "حمولات حاويات كاملة، بضائع صناعية سائبة",
    suitability: "FTL",
    availabilityNote: null,
  },
  {
    slug: "specialized",
    order: 10,
    nameEn: "Specialized Vehicle",
    nameAr: "مركبة متخصصة",
    bestUseEn: "Non-standard cargo requiring specific equipment",
    bestUseAr: "البضائع غير القياسية التي تتطلب معدات خاصة",
    cargoEn: "Assessed case by case",
    cargoAr: "يتم تقييمها لكل حالة على حدة",
    suitability: "FTL",
    availabilityNote: "available upon request",
  },
];

const faqs = [
  {
    order: 1,
    questionEn: "How do I book a shipment with Pentacore?",
    answerEn:
      "Submit your shipment details through the Book a Shipment form or the booking panel on the homepage. Pentacore reviews the route, cargo and vehicle requirements and follows up with availability, pricing and confirmation.",
    questionAr: "كيف يمكنني حجز شحنة مع بنتاكور؟",
    answerAr:
      "أرسل تفاصيل شحنتك عبر نموذج حجز الشحنة أو لوحة الحجز في الصفحة الرئيسية. تراجع بنتاكور متطلبات المسار والبضاعة والمركبة، ثم تتواصل معك بالتوفر والسعر والتأكيد.",
  },
  {
    order: 2,
    questionEn: "Is my online request a confirmed booking?",
    answerEn:
      "No. An online submission is a Transportation Request. It becomes a confirmed booking only after Pentacore has reviewed it and issued written confirmation.",
    questionAr: "هل يُعد طلبي عبر الإنترنت حجزاً مؤكداً؟",
    answerAr: "لا. يُعد الطلب المُرسَل عبر الإنترنت طلب نقل فقط، ويصبح حجزاً مؤكداً بعد مراجعته وصدور تأكيد كتابي من بنتاكور.",
  },
  {
    order: 3,
    questionEn: "What is the difference between FTL and LTL?",
    answerEn:
      "FTL (Full Truckload) reserves an entire vehicle for your shipment. LTL (Less-than-Truckload) shares vehicle capacity with other compatible cargo, which can be more economical for smaller loads.",
    questionAr: "ما الفرق بين الحمولة الكاملة والحمولة الجزئية؟",
    answerAr:
      "الحمولة الكاملة (FTL) تحجز المركبة بالكامل لشحنتك. أما الحمولة الجزئية (LTL) فتشارك سعة المركبة مع بضائع أخرى متوافقة، وقد تكون خياراً أكثر اقتصادية للحمولات الصغيرة.",
  },
  {
    order: 4,
    questionEn: "Which cities does Pentacore serve?",
    answerEn:
      "Pentacore supports loads moving between Riyadh, Jeddah, Dammam and other cities and regions throughout Saudi Arabia, subject to vehicle and route availability.",
    questionAr: "ما هي المدن التي تخدمها بنتاكور؟",
    answerAr:
      "تدعم بنتاكور نقل الشحنات بين الرياض وجدة والدمام وغيرها من المدن والمناطق في جميع أنحاء المملكة، وذلك وفقاً لتوفر المركبات والمسارات.",
  },
  {
    order: 5,
    questionEn: "How do I join Pentacore as an owner-operator?",
    answerEn:
      "Submit an application through the Owner-Operator Application form with your owner and vehicle information and required documents. Pentacore reviews documents, assesses eligibility, and follows up on next steps.",
    questionAr: "كيف أنضم إلى بنتاكور كمشغل مالك؟",
    answerAr:
      "قدّم طلباً عبر نموذج طلب المشغل المالك مع بيانات المالك والمركبة والمستندات المطلوبة. تراجع بنتاكور المستندات وتقيّم الأهلية، ثم تتواصل معك بالخطوات التالية.",
  },
  {
    order: 6,
    questionEn: "Does submitting an owner-operator application guarantee approval?",
    answerEn:
      "No. All owner-operators and vehicles remain subject to verification, eligibility, documentation, inspection, commercial terms and applicable Saudi regulations. Submission does not guarantee approval, work allocation or income.",
    questionAr: "هل يضمن تقديم طلب المشغل المالك الموافقة؟",
    answerAr:
      "لا. يخضع جميع المشغلين المالكين والمركبات للتحقق والأهلية والتوثيق والفحص والشروط التجارية والأنظمة السعودية المعمول بها. تقديم الطلب لا يضمن الموافقة أو توفر العمل أو الدخل.",
  },
  {
    order: 7,
    questionEn: "Can I request a hazardous-material shipment?",
    answerEn:
      "Hazardous materials must be declared at the time of booking. Acceptance depends on cargo type, vehicle suitability and applicable regulations, and is confirmed by Pentacore on a case-by-case basis.",
    questionAr: "هل يمكنني طلب شحن مواد خطرة؟",
    answerAr:
      "يجب الإقرار بالمواد الخطرة عند الحجز. يعتمد القبول على نوع البضاعة ومدى ملاءمة المركبة والأنظمة المعمول بها، وتؤكده بنتاكور لكل حالة على حدة.",
  },
  {
    order: 8,
    questionEn: "Is shipment tracking available?",
    answerEn:
      "Live GPS tracking is planned for a future release. In the meantime, contact Pentacore with your booking reference for a status update.",
    questionAr: "هل تتوفر خدمة تتبع الشحنة؟",
    answerAr: "خدمة التتبع المباشر عبر GPS مخطط لها في إصدار قادم. في الوقت الحالي، تواصل مع بنتاكور مع ذكر الرقم المرجعي للحصول على آخر تحديث.",
  },
];

const serviceAreas = [
  { order: 1, nameEn: "Riyadh", nameAr: "الرياض", region: "Central" },
  { order: 2, nameEn: "Jeddah", nameAr: "جدة", region: "Western" },
  { order: 3, nameEn: "Dammam", nameAr: "الدمام", region: "Eastern" },
  { order: 4, nameEn: "Makkah", nameAr: "مكة المكرمة", region: "Western" },
  { order: 5, nameEn: "Madinah", nameAr: "المدينة المنورة", region: "Western" },
  { order: 6, nameEn: "Khobar", nameAr: "الخبر", region: "Eastern" },
  { order: 7, nameEn: "Qassim", nameAr: "القصيم", region: "Central" },
  { order: 8, nameEn: "Abha", nameAr: "أبها", region: "Southern" },
];

async function main() {
  for (const v of vehicleTypes) {
    await prisma.vehicleTypeContent.upsert({
      where: { slug: v.slug },
      update: v,
      create: v,
    });
  }

  for (const f of faqs) {
    const existing = await prisma.faq.findFirst({ where: { questionEn: f.questionEn } });
    if (existing) {
      await prisma.faq.update({ where: { id: existing.id }, data: f });
    } else {
      await prisma.faq.create({ data: f });
    }
  }

  for (const a of serviceAreas) {
    const existing = await prisma.serviceArea.findFirst({ where: { nameEn: a.nameEn } });
    if (existing) {
      await prisma.serviceArea.update({ where: { id: existing.id }, data: a });
    } else {
      await prisma.serviceArea.create({ data: a });
    }
  }

  const adminEmail = process.env.ADMIN_EMAIL || "admin@pentacores.com";
  const existingAdmin = await prisma.adminUser.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const passwordHash =
      process.env.ADMIN_PASSWORD_HASH || (await bcrypt.hash("ChangeMe123!", 10));
    await prisma.adminUser.create({
      data: { email: adminEmail, passwordHash, name: "Pentacore Admin" },
    });
  }

  console.log("Seed complete:", {
    vehicleTypes: vehicleTypes.length,
    faqs: faqs.length,
    serviceAreas: serviceAreas.length,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
