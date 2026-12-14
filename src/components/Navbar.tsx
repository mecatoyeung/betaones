import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import { assetUrl } from '../data/siteContent';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t } = useI18n();
  const location = useLocation();
  const isContactPage = location.pathname.startsWith('/contactus');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'solutions' | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  const handleMouseEnter = (menu: 'about' | 'solutions') => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 lg:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] rounded-lg"
            aria-label="BetaOne Systems Limited"
          >
            <img
              src={assetUrl('images/betaone-logo.webp')}
              alt="BetaOne Systems Limited"
              className="h-8 sm:h-9 lg:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('about')}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to="/#mission-vision"
                className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors whitespace-nowrap"
              >
                {t.nav.about}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180 text-[#0052A5]' : ''
                  }`}
                />
              </Link>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-56">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2">
                    <Link
                      to="/#mission-vision"
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors"
                    >
                      {t.nav.missionVision}
                    </Link>
                    <Link
                      to="/#values"
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors"
                    >
                      {t.nav.coreValues}
                    </Link>
                    <Link
                      to="/#about"
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors"
                    >
                      {t.nav.ourPeople}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Highlighted What We Do (AI & Data) Link */}
            <Link
              to="/#what-we-do"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                !isContactPage
                  ? 'text-[#0052A5] bg-[#0052A5]/8 hover:bg-[#0052A5]/12'
                  : 'text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#4D7C0F]" />
              {t.nav.whatWeDo}
            </Link>

            {/* IT Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('solutions')}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to="/#solutions"
                className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors whitespace-nowrap"
              >
                {t.nav.itSolutions}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'solutions' ? 'rotate-180 text-[#0052A5]' : ''
                  }`}
                />
              </Link>
              {openDropdown === 'solutions' && (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2">
                    {t.solutions.items.map((item) => (
                      <Link
                        key={item.id}
                        to="/#solutions"
                        className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/#partners"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5 transition-colors whitespace-nowrap"
            >
              {t.nav.partners}
            </Link>

            <Link
              to="/contactus"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isContactPage
                  ? 'text-[#0052A5] bg-[#0052A5]/8 font-semibold'
                  : 'text-slate-700 hover:text-[#0052A5] hover:bg-[#0052A5]/5'
              }`}
            >
              {t.nav.contactUs}
            </Link>
          </nav>

          {/* Top-Right Controls: Desktop CTA + Language Switcher (always at far top-right) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              to="/contactus?inquiry=ai-consulting"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0052A5] to-[#006CD1] hover:from-[#003573] hover:to-[#0052A5] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[#A6CE39]" />
              {t.nav.getConsultation}
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            {/* Always visible at the top-right corner on every page & screen size */}
            <LanguageSwitcher />

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:text-[#0052A5] hover:bg-slate-100 transition-colors"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <Link
              to="/#what-we-do"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0052A5] bg-[#0052A5]/8"
            >
              <Sparkles className="w-4 h-4 text-[#4D7C0F]" />
              {t.nav.whatWeDo}
            </Link>
            <Link
              to="/#mission-vision"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.nav.missionVision}
            </Link>
            <Link
              to="/#values"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.nav.coreValues}
            </Link>
            <Link
              to="/#solutions"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.nav.itSolutions}
            </Link>
            <Link
              to="/#partners"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.nav.partners}
            </Link>
            <Link
              to="/contactus"
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.nav.contactUs}
            </Link>
            <div className="pt-2">
              <Link
                to="/contactus?inquiry=ai-consulting"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0052A5] to-[#006CD1]"
              >
                <Sparkles className="w-4 h-4 text-[#A6CE39]" />
                {t.nav.getConsultation}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
