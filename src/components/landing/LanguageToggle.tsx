import type { LandingLang } from '@/data/landingPages';

interface LanguageToggleProps {
  lang: LandingLang;
  onChange: (lang: LandingLang) => void;
}

export function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center rounded-full border border-[#4A7C59]/20 bg-white/80 p-1 shadow-sm" aria-label="Language selector">
      {(['id', 'en'] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full px-3 py-1.5 text-xs font-bold tracking-wide transition-colors ${
            lang === option ? 'bg-[#4A7C59] text-white' : 'text-[#2D4A3E] hover:bg-[#F6F1E7]'
          }`}
          aria-pressed={lang === option}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
