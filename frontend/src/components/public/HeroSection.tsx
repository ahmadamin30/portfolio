import React, { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type Variants } from 'framer-motion';
import { usePublicPortfolio, type PortfolioLanguage } from '../../context/PublicPortfolioContext';
import { FogBackground } from '@/components/ui/fog-background';
import LiquidText from '@/components/ui/liquid-text';
import { useBjorkTone } from '@/components/ui/liquid-text-utils/liquid-text-core-tone';

interface HeroCopy {
  name: string;
  role: string;
  statement: string;
  location: string;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EASE_EDITORIAL,
    },
  },
};

export const HeroSection: React.FC = () => {
  const { language, dir, settings } = usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();
  const activeTone = useBjorkTone();
  const [currentTime, setCurrentTime] = useState<string>('');

  // Parallax depth transforms as AboutSection slides up to cover the sticky Hero
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 650], [1, 0.15]);
  const heroScale = useTransform(scrollY, [0, 700], [1, 0.95]);
  const heroY = useTransform(scrollY, [0, 700], [0, -32]);

  // Live real-time Istanbul clock
  useEffect(() => {
    const updateTime = (): void => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Europe/Istanbul',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copy = useMemo<HeroCopy>(() => {
    const getLocalized = (
      prefix: 'displayName' | 'jobTitle' | 'location' | 'bio',
      lang: PortfolioLanguage
    ): string => {
      if (!settings) return '';
      const suffix = lang === 'ar' ? 'Ar' : lang === 'tr' ? 'Tr' : 'En';
      const key = `${prefix}${suffix}` as keyof typeof settings;
      const value = settings[key];
      return typeof value === 'string' && value.trim().length > 0 ? value.trim() : '';
    };

    const customName = getLocalized('displayName', language);
    const customRole = getLocalized('jobTitle', language);
    const customLocation = getLocalized('location', language);
    const customBio = getLocalized('bio', language);

    if (language === 'ar') {
      return {
        name: customName || 'أحمد الأمين',
        role: customRole || 'مهندس برمجيات | ADVAX',
        statement:
          customBio ||
          'أبني تطبيقات ويب متكاملة وأنظمة خلفية موثوقة بمعمارية نظيفة وتجربة استخدام هادئة ومدروسة.',
        location: customLocation || 'إسطنبول، تركيا',
      };
    }

    if (language === 'tr') {
      return {
        name: customName ? customName.toUpperCase() : 'AHMAD ALAMIN',
        role: customRole ? customRole.toUpperCase() : 'YAZILIM MÜHENDİSİ | ADVAX',
        statement:
          customBio ||
          'Temiz mimari, pratik mühendislik ve sakin arayüzlerle güvenilir full-stack web uygulamaları ve arka uç sistemleri geliştiriyorum.',
        location: customLocation ? customLocation.toUpperCase() : 'İSTANBUL, TR',
      };
    }

    return {
      name: customName ? customName.toUpperCase() : 'AHMAD ALAMIN',
      role: customRole ? customRole.toUpperCase() : 'SOFTWARE ENGINEER | ADVAX',
      statement:
        customBio ||
        'Building reliable full-stack web applications and backend systems with clean architecture and calm, intentional interfaces.',
      location: customLocation ? customLocation.toUpperCase() : 'ISTANBUL, TR',
    };
  }, [language, settings]);

  const year = new Date().getFullYear();

  return (
    <section
      id="hero"
      dir={dir}
      aria-label="Hero Introduction"
      className="sticky top-0 z-0 flex flex-col justify-between w-full h-screen overflow-hidden bg-zinc-50 dark:bg-[#090d14] px-6 sm:px-12 lg:px-20 pt-20 pb-10 sm:pt-24 sm:pb-12 text-zinc-900 dark:text-[#F5F5F7] select-none transition-colors duration-300"
    >
      {/* Atmosphere 1: Soft Ambient Fog Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 w-full h-full opacity-80 dark:opacity-90 pointer-events-none overflow-hidden"
      >
        <FogBackground className="w-full h-full" />
      </div>

      {/* Atmosphere 2: Subtle Unified Ambient Diffusion */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-70 dark:opacity-100"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 45%, rgba(148, 163, 184, 0.03), transparent 75%)',
          }}
        />
      </div>

      {/* Atmosphere 3: Subtle Film Grain Noise Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 w-full h-full opacity-[0.07] dark:opacity-[0.10] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='heroNoiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23heroNoiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Atmosphere 4: Soft Bottom Blend into Unified Deep Navy-Charcoal Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-zinc-50 dark:to-[#0b111c] pointer-events-none"
      />

      {/* Parallax Foreground Wrapper */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: heroOpacity, scale: heroScale, y: heroY }
        }
        className="relative z-20 flex flex-col justify-between flex-1 w-full max-w-6xl mx-auto"
      >
        {/* Top Breathing Space for Ceiling Header */}
        <div className="w-full h-2 sm:h-4" aria-hidden="true" />

        {/* CENTERPIECE: Prominent Interactive LiquidText "ADVAX" + Identity Line Below */}
        <motion.div
          variants={containerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="my-auto w-full flex flex-col items-center"
        >
          {/* Viscous Liquid Wordmark */}
          <motion.div
            variants={fadeVariants}
            dir="ltr"
            className="w-full max-w-4xl lg:max-w-5xl mx-auto"
          >
            <LiquidText
              text="ADVAX"
              tone={activeTone}
              color={activeTone === 'dark' ? '#dce6f2' : '#18181b'}
              highlight={activeTone === 'dark' ? '#bae6fd' : '#ffffff'}
              accentColor={activeTone === 'dark' ? '#38bdf8' : '#0284c7'}
              fontSize={260}
              fontWeight={700}
              viscosity={0.55}
              trailLength={8}
              autoplay={true}
              ariaLabel="ADVAX"
              className="w-full"
            />
          </motion.div>

          {/* Identity & Role Line Directly Beneath ADVAX */}
          <motion.p
            variants={fadeVariants}
            className="mt-1 sm:mt-2 px-4 text-center font-mono text-xs sm:text-sm md:text-[15px] tracking-[0.2em] sm:tracking-[0.26em] rtl:tracking-normal text-zinc-600 dark:text-[#A1A1AA] leading-relaxed"
          >
            <span className="font-medium text-zinc-900 dark:text-[#F5F5F7]">
              {copy.name}
            </span>
            <span
              aria-hidden="true"
              className="mx-2.5 sm:mx-3.5 text-zinc-400 dark:text-sky-400/50"
            >
              —
            </span>
            <span>{copy.role}</span>
          </motion.p>
        </motion.div>

        {/* BOTTOM EDITORIAL BAR: Asymmetrical Split (Readable Statement on Start, Location & Live Clock on End) */}
        <motion.div
          variants={fadeVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="w-full pt-6 border-t border-zinc-200/75 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 text-start"
        >
          {/* Readable Supporting Statement (Start-Aligned) */}
          <p className="max-w-lg font-sans text-sm sm:text-base leading-relaxed rtl:leading-[1.8] text-zinc-600 dark:text-[#A1A1AA]">
            {copy.statement}
          </p>

          {/* Copyright, Location & Live Clock (End-Aligned on Desktop) */}
          <div className="flex flex-wrap items-center sm:justify-end gap-x-2.5 gap-y-1 font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em] rtl:tracking-normal text-zinc-500 dark:text-zinc-400 shrink-0">
            <span>&copy;{year}</span>
            <span className="opacity-40">·</span>
            <span>{copy.location}</span>
            <span className="opacity-40">·</span>
            <span
              dir="ltr"
              className="tabular-nums font-medium text-zinc-900 dark:text-[#F5F5F7]"
            >
              {currentTime || '10:00 PM'}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
