import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Check,
  Globe,
} from 'lucide-react';
import api from '../../services/api';
import type { Skill } from '@portfolio/shared';

const SKILL_CATEGORIES = [
  'Frontend & UI',
  'Backend & Data',
  'Engineering & Tools',
] as const;

const ICON_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'tailwind', label: 'Tailwind CSS' },
  { value: 'nextjs', label: 'Next.js' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'express', label: 'Express' },
  { value: 'prisma', label: 'Prisma' },
  { value: 'sql', label: 'SQL / Database' },
  { value: 'java', label: 'Java' },
  { value: 'git', label: 'Git & GitHub' },
  { value: 'docker', label: 'Docker' },
  { value: 'linux', label: 'Linux' },
  { value: 'code', label: 'Generic Code' },
];

interface SkillsCopywriting {
  titleEn: string;
  titleAr: string;
  titleTr: string;
  subtitleEn: string;
  subtitleAr: string;
  subtitleTr: string;
}

interface SkillFormState {
  name: string;
  category: string;
  iconKey: string;
  noteEn: string;
  noteAr: string;
  noteTr: string;
  focusEn: string;
  focusAr: string;
  focusTr: string;
}

const EMPTY_FORM: SkillFormState = {
  name: '',
  category: 'Frontend & UI',
  iconKey: 'code',
  noteEn: '',
  noteAr: '',
  noteTr: '',
  focusEn: '',
  focusAr: '',
  focusTr: '',
};

export const AdminSkills: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [copyLang, setCopyLang] = useState<'en' | 'ar' | 'tr'>('en');
  const [savingCopy, setSavingCopy] = useState<boolean>(false);

  const [copywriting, setCopywriting] = useState<SkillsCopywriting>({
    titleEn: 'Skills & Tools',
    titleAr: 'المهارات والأدوات',
    titleTr: 'Yetenekler ve Araçlar',
    subtitleEn:
      'Core technologies I work with across frontend interfaces, backend services, and everyday engineering.',
    subtitleAr:
      'التقنيات الأساسية التي أعمل بها في تطوير الواجهات الأمامية والأنظمة الخلفية وسير العمل الهندسي اليومي.',
    subtitleTr:
      'Ön yüz arayüzleri, arka uç servisleri ve günlük mühendislik akışlarında aktif olarak kullandığım temel teknolojiler.',
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState<SkillFormState>(EMPTY_FORM);

  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const notify = (type: 'success' | 'error', message: string): void => {
    setNotification({ type, message });
    window.setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const fetchData = async (): Promise<void> => {
    try {
      setLoading(true);
      const [skillsRes, settingsRes] = await Promise.all([
        api.get('/skills'),
        api.get('/settings'),
      ]);

      if (Array.isArray(skillsRes.data?.data)) {
        const sorted = [...(skillsRes.data.data as Skill[])].sort(
          (a, b) => a.displayOrder - b.displayOrder
        );
        setSkills(sorted);
      }

      const skillsCopy = settingsRes.data?.data?.sectionCopywriting?.skills;
      if (skillsCopy && typeof skillsCopy === 'object') {
        setCopywriting((prev) => ({
          titleEn: skillsCopy.titleEn || prev.titleEn,
          titleAr: skillsCopy.titleAr || prev.titleAr,
          titleTr: skillsCopy.titleTr || prev.titleTr,
          subtitleEn: skillsCopy.subtitleEn || prev.subtitleEn,
          subtitleAr: skillsCopy.subtitleAr || prev.subtitleAr,
          subtitleTr: skillsCopy.subtitleTr || prev.subtitleTr,
        }));
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to load skills.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const handleSaveCopywriting = async (): Promise<void> => {
    try {
      setSavingCopy(true);
      await api.patch('/settings/copywriting', {
        section: 'skills',
        data: copywriting,
      });
      notify('success', 'Skills section heading and subtitle saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save copywriting.');
    } finally {
      setSavingCopy(false);
    }
  };

  const openCreateModal = (category?: string): void => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      category: category || SKILL_CATEGORIES[0],
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const openEditModal = (skill: Skill): void => {
    setEditingId(skill.id);
    setFormData({
      name: skill.name,
      category: skill.category,
      iconKey: skill.iconKey || 'code',
      noteEn: skill.noteEn || '',
      noteAr: skill.noteAr || '',
      noteTr: skill.noteTr || '',
      focusEn: skill.focusEn || '',
      focusAr: skill.focusAr || '',
      focusTr: skill.focusTr || '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (!formData.name.trim()) {
      notify('error', 'Skill name is required.');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      iconKey: formData.iconKey.trim() || 'code',
      noteEn: formData.noteEn.trim() || null,
      noteAr: formData.noteAr.trim() || formData.noteEn.trim() || null,
      noteTr: formData.noteTr.trim() || formData.noteEn.trim() || null,
      focusEn: formData.focusEn.trim() || null,
      focusAr: formData.focusAr.trim() || formData.focusEn.trim() || null,
      focusTr: formData.focusTr.trim() || formData.focusEn.trim() || null,
      ...(editingId ? {} : { displayOrder: skills.length }),
    };

    try {
      setSubmitting(true);
      if (editingId) {
        const res = await api.put(`/skills/${editingId}`, payload);
        const updated = res.data?.data as Skill | undefined;
        if (updated) {
          setSkills((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
        }
        notify('success', 'Skill updated.');
      } else {
        const res = await api.post('/skills', payload);
        const created = res.data?.data as Skill | undefined;
        if (created) {
          setSkills((prev) => [...prev, created]);
        }
        notify('success', 'Skill added.');
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save skill.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this skill permanently?')) return;
    try {
      await api.delete(`/skills/${id}`);
      setSkills((prev) => prev.filter((s) => s.id !== id));
      notify('success', 'Skill deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete skill.');
    }
  };

  const handleReorderInCategory = async (
    categorySkills: Skill[],
    localIndex: number,
    direction: 'up' | 'down'
  ): Promise<void> => {
    const targetIdx = direction === 'up' ? localIndex - 1 : localIndex + 1;
    if (targetIdx < 0 || targetIdx >= categorySkills.length) return;

    const currentSkill = categorySkills[localIndex];
    const swapSkill = categorySkills[targetIdx];

    const currentOrder = currentSkill.displayOrder;
    const swapOrder =
      swapSkill.displayOrder === currentOrder
        ? direction === 'up'
          ? currentOrder - 1
          : currentOrder + 1
        : swapSkill.displayOrder;

    setSkills((prev) =>
      prev
        .map((s) => {
          if (s.id === currentSkill.id) return { ...s, displayOrder: swapOrder };
          if (s.id === swapSkill.id) return { ...s, displayOrder: currentOrder };
          return s;
        })
        .sort((a, b) => a.displayOrder - b.displayOrder)
    );

    try {
      await Promise.all([
        api.put(`/skills/${currentSkill.id}`, { displayOrder: swapOrder }),
        api.put(`/skills/${swapSkill.id}`, { displayOrder: currentOrder }),
      ]);
      notify('success', 'Skill order updated.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to reorder skills.');
      void fetchData();
    }
  };

  const copySuffix = copyLang === 'ar' ? 'Ar' : copyLang === 'tr' ? 'Tr' : 'En';
  const modalSuffix = modalTab === 'ar' ? 'Ar' : modalTab === 'tr' ? 'Tr' : 'En';

  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  const normalizeCategory = (cat: string): string => {
    const lower = cat.toLowerCase();
    if (lower.includes('front') || lower.includes('ui')) return 'Frontend & UI';
    if (lower.includes('back') || lower.includes('data')) return 'Backend & Data';
    return 'Engineering & Tools';
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Section Heading & Subtitle Card */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Skills Section Copy</h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                Heading and subtitle rendered above the interactive skill inspector.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.08]">
              {(['en', 'ar', 'tr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCopyLang(code)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    copyLang === code
                      ? 'bg-white text-[#09090b]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void handleSaveCopywriting()}
              disabled={savingCopy}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold disabled:opacity-50 cursor-pointer"
            >
              {savingCopy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{savingCopy ? 'Saving...' : 'Save Copy'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir={copyLang === 'ar' ? 'rtl' : 'ltr'}>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">
              Heading ({copyLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={copywriting[`title${copySuffix}`]}
              onChange={(e) =>
                setCopywriting((prev) => ({ ...prev, [`title${copySuffix}`]: e.target.value }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">
              Subtitle ({copyLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={copywriting[`subtitle${copySuffix}`]}
              onChange={(e) =>
                setCopywriting((prev) => ({
                  ...prev,
                  [`subtitle${copySuffix}`]: e.target.value,
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/25 text-rose-300'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Skills Manager Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-white">Technologies</h2>
          <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 font-mono text-xs">
            {skills.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </div>

      {loading ? (
        <div className="p-16 flex flex-col items-center gap-3 bg-[#111114] border border-white/[0.08] rounded-2xl">
          <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
          <p className="text-xs font-mono text-zinc-500">Loading skills...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category) => {
            const groupSkills = skills.filter(
              (s) => normalizeCategory(s.category) === category
            );

            return (
              <div
                key={category}
                className="bg-[#111114] border border-white/[0.08] rounded-2xl p-5 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{category}</h3>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {groupSkills.length} technologies
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCreateModal(category)}
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 transition-colors cursor-pointer"
                    title={`Add skill to ${category}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {groupSkills.length === 0 ? (
                  <p className="text-xs text-zinc-600 text-center py-8">
                    No skills in this group yet.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {groupSkills.map((skill, idx) => (
                      <div
                        key={skill.id}
                        className="p-3 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-white/[0.14] transition-colors flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-white truncate">
                              {skill.name}
                            </span>
                            {skill.iconKey && (
                              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.05] text-zinc-400">
                                {skill.iconKey}
                              </span>
                            )}
                          </div>
                          {skill.noteEn && (
                            <p className="text-xs text-zinc-500 line-clamp-2">{skill.noteEn}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleReorderInCategory(groupSkills, idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                            title="Move up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleReorderInCategory(groupSkills, idx, 'down')}
                            disabled={idx === groupSkills.length - 1}
                            className="p-1 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                            title="Move down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(skill)}
                            className="p-1 text-zinc-400 hover:text-white cursor-pointer"
                            title="Edit skill"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(skill.id)}
                            className="p-1 text-zinc-400 hover:text-rose-400 cursor-pointer"
                            title="Delete skill"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Skill Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden my-8">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-sky-400" />
                <h3 className="text-base font-semibold text-white">
                  {editingId ? 'Edit Skill' : 'Add Skill'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. React"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className={inputClass}
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Brand Icon Key
                </label>
                <select
                  value={formData.iconKey}
                  onChange={(e) => setFormData((prev) => ({ ...prev, iconKey: e.target.value }))}
                  className={inputClass}
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language Tabs for Note & Focus */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Inspector Note & Focus</span>
                </span>
                <div className="flex gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.06]">
                  {(['en', 'ar', 'tr'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setModalTab(code)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        modalTab === code
                          ? 'bg-white text-[#09090b]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {code === 'en' ? 'EN' : code === 'ar' ? 'AR (RTL)' : 'TR'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4" dir={modalTab === 'ar' ? 'rtl' : 'ltr'}>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Practical Usage Note ({modalTab.toUpperCase()})
                  </label>
                  <textarea
                    rows={3}
                    value={formData[`note${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`note${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Concise description shown in the detail panel when hovered or selected..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Focus Areas ({modalTab.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={formData[`focus${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`focus${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Component Architecture · Hooks & State · Responsive UI"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs font-medium text-zinc-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>{editingId ? 'Save Changes' : 'Create Skill'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSkills;
