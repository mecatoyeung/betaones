import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  Server,
  Kanban,
  AppWindow,
  Laptop,
  CloudCog,
  ArrowRight,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { RevealOnScroll } from '../RevealOnScroll';

const SOLUTION_ICON_MAP: Record<string, typeof Compass> = {
  'solution-overview': Compass,
  'software-hardware': Server,
  'project-management': Kanban,
  'system-application': AppWindow,
  'smart-working-place': Laptop,
  'it-service-support': CloudCog,
};

export function ItSolutionsSection() {
  const { t } = useI18n();
  const [selectedSolutionId, setSelectedSolutionId] = useState<string | null>(
    null,
  );

  const selectedSolution = selectedSolutionId
    ? t.solutions.items.find((item) => item.id === selectedSolutionId) ?? null
    : null;

  useEffect(() => {
    if (!selectedSolutionId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSolutionId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSolutionId]);

  return (
    <section id="solutions" className="bg-[#F4F6F9] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header matching GTI Section 4 rhythm */}
        <RevealOnScroll className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0052A5] mb-3">
            <Sparkles className="w-4 h-4 text-[#4D7C0F]" />
            <span>{t.solutions.eyebrow}</span>
          </div>
          <h2 className="section-h2 font-bold text-slate-900 mb-4">
            {t.solutions.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.solutions.subtitle}
          </p>
        </RevealOnScroll>

        {/* 6-Card Grid matching GTI Section 2 density */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.solutions.items.map((item, idx) => {
            const Icon = SOLUTION_ICON_MAP[item.id] ?? Compass;
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 55}>
                <article className="group h-full bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#0052A5]/[0.08] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-[#0052A5]" />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#0052A5]/[0.07] text-[#0052A5]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/70 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedSolutionId(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052A5] hover:text-[#003573] cursor-pointer transition-colors"
                    >
                      <span>{t.solutions.viewDetails}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* Solution Detail Modal */}
      {selectedSolution && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setSelectedSolutionId(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#0052A5]/10 text-[#0052A5] mb-2">
                  {selectedSolution.category}
                </span>
                <h3
                  id="solution-modal-title"
                  className="text-2xl font-bold text-slate-900"
                >
                  {selectedSolution.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSolutionId(null)}
                aria-label={t.solutions.closeAria}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedSolution.summary}
            </p>

            <div className="mt-6 space-y-4">
              {selectedSolution.subSections.map((sub) => (
                <div
                  key={sub.title}
                  className="rounded-2xl p-5 bg-[#F4F6F9] border border-slate-200/80"
                >
                  <h4 className="text-base font-bold text-slate-900 mb-1.5">
                    {sub.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sub.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedSolutionId(null)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {t.solutions.close}
              </button>
              <Link
                to={`/contactus?inquiry=enterprise-it&topic=${encodeURIComponent(
                  selectedSolution.title,
                )}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0052A5] to-[#006CD1] hover:from-[#003573] hover:to-[#0052A5] shadow-sm transition-all"
              >
                {t.solutions.requestConsultation}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
