import { Link } from 'react-router-dom';
import type { LandingLang } from '@/data/landingPages';
import { contactInfo } from '@/data/siteContent';

interface LandingFooterProps {
  lang: LandingLang;
}

const links = [
  { path: '/montessori-bsd', id: 'Sekolah Montessori BSD', en: 'Montessori School BSD' },
  { path: '/tk-montessori-serpong', id: 'TK Montessori Serpong', en: 'Montessori Kindergarten Serpong' },
  { path: '/preschool-jelupang', id: 'Preschool Jelupang', en: 'Preschool Jelupang' },
];

export function LandingFooter({ lang }: LandingFooterProps) {
  return (
    <footer className="border-t border-[#4A7C59]/15 bg-[#F6F1E7] px-5 py-12 pb-28 sm:px-8 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.8fr_1.2fr]">
        <div>
          <p className="font-landing-heading text-2xl font-bold text-[#2D4A3E]">Palm Trees <span className="text-[#4A7C59]">Montessori</span></p>
          <p className="mt-4 max-w-sm leading-relaxed text-[#5C5C5C]">{lang === 'id' ? 'Ruang belajar Montessori yang hangat dan menerima setiap anak apa adanya.' : 'A warm Montessori learning space that welcomes every child for who they are.'}</p>
          <p className="mt-5 text-sm font-semibold text-[#4A7C59]">{lang === 'id' ? 'Sejak 2000' : 'Since 2000'}</p>
        </div>
        <div>
          <h2 className="font-landing-heading text-lg font-bold text-[#2D4A3E]">{lang === 'id' ? 'Program Kami' : 'Our Programs'}</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#5C5C5C]">
            {links.map((link) => <Link key={link.path} to={link.path} className="transition-colors hover:text-[#4A7C59]">{lang === 'id' ? link.id : link.en}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="font-landing-heading text-lg font-bold text-[#2D4A3E]">{lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}</h2>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#5C5C5C]">
            <p>{lang === 'id' ? contactInfo.addressId : contactInfo.addressEn}</p>
            <p><a href={`tel:${contactInfo.phoneTel}`} className="hover:text-[#4A7C59]">{lang === 'id' ? 'Telp' : 'Phone'} {contactInfo.phoneDisplay}</a></p>
            <p><a href={`mailto:${contactInfo.email}`} className="hover:text-[#4A7C59]">{contactInfo.email}</a></p>
            <p><a href={`https://wa.me/${contactInfo.waNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#4A7C59]">WA {contactInfo.waDisplay}</a></p>
            <p>{lang === 'id' ? 'Melayani BSD City, Serpong, Alam Sutera, Bintaro' : 'Serving BSD City, Serpong, Alam Sutera, Bintaro'}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-[#4A7C59]/15 pt-5 text-xs text-[#5C5C5C]">© {new Date().getFullYear()} Palm Trees Montessori School</div>
    </footer>
  );
}
