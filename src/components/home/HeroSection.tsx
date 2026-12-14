import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Brain,
  ShieldCheck,
  Layers,
  Database,
} from 'lucide-react';
import { useI18n } from '../../i18n/LanguageContext';

const PILLAR_ICONS: Record<string, typeof Brain> = {
  'ai-consulting': Brain,
  'ai-governance': ShieldCheck,
  'brand-neutral': Layers,
  'data-value': Database,
};

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#001A3A] via-[#003573] to-[#006CD1] text-white pt-28 pb-20 md:pt-36 md:pb-24"
    >
      {/* Architectural Grid Overlay */}
      <div className="absolute inset-0 bg-arch-grid opacity-30 pointer-events-none" />

      {/* Left-to-right scrim for contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00142E]/75 via-[#001A3A]/35 to-transparent pointer-events-none" />

      {/* Atmospheric Radial Glow Orbs */}
      <div className="absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#1D88E5]/25 blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute -bottom-32 left-[-6%] w-[420px] h-[420px] rounded-full bg-[#A6CE39]/18 blur-3xl animate-pulse pointer-events-none" />

      {/* Subtle Geometric Tech-Network Illustration (Right Side Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-25 pointer-events-none"
      >
        <svg viewBox="0 0 500 500" fill="none" className="w-full h-full">
          <circle cx="280" cy="250" r="185" stroke="#1D88E5" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="280" cy="250" r="130" stroke="#A6CE39" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="280" cy="250" r="72" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.45" />
          <path
            d="M135 190L280 120L410 185L390 340L250 385L135 315Z"
            stroke="#A6CE39"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <path
            d="M280 120V385M135 190L390 340M410 185L135 315"
            stroke="#1D88E5"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          {[
            [135, 190],
            [280, 120],
            [410, 185],
            [390, 340],
            [250, 385],
            [135, 315],
            [280, 250],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx === 6 ? 8 : 5}
              fill={idx % 2 === 0 ? '#A6CE39' : '#FFFFFF'}
            />
          ))}
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow Badge matching GTI Hero */}
          <div className="inline-flex items-center gap-3.5 mb-7">
            <span className="w-10 h-10 rounded-xl bg-white/12 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5 text-[#A6CE39]" />
            </span>
            <span className="w-1 h-6 rounded-full bg-[#A6CE39]/80" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-100">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* H1 */}
          <h1 className="hero-h1 font-bold text-white mb-6">
            {t.hero.titlePrefix}{' '}
            <span className="bg-gradient-to-r from-[#A6CE39] via-[#D8F279] to-[#7DD3FC] bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>
          </h1>

          {/* Lead Paragraph */}
          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl mb-9">
            {t.hero.lead}
          </p>

          {/* Dual CTA Row */}
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/contactus?inquiry=ai-consulting"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#003573] font-semibold text-sm sm:text-base shadow-lg shadow-black/20 hover:bg-blue-50 hover:-translate-y-0.5 transition-all duration-200"
            >
              {t.hero.primaryCta}
              <ArrowUpRight className="w-4 h-4 text-[#0052A5]" />
            </Link>

            <a
              href="#what-we-do"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/30 bg-white/8 backdrop-blur-sm text-white font-semibold text-sm sm:text-base hover:bg-white/15 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-200"
            >
              {t.hero.secondaryCta}
              <ChevronRight className="w-4 h-4 text-[#A6CE39]" />
            </a>
          </div>
        </div>

        {/* Bottom 4-Pillar Quick Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {t.hero.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] ?? Brain;
            return (
              <a
                key={pillar.id}
                href="#what-we-do"
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 backdrop-blur-sm transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#A6CE39]/15 border border-[#A6CE39]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#A6CE39]" />
                </span>
                <span className="text-sm font-medium text-white/95">
                  {pillar.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
