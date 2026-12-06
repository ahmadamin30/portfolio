import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Loader2,
  Mail,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub, SiWhatsapp } from 'react-icons/si';
import { usePublicPortfolio } from '../../context/PublicPortfolioContext';
import {
  CONTACT_CONFIG,
  resolveRealContactValue,
  buildWhatsAppUrl,
  buildMailtoUrl,
  buildPhoneHref,
} from '../../config/contact';
import api from '../../services/api';

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const { language, settings, socialLinks, dir, t, selectedServiceInquiry } =
    usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lastAutoMessageRef = useRef<string>('');
  const [subjectHighlighted, setSubjectHighlighted] = useState<boolean>(false);

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const emailAddress = resolveRealContactValue(
    settings?.contactEmail || settings?.emailContact,
    CONTACT_CONFIG.email
  );

  const phoneDisplay = resolveRealContactValue(
    settings?.phoneNumber,
    CONTACT_CONFIG.phoneDisplay
  );
  const phoneHref = buildPhoneHref(phoneDisplay);
  const whatsappNumber = settings?.whatsappNumber || CONTACT_CONFIG.whatsappNumber;

  const headerCopy = useMemo(() => {
    const suffix: 'Ar' | 'Tr' | 'En' =
      language === 'ar' ? 'Ar' : language === 'tr' ? 'Tr' : 'En';
    const raw =
      settings?.sectionCopywriting &&
      typeof settings.sectionCopywriting === 'object' &&
      'contact' in settings.sectionCopywriting
        ? settings.sectionCopywriting.contact
        : undefined;
    return {
      heading: raw?.[`title${suffix}`]?.trim() || t('contact.heading'),
      subtitle: raw?.[`subtitle${suffix}`]?.trim() || t('contact.subtitle'),
    };
  }, [language, settings, t]);

  const githubUrl = useMemo(() => {
    const candidate =
      settings?.githubUrl ||
      socialLinks.find((s) => s.platform.toLowerCase() === 'github')?.url;
    return resolveRealContactValue(candidate, CONTACT_CONFIG.socials.github);
  }, [settings?.githubUrl, socialLinks]);

  const linkedinUrl = useMemo(() => {
    const candidate =
      settings?.linkedinUrl ||
      socialLinks.find((s) => s.platform.toLowerCase() === 'linkedin')?.url;
    return resolveRealContactValue(candidate, CONTACT_CONFIG.socials.linkedin);
  }, [settings?.linkedinUrl, socialLinks]);

  // Auto-prefill Service / Topic & starter message when arriving from a Services card CTA
  useEffect(() => {
    if (!selectedServiceInquiry) return;

    const { serviceName } = selectedServiceInquiry;
    const prefilledSubject = `${t('contact.prefillSubjectPrefix')}: ${serviceName}`;
    const starterMessage = `${t('contact.prefillStarter')} ${serviceName}.`;

    setFormData((prev) => {
      const shouldReplaceMessage =
        !prev.message.trim() || prev.message === lastAutoMessageRef.current;
      return {
        ...prev,
        subject: prefilledSubject,
        message: shouldReplaceMessage ? starterMessage : prev.message,
      };
    });

    lastAutoMessageRef.current = starterMessage;
    setErrors({});
    setStatus((prev) => (prev === 'success' ? 'idle' : prev));
    setSubjectHighlighted(true);

    const highlightTimer = window.setTimeout(() => setSubjectHighlighted(false), 2200);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);

    return () => {
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);
    };
  }, [selectedServiceInquiry, t]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
    }
  };

  const buildMailtoHref = (): string => {
    const subjectText = formData.subject.trim() || t('contact.prefillSubjectPrefix');
    const bodyLines: string[] = [];
    if (formData.name.trim()) bodyLines.push(`${t('contact.nameLabel')}: ${formData.name.trim()}`);
    if (formData.email.trim()) bodyLines.push(`${t('contact.emailLabel')}: ${formData.email.trim()}`);
    if (formData.message.trim()) bodyLines.push('', formData.message.trim());

    return buildMailtoUrl(emailAddress, subjectText, bodyLines.join('\n'));
  };

  const handleOpenWhatsApp = (): void => {
    const lines: string[] = [t('contact.whatsappGreeting')];
    if (formData.name.trim()) {
      lines.push(`${t('contact.nameLabel')}: ${formData.name.trim()}`);
    }
    if (formData.subject.trim()) {
      lines.push(`${t('contact.topicLabel')}: ${formData.subject.trim()}`);
    }
    if (formData.message.trim()) {
      lines.push('', formData.message.trim());
    }

    const url = buildWhatsAppUrl(lines.join('\n'), whatsappNumber);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmitEmail = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = t('contact.errName');
    if (!formData.email.trim()) {
      nextErrors.email = t('contact.errEmailReq');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = t('contact.errEmailInvalid');
    }
    if (!formData.message.trim()) {
      nextErrors.message = t('contact.errMsgReq');
    } else if (formData.message.trim().length < 5) {
      nextErrors.message = t('contact.errMsgShort');
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await api.post('/messages', {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        subject: formData.subject.trim() || undefined,
        message: formData.message.trim(),
      });

      if (res.data?.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        lastAutoMessageRef.current = '';
      } else {
        setStatus('error');
        setErrorMessage(res.data?.message || t('contact.errorFallback'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('contact.errorFallback'));
    }
  };

  const inputBaseClass =
    'w-full rounded-xl bg-zinc-50/90 dark:bg-[#080c14]/85 border px-4 py-3 text-sm text-zinc-900 dark:text-[#F5F5F7] placeholder-zinc-400 dark:placeholder-zinc-600 outline-none transition-colors duration-200 focus:bg-white dark:focus:bg-[#080c14]';

  return (
    <section
      id="contact"
      dir={dir}
      aria-labelledby="contact-heading"
      className="relative w-full py-28 sm:py-36 lg:py-44 px-6 sm:px-12 lg:px-20 bg-transparent text-zinc-900 dark:text-[#F5F5F7] transition-colors duration-300"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Subtle Blue-Tinted Glowing Horizontal Section Divider */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden pointer-events-none flex items-center justify-center mb-16 sm:mb-20"
        >
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.0, delay: 0.08, ease: EASE_EDITORIAL }}
            className="w-full h-[6px] bg-gradient-to-r from-transparent via-sky-500/25 to-transparent blur-[4px]"
          />
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent shadow-[0_0_10px_rgba(56,189,248,0.6)]"
          />
        </div>

        {/* Framed Editorial Contact Container */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200/90 dark:border-white/10 bg-white/85 dark:bg-[#0c111b]/75 backdrop-blur-md p-7 sm:p-10 lg:p-14 shadow-sm dark:shadow-none"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-stretch">
            {/* Left / Start Column: Editorial Heading, Subtext & LinkedIn / GitHub Pills */}
            <div className="lg:col-span-5 flex flex-col justify-between text-start">
              <div>
                <h2
                  id="contact-heading"
                  className="font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[-0.025em] rtl:tracking-normal leading-[1.14] text-zinc-900 dark:text-[#F5F5F7]"
                >
                  {headerCopy.heading}
                </h2>

                <p className="mt-4 max-w-sm font-sans text-sm sm:text-base leading-relaxed rtl:leading-[1.82] text-zinc-500 dark:text-[#A1A1AA]">
                  {headerCopy.subtitle}
                </p>
              </div>

              {/* Minimal Social Pill Buttons (LinkedIn & GitHub) */}
              <div className="mt-10 lg:mt-14 pt-7 border-t border-zinc-200/80 dark:border-white/[0.07] space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-zinc-200/90 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 bg-zinc-50/80 hover:bg-zinc-100/90 dark:bg-white/[0.03] dark:hover:bg-white/[0.07] text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-colors duration-200"
                  >
                    <FaLinkedin className="w-4 h-4 text-[#0A66C2] dark:text-[#3897F0] shrink-0" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                  </a>

                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-zinc-200/90 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 bg-zinc-50/80 hover:bg-zinc-100/90 dark:bg-white/[0.03] dark:hover:bg-white/[0.07] text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-colors duration-200"
                  >
                    <SiGithub className="w-4 h-4 text-zinc-900 dark:text-white shrink-0" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  <a
                    href={buildMailtoUrl(emailAddress)}
                    dir="ltr"
                    className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors"
                  >
                    {emailAddress}
                  </a>
                  <span aria-hidden="true" className="opacity-35">
                    ·
                  </span>
                  <a
                    href={phoneHref}
                    dir="ltr"
                    className="tabular-nums hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors"
                  >
                    {phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right / End Column: Clean Contact Form + WhatsApp & Send Email Actions */}
            <div className="lg:col-span-7 text-start">
              <form onSubmit={handleSubmitEmail} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      {t('contact.nameLabel')}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={t('contact.namePlaceholder')}
                      disabled={status === 'loading'}
                      className={`${inputBaseClass} ${
                        errors.name
                          ? 'border-red-500/70 focus:border-red-500'
                          : 'border-zinc-200/90 dark:border-white/10 focus:border-zinc-400 dark:focus:border-sky-400/50'
                      }`}
                    />
                    {errors.name && (
                      <span className="mt-1 block font-mono text-[11px] text-red-500 dark:text-red-400">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      {t('contact.emailLabel')}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t('contact.emailPlaceholder')}
                      disabled={status === 'loading'}
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-red-500/70 focus:border-red-500'
                          : 'border-zinc-200/90 dark:border-white/10 focus:border-zinc-400 dark:focus:border-sky-400/50'
                      }`}
                    />
                    {errors.email && (
                      <span className="mt-1 block font-mono text-[11px] text-red-500 dark:text-red-400">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Service / Topic (Auto-filled from Services CTA if clicked) */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    {t('contact.topicLabel')}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder={t('contact.topicPlaceholder')}
                    disabled={status === 'loading'}
                    className={`${inputBaseClass} ${
                      subjectHighlighted
                        ? 'border-sky-400/80 ring-1 ring-sky-400/35'
                        : 'border-zinc-200/90 dark:border-white/10 focus:border-zinc-400 dark:focus:border-sky-400/50'
                    }`}
                  />
                </div>

                {/* Project / Message Details */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    {t('contact.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={t('contact.messagePlaceholder')}
                    disabled={status === 'loading'}
                    className={`${inputBaseClass} resize-y min-h-[120px] ${
                      errors.message
                        ? 'border-red-500/70 focus:border-red-500'
                        : 'border-zinc-200/90 dark:border-white/10 focus:border-zinc-400 dark:focus:border-sky-400/50'
                    }`}
                  />
                  {errors.message && (
                    <span className="mt-1 block font-mono text-[11px] text-red-500 dark:text-red-400">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Status Notices */}
                <AnimatePresence initial={false}>
                  {status === 'success' && (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500 dark:text-emerald-400" />
                      <span>{t('contact.successNotice')}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      key="contact-error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="flex flex-col gap-2 p-3.5 rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs sm:text-sm"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                        <span>{errorMessage || t('contact.errorFallback')}</span>
                      </div>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 self-start ms-6 font-mono text-xs underline underline-offset-4 hover:opacity-80"
                      >
                        <span>{t('contact.openMailto')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Primary Action Buttons: WhatsApp + Send Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleOpenWhatsApp}
                    className="inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl border border-zinc-300/90 dark:border-white/15 bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] text-zinc-900 dark:text-[#F5F5F7] text-sm font-medium transition-colors duration-200 active:scale-[0.99] cursor-pointer"
                  >
                    <SiWhatsapp className="w-4 h-4 text-[#16A34A] dark:text-[#25D366] shrink-0" />
                    <span>{t('contact.whatsappCta')}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-[#F5F5F7] dark:hover:bg-white text-white dark:text-[#090d14] text-sm font-medium transition-colors duration-200 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>{t('contact.sending')}</span>
                      </>
                    ) : status === 'success' ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{t('contact.sent')}</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>{t('contact.emailCta')}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
