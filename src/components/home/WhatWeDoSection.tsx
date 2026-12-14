import { Link } from 'react-router-dom';
import {
  Sparkles,
  Brain,
  ShieldCheck,
  Layers,
  Database,
  ArrowRight,
  Check,
} from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { RevealOnScroll } from '../RevealOnScroll';

const ICON_MAP: Record<string, typeof Brain> = {
  'ai-consulting': Brain,
  'ai-governance': ShieldCheck,
  'brand-neutral': Layers,
  'data-value': Database,
};

export function WhatWeDoSection() {
  const { t } = useI18n();

  return (
    <section id="what-we-do" className="bg-[#F4F6F9] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0052A5] mb-3">
            <Sparkles className="w-4 h-4 text-[#4D7C0F]" />
            <span>{t.whatWeDo.eyebrow}</span>
          </div>
          <h2 className="section-h2 font-bold text-slate-900 mb-4">
            {t.whatWeDo.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.whatWeDo.subtitle}
          </p>
        </RevealOnScroll>

        {/* 2x2 Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.whatWeDo.items.map((item, idx) => {
            const Icon = ICON_MAP[item.id] ?? Brain;
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 70}>
                <article className="group relative h-full bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-[#0052A5]/25 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                  {/* Subtle top accent stripe on hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0052A5] via-[#1D88E5] to-[#A6CE39] opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-[#0052A5]/[0.08] border border-[#0052A5]/15 flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-[#0052A5]" />
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#A6CE39]/20 text-[#3F6212]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700"
                        >
                          <Check className="w-3.5 h-3.5 text-[#4D7C0F]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Link
                      to={`/contactus?inquiry=${encodeURIComponent(item.inquiryKey)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052A5] hover:text-[#003573] transition-colors"
                    >
                      <span>{t.whatWeDo.discussCta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
