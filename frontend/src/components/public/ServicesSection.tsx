import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePublicPortfolio } from '../../context/PublicPortfolioContext';
import api from '../../services/api';

interface ApiServiceRecord {
  id: number;
  serviceNumber: string;
  titleAr: string;
  titleEn: string;
  titleTr: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionTr: string;
  icon?: string | null;
  isActive: boolean;
  orderIndex: number;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delayIndex: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: delayIndex * 0.08,
      ease: EASE_EDITORIAL,
    },
  }),
};

/**
 * Card 1 Visual: Layered editorial browser/dashboard frame with clean component blocks
 */
const FullStackVisual: React.FC = () => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative w-full h-56 sm:h-64 px-5 sm:px-6 pt-6 overflow-hidden select-none"
    >
      <div className="relative w-full h-full rounded-t-xl border border-b-0 border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#080c14]/90 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <div className="px-2.5 py-0.5 rounded-md bg-zinc-200/60 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.06] font-mono text-[10px] text-zinc-500">
            app / workspace
          </div>
          <div className="w-6 h-1.5 rounded-full bg-zinc-200 dark:bg-white/[0.06]" />
        </div>

        {/* Mini Dashboard Body */}
        <div className="grid grid-cols-12 gap-3 p-3.5 h-full">
          <div className="col-span-3 space-y-2 border-r border-zinc-200/70 dark:border-white/[0.05] pr-2.5">
            <div className="h-2.5 w-12 rounded-sm bg-zinc-300/80 dark:bg-white/[0.14]" />
            <div className="pt-2 space-y-1.5">
              <div className="h-2 w-full rounded-sm bg-zinc-900/10 dark:bg-white/[0.1]" />
              <div className="h-2 w-4/5 rounded-sm bg-zinc-200/80 dark:bg-white/[0.05]" />
              <div className="h-2 w-3/4 rounded-sm bg-zinc-200/80 dark:bg-white/[0.05]" />
            </div>
          </div>

          <div className="col-span-9 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-white/80 dark:bg-white/[0.02]">
                <div className="h-1.5 w-10 rounded-sm bg-zinc-300 dark:bg-zinc-700 mb-2" />
                <div className="h-2.5 w-16 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/80 mb-1.5" />
                <div className="h-1.5 w-12 rounded-sm bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="p-2.5 rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-white/80 dark:bg-white/[0.02]">
                <div className="h-1.5 w-12 rounded-sm bg-zinc-300 dark:bg-zinc-700 mb-2" />
                <div className="h-2.5 w-14 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/80 mb-1.5" />
                <div className="h-1.5 w-16 rounded-sm bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-white/70 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between mb-2">
                <div className="h-1.5 w-20 rounded-sm bg-zinc-300 dark:bg-zinc-700" />
                <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-600">
                  React · TS · REST
                </span>
              </div>
              <svg viewBox="0 0 220 40" className="w-full h-9" fill="none">
                <path
                  d="M2 32 C 30 30, 44 15, 76 19 C 108 23, 124 9, 156 13 C 184 16, 198 5, 218 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-zinc-700 dark:text-sky-300/75"
                />
                <line
                  x1="0"
                  y1="38"
                  x2="220"
                  y2="38"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeDasharray="3 3"
                  className="text-zinc-400 dark:text-zinc-600"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 absolute top-11 right-8 px-2.5 py-1 rounded-lg border border-zinc-300/80 dark:border-white/[0.1] bg-white/95 dark:bg-[#0e1522]/95 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-2">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 dark:bg-sky-400/80" />
        <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
          &lt;AppLayout /&gt;
        </span>
      </div>
    </div>
  );
};

/**
 * Card 2 Visual: Minimalist smartphone frame with clean mobile UI & iOS/Android platform chips
 */
const MobileAppVisual: React.FC = () => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative w-full h-56 sm:h-64 px-5 sm:px-6 pt-6 overflow-hidden select-none flex justify-center"
    >
      {/* Left Floating Platform Pill: iOS */}
      <div className="hidden sm:flex items-center gap-1.5 absolute top-14 left-8 lg:left-10 px-2.5 py-1 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-white/90 dark:bg-[#0e1522]/90 font-mono text-[10px] text-zinc-600 dark:text-zinc-300 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 dark:bg-zinc-300" />
        <span>iOS</span>
      </div>

      {/* Right Floating Platform Pill: Android */}
      <div className="hidden sm:flex items-center gap-1.5 absolute top-24 right-8 lg:right-10 px-2.5 py-1 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-white/90 dark:bg-[#0e1522]/90 font-mono text-[10px] text-zinc-600 dark:text-zinc-300 transition-transform duration-500 ease-out group-hover:-translate-y-2">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 dark:bg-sky-400/80" />
        <span>Android</span>
      </div>

      {/* Minimalist Phone Silhouette Frame */}
      <div className="relative w-44 sm:w-48 h-full rounded-t-[1.75rem] border-2 border-b-0 border-zinc-300/90 dark:border-white/[0.12] bg-zinc-50/95 dark:bg-[#080c14]/95 p-3 flex flex-col transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        {/* Top Dynamic Island Pill */}
        <div className="mx-auto w-12 h-2.5 rounded-full bg-zinc-200 dark:bg-white/[0.08] mb-3.5" />

        {/* Mobile App Header Row */}
        <div className="flex items-center justify-between mb-3 px-0.5">
          <div className="space-y-1">
            <div className="h-2 w-14 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/85" />
            <div className="h-1.5 w-10 rounded-sm bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <div className="w-6 h-6 rounded-full border border-zinc-200 dark:border-white/[0.1] bg-zinc-100 dark:bg-white/[0.04]" />
        </div>

        {/* Highlight Summary Card */}
        <div className="p-2.5 rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-white/90 dark:bg-white/[0.03] mb-2.5">
          <div className="flex items-center justify-between mb-2">
            <div className="h-1.5 w-12 rounded-sm bg-zinc-300 dark:bg-zinc-600" />
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500/80 dark:bg-sky-400/80" />
          </div>
          <div className="h-2.5 w-20 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/80 mb-1.5" />
          <div className="h-1.5 w-full rounded-sm bg-zinc-200/80 dark:bg-white/[0.05]" />
        </div>

        {/* Clean List Rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded-lg border border-zinc-200/70 dark:border-white/[0.05] bg-white/60 dark:bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-md bg-zinc-200/80 dark:bg-white/[0.06]" />
              <span className="h-1.5 w-14 rounded-sm bg-zinc-400/70 dark:bg-zinc-500" />
            </div>
            <span className="h-1.5 w-5 rounded-sm bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg border border-zinc-200/70 dark:border-white/[0.05] bg-white/60 dark:bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-md bg-zinc-200/80 dark:bg-white/[0.06]" />
              <span className="h-1.5 w-12 rounded-sm bg-zinc-400/70 dark:bg-zinc-500" />
            </div>
            <span className="h-1.5 w-4 rounded-sm bg-zinc-300 dark:bg-zinc-700" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Card 3 Visual: Schematic API endpoints + relational Prisma/SQL schema blocks
 */
const BackendCmsVisual: React.FC = () => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative w-full h-56 sm:h-64 px-5 sm:px-6 pt-6 overflow-hidden select-none"
    >
      <div className="flex flex-col items-center gap-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#080c14]/90 font-mono text-[11px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-1.5 py-0.5 rounded bg-zinc-200/90 dark:bg-white/[0.08] text-[9px] font-semibold text-zinc-700 dark:text-zinc-200">
                GET
              </span>
              <span className="text-zinc-700 dark:text-zinc-300 truncate">/api/projects</span>
            </div>
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500">200</span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#080c14]/90 font-mono text-[11px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-1.5 py-0.5 rounded bg-zinc-200/90 dark:bg-white/[0.08] text-[9px] font-semibold text-zinc-700 dark:text-zinc-200">
                POST
              </span>
              <span className="text-zinc-700 dark:text-zinc-300 truncate">/cms/content</span>
            </div>
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500">201</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-px h-4 bg-zinc-300 dark:bg-white/[0.14]" />
          <span className="w-1.5 h-1.5 rounded-full border border-zinc-400 dark:border-sky-400/50 bg-zinc-100 dark:bg-[#080c14]" />
        </div>

        <div className="grid grid-cols-2 gap-3 w-full relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-[#111827] border border-zinc-200 dark:border-white/[0.1] font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
            1:N
          </div>

          <div className="p-2.5 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#080c14]/80 font-mono">
            <div className="text-[10px] font-semibold text-zinc-800 dark:text-zinc-200 pb-1.5 mb-1.5 border-b border-zinc-200/80 dark:border-white/[0.06]">
              projects
            </div>
            <div className="space-y-1 text-[9px] text-zinc-500">
              <div className="flex justify-between">
                <span>id</span>
                <span>PK</span>
              </div>
              <div className="flex justify-between">
                <span>slug</span>
                <span>string</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#080c14]/80 font-mono">
            <div className="text-[10px] font-semibold text-zinc-800 dark:text-zinc-200 pb-1.5 mb-1.5 border-b border-zinc-200/80 dark:border-white/[0.06]">
              locales
            </div>
            <div className="space-y-1 text-[9px] text-zinc-500">
              <div className="flex justify-between">
                <span>project_id</span>
                <span>FK</span>
              </div>
              <div className="flex justify-between">
                <span>lang</span>
                <span>enum</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Card 4 Visual: Language switcher pills (EN · عربي · TR), typography token & compact LTR/RTL alignment preview
 */
const MultilingualUiVisual: React.FC = () => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative w-full h-56 sm:h-64 px-5 sm:px-6 pt-6 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3 h-full transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Top Bar: Switcher Pills + Typography Token */}
        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#080c14]/90">
          <div className="inline-flex items-center gap-1 p-0.5 rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#0e1522]">
            <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-white dark:bg-white/[0.12] dark:text-[#F5F5F7] font-mono text-[10px]">
              EN
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-zinc-600 dark:text-zinc-400 font-sans text-[11px]">
              عربي
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-zinc-600 dark:text-zinc-400 font-mono text-[10px]">
              TR
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-sans text-lg font-medium tracking-tight text-zinc-900 dark:text-[#F5F5F7] leading-none">
              Aa
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
              dir: auto
            </span>
          </div>
        </div>

        {/* Bottom Split: Side-by-Side LTR & RTL Alignment Wireframes */}
        <div className="grid grid-cols-2 gap-3 flex-1">
          <div className="flex flex-col justify-between p-3.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#080c14]/80">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>LTR</span>
              <span>→</span>
            </div>
            <div className="space-y-2 my-auto py-2">
              <div className="h-2 w-3/5 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/80" />
              <div className="h-1.5 w-full rounded-sm bg-zinc-300/80 dark:bg-white/[0.08]" />
              <div className="h-1.5 w-4/5 rounded-sm bg-zinc-200/90 dark:bg-white/[0.05]" />
            </div>
          </div>

          <div
            dir="rtl"
            className="flex flex-col justify-between p-3.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#080c14]/80"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>RTL</span>
              <span>←</span>
            </div>
            <div className="space-y-2 my-auto py-2">
              <div className="h-2 w-3/5 rounded-sm bg-zinc-800/80 dark:bg-zinc-200/80" />
              <div className="h-1.5 w-full rounded-sm bg-zinc-300/80 dark:bg-white/[0.08]" />
              <div className="h-1.5 w-4/5 rounded-sm bg-zinc-200/90 dark:bg-white/[0.05]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ServiceCardConfig {
  id: string;
  titleKey: string;
  descKey: string;
  visual: React.ReactNode;
}

const SERVICE_CARDS: ServiceCardConfig[] = [
  {
    id: 'fullstack-web',
    titleKey: 'services.c1.title',
    descKey: 'services.c1.desc',
    visual: <FullStackVisual />,
  },
  {
    id: 'mobile-apps',
    titleKey: 'services.c2.title',
    descKey: 'services.c2.desc',
    visual: <MobileAppVisual />,
  },
  {
    id: 'backend-cms',
    titleKey: 'services.c3.title',
    descKey: 'services.c3.desc',
    visual: <BackendCmsVisual />,
  },
  {
    id: 'ui-multilingual',
    titleKey: 'services.c4.title',
    descKey: 'services.c4.desc',
    visual: <MultilingualUiVisual />,
  },
];

interface ResolvedServiceCard {
  id: string;
  title: string;
  description: string;
  visual: React.ReactNode;
}

const renderServiceVisual = (presetKey: string | null | undefined, index: number): React.ReactNode => {
  const normalized = (presetKey || '').toLowerCase().trim();
  if (normalized === 'fullstack-web' || normalized === 'code' || normalized === 'globe') {
    return <FullStackVisual />;
  }
  if (normalized === 'mobile-apps' || normalized === 'smartphone') {
    return <MobileAppVisual />;
  }
  if (normalized === 'backend-cms' || normalized === 'server' || normalized === 'database' || normalized === 'cloud') {
    return <BackendCmsVisual />;
  }
  if (normalized === 'ui-multilingual' || normalized === 'shield' || normalized === 'cpu') {
    return <MultilingualUiVisual />;
  }
  const fallbackVisuals = [
    <FullStackVisual key="v0" />,
    <MobileAppVisual key="v1" />,
    <BackendCmsVisual key="v2" />,
    <MultilingualUiVisual key="v3" />,
  ];
  return fallbackVisuals[index % fallbackVisuals.length];
};

export const ServicesSection: React.FC = () => {
  const { language, dir, settings, t, requestServiceInquiry } = usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [apiServices, setApiServices] = useState<ApiServiceRecord[]>([]);

  useEffect(() => {
    let mounted = true;
    const fetchServices = async (): Promise<void> => {
      try {
        const res = await api
          .get<{ data?: ApiServiceRecord[] }>('/services?activeOnly=true')
          .catch(() => ({ data: { data: [] as ApiServiceRecord[] } }));
        if (mounted && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          const sorted = [...res.data.data].sort((a, b) => a.orderIndex - b.orderIndex);
          setApiServices(sorted);
        }
      } catch {
        // Fallback seamlessly to curated 4-card defaults
      }
    };
    void fetchServices();
    return () => {
      mounted = false;
    };
  }, []);

  const headerCopy = useMemo(() => {
    const suffix: 'Ar' | 'Tr' | 'En' =
      language === 'ar' ? 'Ar' : language === 'tr' ? 'Tr' : 'En';
    const raw =
      settings?.sectionCopywriting &&
      typeof settings.sectionCopywriting === 'object' &&
      'services' in settings.sectionCopywriting
        ? settings.sectionCopywriting.services
        : undefined;
    return {
      heading: raw?.[`title${suffix}`]?.trim() || t('services.heading'),
      subtitle: raw?.[`subtitle${suffix}`]?.trim() || t('services.subtitle'),
    };
  }, [language, settings, t]);

  const serviceCards = useMemo<ResolvedServiceCard[]>(() => {
    if (apiServices.length > 0) {
      return apiServices.map((svc, idx) => {
        const title =
          language === 'ar'
            ? svc.titleAr?.trim() || svc.titleEn
            : language === 'tr'
              ? svc.titleTr?.trim() || svc.titleEn
              : svc.titleEn;
        const description =
          language === 'ar'
            ? svc.descriptionAr?.trim() || svc.descriptionEn
            : language === 'tr'
              ? svc.descriptionTr?.trim() || svc.descriptionEn
              : svc.descriptionEn;
        return {
          id: `svc-${svc.id}`,
          title,
          description,
          visual: renderServiceVisual(svc.icon, idx),
        };
      });
    }

    return SERVICE_CARDS.map((card) => ({
      id: card.id,
      title: t(card.titleKey),
      description: t(card.descKey),
      visual: card.visual,
    }));
  }, [apiServices, language, t]);

  const handleStartProject = (serviceTitle: string): void => {
    requestServiceInquiry(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      dir={dir}
      aria-labelledby="services-heading"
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

        {/* Clean Split Top Header (No Eyebrow Tag) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 sm:mb-16 text-start"
        >
          <div className="lg:col-span-6">
            <h2
              id="services-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.025em] rtl:tracking-normal leading-[1.12] text-zinc-900 dark:text-[#F5F5F7]"
            >
              {headerCopy.heading}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:justify-self-end">
            <p className="max-w-md font-sans text-sm sm:text-base leading-relaxed rtl:leading-[1.82] text-zinc-500 dark:text-[#A1A1AA]">
              {headerCopy.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Balanced 2x2 Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {serviceCards.map((card, index) => {
            const serviceTitle = card.title;

            return (
              <motion.article
                key={card.id}
                custom={index}
                variants={cardVariants}
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/10 hover:border-zinc-300 dark:hover:border-sky-400/25 bg-white/85 dark:bg-[#0c111b]/75 backdrop-blur-md shadow-sm dark:shadow-none transition-colors duration-300"
              >
                {/* Micro-UI Visual Area with Soft Top-to-Bottom Fade Mask */}
                <div className="relative">
                  {card.visual}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white dark:from-[#0c111b] via-white/75 dark:via-[#0c111b]/75 to-transparent pointer-events-none"
                  />
                </div>

                {/* Anchored Bottom Copy + Direct Project Inquiry CTA */}
                <div className="relative z-10 flex flex-col flex-1 justify-between px-6 sm:px-8 pb-7 sm:pb-8 pt-3 text-start">
                  <div>
                    <h3 className="font-sans text-lg sm:text-xl font-medium tracking-[-0.015em] rtl:tracking-normal text-zinc-900 dark:text-[#F5F5F7]">
                      {serviceTitle}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm sm:text-[15px] leading-relaxed rtl:leading-[1.8] text-zinc-600 dark:text-[#A1A1AA]">
                      {card.description}
                    </p>
                  </div>

                  {/* Understated Start a Project Action */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/75 dark:border-white/[0.07]">
                    <button
                      type="button"
                      onClick={() => handleStartProject(serviceTitle)}
                      className="group/cta inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] tracking-[0.04em] rtl:tracking-normal text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400/60 rounded"
                    >
                      <span>{t('services.cta')}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 dark:text-sky-400/80 transition-transform duration-200 group-hover/cta:translate-x-1 rtl:rotate-180 rtl:group-hover/cta:-translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
