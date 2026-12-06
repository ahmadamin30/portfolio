import React, { useState, useEffect } from 'react';
import {
  GitBranch,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Check,
  Briefcase,
  GraduationCap,
  Flag,
} from 'lucide-react';
import api from '../../services/api';

export type ExperienceType = 'EDUCATION' | 'WORK' | 'MILESTONE';

export interface ExperienceItem {
  id: number;
  type: ExperienceType | string;
  degreeOrRoleAr: string;
  degreeOrRoleEn: string;
  degreeOrRoleTr: string;
  institutionOrCompanyAr: string;
  institutionOrCompanyEn: string;
  institutionOrCompanyTr: string;
  startDate: string;
  endDate?: string | null;
  locationAr: string;
  locationEn: string;
  locationTr: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionTr: string;
  orderIndex: number;
}

interface ExperienceFormData {
  type: ExperienceType;
  startDate: string;
  endDate: string;
  degreeOrRoleEn: string;
  degreeOrRoleAr: string;
  degreeOrRoleTr: string;
  institutionOrCompanyEn: string;
  institutionOrCompanyAr: string;
  institutionOrCompanyTr: string;
  locationEn: string;
  locationAr: string;
  locationTr: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionTr: string;
}

const EMPTY_FORM: ExperienceFormData = {
  type: 'WORK',
  startDate: new Date().getFullYear().toString(),
  endDate: '',
  degreeOrRoleEn: '',
  degreeOrRoleAr: '',
  degreeOrRoleTr: '',
  institutionOrCompanyEn: '',
  institutionOrCompanyAr: '',
  institutionOrCompanyTr: '',
  locationEn: '',
  locationAr: '',
  locationTr: '',
  descriptionEn: '',
  descriptionAr: '',
  descriptionTr: '',
};

export const AdminExperience: React.FC = () => {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterType, setFilterType] = useState<'ALL' | ExperienceType>('ALL');
  const [displayLang, setDisplayLang] = useState<'en' | 'ar' | 'tr'>('en');

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState<ExperienceFormData>(EMPTY_FORM);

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

  const fetchItems = async (): Promise<void> => {
    try {
      setLoading(true);
      const res = await api.get('/experience');
      if (Array.isArray(res.data?.data)) {
        const sorted = [...(res.data.data as ExperienceItem[])].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setItems(sorted);
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to load timeline milestones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchItems();
  }, []);

  const openCreateModal = (): void => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setModalTab('en');
    setIsModalOpen(true);
  };

  const openEditModal = (item: ExperienceItem): void => {
    setEditingId(item.id);
    const normalizedType: ExperienceType =
      item.type === 'EDUCATION' || item.type === 'MILESTONE' ? item.type : 'WORK';
    setFormData({
      type: normalizedType,
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      degreeOrRoleEn: item.degreeOrRoleEn || '',
      degreeOrRoleAr: item.degreeOrRoleAr || '',
      degreeOrRoleTr: item.degreeOrRoleTr || '',
      institutionOrCompanyEn: item.institutionOrCompanyEn || '',
      institutionOrCompanyAr: item.institutionOrCompanyAr || '',
      institutionOrCompanyTr: item.institutionOrCompanyTr || '',
      locationEn: item.locationEn || '',
      locationAr: item.locationAr || '',
      locationTr: item.locationTr || '',
      descriptionEn: item.descriptionEn || '',
      descriptionAr: item.descriptionAr || '',
      descriptionTr: item.descriptionTr || '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    const fallbackRole =
      formData.degreeOrRoleEn.trim() ||
      formData.degreeOrRoleAr.trim() ||
      formData.degreeOrRoleTr.trim();
    const fallbackInst =
      formData.institutionOrCompanyEn.trim() ||
      formData.institutionOrCompanyAr.trim() ||
      formData.institutionOrCompanyTr.trim();

    if (!fallbackRole || !fallbackInst || !formData.startDate.trim()) {
      notify('error', 'Year/Start Date, Role/Title, and Organization are required.');
      return;
    }

    const payload = {
      type: formData.type,
      startDate: formData.startDate.trim(),
      endDate: formData.endDate.trim() || null,
      degreeOrRoleEn: formData.degreeOrRoleEn.trim() || fallbackRole,
      degreeOrRoleAr: formData.degreeOrRoleAr.trim() || fallbackRole,
      degreeOrRoleTr: formData.degreeOrRoleTr.trim() || fallbackRole,
      institutionOrCompanyEn: formData.institutionOrCompanyEn.trim() || fallbackInst,
      institutionOrCompanyAr: formData.institutionOrCompanyAr.trim() || fallbackInst,
      institutionOrCompanyTr: formData.institutionOrCompanyTr.trim() || fallbackInst,
      locationEn: formData.locationEn.trim(),
      locationAr: formData.locationAr.trim() || formData.locationEn.trim(),
      locationTr: formData.locationTr.trim() || formData.locationEn.trim(),
      descriptionEn: formData.descriptionEn.trim(),
      descriptionAr: formData.descriptionAr.trim() || formData.descriptionEn.trim(),
      descriptionTr: formData.descriptionTr.trim() || formData.descriptionEn.trim(),
      ...(editingId ? {} : { orderIndex: items.length }),
    };

    try {
      setSubmitting(true);
      if (editingId) {
        const res = await api.put(`/experience/${editingId}`, payload);
        const updated = res.data?.data as ExperienceItem | undefined;
        if (updated) {
          setItems((prev) => prev.map((it) => (it.id === editingId ? updated : it)));
        }
        notify('success', 'Milestone updated.');
      } else {
        const res = await api.post('/experience', payload);
        const created = res.data?.data as ExperienceItem | undefined;
        if (created) {
          setItems((prev) => [...prev, created]);
        }
        notify('success', 'Milestone added.');
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save milestone.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this timeline milestone permanently?')) return;
    try {
      await api.delete(`/experience/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
      notify('success', 'Milestone deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete milestone.');
    }
  };

  const handleReorder = async (id: number, direction: 'up' | 'down'): Promise<void> => {
    const fullIndex = items.findIndex((item) => item.id === id);
    if (fullIndex === -1) return;
    const targetIndex = direction === 'up' ? fullIndex - 1 : fullIndex + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const next = [...items];
    const [moved] = next.splice(fullIndex, 1);
    next.splice(targetIndex, 0, moved);

    const indexed = next.map((item, idx) => ({ ...item, orderIndex: idx }));
    setItems(indexed);

    try {
      await Promise.all([
        api.put(`/experience/${indexed[fullIndex].id}`, { orderIndex: fullIndex }),
        api.put(`/experience/${indexed[targetIndex].id}`, { orderIndex: targetIndex }),
      ]);
      notify('success', 'Timeline order saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to update order.');
      void fetchItems();
    }
  };

  const visibleItems =
    filterType === 'ALL' ? items : items.filter((item) => item.type === filterType);

  const langSuffix = modalTab === 'ar' ? 'Ar' : modalTab === 'tr' ? 'Tr' : 'En';
  const isModalRtl = modalTab === 'ar';

  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  const renderTypeBadge = (type: string): React.ReactNode => {
    if (type === 'EDUCATION') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-300 border border-sky-500/20 text-[10px] font-mono uppercase">
          <GraduationCap className="w-3 h-3" />
          Education
        </span>
      );
    }
    if (type === 'MILESTONE') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-mono uppercase">
          <Flag className="w-3 h-3" />
          Milestone
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-300 border border-white/[0.1] text-[10px] font-mono uppercase">
        <Briefcase className="w-3 h-3" />
        Work
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-[#111114] border border-white/[0.08] rounded-xl p-1 text-xs">
            {(['ALL', 'WORK', 'EDUCATION', 'MILESTONE'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  filterType === t ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {t === 'ALL' ? `All (${items.length})` : t}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-[#111114] border border-white/[0.08] rounded-xl p-1 text-xs">
            {(['en', 'ar', 'tr'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setDisplayLang(l)}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  displayLang === l ? 'bg-white text-[#09090b]' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Milestone</span>
        </button>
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

      {/* Milestones List */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
            <p className="text-xs font-mono text-zinc-500">Loading milestones...</p>
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <GitBranch className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-sm font-medium text-zinc-300">No milestones yet</p>
            <p className="text-xs text-zinc-500">
              Add milestones here to override the default Journey Timeline in the About section.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {visibleItems.map((item) => {
              const fullIndex = items.findIndex((x) => x.id === item.id);
              const role =
                displayLang === 'ar'
                  ? item.degreeOrRoleAr || item.degreeOrRoleEn
                  : displayLang === 'tr'
                    ? item.degreeOrRoleTr || item.degreeOrRoleEn
                    : item.degreeOrRoleEn;
              const inst =
                displayLang === 'ar'
                  ? item.institutionOrCompanyAr || item.institutionOrCompanyEn
                  : displayLang === 'tr'
                    ? item.institutionOrCompanyTr || item.institutionOrCompanyEn
                    : item.institutionOrCompanyEn;
              const loc =
                displayLang === 'ar'
                  ? item.locationAr || item.locationEn
                  : displayLang === 'tr'
                    ? item.locationTr || item.locationEn
                    : item.locationEn;
              const desc =
                displayLang === 'ar'
                  ? item.descriptionAr || item.descriptionEn
                  : displayLang === 'tr'
                    ? item.descriptionTr || item.descriptionEn
                    : item.descriptionEn;

              return (
                <div
                  key={item.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    {/* Reorder Controls */}
                    <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleReorder(item.id, 'up')}
                        disabled={filterType !== 'ALL' || fullIndex <= 0}
                        title={
                          filterType !== 'ALL'
                            ? 'Switch filter to ALL to reorder'
                            : 'Move up'
                        }
                        className="p-1 rounded text-zinc-500 hover:text-white hover:bg-white/[0.08] disabled:opacity-20 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {item.startDate}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleReorder(item.id, 'down')}
                        disabled={filterType !== 'ALL' || fullIndex >= items.length - 1}
                        title={
                          filterType !== 'ALL'
                            ? 'Switch filter to ALL to reorder'
                            : 'Move down'
                        }
                        className="p-1 rounded text-zinc-500 hover:text-white hover:bg-white/[0.08] disabled:opacity-20 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="min-w-0 space-y-1.5" dir={displayLang === 'ar' ? 'rtl' : 'ltr'}>
                      <div className="flex flex-wrap items-center gap-2" dir="ltr">
                        {renderTypeBadge(item.type)}
                        <span className="font-mono text-[11px] text-zinc-500">
                          {item.startDate}
                          {item.endDate ? ` — ${item.endDate}` : ''}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-medium text-white">{role}</h3>
                      <p className="text-xs text-zinc-400">
                        {inst}
                        {loc ? ` · ${loc}` : ''}
                      </p>
                      {desc && (
                        <p className="text-xs text-zinc-500 leading-relaxed max-w-2xl line-clamp-2">
                          {desc}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                      title="Edit milestone"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete milestone"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#111114] border border-white/[0.1] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                {editingId ? 'Edit Timeline Milestone' : 'Add Timeline Milestone'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
              {/* Type & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        type: e.target.value as ExperienceType,
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="WORK">Work</option>
                    <option value="EDUCATION">Education</option>
                    <option value="MILESTONE">Milestone</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Year / Start Date *
                  </label>
                  <input
                    type="text"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                    }
                    placeholder="2025"
                    className={`${inputClass} font-mono`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    End Date (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, endDate: e.target.value }))
                    }
                    placeholder="Present"
                    className={`${inputClass} font-mono`}
                  />
                </div>
              </div>

              {/* Language Tabs */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Localized Details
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

              <div className="space-y-4" dir={isModalRtl ? 'rtl' : 'ltr'}>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Title / Role ({modalTab.toUpperCase()}) *
                  </label>
                  <input
                    type="text"
                    value={formData[`degreeOrRole${langSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`degreeOrRole${langSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="e.g. Full-Stack Software Engineering Intern"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Company / University ({modalTab.toUpperCase()}) *
                    </label>
                    <input
                      type="text"
                      value={formData[`institutionOrCompany${langSuffix}`]}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          [`institutionOrCompany${langSuffix}`]: e.target.value,
                        }))
                      }
                      placeholder="e.g. Biruni University"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Location ({modalTab.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={formData[`location${langSuffix}`]}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          [`location${langSuffix}`]: e.target.value,
                        }))
                      }
                      placeholder="e.g. Istanbul, Turkey"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Description ({modalTab.toUpperCase()})
                  </label>
                  <textarea
                    rows={4}
                    value={formData[`description${langSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`description${langSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Concise summary of responsibilities and outcomes..."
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
                  <span>{editingId ? 'Save Changes' : 'Create Milestone'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminExperience;
