import {
  Target,
  Compass,
  Users,
  Sparkles,
  Cpu,
  Shield,
  Award,
} from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';
import { RevealOnScroll } from '../RevealOnScroll';

const VALUE_ICON_MAP: Record<string, typeof Users> = {
  'customer-centricity': Users,
  simplification: Sparkles,
  'intelligent-innovation': Cpu,
  'compliance-security': Shield,
};

export function MissionVisionValuesSection() {
  const { t } = useI18n();

  return (
    <section
      id="mission-vision"
      className="bg-white border-y border-slate-200/80 py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header with GTI-style flanked vertical pill bars */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-1 h-6 rounded-full bg-[#0052A5]" />
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052A5]">
              {t.missionVision.eyebrow}
            </span>
            <span className="w-1 h-6 rounded-full bg-[#A6CE39]" />
          </div>
          <h2 className="section-h2 font-bold text-slate-900 mb-4">
            {t.missionVision.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.missionVision.aboutIntro}
          </p>
        </RevealOnScroll>

        {/* Mission & Vision 2-Column Feature Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <RevealOnScroll>
            <div className="h-full rounded-2xl p-8 bg-gradient-to-br from-[#001A3A] via-[#003573] to-[#0052A5] text-white shadow-md relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#1D88E5]/20 blur-2xl pointer-events-none" />
              <div className="relative">
                <div className="inline-flex items-center gap-2.5 mb-5">
                  <span className="w-11 h-11 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-[#A6CE39]" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-100">
                    {t.missionVision.mission.eyebrow}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {t.missionVision.mission.title}
                </h3>
                <p className="text-blue-100/90 text-base leading-relaxed">
                  {t.missionVision.mission.description}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <div className="h-full rounded-2xl p-8 bg-gradient-to-br from-white via-white to-[#A6CE39]/10 border border-slate-200/90 shadow-sm relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#A6CE39] to-[#0052A5]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2.5 mb-5">
                  <span className="w-11 h-11 rounded-xl bg-[#A6CE39]/20 border border-[#A6CE39]/40 flex items-center justify-center">
                    <Compass className="w-5 h-5 text-[#4D7C0F]" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4D7C0F]">
                    {t.missionVision.vision.eyebrow}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                  {t.missionVision.vision.title}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">
                  {t.missionVision.vision.description}
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Core Values 4-Column Grid */}
        <div id="values" className="scroll-mt-24 pt-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">
              {t.missionVision.valuesHeading}
            </h3>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.missionVision.valuesSubheading}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.missionVision.values.map((val, idx) => {
              const Icon = VALUE_ICON_MAP[val.id] ?? Users;
              return (
                <RevealOnScroll key={val.id} delayMs={idx * 60}>
                  <div className="h-full rounded-2xl p-6 bg-gradient-to-br from-white to-[#0052A5]/[0.03] border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0052A5]/[0.08] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#0052A5]" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 mb-2">
                        {val.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Our People Callout Banner */}
        <RevealOnScroll className="mt-10">
          <div
            id="about"
            className="scroll-mt-24 rounded-2xl p-7 sm:p-8 bg-[#F4F6F9] border border-slate-200/80 flex flex-col md:flex-row md:items-center gap-6"
          >
            <div className="w-14 h-14 rounded-xl bg-[#0052A5] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Award className="w-7 h-7 text-[#A6CE39]" />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0052A5]">
                {t.missionVision.peopleEyebrow}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {t.missionVision.peopleTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.missionVision.peopleBody}
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
