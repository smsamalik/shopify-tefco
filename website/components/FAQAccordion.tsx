export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white">
      {items.map((item, i) => (
        <details key={i} className="group p-5 open:bg-paper/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
            <span>{item.question}</span>
            <svg
              className="shrink-0 transition-transform group-open:rotate-45"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
            >
              <path d="M10 4V16M4 10H16" stroke="#066adc" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
