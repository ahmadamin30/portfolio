import React, { useState, useEffect } from 'react';
import {
  Layers,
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
  Eye,
  EyeOff,
} from 'lucide-react';
import api from '../../services/api';

export interface ServiceItem {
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

const VISUAL_PRESETS = [
  { value: 'fullstack-web', label: 'Browser Dashboard (Full-Stack Web)' },
  { value: 'mobile-apps', label: 'Smartphone Frame (iOS & Android)' },
  { value: 'backend-cms', label: 'API & Schema Diagram (Backend / CMS)' },
  { value: 'ui-multilingual', label: 'Multilingual & RTL Preview (UI Craft)' },
] as const;

interface ServicesCopywriting {
  titleEn: string;
  titleAr: string;
  titleTr: string;
  subtitleEn: string;
  subtitleAr: string;
  subtitleTr: string;
}

export const AdminServices: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [copyLang, setCopyLang] = useState<'en' | 'ar' | 'tr'>('en');
  const [displayLang, setDisplayLang] = useState<'en' | 'ar' | 'tr'>('en');
  const [savingCopy, setSavingCopy] = useState<boolean>(false);

  const [copywriting, setCopywriting] = useState<ServicesCopywriting>({
    titleEn: 'What I Build & Deliver',
    titleAr: 'ما أبنيه وأسلّمه',
    titleTr: 'Neler İnşa Ediyorum',
    subtitleEn:
      'Focused engineering across web interfaces, mobile apps, backend APIs, and multilingual products—built cleanly for real-world use.',
    subtitleAr:
      'هندسة عملية تركز على واجهات الويب وتطبيقات الجوال وواجهات البرمجة الخلفية والمنتجات متعددة اللغات، مبنية بوضوح للاستخدام الفعلي.',
    subtitleTr:
      "Gerçek kullanım için temiz şekilde kurgulanan web arayüzleri, mobil uygulamalar, arka uç API'leri ve çok dilli ürünlere odaklanan mühendislik.",
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    serviceNumber: '01',
    icon: 'fullstack-web',
    isActive: true,
    titleEn: '',
    titleAr: '',
    titleTr: '',
    descriptionEn: '',
    descriptionAr: '',
    descriptionTr: '',
  });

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
      const [servicesRes, settingsRes] = await Promise.all([
        api.get('/services'),
        api.get('/settings'),
      ]);

      if (Array.isArray(servicesRes.data?.data)) {
        const sorted = [...(servicesRes.data.data as ServiceItem[])].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setServices(sorted);
      }

      const copy = settingsRes.data?.data?.sectionCopywriting?.services;
      if (copy && typeof copy === 'object') {
        setCopywriting((prev) => ({
          titleEn: copy.titleEn || prev.titleEn,
          titleAr: copy.titleAr || prev.titleAr,
          titleTr: copy.titleTr || prev.titleTr,
          subtitleEn: copy.subtitleEn || prev.subtitleEn,
          subtitleAr: copy.subtitleAr || prev.subtitleAr,
          subtitleTr: copy.subtitleTr || prev.subtitleTr,
        }));
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to load services.');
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
        section: 'services',
        data: copywriting,
      });
      notify('success', 'Services section copy saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save copy.');
    } finally {
      setSavingCopy(false);
    }
  };

  const openCreateModal = (): void => {
    setEditingId(null);
    setFormData({
      serviceNumber: String(services.length + 1).padStart(2, '0'),
      icon: VISUAL_PRESETS[services.length % VISUAL_PRESETS.length].value,
      isActive: true,
      titleEn: '',
      titleAr: '',
      titleTr: '',
      descriptionEn: '',
      descriptionAr: '',
      descriptionTr: '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const openEditModal = (svc: ServiceItem): void => {
    setEditingId(svc.id);
    setFormData({
      serviceNumber: svc.serviceNumber || '01',
      icon: svc.icon || 'fullstack-web',
      isActive: svc.isActive,
      titleEn: svc.titleEn || '',
      titleAr: svc.titleAr || '',
      titleTr: svc.titleTr || '',
      descriptionEn: svc.descriptionEn || '',
      descriptionAr: svc.descriptionAr || '',
      descriptionTr: svc.descriptionTr || '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleToggleActive = async (svc: ServiceItem): Promise<void> => {
    const nextActive = !svc.isActive;
    setServices((prev) =>
      prev.map((s) => (s.id === svc.id ? { ...s, isActive: nextActive } : s))
    );
    try {
      await api.put(`/services/${svc.id}`, { isActive: nextActive });
      notify('success', nextActive ? 'Service published.' : 'Service hidden.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to toggle visibility.');
      setServices((prev) =>
        prev.map((s) => (s.id === svc.id ? { ...s, isActive: !nextActive } : s))
      );
    }
  };

  const handleReorder = async (index: number, direction: 'up' | 'down'): Promise<void> => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= services.length) return;

    const next = [...services];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);

    const indexed = next.map((s, idx) => ({ ...s, orderIndex: idx }));
    setServices(indexed);

    try {
      await Promise.all([
        api.put(`/services/${indexed[index].id}`, { orderIndex: index }),
        api.put(`/services/${indexed[targetIdx].id}`, { orderIndex: targetIdx }),
      ]);
      notify('success', 'Services order saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to reorder services.');
      void fetchData();
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this service card permanently?')) return;
    try {
      await api.delete(`/services/${id}`);
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify('success', 'Service deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete service.');
    }
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    const fallbackTitle =
      formData.titleEn.trim() || formData.titleAr.trim() || formData.titleTr.trim();
    const fallbackDesc =
      formData.descriptionEn.trim() ||
      formData.descriptionAr.trim() ||
      formData.descriptionTr.trim();

    if (!fallbackTitle || !fallbackDesc) {
      notify('error', 'Title and description are required in at least one language.');
      return;
    }

    const payload = {
      serviceNumber: formData.serviceNumber.trim() || '01',
      icon: formData.icon,
      isActive: formData.isActive,
      titleEn: formData.titleEn.trim() || fallbackTitle,
      titleAr: formData.titleAr.trim() || fallbackTitle,
      titleTr: formData.titleTr.trim() || fallbackTitle,
      descriptionEn: formData.descriptionEn.trim() || fallbackDesc,
      descriptionAr: formData.descriptionAr.trim() || fallbackDesc,
      descriptionTr: formData.descriptionTr.trim() || fallbackDesc,
      ...(editingId ? {} : { orderIndex: services.length }),
    };

    try {
      setSubmitting(true);
      if (editingId) {
        const res = await api.put(`/services/${editingId}`, payload);
        const updated = res.data?.data as ServiceItem | undefined;
        if (updated) {
          setServices((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
        }
        notify('success', 'Service updated.');
      } else {
        const res = await api.post('/services', payload);
        const created = res.data?.data as ServiceItem | undefined;
        if (created) {
          setServices((prev) => [...prev, created]);
        }
        notify('success', 'Service created.');
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save service.');
    } finally {
      setSubmitting(false);
    }
  };

  const copySuffix = copyLang === 'ar' ? 'Ar' : copyLang === 'tr' ? 'Tr' : 'En';
  const modalSuffix = modalTab === 'ar' ? 'Ar' : modalTab === 'tr' ? 'Tr' : 'En';
  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  const getPresetLabel = (key?: string | null): string =>
    VISUAL_PRESETS.find((p) => p.value === key)?.label ?? 'Auto Bento Visual';

  return (
    <div className="space-y-6 pb-16">
      {/* Section Heading & Subtitle */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div>
            <h2 className="text-base font-semibold text-white">Services Section Copy</h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Split heading and intro copy displayed above the bento service cards.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.08]">
              {(['en', 'ar', 'tr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCopyLang(code)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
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

      {/* Services List */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-white">Service Cards</h2>
            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 font-mono text-xs">
              {services.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#09090b] border border-white/[0.08] rounded-lg p-1 text-xs">
              {(['en', 'ar', 'tr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setDisplayLang(code)}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                    displayLang === code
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
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
            <p className="text-xs font-mono text-zinc-500">Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <Layers className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-sm font-medium text-zinc-300">No services configured</p>
            <p className="text-xs text-zinc-500">
              Add service cards to customize the live Services Bento Grid.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {services.map((svc, index) => {
              const title =
                displayLang === 'ar'
                  ? svc.titleAr || svc.titleEn
                  : displayLang === 'tr'
                    ? svc.titleTr || svc.titleEn
                    : svc.titleEn;
              const desc =
                displayLang === 'ar'
                  ? svc.descriptionAr || svc.descriptionEn
                  : displayLang === 'tr'
                    ? svc.descriptionTr || svc.descriptionEn
                    : svc.descriptionEn;

              return (
                <div
                  key={svc.id}
                  className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors ${
                    svc.isActive ? '' : 'opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleReorder(index, 'up')}
                        disabled={index === 0}
                        className="p-1 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleReorder(index, 'down')}
                        disabled={index === services.length - 1}
                        className="p-1 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="min-w-0 space-y-1" dir={displayLang === 'ar' ? 'rtl' : 'ltr'}>
                      <div className="flex flex-wrap items-center gap-2" dir="ltr">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-zinc-400">
                          {getPresetLabel(svc.icon)}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-medium text-white">{title}</h3>
                      <p className="text-xs text-zinc-500 max-w-2xl line-clamp-2">{desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => void handleToggleActive(svc)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                        svc.isActive
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                          : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
                      }`}
                    >
                      {svc.isActive ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                      <span>{svc.isActive ? 'Active' : 'Hidden'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(svc)}
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(svc.id)}
                      className="p-2 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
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
                {editingId ? 'Edit Service' : 'Add Service'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Bento Card Micro-UI Visual
                  </label>
                  <select
                    value={formData.icon}
                    onChange={(e) => setFormData((prev) => ({ ...prev, icon: e.target.value }))}
                    className={inputClass}
                  >
                    {VISUAL_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#09090b] border border-white/[0.08] cursor-pointer self-end">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, isActive: e.target.checked }))
                    }
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <span className="text-xs font-medium text-white block">Active</span>
                    <span className="text-[11px] text-zinc-500 block">
                      Show on public Services section
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Localized Content
                </span>
                <div className="flex gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.06]">
                  {(['en', 'ar', 'tr'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setModalTab(code)}
                      className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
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
                    Service Title ({modalTab.toUpperCase()}) *
                  </label>
                  <input
                    type="text"
                    value={formData[`title${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`title${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="e.g. Full-Stack Web Applications"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Description ({modalTab.toUpperCase()}) *
                  </label>
                  <textarea
                    rows={3}
                    value={formData[`description${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`description${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Concise description rendered on the service card..."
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
                  <span>{editingId ? 'Save Changes' : 'Create Service'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
