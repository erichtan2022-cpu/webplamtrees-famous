import { useEffect, useState } from 'react';
import { Heart, Home, Leaf, Hand, Scale, Sparkles, Sun, Users, ArrowDown, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LandingLang, LandingPageData, LandingPillar, LocalizedText } from '@/data/landingPages';
import { landingPages } from '@/data/landingPages';
import { FAQAccordion } from '@/components/landing/FAQAccordion';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LeadForm } from '@/components/landing/LeadForm';
import { TestimonialCard } from '@/components/landing/TestimonialCard';
import '@/components/landing/landing.css';

interface LandingPageProps {
  pageKey: LandingPageData['key'];
}

const iconMap: Record<LandingPillar['icon'], LucideIcon> = {
  leaf: Leaf,
  heart: Heart,
  users: Users,
  home: Home,
  sparkles: Sparkles,
  scale: Scale,
  hand: Hand,
  sun: Sun,
};

const programLabel: LocalizedText = { id: 'Program Kami', en: 'Our Programs' };

function setMetaDescription(description: string) {
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', description);
}

function text(copy: LocalizedText, lang: LandingLang) {
  return copy[lang];
}

function PillarCard({ pillar, lang, compact = false }: { pillar: LandingPillar; lang: LandingLang; compact?: boolean }) {
  const Icon = iconMap[pillar.icon];
  return (
    <article className={`group rounded-[28px] border border-[#4A7C59]/10 bg-white shadow-[0_16px_40px_rgba(45,74,62,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(45,74,62,0.11)] ${compact ? 'p-6' : 'p-7'}`}>
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3EFE1] text-[#4A7C59] transition group-hover:bg-[#4A7C59] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-landing-heading text-xl font-bold text-[#2D4A3E]">{text(pillar.title, lang)}</h3>
      <p className="mt-3 leading-relaxed text-[#5C5C5C]">{text(pillar.body, lang)}</p>
    </article>
  );
}

export default function LandingPage({ pageKey }: LandingPageProps) {
  const data = landingPages[pageKey];
  const [lang, setLang] = useState<LandingLang>('id');

  useEffect(() => {
    document.title = text(data.seoTitle, lang);
    setMetaDescription(text(data.seoDescription, lang));
    document.documentElement.lang = lang;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [data, lang]);

  const scrollToForm = () => {
    document.getElementById('experience-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToPrograms = () => {
    document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="landing-page min-h-screen bg-[#FFFEF9] text-[#2B3329]">
      <LandingNavbar lang={lang} onLanguageChange={setLang} onFormClick={scrollToForm} programLabel={programLabel} />

      <main>
        <section className="relative overflow-hidden bg-[#FFFEF9] px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="relative z-10">
              <p className="inline-flex rounded-full border border-[#4A7C59]/20 bg-[#EAF3E8] px-4 py-2 text-xs font-bold tracking-wide text-[#4A7C59]">{text(data.badge, lang)}</p>
              <h1 className="mt-6 max-w-3xl font-landing-heading text-4xl font-bold leading-[1.08] tracking-tight text-[#2D4A3E] sm:text-5xl lg:text-6xl">{text(data.heading, lang)}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5C5C5C] sm:text-xl">{text(data.intro, lang)}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={scrollToForm} className="inline-flex items-center justify-center rounded-full bg-[#4A7C59] px-6 py-4 font-bold text-white shadow-[0_12px_24px_rgba(74,124,89,0.2)] transition hover:-translate-y-1 hover:bg-[#2D4A3E]">{text(data.primaryCta, lang)}</button>
                <button type="button" onClick={scrollToPrograms} className="inline-flex items-center justify-center rounded-full border border-[#4A7C59]/25 bg-white px-6 py-4 font-bold text-[#2D4A3E] transition hover:-translate-y-1 hover:border-[#4A7C59] hover:bg-[#F6F1E7]">{text(data.secondaryCta, lang)}</button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#4A7C59]">
                {[
                  { id: 'Rasio 1:5', en: '1:5 Ratio' },
                  { id: 'Lingkungan Terpersiapkan', en: 'Prepared Environment' },
                  { id: 'Program Inklusi', en: 'Inclusive Program' },
                ].map((item) => <span key={item.id} className="inline-flex items-center gap-2"><Check className="h-4 w-4" />{item[lang]}</span>)}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[40px] bg-[#E3EFE1] blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border-8 border-white shadow-[0_24px_70px_rgba(45,74,62,0.15)]">
                <img src={data.heroImage} alt={text(data.heading, lang)} className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" loading="eager" />
              </div>
              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl bg-[#F6F1E7] px-5 py-4 shadow-lg sm:block">
                <p className="font-landing-heading text-lg font-bold text-[#2D4A3E]">{lang === 'id' ? 'Tumbuh dengan hati' : 'Growing with heart'}</p>
                <p className="mt-1 text-xs text-[#5C5C5C]">{lang === 'id' ? 'Sejak 2000' : 'Since 2000'}</p>
              </div>
            </div>
          </div>
          <button type="button" onClick={scrollToPrograms} className="mx-auto mt-16 flex items-center gap-2 text-sm font-bold text-[#4A7C59]" aria-label={lang === 'id' ? 'Lihat lebih lanjut' : 'See more'}><ArrowDown className="h-4 w-4 animate-bounce" />{lang === 'id' ? 'Kenali ruang belajar kami' : 'Discover our learning space'}</button>
        </section>

        <section id="why" className="scroll-mt-24 bg-[#F6F1E7] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#4A7C59]">{lang === 'id' ? 'Kenapa Palm Trees' : 'Why Palm Trees'}</p>
              <h2 className="mt-4 font-landing-heading text-3xl font-bold leading-tight text-[#2D4A3E] sm:text-5xl">{text(data.whyTitle, lang)}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#5C5C5C]">{text(data.whySubtitle, lang)}</p>
              {data.featureBody && <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-[#5C5C5C]">{text(data.featureBody, lang)}</p>}
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {data.whyPillars.map((pillar) => <PillarCard key={pillar.title.id} pillar={pillar} lang={lang} />)}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-24 bg-[#FFFEF9] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#4A7C59]">{lang === 'id' ? 'Cara Kami Menemani' : 'How We Support Children'}</p>
              <h2 className="mt-4 font-landing-heading text-3xl font-bold leading-tight text-[#2D4A3E] sm:text-5xl">{text(data.solutionTitle, lang)}</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {data.solutionPillars.map((pillar) => <PillarCard key={pillar.title.id} pillar={pillar} lang={lang} compact />)}
            </div>
          </div>
        </section>

        <section className="bg-[#E3EFE1] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="max-w-3xl font-landing-heading text-3xl font-bold leading-tight text-[#2D4A3E] sm:text-5xl">{text(data.agonyTitle, lang)}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {data.agonyCards.map((card, index) => <div key={card.id} className="rounded-[28px] bg-white/80 p-7 shadow-sm"><span className="font-landing-heading text-4xl text-[#4A7C59]/40">0{index + 1}</span><p className="mt-4 text-lg font-semibold leading-relaxed text-[#2D4A3E]">{text(card, lang)}</p></div>)}
            </div>
          </div>
        </section>

        <section className="bg-[#F6F1E7] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#4A7C59]">{lang === 'id' ? 'Cerita Keluarga' : 'Family Stories'}</p>
              <h2 className="mt-4 font-landing-heading text-3xl font-bold leading-tight text-[#2D4A3E] sm:text-5xl">{text(data.testimonialsTitle, lang)}</h2>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {data.testimonials.map((testimonial) => <TestimonialCard key={testimonial.author.id} testimonial={testimonial} lang={lang} />)}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 bg-[#FFFEF9] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#4A7C59]">FAQ</p>
              <h2 className="mt-4 font-landing-heading text-3xl font-bold leading-tight text-[#2D4A3E] sm:text-4xl">{lang === 'id' ? 'Pertanyaan yang Sering Ditanyakan' : 'Frequently Asked Questions'}</h2>
              <p className="mt-4 leading-relaxed text-[#5C5C5C]">{lang === 'id' ? 'Bunda boleh bertanya apa saja. Kami siap menemani dengan informasi yang jujur dan jelas.' : 'Ask us anything. We are here with clear and honest information.'}</p>
            </div>
            <FAQAccordion items={data.faq} lang={lang} />
          </div>
        </section>

        <section className="px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
          <LeadForm lang={lang} title={data.formTitle} subtitle={data.formSubtitle} pageName={data.heading} />
        </section>
      </main>

      <LandingFooter lang={lang} />
      <button type="button" onClick={scrollToForm} className="fixed bottom-4 left-4 right-4 z-40 rounded-2xl bg-[#4A7C59] px-5 py-4 text-center font-bold text-white shadow-[0_12px_30px_rgba(45,74,62,0.25)] transition hover:bg-[#2D4A3E] lg:hidden">{lang === 'id' ? 'Daftar Free Experience Day' : 'Book Free Experience Day'}</button>
    </div>
  );
}
