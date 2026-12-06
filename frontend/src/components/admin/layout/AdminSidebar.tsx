import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  SlidersHorizontal,
  UserCircle,
  GitBranch,
  Briefcase,
  Cpu,
  Layers,
  HelpCircle,
  Mail,
  LogOut,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  groupTitle: string;
  items: NavItem[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  const navGroups: NavGroup[] = [
    {
      groupTitle: 'Workspace',
      items: [
        { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Hero & Contact', path: '/admin/hero-settings', icon: SlidersHorizontal },
      ],
    },
    {
      groupTitle: 'Live Sections',
      items: [
        { label: 'About', path: '/admin/about', icon: UserCircle },
        { label: 'Journey Timeline', path: '/admin/experience', icon: GitBranch },
        { label: 'Projects', path: '/admin/projects', icon: Briefcase },
        { label: 'Skills', path: '/admin/skills', icon: Cpu },
        { label: 'Services', path: '/admin/services', icon: Layers },
        { label: 'FAQs', path: '/admin/faqs', icon: HelpCircle },
      ],
    },
    {
      groupTitle: 'Communication',
      items: [
        { label: 'Messages Inbox', path: '/admin/messages', icon: Mail },
      ],
    },
  ];

  const handleLogout = (): void => {
    logout();
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#09090b] border-r border-white/[0.08] text-zinc-300 flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/[0.08] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.12] flex items-center justify-center font-mono text-xs font-semibold text-white tracking-wider">
              AX
            </div>
            <div>
              <span className="font-semibold text-white text-sm tracking-tight block leading-tight">
                ADVAX CMS
              </span>
              <span className="text-[11px] font-mono text-zinc-500 block">
                Portfolio Control
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-5 space-y-6 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.groupTitle} className="space-y-1">
              <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                {group.groupTitle}
              </div>

              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-white/[0.08] text-white border border-white/[0.1]'
                          : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-sky-400' : 'text-zinc-500'
                          }`}
                        />
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-white/[0.08] space-y-1 shrink-0">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
          >
            <span>Open Live Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
