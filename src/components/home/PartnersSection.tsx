import { useState } from 'react';
import { PARTNERS, type PartnerAsset } from '../../data/siteContent';
import { useI18n } from '../../i18n/LanguageContext';
import { RevealOnScroll } from '../RevealOnScroll';

function PartnerCard({
  partner,
  category,
}: {
  partner: PartnerAsset;
  category: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="group rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#0052A5]/30 hover:shadow-md p-6 h-28 flex flex-col items-center justify-center transition-all duration-300"
      title={`${partner.name} — ${category}`}
    >
      {!imgFailed ? (
        <img
          src={partner.logoPath}
          alt={partner.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="max-h-12 max-w-[140px] w-auto object-contain grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
        />
      ) : (
        <div className="text-center">
          <div className="font-display font-bold text-base text-[#0052A5]">
            {partner.name}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">{category}</div>
        </div>
      )}
    </div>
  );
}

export function PartnersSection() {
  const { t } = useI18n();

  return (
    <section
      id="partners"
      className="bg-white border-t border-slate-200/80 py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-1 h-6 rounded-full bg-[#0052A5]" />
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052A5]">
              {t.partners.eyebrow}
            </span>
            <span className="w-1 h-6 rounded-full bg-[#A6CE39]" />
          </div>
          <h2 className="section-h2 font-bold text-slate-900 mb-3">
            {t.partners.heading}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {t.partners.subtitle}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delayMs={80}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {PARTNERS.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                category={t.partners.categories[partner.id]}
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
