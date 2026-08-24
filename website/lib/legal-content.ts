import type { Locale } from "./i18n/config";

type Clause = { heading: string; body: string[] };

export function termsClauses(locale: Locale): Clause[] {
  if (locale === "ar") {
    return [
      {
        heading: "1. عن هذه الشروط",
        body: [
          "تحكم هذه الشروط والأحكام استخدامكم لموقع بنتاكور للخدمات اللوجستية (pentacores.com) وطلب خدمات النقل البري المعروضة من خلاله. باستخدام الموقع أو تقديم طلب نقل أو طلب انضمام كمشغل مالك، فإنكم توافقون على هذه الشروط.",
          "بنتاكور للخدمات اللوجستية شركة نقل بري ولوجستيات مستقلة تعمل داخل المملكة العربية السعودية. رقم السجل التجاري والرقم الضريبي ورخصة النقل الخاصة بالشركة سيتم إضافتها هنا عند توفرها.",
        ],
      },
      {
        heading: "2. طبيعة الطلبات المقدمة عبر الموقع",
        body: [
          "أي طلب حجز أو طلب عرض سعر يُقدَّم عبر الموقع يُعد \"طلب نقل\" فقط، وليس عقد نقل ملزماً. لا ينشأ أي التزام تعاقدي على بنتاكور إلا بعد مراجعة الطلب وإصدار تأكيد كتابي منفصل يوضح المركبة والسعر والموعد.",
          "تخضع جميع الخدمات لتوفر المركبات والمسارات، والتحقق من تفاصيل الشحنة، وإصدار عرض سعر، والتأكيد الكتابي من بنتاكور.",
        ],
      },
      {
        heading: "3. استثناءات البضائع والإقرار بالمواد الخطرة",
        body: [
          "يجب الإفصاح عن أي مواد خطرة أو محظورة أو مقيدة عند تقديم الطلب. يحتفظ بنتاكور بالحق في رفض أو إيقاف أي شحنة تحتوي على بضائع غير مصرح بنقلها أو غير مطابقة للأنظمة السعودية المعمول بها.",
          "تشمل الاستثناءات، على سبيل المثال لا الحصر: المواد شديدة الاشتعال أو الانفجار دون تصريح مناسب، والبضائع المحظورة نظاماً، وأي شحنة تتطلب تراخيص خاصة لم تُقدَّم مسبقاً.",
        ],
      },
      {
        heading: "4. الأسعار والدفع",
        body: [
          "لا تُعد أي أسعار تقديرية معروضة على الموقع عرض سعر نهائياً. يُصدر السعر النهائي كتابياً بعد مراجعة تفاصيل الشحنة الفعلية.",
        ],
      },
      {
        heading: "5. برنامج المشغل المالك",
        body: [
          "تقديم طلب الانضمام كمشغل مالك لا يضمن الموافقة أو توفر العمل أو الدخل. تخضع جميع المشغلين والمركبات للتحقق والأهلية والتوثيق والفحص والشروط التجارية والأنظمة السعودية المعمول بها.",
          "بنتاكور ليست شركة محاماة ولا تقدم استشارات قانونية عامة. يقتصر أي دعم يتعلق بالإجراءات النظامية على تنسيق متطلبات التأهيل والالتزام المتعلقة بالشركة للمشغلين المعتمدين فقط.",
        ],
      },
      {
        heading: "6. الملكية الفكرية",
        body: [
          "شعار بنتاكور واسمها التجاري وجميع محتويات الموقع محمية بموجب الأنظمة المعمول بها، ولا يجوز استخدامها دون إذن كتابي مسبق.",
        ],
      },
      {
        heading: "7. حدود المسؤولية",
        body: [
          "يُقدَّم الموقع \"كما هو\". يبذل بنتاكور جهداً معقولاً لضمان دقة المعلومات، دون تقديم أي ضمان بشأن توفر خدمة معينة أو وقت تسليم محدد ما لم يُذكر كتابياً في التأكيد النهائي.",
        ],
      },
      {
        heading: "8. القانون الحاكم",
        body: ["تخضع هذه الشروط للأنظمة المعمول بها في المملكة العربية السعودية."],
      },
      {
        heading: "9. التواصل",
        body: [`لأي استفسار بخصوص هذه الشروط، يرجى التواصل عبر info@pentacores.com.`],
      },
    ];
  }
  return [
    {
      heading: "1. About these terms",
      body: [
        "These Terms and Conditions govern your use of the Pentacore Logistics website (pentacores.com) and any request for road transportation services made through it. By using the site, submitting a shipment request, or applying as an owner-operator, you agree to these terms.",
        "Pentacore Logistics is an independent road-freight and logistics company operating within Saudi Arabia. The company's CR number, VAT number and transport license will be added here once available.",
      ],
    },
    {
      heading: "2. The nature of requests submitted through this site",
      body: [
        "Any booking or quote request submitted through this site is a Transportation Request only, not a binding transportation contract. No contractual obligation arises for Pentacore until the request has been reviewed and a separate written confirmation issued covering vehicle, price and schedule.",
        "All services are subject to vehicle and route availability, verification of shipment details, quotation, and Pentacore's written confirmation.",
      ],
    },
    {
      heading: "3. Cargo exclusions and hazardous-material declaration",
      body: [
        "Any hazardous, prohibited or restricted materials must be declared at the time of booking. Pentacore reserves the right to decline or halt any shipment containing cargo that is not authorized for transport or does not comply with applicable Saudi regulations.",
        "Exclusions include, without limitation: highly flammable or explosive materials without appropriate permits, goods prohibited by law, and any shipment requiring special licenses not provided in advance.",
      ],
    },
    {
      heading: "4. Pricing and payment",
      body: [
        "Any indicative pricing shown on the site is not a final quotation. Final pricing is issued in writing after the actual shipment details have been reviewed.",
      ],
    },
    {
      heading: "5. Owner-Operator Program",
      body: [
        "Submitting an owner-operator application does not guarantee approval, work allocation or income. All owner-operators and vehicles remain subject to verification, eligibility, documentation, inspection, commercial terms and applicable Saudi regulations.",
        "Pentacore is not a law firm and does not provide public legal advice. Any support described as legal or regulatory is limited to coordination of company-related onboarding and compliance requirements for approved operators only.",
      ],
    },
    {
      heading: "6. Intellectual property",
      body: [
        "The Pentacore name, logo and site content are protected under applicable law and may not be used without prior written permission.",
      ],
    },
    {
      heading: "7. Limitation of liability",
      body: [
        "This site is provided \"as is\". Pentacore takes reasonable care to keep information accurate but makes no warranty regarding the availability of a specific service or a specific delivery time unless stated in writing in a final confirmation.",
      ],
    },
    {
      heading: "8. Governing law",
      body: ["These terms are governed by the laws applicable in the Kingdom of Saudi Arabia."],
    },
    {
      heading: "9. Contact",
      body: ["For any question about these terms, please contact info@pentacores.com."],
    },
  ];
}

export function privacyClauses(locale: Locale): Clause[] {
  if (locale === "ar") {
    return [
      {
        heading: "1. المعلومات التي نجمعها",
        body: [
          "عند استخدام الموقع أو تقديم طلب، قد نجمع: بيانات التواصل (الاسم، البريد الإلكتروني، رقم الجوال)، تفاصيل الشحنة، بيانات الشركة، وبالنسبة لطلبات الانضمام كمشغل مالك: بيانات الهوية ومعلومات المركبة والمستندات الداعمة مثل الهوية ورخصة القيادة واستمارة المركبة والتأمين وصور المركبة وتصاريح التشغيل.",
        ],
      },
      {
        heading: "2. كيفية استخدام المعلومات",
        body: [
          "تُستخدم المعلومات المقدمة لمراجعة طلبات النقل، والتواصل بخصوص الأسعار والتأكيد، وتقييم أهلية طلبات المشغل المالك والتحقق من المستندات، وإدارة العلاقة التجارية، والامتثال للمتطلبات النظامية المعمول بها.",
        ],
      },
      {
        heading: "3. حماية المستندات الحساسة",
        body: [
          "تُرفع مستندات الهوية والمركبة عبر تخزين آمن ومحكوم بصلاحيات وصول محدودة، ولا تُرسل مطلقاً كمرفقات بريد إلكتروني عادية. يقتصر الوصول إلى هذه المستندات على الموظفين المخولين ضمن لوحة التحكم الآمنة الخاصة ببنتاكور.",
        ],
      },
      {
        heading: "4. مشاركة المعلومات",
        body: [
          "لا تبيع بنتاكور معلوماتكم الشخصية. قد تتم مشاركة المعلومات مع مزودي خدمات موثوقين يدعمون تشغيل الموقع (مثل استضافة البريد الإلكتروني)، أو عند وجود التزام نظامي بذلك.",
        ],
      },
      {
        heading: "5. الاحتفاظ بالبيانات",
        body: [
          "تُحفظ بيانات طلبات النقل وطلبات المشغل المالك للمدة اللازمة لتقديم الخدمة والامتثال للمتطلبات النظامية والمحاسبية المعمول بها.",
        ],
      },
      {
        heading: "6. حقوقكم",
        body: [
          "يمكنكم طلب الاطلاع على بياناتكم أو تصحيحها أو طلب حذفها، بما يتوافق مع التزاماتنا النظامية، عبر التواصل معنا على info@pentacores.com.",
        ],
      },
      {
        heading: "7. ملفات تعريف الارتباط",
        body: ["يستخدم الموقع ملف تعريف ارتباط بسيط لحفظ تفضيل اللغة (عربي/إنجليزي) فقط."],
      },
      {
        heading: "8. التحديثات على هذه السياسة",
        body: ["قد تُحدَّث سياسة الخصوصية هذه من وقت لآخر. سيُنشر أي تحديث جوهري على هذه الصفحة."],
      },
    ];
  }
  return [
    {
      heading: "1. Information we collect",
      body: [
        "When you use the site or submit a request, we may collect: contact details (name, email, mobile number), shipment details, company information, and — for owner-operator applications — identity data, vehicle information, and supporting documents such as an ID, driving licence, vehicle registration, insurance, vehicle photographs and operating permits.",
      ],
    },
    {
      heading: "2. How information is used",
      body: [
        "Submitted information is used to review transportation requests, communicate about pricing and confirmation, assess owner-operator application eligibility and verify documents, manage the business relationship, and comply with applicable regulatory requirements.",
      ],
    },
    {
      heading: "3. Protection of sensitive documents",
      body: [
        "Identity and vehicle documents are uploaded through secure, access-controlled storage and are never sent as ordinary email attachments. Access to these documents is limited to authorized staff within Pentacore's secure admin dashboard.",
      ],
    },
    {
      heading: "4. Sharing of information",
      body: [
        "Pentacore does not sell your personal information. Information may be shared with trusted service providers that support site operations (such as email hosting), or where required by applicable law.",
      ],
    },
    {
      heading: "5. Data retention",
      body: [
        "Transportation request and owner-operator application data is retained for as long as necessary to provide the service and comply with applicable regulatory and accounting requirements.",
      ],
    },
    {
      heading: "6. Your rights",
      body: [
        "You may request access to, correction of, or deletion of your data, subject to our regulatory obligations, by contacting info@pentacores.com.",
      ],
    },
    {
      heading: "7. Cookies",
      body: ["The site uses a single simple cookie to remember your language preference (English/Arabic) only."],
    },
    {
      heading: "8. Updates to this policy",
      body: ["This Privacy Policy may be updated from time to time. Material changes will be posted on this page."],
    },
  ];
}
