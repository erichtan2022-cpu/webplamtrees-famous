import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { LandingLang, LocalizedText } from '@/data/landingPages';
import { contactInfo } from '@/data/siteContent';

interface LeadFormProps {
  lang: LandingLang;
  title: LocalizedText;
  subtitle: LocalizedText;
  pageName: LocalizedText;
}

interface LeadValues {
  motherName: string;
  phone: string;
  child: string;
}

const initialValues: LeadValues = { motherName: '', phone: '', child: '' };

export function LeadForm({ lang, title, subtitle, pageName }: LeadFormProps) {
  const [values, setValues] = useState<LeadValues>(initialValues);
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateValue = (field: keyof LeadValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setError(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phoneDigits = values.phone.replace(/\D/g, '');
    if (!values.motherName.trim() || phoneDigits.length < 8 || !values.child.trim()) {
      setError(true);
      return;
    }

    const message = lang === 'id'
      ? `Halo Palm Trees Montessori, saya ${values.motherName}. Saya ingin mendaftar Free Experience Day untuk ${values.child}. Saya tertarik dengan ${pageName.id}. Nomor WhatsApp saya: ${values.phone}.`
      : `Hello Palm Trees Montessori, my name is ${values.motherName}. I would like to book a Free Experience Day for ${values.child}. I am interested in ${pageName.en}. My WhatsApp number is: ${values.phone}.`;
    const whatsappUrl = `https://wa.me/${contactInfo.waNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setValues(initialValues);
  };

  return (
    <section id="experience-form" className="scroll-mt-28 rounded-[32px] bg-[#2D4A3E] px-5 py-10 text-white shadow-[0_24px_70px_rgba(45,74,62,0.2)] sm:px-10 sm:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#B9D6B8]">Free Experience Day</p>
        <h2 className="font-landing-heading text-3xl font-bold leading-tight sm:text-4xl">{title[lang]}</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/80">{subtitle[lang]}</p>
      </div>

      {submitted ? (
        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center rounded-3xl bg-white/10 px-6 py-10 text-center">
          <CheckCircle2 className="h-12 w-12 text-[#B9D6B8]" />
          <p className="mt-4 text-lg font-bold">{lang === 'id' ? 'Terima kasih Bunda, tim kami akan menghubungi via WhatsApp dalam 1x24 jam 🌿' : 'Thank you, our team will contact you via WhatsApp within 24 hours 🌿'}</p>
          <button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-sm font-bold text-[#B9D6B8] underline underline-offset-4">{lang === 'id' ? 'Isi form lagi' : 'Fill the form again'}</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3" noValidate>
          <label className="text-left text-sm font-semibold">
            <span className="mb-2 block text-white/90">{lang === 'id' ? 'Nama Bunda' : "Mom's Name"}</span>
            <input value={values.motherName} onChange={(event) => updateValue('motherName', event.target.value)} className="w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[#2B3329] outline-none ring-[#B9D6B8] placeholder:text-[#8C9990] focus:ring-2" placeholder={lang === 'id' ? 'Nama lengkap' : 'Full name'} />
          </label>
          <label className="text-left text-sm font-semibold">
            <span className="mb-2 block text-white/90">{lang === 'id' ? 'Nomor WhatsApp Aktif' : 'Active WhatsApp Number'}</span>
            <input type="tel" value={values.phone} onChange={(event) => updateValue('phone', event.target.value)} className="w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[#2B3329] outline-none ring-[#B9D6B8] placeholder:text-[#8C9990] focus:ring-2" placeholder="08xx / +62" />
          </label>
          <label className="text-left text-sm font-semibold">
            <span className="mb-2 block text-white/90">{lang === 'id' ? 'Nama & Usia Anak' : "Child's Name & Age"}</span>
            <input value={values.child} onChange={(event) => updateValue('child', event.target.value)} className="w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[#2B3329] outline-none ring-[#B9D6B8] placeholder:text-[#8C9990] focus:ring-2" placeholder={lang === 'id' ? 'Contoh: Aira, 4 tahun' : 'Example: Aira, 4 years old'} />
          </label>
          <div className="sm:col-span-3">
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B9D6B8] px-6 py-4 font-bold text-[#2D4A3E] transition hover:-translate-y-0.5 hover:bg-white">
              {lang === 'id' ? 'Daftar Free Experience Day' : 'Book Free Experience Day'}
              <ArrowUpRight className="h-5 w-5" />
            </button>
            {error && <p className="mt-3 text-center text-sm font-semibold text-[#F2D7B6]">{lang === 'id' ? 'Mohon lengkapi semua data dengan nomor WhatsApp yang valid.' : 'Please complete all fields with a valid WhatsApp number.'}</p>}
          </div>
        </form>
      )}
    </section>
  );
}
