import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import type { LandingLang, LocalizedText } from '@/data/landingPages';
import { LanguageToggle } from './LanguageToggle';

interface LandingNavbarProps {
  lang: LandingLang;
  onLanguageChange: (lang: LandingLang) => void;
  onFormClick: () => void;
  programLabel: LocalizedText;
}

export function LandingNavbar({ lang, onLanguageChange, onFormClick, programLabel }: LandingNavbarProps) {
  const [open, setOpen] = useState(false);
  const text = (copy: LocalizedText) => copy[lang];
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#4A7C59]/10 bg-[#FFFEF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link to={lang === 'id' ? '/id/beranda' : '/en/home'} className="font-landing-heading text-xl font-bold tracking-tight text-[#2D4A3E]">
          Palm Trees <span className="text-[#4A7C59]">Montessori</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Landing page navigation">
          <a href="#why" className="text-sm font-semibold text-[#5C5C5C] transition-colors hover:text-[#4A7C59]">{lang === 'id' ? 'Mengapa Kami' : 'Why Us'}</a>
          <a href="#approach" className="text-sm font-semibold text-[#5C5C5C] transition-colors hover:text-[#4A7C59]">{lang === 'id' ? 'Pendekatan' : 'Our Approach'}</a>
          <a href="#faq" className="text-sm font-semibold text-[#5C5C5C] transition-colors hover:text-[#4A7C59]">FAQ</a>
          <Link to={lang === 'id' ? '/id/program' : '/en/programs'} className="text-sm font-semibold text-[#5C5C5C] transition-colors hover:text-[#4A7C59]">{text(programLabel)}</Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle lang={lang} onChange={onLanguageChange} />
          <button type="button" onClick={onFormClick} className="hidden rounded-full bg-[#2D4A3E] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4A7C59] md:inline-flex">
            {lang === 'id' ? 'Daftar Sekarang' : 'Book Now'}
          </button>
          <button type="button" onClick={() => setOpen((value) => !value)} className="rounded-full p-2 text-[#2D4A3E] transition hover:bg-[#F6F1E7] lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={`overflow-hidden border-t border-[#4A7C59]/10 bg-[#FFFEF9] transition-all duration-300 lg:hidden ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
          <a href="#why" onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold text-[#2D4A3E] hover:bg-[#F6F1E7]">{lang === 'id' ? 'Mengapa Kami' : 'Why Us'}</a>
          <a href="#approach" onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold text-[#2D4A3E] hover:bg-[#F6F1E7]">{lang === 'id' ? 'Pendekatan' : 'Our Approach'}</a>
          <a href="#faq" onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold text-[#2D4A3E] hover:bg-[#F6F1E7]">FAQ</a>
          <Link to={lang === 'id' ? '/id/program' : '/en/programs'} onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold text-[#2D4A3E] hover:bg-[#F6F1E7]">{text(programLabel)}</Link>
          <button type="button" onClick={() => { closeMenu(); onFormClick(); }} className="mt-2 rounded-xl bg-[#4A7C59] px-4 py-3 font-bold text-white">{lang === 'id' ? 'Daftar Sekarang' : 'Book Now'}</button>
        </nav>
      </div>
    </header>
  );
}
