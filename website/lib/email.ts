import nodemailer from "nodemailer";

const NAVY = "#001d50";
const ROUTE_BLUE = "#066adc";

function getTransport() {
  const host = process.env.SMTP_HOST;
  if (!host) return null; // safe no-op fallback — see sendEmail()
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
}

export async function sendEmail(opts: { to: string; subject: string; html: string; text: string }) {
  const transport = getTransport();
  if (!transport) {
    // No SMTP configured — log instead of failing the request. This keeps
    // booking/application submissions working end-to-end in environments
    // that haven't wired up email yet.
    console.log("[email:noop] SMTP not configured. Would have sent:", {
      to: opts.to,
      subject: opts.subject,
    });
    return { delivered: false as const };
  }
  await transport.sendMail({
    from: process.env.SMTP_FROM || "Pentacore Logistics <info@pentacores.com>",
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
  });
  return { delivered: true as const };
}

function emailShell(bodyHtml: string) {
  return `<!doctype html>
  <html><body style="margin:0;padding:0;background:#f7f8fa;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f8fa;padding:32px 0;">
      <tr><td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e3e7ec;">
          <tr><td style="background:${NAVY};padding:24px 32px;">
            <span style="color:#ffffff;font-size:18px;font-weight:800;letter-spacing:0.5px;">PENTACORE <span style="color:#7fb8f5;font-weight:600;">LOGISTICS</span></span>
          </td></tr>
          <tr><td style="padding:32px;">${bodyHtml}</td></tr>
          <tr><td style="padding:20px 32px;background:#f7f8fa;border-top:1px solid #e3e7ec;color:#5b6472;font-size:12px;">
            Pentacore Logistics · 3rd Floor, Lasani Building, Street 78, Al Olaya, Riyadh 12214, Saudi Arabia<br/>
            info@pentacores.com
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`;
}

export function bookingConfirmationEmail(params: {
  reference: string;
  contactName: string;
  pickupCity: string;
  deliveryCity: string;
  locale: "en" | "ar";
}) {
  const { reference, contactName, pickupCity, deliveryCity, locale } = params;
  if (locale === "ar") {
    return {
      subject: `تم استلام طلب النقل الخاص بك — ${reference}`,
      html: emailShell(`
        <p style="color:#1a1f27;font-size:15px;line-height:1.7;direction:rtl;text-align:right;">مرحباً ${contactName}،</p>
        <p style="color:#1a1f27;font-size:15px;line-height:1.7;direction:rtl;text-align:right;">تم استلام طلب النقل الخاص بك من <b>${pickupCity}</b> إلى <b>${deliveryCity}</b>. سيقوم فريق بنتاكور بمراجعة تفاصيل المسار والحمولة والمركبة المطلوبة، ثم التواصل معكم بخصوص التوفر والسعر وتأكيد الحجز.</p>
        <p style="direction:rtl;text-align:right;"><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">الرقم المرجعي: ${reference}</span></p>
        <p style="color:#5b6472;font-size:13px;line-height:1.6;direction:rtl;text-align:right;">هذا الطلب هو "طلب نقل" وليس تأكيداً نهائياً حتى تتم مراجعته والموافقة عليه كتابياً من بنتاكور.</p>
      `),
      text: `مرحباً ${contactName}، تم استلام طلب النقل الخاص بك (${reference}) من ${pickupCity} إلى ${deliveryCity}. سنتواصل معكم قريباً.`,
    };
  }
  return {
    subject: `Your transportation request has been received — ${reference}`,
    html: emailShell(`
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">Hi ${contactName},</p>
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">Your transportation request has been received. Pentacore will review the route, cargo and vehicle requirements and contact you with availability, price and booking confirmation.</p>
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">Route: <b>${pickupCity} → ${deliveryCity}</b></p>
      <p><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">Reference: ${reference}</span></p>
      <p style="color:#5b6472;font-size:13px;line-height:1.6;">This is a Transportation Request, not a confirmed booking, until reviewed and accepted in writing by Pentacore.</p>
    `),
    text: `Hi ${contactName}, your transportation request (${reference}) from ${pickupCity} to ${deliveryCity} has been received. We'll be in touch shortly.`,
  };
}

export function quoteConfirmationEmail(params: {
  reference: string;
  name: string;
  pickupCity: string;
  deliveryCity: string;
  locale: "en" | "ar";
}) {
  const { reference, name, pickupCity, deliveryCity, locale } = params;
  if (locale === "ar") {
    return {
      subject: `تم استلام طلب عرض السعر — ${reference}`,
      html: emailShell(`
        <p style="direction:rtl;text-align:right;color:#1a1f27;font-size:15px;line-height:1.7;">مرحباً ${name}، تم استلام طلبكم لعرض سعر من ${pickupCity} إلى ${deliveryCity}. سنرسل لكم عرض السعر في أقرب وقت ممكن.</p>
        <p style="direction:rtl;text-align:right;"><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">الرقم المرجعي: ${reference}</span></p>
      `),
      text: `مرحباً ${name}، تم استلام طلب عرض السعر (${reference}).`,
    };
  }
  return {
    subject: `Your quote request has been received — ${reference}`,
    html: emailShell(`
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">Hi ${name}, we've received your quote request from ${pickupCity} to ${deliveryCity}. We'll get back to you with pricing shortly.</p>
      <p><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">Reference: ${reference}</span></p>
    `),
    text: `Hi ${name}, your quote request (${reference}) has been received.`,
  };
}

export function operatorApplicationEmail(params: {
  reference: string;
  fullName: string;
  locale: "en" | "ar";
}) {
  const { reference, fullName, locale } = params;
  if (locale === "ar") {
    return {
      subject: `تم استلام طلب الانضمام كمشغل مالك — ${reference}`,
      html: emailShell(`
        <p style="direction:rtl;text-align:right;color:#1a1f27;font-size:15px;line-height:1.7;">مرحباً ${fullName}، تم استلام طلب انضمامك إلى شبكة بنتاكور كمشغل مالك. سيقوم فريقنا بمراجعة المستندات والتحقق من الأهلية، وسنتواصل معكم بخصوص الخطوات التالية.</p>
        <p style="direction:rtl;text-align:right;"><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">الرقم المرجعي: ${reference}</span></p>
        <p style="direction:rtl;text-align:right;color:#5b6472;font-size:13px;line-height:1.6;">تقديم هذا الطلب لا يضمن الموافقة أو توفر العمل أو الدخل.</p>
      `),
      text: `مرحباً ${fullName}، تم استلام طلب انضمامك (${reference}).`,
    };
  }
  return {
    subject: `Your owner-operator application has been received — ${reference}`,
    html: emailShell(`
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">Hi ${fullName}, thank you for applying to join the Pentacore operating network. Our team will review your documents and assess eligibility, then contact you about next steps.</p>
      <p><span style="display:inline-block;background:${ROUTE_BLUE};color:#fff;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">Reference: ${reference}</span></p>
      <p style="color:#5b6472;font-size:13px;line-height:1.6;">Submission does not guarantee approval, work allocation or income.</p>
    `),
    text: `Hi ${fullName}, your owner-operator application (${reference}) has been received.`,
  };
}

export function internalNotificationEmail(params: {
  kind: "Booking" | "Quote" | "Owner-Operator Application" | "Contact Message";
  reference?: string;
  summaryRows: Array<[string, string]>;
}) {
  const { kind, reference, summaryRows } = params;
  const rows = summaryRows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#5b6472;font-size:13px;border-bottom:1px solid #e3e7ec;">${k}</td><td style="padding:6px 12px;color:#1a1f27;font-size:13px;border-bottom:1px solid #e3e7ec;">${v}</td></tr>`
    )
    .join("");
  return {
    subject: `New ${kind}${reference ? ` — ${reference}` : ""}`,
    html: emailShell(`
      <p style="color:#1a1f27;font-size:15px;line-height:1.7;">A new <b>${kind}</b> was submitted on pentacores.com.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    `),
    text: `New ${kind}${reference ? ` (${reference})` : ""}: ${summaryRows.map(([k, v]) => `${k}: ${v}`).join(" | ")}`,
  };
}
