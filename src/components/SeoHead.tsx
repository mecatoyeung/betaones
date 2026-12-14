import { useEffect } from 'react';
import { useI18n } from '../i18n/LanguageContext';

interface SeoHeadProps {
  page: 'home' | 'contact';
}

function setMetaContent(attrName: 'name' | 'property', attrValue: string, content: string) {
  const el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function SeoHead({ page }: SeoHeadProps) {
  const { locale, t } = useI18n();

  useEffect(() => {
    const isContact = page === 'contact';
    const title = isContact ? t.meta.contactTitle : t.meta.homeTitle;
    const description = isContact ? t.meta.contactDescription : t.meta.homeDescription;
    const canonicalUrl = isContact
      ? 'https://betaones.com/contactus'
      : 'https://betaones.com/';
    const ogLocale = locale === 'zh-HK' ? 'zh_HK' : 'en_HK';

    document.title = title;
    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
    setMetaContent('property', 'og:url', canonicalUrl);
    setMetaContent('property', 'og:locale', ogLocale);
    setMetaContent('name', 'twitter:title', title);
    setMetaContent('name', 'twitter:description', description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
  }, [page, locale, t]);

  return null;
}
