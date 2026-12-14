import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Layers,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { useI18n } from '../i18n/LanguageContext';
import { SeoHead } from '../components/SeoHead';

const VALID_INQUIRY_KEYS = [
  'ai-consulting',
  'ai-governance',
  'brand-neutral',
  'data-engineering',
  'enterprise-it',
  'general',
] as const;

function getSearchParamCI(searchParams: URLSearchParams, targetKey: string): string | null {
  const lowerTarget = targetKey.toLowerCase();
  for (const [k, v] of searchParams.entries()) {
    if (k.toLowerCase() === lowerTarget) {
      return v;
    }
  }
  return null;
}

function resolveInquiryKey(searchParams: URLSearchParams): string {
  const key = getSearchParamCI(searchParams, 'inquiry')?.trim().toLowerCase();
  if (key && (VALID_INQUIRY_KEYS as readonly string[]).includes(key)) {
    return key;
  }
  return 'ai-consulting';
}

export function ContactPage() {
  const { t } = useI18n();
  const [searchParams] = useSearchParams();
  const topicParam = getSearchParamCI(searchParams, 'topic')?.trim() ?? '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryKey, setInquiryKey] = useState<string>(() =>
    resolveInquiryKey(searchParams),
  );
  const [message, setMessage] = useState(() =>
    topicParam
      ? `${t.contact.topicPrefillPrefix} ${topicParam} ${t.contact.topicPrefillSuffix}`.replace(
          '「 ',
          '「',
        ).replace(' 」', '」')
      : '',
  );
  const [botcheck, setBotcheck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setInquiryKey(resolveInquiryKey(searchParams));
    const topic = getSearchParamCI(searchParams, 'topic')?.trim();
    if (topic) {
      setMessage(
        `${t.contact.topicPrefillPrefix} ${topic} ${t.contact.topicPrefillSuffix}`
          .replace('「 ', '「')
          .replace(' 」', '」'),
      );
    }
  }, [searchParams, t.contact.topicPrefillPrefix, t.contact.topicPrefillSuffix]);

  const selectedInquiryLabel =
    t.contact.inquiryOptions.find((opt) => opt.queryKey === inquiryKey)?.label ??
    t.contact.inquiryOptions[0].label;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setErrorMessage(t.contact.errors.required);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage(t.contact.errors.invalidEmail);
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: COMPANY_INFO.web3FormsAccessKey,
          from_name: 'BetaOne Website',
          subject: `BetaOne Inquiry — ${selectedInquiryLabel} (${trimmedName})`,
          name: trimmedName,
          email: trimmedEmail,
          company: company.trim() || 'Not specified',
          phone: phone.trim() || 'Not specified',
          inquiry_type: selectedInquiryLabel,
          message: trimmedMessage,
          botcheck,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setStatus('success');
        setFullName('');
        setEmail('');
        setCompany('');
        setPhone('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(result.message || t.contact.errors.generic);
      }
    } catch {
      setStatus('error');
      setErrorMessage(t.contact.errors.network);
    } finally {
      setSubmitting(false);
    }
  };

  const whyIcons = [Layers, ShieldCheck, Sparkles];

  return (
    <>
      <SeoHead page="contact" />
      <main className="min-h-screen bg-[#F4F6F9]">
      {/* Compact Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001A3A] via-[#003573] to-[#0052A5] text-white pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="absolute inset-0 bg-arch-grid opacity-30 pointer-events-none" />
        <div className="absolute -top-24 right-[-6%] w-[420px] h-[420px] rounded-full bg-[#1D88E5]/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-[-6%] w-[360px] h-[360px] rounded-full bg-[#A6CE39]/18 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.contact.backHome}
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#A6CE39]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-100">
              {t.contact.eyebrow}
            </span>
          </div>

          <h1 className="hero-h1 font-bold text-white max-w-3xl mb-4">
            {t.contact.titlePrefix}{' '}
            <span className="bg-gradient-to-r from-[#A6CE39] to-[#7DD3FC] bg-clip-text text-transparent">
              {t.contact.titleHighlight}
            </span>{' '}
            {t.contact.titleSuffix}
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Two-Column Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Direct Contact Details & Advisory Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {t.contact.infoHeading}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.contact.infoSubtitle}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#F4F6F9] hover:bg-blue-50/60 border border-slate-200/70 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0052A5]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#0052A5]" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      {t.contact.addressLabel}
                    </div>
                    <div className="text-sm font-medium text-slate-800 leading-snug">
                      {t.contact.addressValue}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#F4F6F9] hover:bg-blue-50/60 border border-slate-200/70 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0052A5]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#0052A5]" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      {t.contact.phoneLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#F4F6F9] hover:bg-blue-50/60 border border-slate-200/70 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0052A5]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#0052A5]" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      {t.contact.emailLabel}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* What to Expect Card */}
            <div className="rounded-2xl p-7 bg-gradient-to-br from-[#001A3A] to-[#003573] text-white shadow-sm space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#A6CE39]">
                {t.contact.whyEyebrow}
              </div>
              <h3 className="text-lg font-bold text-white">
                {t.contact.whyHeading}
              </h3>
              <ul className="space-y-3 text-sm text-blue-100/90">
                {t.contact.whyItems.map((item, idx) => {
                  const Icon = whyIcons[idx] ?? Sparkles;
                  return (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <Icon className="w-4 h-4 text-[#A6CE39] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">{item.title}</strong>{' '}
                        {item.description}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column: Web3Forms Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200/80 shadow-sm">
              <div className="mb-7">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {t.contact.formHeading}
                </h2>
                <p className="text-sm text-slate-600">{t.contact.formSubtitle}</p>
              </div>

              {status === 'success' ? (
                <div className="rounded-2xl bg-[#A6CE39]/12 border border-[#4D7C0F]/25 p-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#4D7C0F] text-white flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {t.contact.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    {t.contact.successBody}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003573] transition-colors cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field for Web3Forms spam protection */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {status === 'error' && errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        {t.contact.fields.nameLabel}{' '}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.contact.fields.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        {t.contact.fields.emailLabel}{' '}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.fields.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        {t.contact.fields.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.contact.fields.companyPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        {t.contact.fields.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.fields.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry-type"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {t.contact.fields.inquiryTypeLabel}
                    </label>
                    <select
                      id="contact-inquiry-type"
                      name="inquiry_type"
                      value={inquiryKey}
                      onChange={(e) => setInquiryKey(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors"
                    >
                      {t.contact.inquiryOptions.map((opt) => (
                        <option key={opt.queryKey} value={opt.queryKey}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {t.contact.fields.messageLabel}{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.fields.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052A5]/30 focus:border-[#0052A5] focus:bg-white transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">{t.contact.footerNote}</p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#0052A5] to-[#006CD1] hover:from-[#003573] hover:to-[#0052A5] shadow-md hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t.contact.submittingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#A6CE39]" />
                          <span>{t.contact.submitButton}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
