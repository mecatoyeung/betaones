import { Link } from 'react-router-dom';
import { Sparkles, Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../../data/siteContent';
import { useI18n } from '../../i18n/LanguageContext';
import { RevealOnScroll } from '../RevealOnScroll';

export function CtaBannerSection() {
  const { t } = useI18n();

  return (
    <section className="bg-[#F4F6F9] py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#002B5C] via-[#0052A5] to-[#006CD1] shadow-xl">
            {/* Subtle 40x40 architectural grid overlay */}
            <div className="absolute inset-0 bg-arch-grid opacity-30 pointer-events-none" />

            {/* Blurred light orbs */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#1D88E5]/35 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#A6CE39]/25 blur-3xl pointer-events-none" />

            <div className="relative px-6 sm:px-10 py-16 lg:py-20 text-center text-white">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-sm text-xs font-bold uppercase tracking-[0.12em] text-blue-100 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#A6CE39]" />
                <span>{t.ctaBanner.eyebrow}</span>
              </div>

              <h2 className="section-h2 font-bold text-white max-w-2xl mx-auto mb-4">
                {t.ctaBanner.heading}
              </h2>

              <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl mx-auto leading-relaxed mb-9">
                {t.ctaBanner.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/contactus?inquiry=ai-consulting"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[#0052A5] font-semibold text-sm sm:text-base shadow-lg shadow-black/20 hover:bg-blue-50 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Sparkles className="w-4 h-4 text-[#4D7C0F]" />
                  <span>{t.ctaBanner.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 border border-white/25 text-white font-semibold text-sm sm:text-base hover:bg-white/18 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Phone className="w-4 h-4 text-[#A6CE39]" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>

              <p className="text-white/65 text-xs mt-7">{t.ctaBanner.footnote}</p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
