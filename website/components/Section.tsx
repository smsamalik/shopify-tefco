import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  tone = "light",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "paper" | "navy";
  id?: string;
}) {
  const bg = tone === "navy" ? "bg-navy text-white" : tone === "paper" ? "bg-paper" : "bg-white";
  return (
    <section id={id} className={`${bg} py-16 md:py-20 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={`mb-2 text-xs font-bold uppercase tracking-widest ${dark ? "text-[#7fb8f5]" : "text-route-blue"}`}>
          {eyebrow}
        </div>
      )}
      <h2 className={`text-2xl font-extrabold tracking-tight md:text-3xl ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{subtitle}</p>
      )}
    </div>
  );
}
