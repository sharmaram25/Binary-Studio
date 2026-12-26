import { Plus } from "@/components/ui/icons";
import type { Faq } from "@/lib/faqs";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-b border-line">
      {faqs.map((faq) => (
        <details key={faq.q} className="faq group border-t border-line">
          <summary className="flex items-center justify-between gap-6 py-6 text-lg font-medium transition-colors duration-200 hover:text-muted">
            {faq.q}
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full border border-line-strong transition-colors duration-200 group-open:border-ink group-open:bg-ink group-open:text-paper">
              <Plus className="faq-icon h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-xl pb-8 pr-12 leading-relaxed text-muted">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
