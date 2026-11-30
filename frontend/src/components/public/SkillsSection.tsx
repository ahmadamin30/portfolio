import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Database } from 'lucide-react';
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
import { usePublicPortfolio } from '../../context/PublicPortfolioContext';

type SkillIconComponent = React.ComponentType<{ className?: string }>;

interface SkillDefinition {
  id: string;
  name: string;
  categoryKey: string;
  noteKey: string;
  focusKey: string;
  icon: SkillIconComponent;
  iconColorClass: string;
  dotColorClass: string;
  activeCardClass: string;
  detailIconBoxClass: string;
}

interface SkillGroup {
  id: string;
  categoryKey: string;
  items: SkillDefinition[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    categoryKey: 'skills.cat.frontend',
    items: [
      {
        id: 'react',
        name: 'React',
        categoryKey: 'skills.cat.frontend',
        noteKey: 'skills.item.react.note',
        focusKey: 'skills.item.react.focus',
        icon: SiReact,
        iconColorClass: 'text-[#087EA4] dark:text-[#61DAFB]',
        dotColorClass: 'bg-[#087EA4] dark:bg-[#61DAFB]',
        activeCardClass:
          'bg-[#087EA4]/[0.05] dark:bg-[#61DAFB]/[0.06] border-[#087EA4]/30 dark:border-[#61DAFB]/30',
        detailIconBoxClass:
          'bg-[#087EA4]/[0.07] dark:bg-[#61DAFB]/[0.08] border-[#087EA4]/20 dark:border-[#61DAFB]/20',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        categoryKey: 'skills.cat.frontend',
        noteKey: 'skills.item.typescript.note',
        focusKey: 'skills.item.typescript.focus',
        icon: SiTypescript,
        iconColorClass: 'text-[#3178C6] dark:text-[#4D94E0]',
        dotColorClass: 'bg-[#3178C6] dark:bg-[#4D94E0]',
        activeCardClass:
          'bg-[#3178C6]/[0.05] dark:bg-[#3178C6]/[0.09] border-[#3178C6]/30 dark:border-[#4D94E0]/35',
        detailIconBoxClass:
          'bg-[#3178C6]/[0.07] dark:bg-[#3178C6]/[0.12] border-[#3178C6]/20 dark:border-[#4D94E0]/25',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        categoryKey: 'skills.cat.frontend',
        noteKey: 'skills.item.tailwind.note',
        focusKey: 'skills.item.tailwind.focus',
        icon: SiTailwindcss,
        iconColorClass: 'text-[#0284C7] dark:text-[#38BDF8]',
        dotColorClass: 'bg-[#0284C7] dark:bg-[#38BDF8]',
        activeCardClass:
          'bg-[#0284C7]/[0.05] dark:bg-[#38BDF8]/[0.06] border-[#0284C7]/30 dark:border-[#38BDF8]/30',
        detailIconBoxClass:
          'bg-[#0284C7]/[0.07] dark:bg-[#38BDF8]/[0.08] border-[#0284C7]/20 dark:border-[#38BDF8]/20',
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        categoryKey: 'skills.cat.frontend',
        noteKey: 'skills.item.nextjs.note',
        focusKey: 'skills.item.nextjs.focus',
        icon: SiNextdotjs,
        iconColorClass: 'text-zinc-950 dark:text-white',
        dotColorClass: 'bg-zinc-900 dark:bg-white',
        activeCardClass:
          'bg-zinc-900/[0.04] dark:bg-white/[0.06] border-zinc-900/25 dark:border-white/25',
        detailIconBoxClass:
          'bg-zinc-900/[0.05] dark:bg-white/[0.06] border-zinc-900/15 dark:border-white/15',
      },
    ],
  },
  {
    id: 'backend',
    categoryKey: 'skills.cat.backend',
    items: [
      {
        id: 'nodejs',
        name: 'Node.js',
        categoryKey: 'skills.cat.backend',
        noteKey: 'skills.item.nodejs.note',
        focusKey: 'skills.item.nodejs.focus',
        icon: SiNodedotjs,
        iconColorClass: 'text-[#339933] dark:text-[#68A063]',
        dotColorClass: 'bg-[#339933] dark:bg-[#68A063]',
        activeCardClass:
          'bg-[#339933]/[0.05] dark:bg-[#68A063]/[0.08] border-[#339933]/30 dark:border-[#68A063]/35',
        detailIconBoxClass:
          'bg-[#339933]/[0.07] dark:bg-[#68A063]/[0.10] border-[#339933]/20 dark:border-[#68A063]/25',
      },
      {
        id: 'express',
        name: 'Express',
        categoryKey: 'skills.cat.backend',
        noteKey: 'skills.item.express.note',
        focusKey: 'skills.item.express.focus',
        icon: SiExpress,
        iconColorClass: 'text-zinc-800 dark:text-zinc-200',
        dotColorClass: 'bg-zinc-800 dark:bg-zinc-200',
        activeCardClass:
          'bg-zinc-900/[0.04] dark:bg-white/[0.05] border-zinc-900/25 dark:border-white/22',
        detailIconBoxClass:
          'bg-zinc-900/[0.05] dark:bg-white/[0.05] border-zinc-900/15 dark:border-white/15',
      },
      {
        id: 'prisma',
        name: 'Prisma',
        categoryKey: 'skills.cat.backend',
        noteKey: 'skills.item.prisma.note',
        focusKey: 'skills.item.prisma.focus',
        icon: SiPrisma,
        iconColorClass: 'text-[#0F766E] dark:text-[#2DD4BF]',
        dotColorClass: 'bg-[#0F766E] dark:bg-[#2DD4BF]',
        activeCardClass:
          'bg-[#0F766E]/[0.05] dark:bg-[#2DD4BF]/[0.06] border-[#0F766E]/30 dark:border-[#2DD4BF]/30',
        detailIconBoxClass:
          'bg-[#0F766E]/[0.07] dark:bg-[#2DD4BF]/[0.08] border-[#0F766E]/20 dark:border-[#2DD4BF]/20',
      },
      {
        id: 'sql',
        name: 'SQL / Databases',
        categoryKey: 'skills.cat.backend',
        noteKey: 'skills.item.sql.note',
        focusKey: 'skills.item.sql.focus',
        icon: Database,
        iconColorClass: 'text-[#2563EB] dark:text-[#60A5FA]',
        dotColorClass: 'bg-[#2563EB] dark:bg-[#60A5FA]',
        activeCardClass:
          'bg-[#2563EB]/[0.05] dark:bg-[#60A5FA]/[0.07] border-[#2563EB]/30 dark:border-[#60A5FA]/30',
        detailIconBoxClass:
          'bg-[#2563EB]/[0.07] dark:bg-[#60A5FA]/[0.09] border-[#2563EB]/20 dark:border-[#60A5FA]/20',
      },
    ],
  },
  {
    id: 'engineering',
    categoryKey: 'skills.cat.engineering',
    items: [
      {
        id: 'java',
        name: 'Java',
        categoryKey: 'skills.cat.engineering',
        noteKey: 'skills.item.java.note',
        focusKey: 'skills.item.java.focus',
        icon: FaJava,
        iconColorClass: 'text-[#D9531E] dark:text-[#F89820]',
        dotColorClass: 'bg-[#D9531E] dark:bg-[#F89820]',
        activeCardClass:
          'bg-[#D9531E]/[0.05] dark:bg-[#F89820]/[0.07] border-[#D9531E]/30 dark:border-[#F89820]/30',
        detailIconBoxClass:
          'bg-[#D9531E]/[0.07] dark:bg-[#F89820]/[0.09] border-[#D9531E]/20 dark:border-[#F89820]/20',
      },
      {
        id: 'git',
        name: 'Git & GitHub',
        categoryKey: 'skills.cat.engineering',
        noteKey: 'skills.item.git.note',
        focusKey: 'skills.item.git.focus',
        icon: SiGit,
        iconColorClass: 'text-[#E04A2F] dark:text-[#F05032]',
        dotColorClass: 'bg-[#E04A2F] dark:bg-[#F05032]',
        activeCardClass:
          'bg-[#F05032]/[0.05] dark:bg-[#F05032]/[0.07] border-[#F05032]/30 dark:border-[#F05032]/30',
        detailIconBoxClass:
          'bg-[#F05032]/[0.07] dark:bg-[#F05032]/[0.09] border-[#F05032]/20 dark:border-[#F05032]/20',
      },
      {
        id: 'docker',
        name: 'Docker',
        categoryKey: 'skills.cat.engineering',
        noteKey: 'skills.item.docker.note',
        focusKey: 'skills.item.docker.focus',
        icon: SiDocker,
        iconColorClass: 'text-[#1D63ED] dark:text-[#2496ED]',
        dotColorClass: 'bg-[#1D63ED] dark:bg-[#2496ED]',
        activeCardClass:
          'bg-[#2496ED]/[0.05] dark:bg-[#2496ED]/[0.07] border-[#2496ED]/30 dark:border-[#2496ED]/30',
        detailIconBoxClass:
          'bg-[#2496ED]/[0.07] dark:bg-[#2496ED]/[0.09] border-[#2496ED]/20 dark:border-[#2496ED]/20',
      },
      {
        id: 'linux',
        name: 'Linux',
        categoryKey: 'skills.cat.engineering',
        noteKey: 'skills.item.linux.note',
        focusKey: 'skills.item.linux.focus',
        icon: SiLinux,
        iconColorClass: 'text-[#CA8A04] dark:text-[#FCC624]',
        dotColorClass: 'bg-[#CA8A04] dark:bg-[#FCC624]',
        activeCardClass:
          'bg-[#CA8A04]/[0.05] dark:bg-[#FCC624]/[0.06] border-[#CA8A04]/30 dark:border-[#FCC624]/30',
        detailIconBoxClass:
          'bg-[#CA8A04]/[0.07] dark:bg-[#FCC624]/[0.08] border-[#CA8A04]/20 dark:border-[#FCC624]/20',
      },
    ],
  },
];

const ALL_SKILLS: SkillDefinition[] = SKILL_GROUPS.flatMap((group) => group.items);
const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SkillsSection: React.FC = () => {
  const { dir, t } = usePublicPortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [selectedSkillId, setSelectedSkillId] = useState<string>(ALL_SKILLS[0].id);

  const activeSkill = useMemo<SkillDefinition>(() => {
    return ALL_SKILLS.find((skill) => skill.id === selectedSkillId) ?? ALL_SKILLS[0];
  }, [selectedSkillId]);

  const ActiveIcon = activeSkill.icon;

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
            {t('skills.heading')}
          </h2>
          <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed rtl:leading-[1.85] text-zinc-500 dark:text-[#A1A1AA]">
            {t('skills.subtitle')}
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
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="text-start">
                <h3 className="pb-3 mb-4 border-b border-zinc-200/80 dark:border-white/[0.06] font-mono text-xs uppercase tracking-[0.16em] rtl:tracking-normal text-zinc-400 dark:text-zinc-500">
                  {t(group.categoryKey)}
                </h3>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {group.items.map((skill) => {
                    const Icon = skill.icon;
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
                            ? `${skill.activeCardClass} text-zinc-900 dark:text-[#F5F5F7]`
                            : 'bg-transparent border-zinc-200/75 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.12] hover:text-zinc-900 dark:hover:text-[#F5F5F7]'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-[18px] h-[18px] shrink-0 transition-opacity duration-200 ${skill.iconColorClass} ${
                              isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
                            }`}
                          />
                          <span className="font-sans text-sm sm:text-[15px] font-medium tracking-[-0.01em] truncate">
                            {skill.name}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity duration-200 ${skill.dotColorClass} ${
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
                  {t(activeSkill.categoryKey)}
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
                      className={`flex items-center justify-center w-12 h-12 rounded-xl border transition-colors duration-200 shrink-0 ${activeSkill.detailIconBoxClass}`}
                    >
                      <ActiveIcon className={`w-5 h-5 ${activeSkill.iconColorClass}`} />
                    </span>
                    <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-zinc-900 dark:text-[#F5F5F7]">
                      {activeSkill.name}
                    </h3>
                  </div>

                  {/* Honest, Practical Usage Note */}
                  <p className="font-sans text-base sm:text-[17px] leading-[1.72] rtl:leading-[1.85] text-zinc-600 dark:text-[#A1A1AA]">
                    {t(activeSkill.noteKey)}
                  </p>

                  {/* Quiet Practical Focus Areas */}
                  <div className="pt-5 border-t border-zinc-200/80 dark:border-white/[0.06]">
                    <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-500">
                      {t(activeSkill.focusKey)}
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
