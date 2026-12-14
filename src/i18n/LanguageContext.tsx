import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import {
  TRANSLATIONS,
  LOCALE_META,
  type Locale,
  type TranslationDictionary,
} from './index';

const STORAGE_KEY = 'betaone_locale';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getSearchParamCI(search: string, targetKey: string): string | null {
  const params = new URLSearchParams(search);
  const lowerTarget = targetKey.toLowerCase();
  for (const [k, v] of params.entries()) {
    if (k.toLowerCase() === lowerTarget) {
      return v;
    }
  }
  return null;
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  const urlLang = getSearchParamCI(window.location.search, 'lang')
    ?.trim()
    .toLowerCase();

  if (urlLang === 'zh' || urlLang === 'zh-hk' || urlLang === 'zh-tw' || urlLang === 'tc') {
    return 'zh-HK';
  }
  if (urlLang === 'en') {
    return 'en';
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh-HK') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'zh-HK' : 'en');
  }, [locale, setLocale]);

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = LOCALE_META[locale].htmlLang;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useI18n must be used within a LanguageProvider');
  }
  return ctx;
}
