import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub, SiWhatsapp } from 'react-icons/si';
import { PublicPortfolioProvider, usePublicPortfolio } from '../../context/PublicPortfolioContext';
import {
  CONTACT_CONFIG,
  resolveRealContactValue,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../../config/contact';
import AdvaxPreloader from '../../components/public/AdvaxPreloader';
import Header from '../../components/public/Header';
import TopCornerControls from '../../components/public/TopCornerControls';
import HeroSection from '../../components/public/HeroSection';
import AboutSection from '../../components/public/AboutSection';
import ScrollRevealSection from '../../components/public/ScrollRevealSection';
import SkillsSection from '../../components/public/SkillsSection';
import ServicesSection from '../../components/public/ServicesSection';
import FaqSection from '../../components/public/FaqSection';
import ContactSection from '../../components/public/ContactSection';
import { ProjectShowcase } from '@/components/ui/project-showcase';

const HomePageContent: React.FC = () => {
  const { language, settings, t } = usePublicPortfolio();
  const [isRevealed, setIsRevealed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('hasSeenAdvaxPreloader') === 'true';
    } catch {
      return false;
    }
  });

  const langSuffix: 'Ar' | 'Tr' | 'En' =
    language === 'ar' ? 'Ar' : language === 'tr' ? 'Tr' : 'En';
  const projectsHeading =
    settings?.sectionCopywriting?.projects?.[`title${langSuffix}`]?.trim() ||
    t('nav.projects');
  const footerEmail = resolveRealContactValue(
    settings?.contactEmail || settings?.emailContact,
    CONTACT_CONFIG.email
  );
  const footerLinkedin = resolveRealContactValue(
    settings?.linkedinUrl,
    CONTACT_CONFIG.socials.linkedin
  );
  const footerGithub = resolveRealContactValue(
    settings?.githubUrl,
    CONTACT_CONFIG.socials.github
  );
  const footerWhatsApp = buildWhatsAppUrl(undefined, settings?.whatsappNumber);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 selection:text-zinc-900 dark:selection:text-white relative overflow-x-clip flex flex-col items-center transition-colors duration-300">
      
      {/* GLOBAL FIXED AMBIENT ATMOSPHERE & SOFT DIFFUSION (Spans seamlessly across all sections) */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Glow 1: Top-Right (around Hero / About) */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle 1000px at 82% 20%, rgba(148, 163, 184, 0.03), transparent 72%)',
          }}
        />

        {/* Glow 2: Middle-Left (around Projects / Skills) */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle 1100px at 18% 55%, rgba(14, 165, 233, 0.02), transparent 75%)',
          }}
        />

        {/* Glow 3: Bottom-Right (around Services / Contact) */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle 1000px at 78% 85%, rgba(148, 163, 184, 0.025), transparent 72%)',
          }}
        />

        {/* Unified Analog Film Grain Noise Overlay */}
        <div
          className="absolute inset-0 w-full h-full opacity-[0.09] dark:opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Subtle Dotted Grid Background Pattern */}
        <div
          className="absolute inset-0 opacity-20 dark:opacity-[0.08]"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            color: 'var(--dot-color, #94a3b8)',
          }}
        />
      </div>

      {/* Advax Laser Split-Shutter Intro Preloader */}
      <AdvaxPreloader
        onRevealStart={() => setIsRevealed(true)}
        onComplete={() => setIsRevealed(true)}
      />

      {/* Interactive Top-Center 'AA' Hover-Reveal Editorial Header */}
      <Header />

      {/* Minimal Top-Corner Language Switcher & Theme Controls */}
      <TopCornerControls />

      {/* Main Content View with Smooth Entry Fade */}
      <motion.main
        initial={false}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="w-full relative flex flex-col"
      >
        {/* Top Hero Section (Sticky z-0 Minimal Editorial Canvas) */}
        <HeroSection />

        {/* Unified Post-Hero Atmospheric Canvas (Seamless deep dark-navy/charcoal atmosphere across ALL sections) */}
        <div className="relative z-10 w-full bg-zinc-50 dark:bg-[#090d14] transition-colors duration-300">
          {/* Shared Deep Dark-Navy / Charcoal Ambient Backdrop & Soft Radial Blue/Slate Glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Base deep atmospheric navy-charcoal gradient matching Hero FogBackground */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-slate-50/70 to-zinc-50 dark:from-[#0b111c] dark:via-[#090d14] dark:to-[#0a101a]" />

            {/* Soft Radial Glow 1: Upper About / Portrait region */}
            <div
              className="absolute inset-x-0 top-0 h-[1200px] opacity-60 dark:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 75% 48% at 78% 18%, rgba(14, 165, 233, 0.055), transparent 72%)',
              }}
            />

            {/* Soft Radial Glow 2: Mid-Upper Projects / Skills region */}
            <div
              className="absolute inset-x-0 top-[26%] h-[1400px] opacity-55 dark:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 70% 52% at 18% 45%, rgba(30, 64, 175, 0.075), transparent 72%)',
              }}
            />

            {/* Soft Radial Glow 3: Services / FAQ region */}
            <div
              className="absolute inset-x-0 top-[56%] h-[1300px] opacity-55 dark:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 72% 50% at 80% 42%, rgba(56, 189, 248, 0.048), transparent 72%)',
              }}
            />

            {/* Soft Radial Glow 4: Lower Contact / Footer region */}
            <div
              className="absolute inset-x-0 bottom-0 h-[1000px] opacity-55 dark:opacity-100"
              style={{
                background:
                  'radial-gradient(ellipse 75% 55% at 30% 75%, rgba(14, 165, 233, 0.05), transparent 72%)',
              }}
            />

            {/* Unified Fine Analog Film Grain */}
            <div
              className="absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.09] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='unifiedCanvasNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23unifiedCanvasNoise)'/%3E%3C/svg%3E")`,
              }}
            />
          </div>

          {/* All Sections Stack Above Unified Atmospheric Backdrop */}
          <div className="relative z-10 w-full">
            {/* Section 01: About (Editorial Split, Scroll Highlight & Journey Timeline) */}
            <AboutSection />

            {/* Section 02: Projects (Interactive Floating Cursor Showcase) */}
            <ScrollRevealSection id="projects" className="py-20 px-4 sm:px-8 max-w-6xl mx-auto w-full">
              <ProjectShowcase title={projectsHeading} />
            </ScrollRevealSection>

            {/* Section 03: Skills (Split Editorial Interactive Inspector) */}
            <SkillsSection />

            {/* Section 04: Services (4-Card Editorial Bento Grid) */}
            <ServicesSection />

            {/* Section 05: Frequently Asked Questions (Standalone Editorial Accordion) */}
            <FaqSection />

            {/* Section 06: Contact & Inquiries (Direct Channels & Message Form) */}
            <ContactSection />

            {/* Minimal Editorial Footer */}
            <footer className="py-10 px-6 sm:px-12 lg:px-20 border-t border-zinc-200 dark:border-white/[0.06] mt-12">
              <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
                <span>&copy; {new Date().getFullYear()} ADVAX. All rights reserved.</span>

                <div className="flex items-center gap-4">
                  <a
                    href={footerLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F5F5F7] transition-colors"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={footerGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F5F5F7] transition-colors"
                  >
                    <SiGithub className="w-4 h-4" />
                  </a>
                  <a
                    href={footerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F5F5F7] transition-colors"
                  >
                    <SiWhatsapp className="w-4 h-4" />
                  </a>
                  <a
                    href={buildMailtoUrl(footerEmail)}
                    aria-label="Email"
                    className="text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F5F5F7] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </motion.main>
    </div>
  );
};

export const HomePage: React.FC = () => {
  return (
    <PublicPortfolioProvider>
      <HomePageContent />
    </PublicPortfolioProvider>
  );
};

export default HomePage;
