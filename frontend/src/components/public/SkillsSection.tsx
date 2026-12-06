import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Database, Code2 } from 'lucide-react';
import { FaJava } from 'react-icons/fa';
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiGit,
  SiDocker,
  SiLinux,
} from 'react-icons/si';
import type { Skill as SharedSkill } from '@portfolio/shared';
import { usePublicPortfolio } from '../../context/PublicPortfolioContext';
import api from '../../services/api';

type SkillIconComponent = React.ComponentType<{ className?: string }>;

interface BrandVisualSpec {
  icon: SkillIconComponent;
  iconColorClass: string;
  dotColorClass: string;
  activeCardClass: string;
  detailIconBoxClass: string;
}

interface ResolvedSkill {
  id: string;
  name: string;
  categoryLabel: string;
  note: string;
  focus: string;
  visual: BrandVisualSpec;
}

interface ResolvedSkillGroup {
  id: string;
  categoryLabel: string;
  items: ResolvedSkill[];
}

const BRAND_VISUALS: Record<string, BrandVisualSpec> = {
  react: {
    icon: SiReact,
    iconColorClass: 'text-[#087EA4] dark:text-[#61DAFB]',
    dotColorClass: 'bg-[#087EA4] dark:bg-[#61DAFB]',
    activeCardClass:
      'bg-[#087EA4]/[0.05] dark:bg-[#61DAFB]/[0.06] border-[#087EA4]/30 dark:border-[#61DAFB]/30',
    detailIconBoxClass:
      'bg-[#087EA4]/[0.07] dark:bg-[#61DAFB]/[0.08] border-[#087EA4]/20 dark:border-[#61DAFB]/20',
  },
  typescript: {
    icon: SiTypescript,
    iconColorClass: 'text-[#3178C6] dark:text-[#4D94E0]',
    dotColorClass: 'bg-[#3178C6] dark:bg-[#4D94E0]',
    activeCardClass:
      'bg-[#3178C6]/[0.05] dark:bg-[#3178C6]/[0.09] border-[#3178C6]/30 dark:border-[#4D94E0]/35',
    detailIconBoxClass:
      'bg-[#3178C6]/[0.07] dark:bg-[#3178C6]/[0.12] border-[#3178C6]/20 dark:border-[#4D94E0]/25',
  },
  tailwind: {
    icon: SiTailwindcss,
    iconColorClass: 'text-[#0284C7] dark:text-[#38BDF8]',
    dotColorClass: 'bg-[#0284C7] dark:bg-[#38BDF8]',
    activeCardClass:
      'bg-[#0284C7]/[0.05] dark:bg-[#38BDF8]/[0.06] border-[#0284C7]/30 dark:border-[#38BDF8]/30',
    detailIconBoxClass:
      'bg-[#0284C7]/[0.07] dark:bg-[#38BDF8]/[0.08] border-[#0284C7]/20 dark:border-[#38BDF8]/20',
  },
  nextjs: {
    icon: SiNextdotjs,
    iconColorClass: 'text-zinc-950 dark:text-white',
    dotColorClass: 'bg-zinc-900 dark:bg-white',
    activeCardClass:
      'bg-zinc-900/[0.04] dark:bg-white/[0.06] border-zinc-900/25 dark:border-white/25',
    detailIconBoxClass:
      'bg-zinc-900/[0.05] dark:bg-white/[0.06] border-zinc-900/15 dark:border-white/15',
  },
  nodejs: {
    icon: SiNodedotjs,
    iconColorClass: 'text-[#339933] dark:text-[#68A063]',
    dotColorClass: 'bg-[#339933] dark:bg-[#68A063]',
    activeCardClass:
      'bg-[#339933]/[0.05] dark:bg-[#68A063]/[0.08] border-[#339933]/30 dark:border-[#68A063]/35',
    detailIconBoxClass:
      'bg-[#339933]/[0.07] dark:bg-[#68A063]/[0.10] border-[#339933]/20 dark:border-[#68A063]/25',
  },
  express: {
    icon: SiExpress,
    iconColorClass: 'text-zinc-800 dark:text-zinc-200',
    dotColorClass: 'bg-zinc-800 dark:bg-zinc-200',
    activeCardClass:
      'bg-zinc-900/[0.04] dark:bg-white/[0.05] border-zinc-900/25 dark:border-white/22',
    detailIconBoxClass:
      'bg-zinc-900/[0.05] dark:bg-white/[0.05] border-zinc-900/15 dark:border-white/15',
  },
  prisma: {
    icon: SiPrisma,
    iconColorClass: 'text-[#0F766E] dark:text-[#2DD4BF]',
    dotColorClass: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
    activeCardClass:
      'bg-[#0F766E]/[0.05] dark:bg-[#2DD4BF]/[0.06] border-[#0F766E]/30 dark:border-[#2DD4BF]/30',
    detailIconBoxClass:
      'bg-[#0F766E]/[0.07] dark:bg-[#2DD4BF]/[0.08] border-[#0F766E]/20 dark:border-[#2DD4BF]/20',
  },
  sql: {
    icon: Database,
    iconColorClass: 'text-[#2563EB] dark:text-[#60A5FA]',
    dotColorClass: 'bg-[#2563EB] dark:bg-[#60A5FA]',
    activeCardClass:
      'bg-[#2563EB]/[0.05] dark:bg-[#60A5FA]/[0.07] border-[#2563EB]/30 dark:border-[#60A5FA]/30',
    detailIconBoxClass:
      'bg-[#2563EB]/[0.07] dark:bg-[#60A5FA]/[0.09] border-[#2563EB]/20 dark:border-[#60A5FA]/20',
  },
  java: {
    icon: FaJava,
    iconColorClass: 'text-[#D9531E] dark:text-[#F89820]',
    dotColorClass: 'bg-[#D9531E] dark:bg-[#F89820]',
    activeCardClass:
      'bg-[#D9531E]/[0.05] dark:bg-[#F89820]/[0.07] border-[#D9531E]/30 dark:border-[#F89820]/30',
    detailIconBoxClass:
      'bg-[#D9531E]/[0.07] dark:bg-[#F89820]/[0.09] border-[#D9531E]/20 dark:border-[#F89820]/20',
  },
  git: {
    icon: SiGit,
    iconColorClass: 'text-[#E04A2F] dark:text-[#F05032]',
    dotColorClass: 'bg-[#E04A2F] dark:bg-[#F05032]',
    activeCardClass:
      'bg-[#F05032]/[0.05] dark:bg-[#F05032]/[0.07] border-[#F05032]/30 dark:border-[#F05032]/30',
    detailIconBoxClass:
      'bg-[#F05032]/[0.07] dark:bg-[#F05032]/[0.09] border-[#F05032]/20 dark:border-[#F05032]/20',
  },
  docker: {
    icon: SiDocker,
    iconColorClass: 'text-[#1D63ED] dark:text-[#2496ED]',
    dotColorClass: 'bg-[#1D63ED] dark:bg-[#2496ED]',
    activeCardClass:
      'bg-[#2496ED]/[0.05] dark:bg-[#2496ED]/[0.07] border-[#2496ED]/30 dark:border-[#2496ED]/30',
    detailIconBoxClass:
      'bg-[#2496ED]/[0.07] dark:bg-[#2496ED]/[0.09] border-[#2496ED]/20 dark:border-[#2496ED]/20',
  },
  linux: {
    icon: SiLinux,
    iconColorClass: 'text-[#CA8A04] dark:text-[#FCC624]',
    dotColorClass: 'bg-[#CA8A04] dark:bg-[#FCC624]',
    activeCardClass:
      'bg-[#CA8A04]/[0.05] dark:bg-[#FCC624]/[0.06] border-[#CA8A04]/30 dark:border-[#FCC624]/30',
    detailIconBoxClass:
      'bg-[#CA8A04]/[0.07] dark:bg-[#FCC624]/[0.08] border-[#CA8A04]/20 dark:border-[#FCC624]/20',
  },
  code: {
    icon: Code2,
    iconColorClass: 'text-sky-600 dark:text-sky-400',
    dotColorClass: 'bg-sky-600 dark:bg-sky-400',
    activeCardClass:
      'bg-sky-500/[0.05] dark:bg-sky-400/[0.06] border-sky-500/30 dark:border-sky-400/30',
    detailIconBoxClass:
      'bg-sky-500/[0.07] dark:bg-sky-400/[0.08] border-sky-500/20 dark:border-sky-400/20',
  },
};

const inferVisualKey = (iconKey: string | null | undefined, name: string): string => {
  if (iconKey && BRAND_VISUALS[iconKey.toLowerCase()]) {
    return iconKey.toLowerCase();
  }
  const lower = name.toLowerCase();
  if (lower.includes('react')) return 'react';
  if (lower.includes('typescript') || lower === 'ts') return 'typescript';
  if (lower.includes('tailwind')) return 'tailwind';
  if (lower.includes('next')) return 'nextjs';
  if (lower.includes('node')) return 'nodejs';
  if (lower.includes('express')) return 'express';
  if (lower.includes('prisma')) return 'prisma';
  if (lower.includes('sql') || lower.includes('postgres') || lower.includes('mysql') || lower.includes('database')) return 'sql';
  if (lower.includes('java') && !lower.includes('javascript')) return 'java';
  if (lower.includes('git')) return 'git';
  if (lower.includes('docker')) return 'docker';
  if (lower.includes('linux')) return 'linux';
  return 'code';
};

const mapCategoryBucket = (category: string): 'frontend' | 'backend' | 'engineering' => {
  const lower = category.toLowerCase();
  if (lower.includes('front') || lower.includes('ui')) return 'frontend';
  if (lower.includes('back') || lower.includes('data') || lower.includes('sql')) return 'backend';
  return 'engineering';
};

const DEFAULT_SKILL_SPECS: Array<{
  bucket: 'frontend' | 'backend' | 'engineering';
  id: string;
  name: string;
}> = [
  { bucket: 'frontend', id: 'react', name: 'React' },
  { bucket: 'frontend', id: 'typescript', name: 'TypeScript' },
  { bucket: 'frontend', id: 'tailwind', name: 'Tailwind CSS' },
  { bucket: 'frontend', id: 'nextjs', name: 'Next.js' },
  { bucket: 'backend', id: 'nodejs', name: 'Node.js' },
  { bucket: 'backend', id: 'express', name: 'Express' },
  { bucket: 'backend', id: 'prisma', name: 'Prisma' },
  { bucket: 'backend', id: 'sql', name: 'SQL / Databases' },
  { bucket: 'engineering', id: 'java', name: 'Java' },
  { bucket: 'engineering', id: 'git', name: 'Git & GitHub' },
  { bucket: 'engineering', id: 'docker', name: 'Docker' },
  { bucket: 'engineering', id: 'linux', name: 'Linux' },
];

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SkillsSection: React.FC = () => {
  const { language, dir, settings, t } = usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [apiSkills, setApiSkills] = useState<SharedSkill[]>([]);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('react');

  useEffect(() => {
    let mounted = true;
    const fetchSkills = async (): Promise<void> => {
      try {
        const res = await api
          .get<{ data?: SharedSkill[] }>('/skills')
          .catch(() => ({ data: { data: [] as SharedSkill[] } }));
        if (mounted && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          const sorted = [...res.data.data].sort((a, b) => a.displayOrder - b.displayOrder);
          setApiSkills(sorted);
        }
      } catch {
        // Fallback to default curated skills
      }
    };
    void fetchSkills();
    return () => {
      mounted = false;
    };
  }, []);

  const skillGroups = useMemo<ResolvedSkillGroup[]>(() => {
    const bucketDefs: Array<{ id: 'frontend' | 'backend' | 'engineering'; key: string }> = [
      { id: 'frontend', key: 'skills.cat.frontend' },
      { id: 'backend', key: 'skills.cat.backend' },
      { id: 'engineering', key: 'skills.cat.engineering' },
    ];

    if (apiSkills.length > 0) {
      const grouped = new Map<'frontend' | 'backend' | 'engineering', ResolvedSkill[]>([
        ['frontend', []],
        ['backend', []],
        ['engineering', []],
      ]);

      apiSkills.forEach((skill) => {
        const bucket = mapCategoryBucket(skill.category);
        const visualKey = inferVisualKey(skill.iconKey, skill.name);
        const categoryLabel = t(`skills.cat.${bucket}`);

        const rawNote =
          language === 'ar'
            ? skill.noteAr?.trim() || skill.noteEn?.trim()
            : language === 'tr'
              ? skill.noteTr?.trim() || skill.noteEn?.trim()
              : skill.noteEn?.trim();

        const rawFocus =
          language === 'ar'
            ? skill.focusAr?.trim() || skill.focusEn?.trim()
            : language === 'tr'
              ? skill.focusTr?.trim() || skill.focusEn?.trim()
              : skill.focusEn?.trim();

        const dictNote = t(`skills.item.${visualKey}.note`);
        const dictFocus = t(`skills.item.${visualKey}.focus`);

        grouped.get(bucket)?.push({
          id: `skill-${skill.id}`,
          name: skill.name,
          categoryLabel,
          note:
            rawNote ||
            (dictNote !== `skills.item.${visualKey}.note` ? dictNote : t('skills.subtitle')),
          focus:
            rawFocus ||
            (dictFocus !== `skills.item.${visualKey}.focus` ? dictFocus : categoryLabel),
          visual: BRAND_VISUALS[visualKey] ?? BRAND_VISUALS.code,
        });
      });

      return bucketDefs
        .map((def) => ({
          id: def.id,
          categoryLabel: t(def.key),
          items: grouped.get(def.id) ?? [],
        }))
        .filter((group) => group.items.length > 0);
    }

    return bucketDefs.map((def) => ({
      id: def.id,
      categoryLabel: t(def.key),
      items: DEFAULT_SKILL_SPECS.filter((item) => item.bucket === def.id).map((item) => ({
        id: item.id,
        name: item.name,
        categoryLabel: t(def.key),
        note: t(`skills.item.${item.id}.note`),
        focus: t(`skills.item.${item.id}.focus`),
        visual: BRAND_VISUALS[item.id] ?? BRAND_VISUALS.code,
      })),
    }));
  }, [apiSkills, language, t]);

  const allSkills = useMemo<ResolvedSkill[]>(
    () => skillGroups.flatMap((group) => group.items),
    [skillGroups]
  );

  const activeSkill = useMemo<ResolvedSkill>(() => {
    return allSkills.find((skill) => skill.id === selectedSkillId) ?? allSkills[0];
  }, [allSkills, selectedSkillId]);

  const headerCopy = useMemo(() => {
    const suffix: 'Ar' | 'Tr' | 'En' =
      language === 'ar' ? 'Ar' : language === 'tr' ? 'Tr' : 'En';
    const raw =
      settings?.sectionCopywriting &&
      typeof settings.sectionCopywriting === 'object' &&
      'skills' in settings.sectionCopywriting
        ? settings.sectionCopywriting.skills
        : undefined;
    return {
      heading: raw?.[`title${suffix}`]?.trim() || t('skills.heading'),
      subtitle: raw?.[`subtitle${suffix}`]?.trim() || t('skills.subtitle'),
    };
  }, [language, settings, t]);

  if (!activeSkill) return null;

  const ActiveIcon = activeSkill.visual.icon;

  return (
    <section
      id="skills"
      dir={dir}
      aria-labelledby="skills-heading"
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

        {/* Editorial Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="max-w-2xl text-start mb-16 sm:mb-20"
        >
          <h2
            id="skills-heading"
            className="font-sans text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.025em] rtl:tracking-normal text-zinc-900 dark:text-[#F5F5F7]"
          >
            {headerCopy.heading}
          </h2>
          <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed rtl:leading-[1.85] text-zinc-500 dark:text-[#A1A1AA]">
            {headerCopy.subtitle}
          </p>
        </motion.div>

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 xl:gap-20 items-start">
          {/* Left / Start Side: Logically Grouped Core Technologies */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.05, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-10 sm:space-y-12"
          >
            {skillGroups.map((group) => (
              <div key={group.id} className="text-start">
                <h3 className="pb-3 mb-4 border-b border-zinc-200/80 dark:border-white/[0.06] font-mono text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-zinc-400 dark:text-zinc-500">
                  {group.categoryLabel}
                </h3>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {group.items.map((skill) => {
                    const Icon = skill.visual.icon;
                    const isActive = skill.id === activeSkill.id;

                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        onMouseEnter={() => setSelectedSkillId(skill.id)}
                        onFocus={() => setSelectedSkillId(skill.id)}
                        aria-pressed={isActive}
                        className={`group relative flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-start transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 dark:focus-visible:ring-white/30 ${
                          isActive
                            ? `${skill.visual.activeCardClass} text-zinc-900 dark:text-[#F5F5F7]`
                            : 'bg-transparent border-zinc-200/75 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.12] hover:text-zinc-900 dark:hover:text-[#F5F5F7]'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-[18px] h-[18px] shrink-0 transition-opacity duration-200 ${skill.visual.iconColorClass} ${
                              isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
                            }`}
                          />
                          <span className="font-sans text-sm sm:text-[15px] font-medium tracking-[-0.01em] truncate">
                            {skill.name}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity duration-200 ${skill.visual.dotColorClass} ${
                            isActive ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right / End Side: Quiet Editorial Detail Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="pt-7 sm:pt-8 border-t border-zinc-300/80 dark:border-white/[0.14] text-start">
              <div className="flex items-center justify-between gap-4 mb-8">
                <span className="font-mono text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-zinc-500 dark:text-zinc-500">
                  {activeSkill.categoryLabel}
                </span>
                <span className="hidden sm:inline font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
                  {t('skills.hint')}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSkill.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="space-y-6"
                >
                  {/* Skill Icon & Name */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex items-center justify-center w-12 h-12 rounded-xl border transition-colors duration-200 shrink-0 ${activeSkill.visual.detailIconBoxClass}`}
                    >
                      <ActiveIcon className={`w-5 h-5 ${activeSkill.visual.iconColorClass}`} />
                    </span>
                    <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-zinc-900 dark:text-[#F5F5F7]">
                      {activeSkill.name}
                    </h3>
                  </div>

                  {/* Practical Usage Note */}
                  <p className="font-sans text-base sm:text-[17px] leading-[1.72] rtl:leading-[1.85] text-zinc-600 dark:text-[#A1A1AA]">
                    {activeSkill.note}
                  </p>

                  {/* Practical Focus Areas */}
                  <div className="pt-5 border-t border-zinc-200/80 dark:border-white/[0.06]">
                    <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-500">
                      {activeSkill.focus}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
