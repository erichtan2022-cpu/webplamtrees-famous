import { Quote } from 'lucide-react';
import type { LandingLang, LandingTestimonial } from '@/data/landingPages';

interface TestimonialCardProps {
  testimonial: LandingTestimonial;
  lang: LandingLang;
}

export function TestimonialCard({ testimonial, lang }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[28px] border border-[#4A7C59]/10 bg-white p-6 shadow-[0_16px_40px_rgba(45,74,62,0.07)]">
      <Quote className="mb-4 h-8 w-8 text-[#4A7C59]" />
      <p className="flex-1 leading-relaxed text-[#2B3329]">“{testimonial.quote[lang]}”</p>
      <p className="mt-6 text-sm font-bold text-[#4A7C59]">{testimonial.author[lang]}</p>
    </article>
  );
}
