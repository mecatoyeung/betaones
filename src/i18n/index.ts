import en from './locales/en.json';
import zhHK from './locales/zh-HK.json';

export type Locale = 'en' | 'zh-HK';

export type TranslationDictionary = typeof en;

const validatedZhHK: TranslationDictionary = zhHK;

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en,
  'zh-HK': validatedZhHK,
};

export const LOCALE_META: Record<
  Locale,
  { code: Locale; htmlLang: string; shortLabel: string; nativeLabel: string }
> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    shortLabel: 'EN',
    nativeLabel: 'English',
  },
  'zh-HK': {
    code: 'zh-HK',
    htmlLang: 'zh-Hant-HK',
    shortLabel: '繁中',
    nativeLabel: '繁體中文',
  },
};
