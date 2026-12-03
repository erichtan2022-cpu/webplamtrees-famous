import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LandingFaq, LandingLang } from '@/data/landingPages';

interface FAQAccordionProps {
  items: LandingFaq[];
  lang: LandingLang;
}

export function FAQAccordion({ items, lang }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question.id} className="overflow-hidden rounded-2xl border border-[#4A7C59]/15 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-[#2D4A3E]"
              aria-expanded={isOpen}
            >
              <span>{item.question[lang]}</span>
              <ChevronDown className={`h-5 w-5 flex-shrink-0 text-[#4A7C59] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed text-[#5C5C5C]">{item.answer[lang]}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
