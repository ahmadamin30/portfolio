import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, ExternalLink } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

interface AdminHeaderProps {
  onMenuClick: () => void;
}

interface RouteMeta {
  title: string;
  subtitle: string;
}

const ROUTE_META_MAP: Array<{ match: string; meta: RouteMeta }> = [
  {
    match: '/admin/hero-settings',
    meta: {
      title: 'Hero & Contact',
      subtitle: 'Identity, hero statement, email, WhatsApp, and social profiles',
    },
  },
  {
    match: '/admin/about',
    meta: {
      title: 'About Section',
      subtitle: 'Portrait photo, opening statement, editorial paragraph, and timeline heading',
    },
  },
  {
    match: '/admin/experience',
    meta: {
      title: 'Journey Timeline',
      subtitle: 'Manage milestones rendered inside the About section timeline',
    },
  },
  {
    match: '/admin/projects',
    meta: {
      title: 'Projects Showcase',
      subtitle: 'Create, reorder, publish, and edit multilingual portfolio projects',
    },
  },
  {
    match: '/admin/skills',
    meta: {
      title: 'Skills & Stack',
      subtitle: 'Manage grouped technologies, icons, notes, and focus areas',
    },
  },
  {
    match: '/admin/services',
    meta: {
      title: 'Services Grid',
      subtitle: 'Configure the bento service cards and section copy',
    },
  },
  {
    match: '/admin/faqs',
    meta: {
      title: 'FAQs Accordion',
      subtitle: 'Publish, reorder, and translate frequently asked questions',
    },
  },
  {
    match: '/admin/messages',
    meta: {
      title: 'Messages Inbox',
      subtitle: 'Review and manage visitor inquiries submitted from the Contact form',
    },
  },
  {
    match: '/admin/dashboard',
    meta: {
      title: 'Overview',
      subtitle: 'Live status across all public portfolio sections',
    },
  },
];

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onMenuClick }) => {
  const { admin } = useAuth();
  const location = useLocation();

  const currentMeta: RouteMeta =
    ROUTE_META_MAP.find((entry) => location.pathname.startsWith(entry.match))?.meta ?? {
      title: 'Overview',
      subtitle: 'ADVAX Portfolio CMS',
    };

  const initials = (admin?.name || admin?.email || 'AD').substring(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#09090b]/90 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Hamburger Button & Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-semibold text-white tracking-tight truncate">
            {currentMeta.title}
          </h1>
          <p className="hidden sm:block text-xs text-zinc-500 truncate">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Right: View Site & Admin Identity */}
      <div className="flex items-center gap-3 shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
        </a>

        <div className="flex items-center gap-2.5 pl-3 border-l border-white/[0.08]">
          <div className="hidden sm:block text-right">
            <p className="text-xs font-medium text-zinc-200 leading-none">
              {admin?.name || 'Ahmad Alamin'}
            </p>
            <p className="text-[11px] font-mono text-zinc-500 mt-1">
              {admin?.email || 'Admin'}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-zinc-200 font-mono font-semibold text-xs">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
