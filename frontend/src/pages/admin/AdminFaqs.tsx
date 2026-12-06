import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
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

export interface FaqItem {
  id: number;
  category: string;
  questionAr: string;
  questionEn: string;
  questionTr: string;
  answerAr: string;
  answerEn: string;
  answerTr: string;
  isPublished: boolean;
  orderIndex: number;
}

interface FaqCopywriting {
  titleEn: string;
  titleAr: string;
  titleTr: string;
  subtitleEn: string;
  subtitleAr: string;
  subtitleTr: string;
}

export const AdminFaqs: React.FC = () => {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [copyLang, setCopyLang] = useState<'en' | 'ar' | 'tr'>('en');
  const [displayLang, setDisplayLang] = useState<'en' | 'ar' | 'tr'>('en');
  const [savingCopy, setSavingCopy] = useState<boolean>(false);

  const [copywriting, setCopywriting] = useState<FaqCopywriting>({
    titleEn: 'Frequently Asked Questions',
    titleAr: 'الأسئلة الشائعة',
    titleTr: 'Sıkça Sorulan Sorular',
    subtitleEn:
      'Straightforward answers on how I work, build, and deliver projects from start to launch.',
    subtitleAr:
      'إجابات واضحة ومباشرة حول أسلوب عملي وبناء المشاريع وتسليمها من البداية حتى الإطلاق.',
    subtitleTr:
      'Çalışma şeklim, geliştirme sürecim ve projeleri baştan yayına nasıl teslim ettiğim hakkında net yanıtlar.',
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    isPublished: true,
    questionEn: '',
    questionAr: '',
    questionTr: '',
    answerEn: '',
    answerAr: '',
    answerTr: '',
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
      const [faqsRes, settingsRes] = await Promise.all([
        api.get('/faqs'),
        api.get('/settings'),
      ]);

      if (Array.isArray(faqsRes.data?.data)) {
        const sorted = [...(faqsRes.data.data as FaqItem[])].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setFaqs(sorted);
      }

      const copy = settingsRes.data?.data?.sectionCopywriting?.faqs;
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
      notify('error', err instanceof Error ? err.message : 'Failed to load FAQs.');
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
        section: 'faqs',
        data: copywriting,
      });
      notify('success', 'FAQ section copy saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save copy.');
    } finally {
      setSavingCopy(false);
    }
  };

  const openCreateModal = (): void => {
    setEditingId(null);
    setFormData({
      isPublished: true,
      questionEn: '',
      questionAr: '',
      questionTr: '',
      answerEn: '',
      answerAr: '',
      answerTr: '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const openEditModal = (faq: FaqItem): void => {
    setEditingId(faq.id);
    setFormData({
      isPublished: faq.isPublished,
      questionEn: faq.questionEn || '',
      questionAr: faq.questionAr || '',
      questionTr: faq.questionTr || '',
      answerEn: faq.answerEn || '',
      answerAr: faq.answerAr || '',
      answerTr: faq.answerTr || '',
    });
    setModalTab('en');
    setIsModalOpen(true);
  };

  const handleTogglePublished = async (faq: FaqItem): Promise<void> => {
    const nextPublished = !faq.isPublished;
    setFaqs((prev) =>
      prev.map((f) => (f.id === faq.id ? { ...f, isPublished: nextPublished } : f))
    );
    try {
      await api.put(`/faqs/${faq.id}`, { isPublished: nextPublished });
      notify('success', nextPublished ? 'FAQ published.' : 'FAQ moved to draft.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to update status.');
      setFaqs((prev) =>
        prev.map((f) => (f.id === faq.id ? { ...f, isPublished: !nextPublished } : f))
      );
    }
  };

  const handleReorder = async (index: number, direction: 'up' | 'down'): Promise<void> => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= faqs.length) return;

    const next = [...faqs];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);

    const indexed = next.map((f, idx) => ({ ...f, orderIndex: idx }));
    setFaqs(indexed);

    try {
      await Promise.all([
        api.put(`/faqs/${indexed[index].id}`, { orderIndex: index }),
        api.put(`/faqs/${indexed[targetIdx].id}`, { orderIndex: targetIdx }),
      ]);
      notify('success', 'FAQ order saved.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to reorder FAQs.');
      void fetchData();
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm('Delete this FAQ item permanently?')) return;
    try {
      await api.delete(`/faqs/${id}`);
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      notify('success', 'FAQ deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete FAQ.');
    }
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    const fallbackQ =
      formData.questionEn.trim() || formData.questionAr.trim() || formData.questionTr.trim();
    const fallbackA =
      formData.answerEn.trim() || formData.answerAr.trim() || formData.answerTr.trim();

    if (!fallbackQ || !fallbackA) {
      notify('error', 'Question and answer are required in at least one language.');
      return;
    }

    const payload = {
      category: 'General',
      isPublished: formData.isPublished,
      questionEn: formData.questionEn.trim() || fallbackQ,
      questionAr: formData.questionAr.trim() || fallbackQ,
      questionTr: formData.questionTr.trim() || fallbackQ,
      answerEn: formData.answerEn.trim() || fallbackA,
      answerAr: formData.answerAr.trim() || fallbackA,
      answerTr: formData.answerTr.trim() || fallbackA,
      ...(editingId ? {} : { orderIndex: faqs.length }),
    };

    try {
      setSubmitting(true);
      if (editingId) {
        const res = await api.put(`/faqs/${editingId}`, payload);
        const updated = res.data?.data as FaqItem | undefined;
        if (updated) {
          setFaqs((prev) => prev.map((f) => (f.id === editingId ? updated : f)));
        }
        notify('success', 'FAQ updated.');
      } else {
        const res = await api.post('/faqs', payload);
        const created = res.data?.data as FaqItem | undefined;
        if (created) {
          setFaqs((prev) => [...prev, created]);
        }
        notify('success', 'FAQ created.');
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save FAQ.');
    } finally {
      setSubmitting(false);
    }
  };

  const copySuffix = copyLang === 'ar' ? 'Ar' : copyLang === 'tr' ? 'Tr' : 'En';
  const modalSuffix = modalTab === 'ar' ? 'Ar' : modalTab === 'tr' ? 'Tr' : 'En';
  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  return (
    <div className="space-y-6 pb-16">
      {/* Section Heading & Subtitle */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div>
            <h2 className="text-base font-semibold text-white">FAQ Section Copy</h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Heading and intro text shown on the left column of the FAQ accordion.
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

      {/* FAQs List */}
      <div className="bg-[#111114] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-white">Questions</h2>
            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 font-mono text-xs">
              {faqs.length}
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
              <span>Add Question</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-16 flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
            <p className="text-xs font-mono text-zinc-500">Loading FAQs...</p>
          </div>
        ) : faqs.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <HelpCircle className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-sm font-medium text-zinc-300">No FAQs in database yet</p>
            <p className="text-xs text-zinc-500">
              Add questions here to manage the live FAQ accordion directly from CMS.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {faqs.map((faq, index) => {
              const question =
                displayLang === 'ar'
                  ? faq.questionAr || faq.questionEn
                  : displayLang === 'tr'
                    ? faq.questionTr || faq.questionEn
                    : faq.questionEn;
              const answer =
                displayLang === 'ar'
                  ? faq.answerAr || faq.answerEn
                  : displayLang === 'tr'
                    ? faq.answerTr || faq.answerEn
                    : faq.answerEn;

              return (
                <div
                  key={faq.id}
                  className={`p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors ${
                    faq.isPublished ? '' : 'opacity-60'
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
                        disabled={index === faqs.length - 1}
                        className="p-1 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="min-w-0 space-y-1.5" dir={displayLang === 'ar' ? 'rtl' : 'ltr'}>
                      <h3 className="text-sm sm:text-base font-medium text-white">{question}</h3>
                      <p className="text-xs text-zinc-500 max-w-2xl leading-relaxed line-clamp-2">
                        {answer}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => void handleTogglePublished(faq)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                        faq.isPublished
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                          : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
                      }`}
                    >
                      {faq.isPublished ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                      <span>{faq.isPublished ? 'Published' : 'Draft'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(faq)}
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(faq.id)}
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
                {editingId ? 'Edit Question' : 'Add Question'}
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
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Question & Answer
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
                    Question ({modalTab.toUpperCase()}) *
                  </label>
                  <input
                    type="text"
                    value={formData[`question${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`question${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="e.g. What types of projects do you take on?"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Answer ({modalTab.toUpperCase()}) *
                  </label>
                  <textarea
                    rows={4}
                    value={formData[`answer${modalSuffix}`]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [`answer${modalSuffix}`]: e.target.value,
                      }))
                    }
                    placeholder="Clear, concise response..."
                    className={inputClass}
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#09090b] border border-white/[0.08] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isPublished}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, isPublished: e.target.checked }))
                  }
                  className="w-4 h-4 rounded"
                />
                <div>
                  <span className="text-xs font-medium text-white block">Published</span>
                  <span className="text-[11px] text-zinc-500 block">
                    Visible inside the public FAQ accordion
                  </span>
                </div>
              </label>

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
                  <span>{editingId ? 'Save Changes' : 'Create Question'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFaqs;
