import { Globe } from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import { LOCALE_META, type Locale } from '../i18n';

const LOCALE_ORDER: Locale[] = ['en', 'zh-HK'];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-slate-100 border border-slate-200/90 shrink-0"
    >
      <Globe
        aria-hidden="true"
        className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5 hidden sm:block"
      />
      {LOCALE_ORDER.map((code) => {
        const active = locale === code;
        const meta = LOCALE_META[code];
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            title={meta.nativeLabel}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
              active
                ? 'bg-[#0052A5] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0052A5] hover:bg-white/80'
            }`}
          >
            {meta.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
