import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Layers, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, assetUrl } from '../data/siteContent';
import { useI18n } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer
      role="contentinfo"
      className="bg-[#0B1324] border-t border-white/10 text-slate-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center bg-white px-4 py-2.5 rounded-xl shadow-sm"
              aria-label={COMPANY_INFO.name}
            >
              <img
                src={assetUrl('images/betaone-logo.webp')}
                alt={COMPANY_INFO.name}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm font-semibold text-[#A6CE39] tracking-wide">
              {t.footer.tagline}
            </p>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {t.footer.description}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A6CE39]" />
                {t.footer.badges[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200">
                <Layers className="w-3.5 h-3.5 text-[#1D88E5]" />
                {t.footer.badges[1]}
              </span>
            </div>
          </div>

          {/* Right Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                {t.footer.companyCol}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/#mission-vision"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {t.nav.missionVision}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#values"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {t.nav.coreValues}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#about"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {t.nav.ourPeople}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#partners"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {t.nav.partners}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contactus"
                    className="inline-flex items-center gap-1 text-[#A6CE39] hover:text-white font-medium transition-colors"
                  >
                    {t.nav.contactUs}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                {t.footer.whatWeDoCol}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {t.whatWeDo.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      to="/#what-we-do"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                {t.footer.solutionsCol}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {t.solutions.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      to="/#solutions"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Contact Strip */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#A6CE39] shrink-0 mt-0.5" />
            <span>{t.contact.addressValue}</span>
          </a>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1D88E5]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#1D88E5]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <span>{t.footer.moto}</span>
            <Link
              to="/contactus"
              className="text-slate-400 hover:text-white transition-colors"
            >
              betaones.com/contactus
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
