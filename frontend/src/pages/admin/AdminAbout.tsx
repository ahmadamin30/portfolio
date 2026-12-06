import React, { useState, useEffect, useRef } from 'react';
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  Globe,
  RotateCcw,
} from 'lucide-react';
import api from '../../services/api';
import { resolveAssetUrl } from '../../lib/media';

const DEFAULT_PORTRAIT = '/ahmad-alamin.jpg';

interface AboutFormState {
  avatarUrl: string;
  aboutTextEn: string;
  aboutTextAr: string;
  aboutTextTr: string;
  aboutParagraph2En: string;
  aboutParagraph2Ar: string;
  aboutParagraph2Tr: string;
  timelineHeadingEn: string;
  timelineHeadingAr: string;
  timelineHeadingTr: string;
}

const DEFAULT_ABOUT: AboutFormState = {
  avatarUrl: '',
  aboutTextEn:
    "I'm Ahmad Alamin—a computer engineering student and full-stack developer building web apps and backend systems in Istanbul.",
  aboutTextAr:
    'أنا أحمد الأمين—طالب هندسة حاسوب ومطور Full-Stack أبني تطبيقات ويب وأنظمة خلفية في إسطنبول.',
  aboutTextTr:
    'Ben Ahmad Alamin—İstanbul’da web uygulamaları ve arka uç sistemleri geliştiren bir bilgisayar mühendisliği öğrencisi ve full-stack geliştiriciyim.',
  aboutParagraph2En:
    'I build full-stack web applications, custom CMS dashboards, and relational backends under ADVAX—using React, TypeScript, Tailwind CSS, Node.js, Prisma, and SQL with clean multilingual and Arabic RTL support.',
  aboutParagraph2Ar:
    'أبني تطبيقات ويب متكاملة ولوحات تحكم مخصصة وأنظمة خلفية علائقية تحت اسم ADVAX—باستخدام React و TypeScript و Tailwind CSS و Node.js و Prisma و SQL مع دعم نظيف لتعدد اللغات واتجاه RTL للعربية.',
  aboutParagraph2Tr:
    'ADVAX çatısı altında React, TypeScript, Tailwind CSS, Node.js, Prisma ve SQL kullanarak çok dilli (Arapça RTL dahil) full-stack web uygulamaları, özel CMS panelleri ve ilişkisel arka uç sistemleri geliştiriyorum.',
  timelineHeadingEn: 'How I got here',
  timelineHeadingAr: 'كيف وصلت إلى هنا',
  timelineHeadingTr: 'Buraya nasıl geldim',
};

export const AdminAbout: React.FC = () => {
  const [form, setForm] = useState<AboutFormState>(DEFAULT_ABOUT);
  const [langTab, setLangTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const notify = (type: 'success' | 'error', message: string): void => {
    setNotification({ type, message });
    window.setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4500);
  };

  useEffect(() => {
    let mounted = true;
    const fetchAbout = async (): Promise<void> => {
      try {
        setLoading(true);
        const res = await api.get('/settings');
        const data = res.data?.data;
        if (!mounted || !data) return;

        const aboutCopy =
          data.sectionCopywriting && typeof data.sectionCopywriting === 'object'
            ? data.sectionCopywriting.about
            : undefined;

        setForm({
          avatarUrl: data.avatarUrl || data.profilePhotoUrl || '',
          aboutTextEn: data.aboutTextEn || DEFAULT_ABOUT.aboutTextEn,
          aboutTextAr: data.aboutTextAr || DEFAULT_ABOUT.aboutTextAr,
          aboutTextTr: data.aboutTextTr || DEFAULT_ABOUT.aboutTextTr,
          aboutParagraph2En: data.aboutParagraph2En || DEFAULT_ABOUT.aboutParagraph2En,
          aboutParagraph2Ar: data.aboutParagraph2Ar || DEFAULT_ABOUT.aboutParagraph2Ar,
          aboutParagraph2Tr: data.aboutParagraph2Tr || DEFAULT_ABOUT.aboutParagraph2Tr,
          timelineHeadingEn: aboutCopy?.titleEn || DEFAULT_ABOUT.timelineHeadingEn,
          timelineHeadingAr: aboutCopy?.titleAr || DEFAULT_ABOUT.timelineHeadingAr,
          timelineHeadingTr: aboutCopy?.titleTr || DEFAULT_ABOUT.timelineHeadingTr,
        });
      } catch (err: unknown) {
        if (mounted) {
          notify('error', err instanceof Error ? err.message : 'Failed to fetch About settings');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void fetchAbout();
    return () => {
      mounted = false;
    };
  }, []);

  const handleUploadPortrait = async (file: File): Promise<void> => {
    const fd = new FormData();
    fd.append('file', file);

    try {
      setUploading(true);
      const res = await api.post('/settings/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = res.data?.data?.url;
      if (url) {
        setForm((prev) => ({ ...prev, avatarUrl: url }));
        notify('success', 'Portrait uploaded. Click Save Changes to publish.');
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Portrait upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    try {
      setSaving(true);
      const normalizedPhoto = form.avatarUrl.trim() || null;

      await Promise.all([
        api.put('/settings', {
          avatarUrl: normalizedPhoto,
          profilePhotoUrl: normalizedPhoto,
          aboutTextEn: form.aboutTextEn.trim(),
          aboutTextAr: form.aboutTextAr.trim(),
          aboutTextTr: form.aboutTextTr.trim(),
          aboutParagraph2En: form.aboutParagraph2En.trim(),
          aboutParagraph2Ar: form.aboutParagraph2Ar.trim(),
          aboutParagraph2Tr: form.aboutParagraph2Tr.trim(),
        }),
        api.patch('/settings/copywriting', {
          section: 'about',
          data: {
            titleEn: form.timelineHeadingEn.trim(),
            titleAr: form.timelineHeadingAr.trim(),
            titleTr: form.timelineHeadingTr.trim(),
          },
        }),
      ]);

      notify('success', 'About section saved successfully.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save About section.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <Loader2 className="w-7 h-7 text-zinc-400 animate-spin" />
        <p className="text-xs font-mono text-zinc-500">Loading About section...</p>
      </div>
    );
  }

  const langSuffix = langTab === 'ar' ? 'Ar' : langTab === 'tr' ? 'Tr' : 'En';
  const isRtl = langTab === 'ar';
  const previewSrc = resolveAssetUrl(form.avatarUrl, DEFAULT_PORTRAIT);

  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-16">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Globe className="w-4 h-4 text-zinc-500" />
          <div className="flex items-center gap-1 bg-[#111114] p-1 rounded-lg border border-white/[0.08]">
            {(['en', 'ar', 'tr'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLangTab(code)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  langTab === code
                    ? 'bg-white text-[#09090b]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {code === 'en' ? 'English' : code === 'ar' ? 'العربية (RTL)' : 'Türkçe'}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save About Section'}</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Portrait Photo */}
        <div className="lg:col-span-4 bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Portrait Photo</h2>
            <p className="text-xs text-zinc-500 mt-1">
              Displayed beside your primary identity statement.
            </p>
          </div>

          <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#09090b] border border-white/[0.08]">
            <img
              src={previewSrc}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = DEFAULT_PORTRAIT;
              }}
              alt="Portrait preview"
              className="w-full h-full object-cover"
            />
          </div>

          <input
            type="file"
            ref={fileInputRef}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleUploadPortrait(file);
            }}
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-medium text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <UploadCloud className="w-3.5 h-3.5 text-sky-400" />
              )}
              <span>{uploading ? 'Uploading...' : 'Upload Portrait'}</span>
            </button>

            {form.avatarUrl && (
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, avatarUrl: '' }))}
                title="Reset to default portrait"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-mono text-zinc-500 mb-1">
              Image URL (optional override)
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.avatarUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, avatarUrl: e.target.value }))}
              placeholder="/ahmad-alamin.jpg or /uploads/..."
              className={`${inputClass} text-xs font-mono`}
            />
          </div>
        </div>

        {/* Right: Editorial Text Fields */}
        <div className="lg:col-span-8 bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-6">
          <div className="border-b border-white/[0.06] pb-4">
            <h2 className="text-base font-semibold text-white">
              About Editorial Copy ({langTab.toUpperCase()})
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Tip: Separate the bold intro name and muted continuation with an em-dash (<code className="text-zinc-300">—</code>) to preserve the split typography style.
            </p>
          </div>

          <div className="space-y-5" dir={isRtl ? 'rtl' : 'ltr'}>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Primary Identity Statement ({langTab.toUpperCase()})
              </label>
              <textarea
                rows={3}
                value={form[`aboutText${langSuffix}`]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [`aboutText${langSuffix}`]: e.target.value }))
                }
                placeholder="I'm Ahmad Alamin—a computer engineer building full-stack web apps and backend systems."
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Scroll-Reveal Editorial Paragraph ({langTab.toUpperCase()})
              </label>
              <textarea
                rows={4}
                value={form[`aboutParagraph2${langSuffix}`]}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    [`aboutParagraph2${langSuffix}`]: e.target.value,
                  }))
                }
                placeholder="Word-by-word scroll-highlighted paragraph below the portrait..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Journey Timeline Heading ({langTab.toUpperCase()})
              </label>
              <input
                type="text"
                value={form[`timelineHeading${langSuffix}`]}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    [`timelineHeading${langSuffix}`]: e.target.value,
                  }))
                }
                placeholder={langTab === 'ar' ? 'كيف وصلت إلى هنا' : 'How I got here'}
                className={inputClass}
              />
              <p className="text-[11px] text-zinc-500 mt-1.5" dir="ltr">
                Edit individual milestones in the Journey Timeline page from the sidebar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AdminAbout;
