import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  Layers,
  HelpCircle,
  GitBranch,
  Mail,
  ArrowUpRight,
  SlidersHorizontal,
  UserCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalSkills: number;
  activeServices: number;
  totalServices: number;
  publishedFaqs: number;
  totalFaqs: number;
  totalMilestones: number;
  totalMessages: number;
  unreadMessages: number;
}

interface RecentMessage {
  id: number;
  senderName: string;
  senderEmail: string;
  subject?: string | null;
  messageBody: string;
  isRead: boolean;
  createdAt: string;
}

interface ProjectLite {
  id: number;
  tags?: string[] | unknown;
}

interface ServiceLite {
  id: number;
  isActive: boolean;
}

interface FaqLite {
  id: number;
  isPublished: boolean;
}

const isPublishedProject = (tags: unknown): boolean => {
  if (!Array.isArray(tags)) return true;
  for (const tag of tags) {
    if (String(tag).trim() === 'status:draft') return false;
  }
  return true;
};

export const AdminDashboard: React.FC = () => {
  const { admin } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    publishedProjects: 0,
    totalSkills: 0,
    activeServices: 0,
    totalServices: 0,
    publishedFaqs: 0,
    totalFaqs: 0,
    totalMilestones: 0,
    totalMessages: 0,
    unreadMessages: 0,
  });
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([]);

  useEffect(() => {
    let mounted = true;

    const loadOverview = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const [
          projectsRes,
          skillsRes,
          servicesRes,
          faqsRes,
          experienceRes,
          messagesRes,
        ] = await Promise.all([
          api.get('/projects'),
          api.get('/skills'),
          api.get('/services'),
          api.get('/faqs'),
          api.get('/experience'),
          api.get('/messages'),
        ]);

        if (!mounted) return;

        const projects: ProjectLite[] = Array.isArray(projectsRes.data?.data)
          ? projectsRes.data.data
          : [];
        const skills: unknown[] = Array.isArray(skillsRes.data?.data)
          ? skillsRes.data.data
          : [];
        const services: ServiceLite[] = Array.isArray(servicesRes.data?.data)
          ? servicesRes.data.data
          : [];
        const faqs: FaqLite[] = Array.isArray(faqsRes.data?.data)
          ? faqsRes.data.data
          : [];
        const milestones: unknown[] = Array.isArray(experienceRes.data?.data)
          ? experienceRes.data.data
          : [];
        const messages: RecentMessage[] = Array.isArray(messagesRes.data?.data)
          ? messagesRes.data.data
          : [];
        const unreadCount =
          typeof messagesRes.data?.unreadCount === 'number'
            ? messagesRes.data.unreadCount
            : messages.filter((m) => !m.isRead).length;

        setStats({
          totalProjects: projects.length,
          publishedProjects: projects.filter((p) => isPublishedProject(p.tags)).length,
          totalSkills: skills.length,
          activeServices: services.filter((s) => s.isActive).length,
          totalServices: services.length,
          publishedFaqs: faqs.filter((f) => f.isPublished).length,
          totalFaqs: faqs.length,
          totalMilestones: milestones.length,
          totalMessages: messages.length,
          unreadMessages: unreadCount,
        });

        setRecentMessages(messages.slice(0, 5));
      } catch (err: unknown) {
        if (mounted) {
          setError(
            err instanceof Error ? err.message : 'Failed to load live dashboard metrics.'
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void loadOverview();
    return () => {
      mounted = false;
    };
  }, []);

  const statCards = [
    {
      label: 'Projects',
      value: stats.totalProjects,
      sub: `${stats.publishedProjects} published`,
      icon: Briefcase,
      to: '/admin/projects',
    },
    {
      label: 'Skills & Stack',
      value: stats.totalSkills,
      sub: 'Grouped in 3 tracks',
      icon: Cpu,
      to: '/admin/skills',
    },
    {
      label: 'Services',
      value: stats.activeServices,
      sub: `of ${stats.totalServices} active`,
      icon: Layers,
      to: '/admin/services',
    },
    {
      label: 'FAQs',
      value: stats.publishedFaqs,
      sub: `of ${stats.totalFaqs} published`,
      icon: HelpCircle,
      to: '/admin/faqs',
    },
    {
      label: 'Journey Timeline',
      value: stats.totalMilestones,
      sub: 'About milestones',
      icon: GitBranch,
      to: '/admin/experience',
    },
    {
      label: 'Unread Messages',
      value: stats.unreadMessages,
      sub: `${stats.totalMessages} total inquiries`,
      icon: Mail,
      to: '/admin/messages',
      highlight: stats.unreadMessages > 0,
    },
  ];

  const quickLinks = [
    {
      title: 'Hero & Contact Channels',
      desc: 'Edit Hero identity, statement, email, WhatsApp number, and social links',
      to: '/admin/hero-settings',
      icon: SlidersHorizontal,
    },
    {
      title: 'About & Portrait',
      desc: 'Update your portrait photo, opening bio statement, and editorial copy',
      to: '/admin/about',
      icon: UserCircle,
    },
    {
      title: 'Projects Showcase',
      desc: 'Add projects, upload cover images, reorder items, or toggle publish state',
      to: '/admin/projects',
      icon: Briefcase,
    },
    {
      title: 'Messages Inbox',
      desc: 'Read, filter, reply to, and manage contact form submissions',
      to: '/admin/messages',
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
            ADVAX Portfolio CMS
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold text-white tracking-tight">
            Welcome back, {admin?.name || 'Ahmad'}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Every section below syncs directly with your live trilingual portfolio (EN · AR · TR).
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#09090b] hover:bg-zinc-200 text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <span>Open Live Portfolio</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className={`group p-5 rounded-xl border transition-colors ${
                card.highlight
                  ? 'bg-sky-500/[0.06] border-sky-400/30 hover:border-sky-400/50'
                  : 'bg-[#111114] border-white/[0.08] hover:border-white/[0.16]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{card.label}</span>
                <Icon
                  className={`w-4 h-4 ${
                    card.highlight ? 'text-sky-400' : 'text-zinc-500 group-hover:text-zinc-300'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                {loading ? (
                  <Loader2 className="w-5 h-5 text-zinc-500 animate-spin" />
                ) : (
                  <span className="text-2xl font-semibold text-white tabular-nums">
                    {card.value}
                  </span>
                )}
                <span className="font-mono text-[11px] text-zinc-500">{card.sub}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Lower Split: Quick Section Shortcuts + Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quick Navigation */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
            Manage Sections
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group p-4 rounded-xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.18] transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                      <Icon className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{item.title}</h4>
                    <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              Recent Inquiries
            </h3>
            <Link
              to="/admin/messages"
              className="text-xs text-sky-400 hover:text-sky-300 transition-colors"
            >
              View all
            </Link>
          </div>

          <div className="rounded-xl bg-[#111114] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden">
            {loading ? (
              <div className="p-8 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-zinc-500 animate-spin" />
              </div>
            ) : recentMessages.length === 0 ? (
              <div className="p-8 text-center">
                <Mail className="w-6 h-6 text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-400">No messages yet</p>
                <p className="text-xs text-zinc-600 mt-1">
                  Contact form submissions will appear here.
                </p>
              </div>
            ) : (
              recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  to="/admin/messages"
                  className="block p-4 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {!msg.isRead && (
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      )}
                      <span className="text-sm font-medium text-white truncate">
                        {msg.senderName}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate mt-1">
                    {msg.subject || msg.messageBody}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
