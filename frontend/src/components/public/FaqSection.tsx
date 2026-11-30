import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  usePublicPortfolio,
  type PortfolioLanguage,
} from '../../context/PublicPortfolioContext';
import api from '../../services/api';

export interface FaqItem {
  id: number | string;
  category?: string;
  questionAr: string;
  questionEn: string;
  questionTr: string;
  answerAr: string;
  answerEn: string;
  answerTr: string;
  isPublished?: boolean;
}

interface ResolvedFaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface SectionCopyItem {
  titleAr?: string;
  titleEn?: string;
  titleTr?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  subtitleTr?: string;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const FALLBACK_FAQ_INDICES: ReadonlyArray<number> = [1, 2, 3, 4, 5];

const getLocalizedFaqField = (
  item: FaqItem,
  field: 'question' | 'answer',
  lang: PortfolioLanguage
): string => {
  if (field === 'question') {
    if (lang === 'ar' && item.questionAr?.trim()) return item.questionAr.trim();
    if (lang === 'tr' && item.questionTr?.trim()) return item.questionTr.trim();
    return item.questionEn;
  }
  if (lang === 'ar' && item.answerAr?.trim()) return item.answerAr.trim();
  if (lang === 'tr' && item.answerTr?.trim()) return item.answerTr.trim();
  return item.answerEn;
};

export const FaqSection: React.FC = () => {
  const { language, dir, settings, t } = usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [apiFaqs, setApiFaqs] = useState<FaqItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const fetchFaqs = async (): Promise<void> => {
      try {
        const res = await api
          .get('/faqs?publishedOnly=true')
          .catch(() => ({ data: { data: [] as FaqItem[] } }));

        if (isMounted && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setApiFaqs(res.data.data as FaqItem[]);
        }
      } catch {
        // Fallback to localized dictionary items cleanly
      }
    };

    fetchFaqs();
    return () => {
      isMounted = false;
    };
  }, []);

  const entries = useMemo<ResolvedFaqEntry[]>(() => {
    if (apiFaqs.length > 0) {
      return apiFaqs.map((item, idx) => ({
        id: String(item.id ?? idx),
        question: getLocalizedFaqField(item, 'question', language),
        answer: getLocalizedFaqField(item, 'answer', language),
      }));
    }

    return FALLBACK_FAQ_INDICES.map((num) => ({
      id: `faq-${num}`,
      question: t(`faq.q${num}`),
      answer: t(`faq.a${num}`),
    }));
  }, [apiFaqs, language, t]);

  const headerCopy = useMemo(() => {
    const langSuffix: 'Ar' | 'Tr' | 'En' =
      language === 'ar' ? 'Ar' : language === 'tr' ? 'Tr' : 'En';

    const rawCopywriting = settings?.sectionCopywriting;
    const faqCopywriting: SectionCopyItem | undefined =
      rawCopywriting && typeof rawCopywriting === 'object' && 'faqs' in rawCopywriting
        ? (rawCopywriting.faqs as SectionCopyItem)
        : undefined;

    return {
      heading: faqCopywriting?.[`title${langSuffix}`]?.trim() || t('faq.heading'),
      subtitle: faqCopywriting?.[`subtitle${langSuffix}`]?.trim() || t('faq.subtitle'),
      cta: t('faq.cta'),
    };
  }, [language, settings, t]);

  const handleToggle = (index: number): void => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleScrollToContact = (): void => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="faq"
      dir={dir}
      aria-labelledby="faq-heading"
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

        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Left / Start Column: Clean Editorial Heading, Brief Intro & Understated Contact Link */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 lg:sticky lg:top-28 text-start"
          >
            <h2
              id="faq-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.025em] rtl:tracking-normal leading-[1.12] text-zinc-900 dark:text-[#F5F5F7]"
            >
              {headerCopy.heading}
            </h2>

            <p className="mt-4 max-w-sm font-sans text-base sm:text-[17px] leading-relaxed rtl:leading-[1.82] text-zinc-500 dark:text-[#A1A1AA]">
              {headerCopy.subtitle}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleScrollToContact}
                className="group/cta inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] tracking-[0.04em] rtl:tracking-normal text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400/60 rounded"
              >
                <span className="border-b border-zinc-300/80 dark:border-white/20 group-hover/cta:border-zinc-900 dark:group-hover/cta:border-white/60 pb-0.5 transition-colors duration-200">
                  {headerCopy.cta}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 dark:text-sky-400/80 transition-transform duration-200 group-hover/cta:translate-x-1 rtl:rotate-180 rtl:group-hover/cta:-translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Right / End Column: Minimal Hairline-Divided Accordion Stack */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.06, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 border-b border-zinc-200/80 dark:border-white/10"
          >
            {entries.map((entry, index) => {
              const isOpen = openIndex === index;
              const indexLabel = String(index + 1).padStart(2, '0');
              const panelId = `faq-panel-${entry.id}`;
              const triggerId = `faq-trigger-${entry.id}`;

              return (
                <div
                  key={entry.id}
                  className="border-t border-zinc-200/80 dark:border-white/10"
                >
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-start select-none cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400/50 rounded-sm"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] tabular-nums shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'text-zinc-900 dark:text-sky-400/90'
                            : 'text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-600 dark:group-hover:text-zinc-400'
                        }`}
                      >
                        {indexLabel}
                      </span>
                      <span
                        className={`font-sans text-base sm:text-lg font-medium tracking-[-0.015em] rtl:tracking-normal leading-snug transition-colors duration-200 ${
                          isOpen
                            ? 'text-zinc-950 dark:text-[#F5F5F7]'
                            : 'text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-[#F5F5F7]'
                        }`}
                      >
                        {entry.question}
                      </span>
                    </span>

                    {/* Minimal + / - Indicator (Smooth 90deg Collapse on Vertical Bar) */}
                    <span
                      aria-hidden="true"
                      className="relative mt-1.5 flex items-center justify-center w-4 h-4 shrink-0 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors duration-200"
                    >
                      <span className="absolute w-3.5 h-[1.5px] rounded-full bg-current" />
                      <span
                        className={`absolute h-3.5 w-[1.5px] rounded-full bg-current transition-all duration-300 ease-out ${
                          isOpen ? 'rotate-90 opacity-0 scale-y-0' : 'rotate-0 opacity-100 scale-y-100'
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        key="faq-answer"
                        initial={
                          prefersReducedMotion
                            ? { height: 'auto', opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { height: 0, opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="ps-8 sm:ps-10 pe-6 sm:pe-10 pb-6 sm:pb-7">
                          <p className="max-w-[60ch] font-sans text-sm sm:text-[15px] leading-[1.75] rtl:leading-[1.88] text-zinc-600 dark:text-[#A1A1AA] text-start">
                            {entry.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
