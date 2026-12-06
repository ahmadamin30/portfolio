import React, { useState, useEffect } from 'react';
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MessageCircle,
  Globe,
  User,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import api from '../../services/api';
import { CONTACT_CONFIG } from '../../config/contact';

interface ContactCopywriting {
  titleEn: string;
  titleAr: string;
  titleTr: string;
  subtitleEn: string;
  subtitleAr: string;
  subtitleTr: string;
}

interface HeroContactState {
  displayNameEn: string;
  displayNameAr: string;
  displayNameTr: string;
  jobTitleEn: string;
  jobTitleAr: string;
  jobTitleTr: string;
  locationEn: string;
  locationAr: string;
  locationTr: string;
  bioEn: string;
  bioAr: string;
  bioTr: string;
  contactEmail: string;
  phoneNumber: string;
  whatsappNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  contactCopy: ContactCopywriting;
}

const DEFAULT_STATE: HeroContactState = {
  displayNameEn: 'Ahmad Alamin',
  displayNameAr: 'أحمد الأمين',
  displayNameTr: 'Ahmad Alamin',
  jobTitleEn: 'SOFTWARE ENGINEER | ADVAX',
  jobTitleAr: 'مهندس برمجيات | ADVAX',
  jobTitleTr: 'YAZILIM MÜHENDİSİ | ADVAX',
  locationEn: 'ISTANBUL, TR',
  locationAr: 'إسطنبول، تركيا',
  locationTr: 'İSTANBUL, TR',
  bioEn:
    'Building reliable full-stack web applications and backend systems with clean architecture and calm, intentional interfaces.',
  bioAr:
    'أبني تطبيقات ويب متكاملة وأنظمة خلفية موثوقة بمعمارية نظيفة وتجربة استخدام هادئة ومدروسة.',
  bioTr:
    'Temiz mimari, pratik mühendislik ve sakin arayüzlerle güvenilir full-stack web uygulamaları ve arka uç sistemleri geliştiriyorum.',
  contactEmail: CONTACT_CONFIG.email,
  phoneNumber: CONTACT_CONFIG.phoneDisplay,
  whatsappNumber: CONTACT_CONFIG.whatsappNumber,
  linkedinUrl: CONTACT_CONFIG.socials.linkedin,
  githubUrl: CONTACT_CONFIG.socials.github,
  contactCopy: {
    titleEn: "Have a project in mind? Let's build it.",
    titleAr: 'لديك مشروع في بالك؟ لنبنيه معاً.',
    titleTr: 'Aklınızda bir proje mi var? Birlikte inşa edelim.',
    subtitleEn:
      "Tell me a bit about what you're planning. I'll reply directly via email or WhatsApp.",
    subtitleAr:
      'شاركني نبذة سريعة عما تخطط له، وسأتواصل معك مباشرة عبر البريد الإلكتروني أو واتساب.',
    subtitleTr:
      'Planladığınız projeden kısaca bahsedin; e-posta veya WhatsApp üzerinden doğrudan dönüş yapayım.',
  },
};

export const AdminHeroSettings: React.FC = () => {
  const [form, setForm] = useState<HeroContactState>(DEFAULT_STATE);
  const [activeTab, setActiveTab] = useState<'hero' | 'contact'>('hero');
  const [langTab, setLangTab] = useState<'en' | 'ar' | 'tr'>('en');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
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

    const loadSettings = async (): Promise<void> => {
      try {
        setLoading(true);
        const res = await api.get('/settings');
        const data = res.data?.data;
        if (!mounted || !data) return;

        const contactCopyRaw =
          data.sectionCopywriting && typeof data.sectionCopywriting === 'object'
            ? data.sectionCopywriting.contact
            : undefined;

        setForm({
          displayNameEn: data.displayNameEn || DEFAULT_STATE.displayNameEn,
          displayNameAr: data.displayNameAr || DEFAULT_STATE.displayNameAr,
          displayNameTr: data.displayNameTr || DEFAULT_STATE.displayNameTr,
          jobTitleEn: data.jobTitleEn || DEFAULT_STATE.jobTitleEn,
          jobTitleAr: data.jobTitleAr || DEFAULT_STATE.jobTitleAr,
          jobTitleTr: data.jobTitleTr || DEFAULT_STATE.jobTitleTr,
          locationEn: data.locationEn || DEFAULT_STATE.locationEn,
          locationAr: data.locationAr || DEFAULT_STATE.locationAr,
          locationTr: data.locationTr || DEFAULT_STATE.locationTr,
          bioEn: data.bioEn || DEFAULT_STATE.bioEn,
          bioAr: data.bioAr || DEFAULT_STATE.bioAr,
          bioTr: data.bioTr || DEFAULT_STATE.bioTr,
          contactEmail: data.contactEmail || data.emailContact || CONTACT_CONFIG.email,
          phoneNumber: data.phoneNumber || CONTACT_CONFIG.phoneDisplay,
          whatsappNumber: data.whatsappNumber || CONTACT_CONFIG.whatsappNumber,
          linkedinUrl: data.linkedinUrl || CONTACT_CONFIG.socials.linkedin,
          githubUrl: data.githubUrl || CONTACT_CONFIG.socials.github,
          contactCopy: {
            titleEn: contactCopyRaw?.titleEn || DEFAULT_STATE.contactCopy.titleEn,
            titleAr: contactCopyRaw?.titleAr || DEFAULT_STATE.contactCopy.titleAr,
            titleTr: contactCopyRaw?.titleTr || DEFAULT_STATE.contactCopy.titleTr,
            subtitleEn: contactCopyRaw?.subtitleEn || DEFAULT_STATE.contactCopy.subtitleEn,
            subtitleAr: contactCopyRaw?.subtitleAr || DEFAULT_STATE.contactCopy.subtitleAr,
            subtitleTr: contactCopyRaw?.subtitleTr || DEFAULT_STATE.contactCopy.subtitleTr,
          },
        });
      } catch (err: unknown) {
        if (mounted) {
          notify('error', err instanceof Error ? err.message : 'Failed to load settings');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void loadSettings();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    const cleanedEmail = form.contactEmail.trim();
    if (cleanedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      notify('error', 'Please enter a valid contact email address.');
      return;
    }

    const cleanedWhatsapp = form.whatsappNumber.replace(/\D/g, '');
    if (form.whatsappNumber.trim() && cleanedWhatsapp.length < 7) {
      notify('error', 'WhatsApp number should be in international digits (e.g. 905345845383).');
      return;
    }

    try {
      setSaving(true);
      await Promise.all([
        api.put('/settings', {
          displayNameEn: form.displayNameEn.trim(),
          displayNameAr: form.displayNameAr.trim(),
          displayNameTr: form.displayNameTr.trim(),
          jobTitleEn: form.jobTitleEn.trim(),
          jobTitleAr: form.jobTitleAr.trim(),
          jobTitleTr: form.jobTitleTr.trim(),
          locationEn: form.locationEn.trim(),
          locationAr: form.locationAr.trim(),
          locationTr: form.locationTr.trim(),
          bioEn: form.bioEn.trim(),
          bioAr: form.bioAr.trim(),
          bioTr: form.bioTr.trim(),
          contactEmail: cleanedEmail || null,
          emailContact: cleanedEmail || null,
          phoneNumber: form.phoneNumber.trim() || null,
          whatsappNumber: cleanedWhatsapp || null,
          linkedinUrl: form.linkedinUrl.trim() || null,
          githubUrl: form.githubUrl.trim() || null,
        }),
        api.patch('/settings/copywriting', {
          section: 'contact',
          data: {
            titleEn: form.contactCopy.titleEn.trim(),
            titleAr: form.contactCopy.titleAr.trim(),
            titleTr: form.contactCopy.titleTr.trim(),
            subtitleEn: form.contactCopy.subtitleEn.trim(),
            subtitleAr: form.contactCopy.subtitleAr.trim(),
            subtitleTr: form.contactCopy.subtitleTr.trim(),
          },
        }),
      ]);

      notify('success', 'Hero and Contact settings saved to database.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <Loader2 className="w-7 h-7 text-zinc-400 animate-spin" />
        <p className="text-xs font-mono text-zinc-500">Loading settings...</p>
      </div>
    );
  }

  const inputClass =
    'w-full bg-[#09090b] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-sky-400/60 transition-colors';

  const langSuffix = langTab === 'ar' ? 'Ar' : langTab === 'tr' ? 'Tr' : 'En';
  const isRtl = langTab === 'ar';

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-16">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="inline-flex items-center p-1 rounded-xl bg-[#111114] border border-white/[0.08] self-start">
          <button
            type="button"
            onClick={() => setActiveTab('hero')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'hero'
                ? 'bg-white/[0.1] text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Hero Identity</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'contact'
                ? 'bg-white/[0.1] text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact & Socials</span>
          </button>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save Changes'}</span>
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

      {/* Language Switcher for Multilingual Text */}
      <div className="flex items-center justify-between gap-4 bg-[#111114] border border-white/[0.08] rounded-xl px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Globe className="w-4 h-4 text-zinc-500" />
          <span>Editing language fields:</span>
        </div>
        <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.06]">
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

      {activeTab === 'hero' && (
        <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-6">
          <div className="border-b border-white/[0.06] pb-4">
            <h2 className="text-base font-semibold text-white">Hero Section Content</h2>
            <p className="text-xs text-zinc-500 mt-1">
              Controls the identity line directly beneath the ADVAX liquid wordmark, bottom supporting statement, and location label.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" dir={isRtl ? 'rtl' : 'ltr'}>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Display Name ({langTab.toUpperCase()})
              </label>
              <input
                type="text"
                value={form[`displayName${langSuffix}`]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [`displayName${langSuffix}`]: e.target.value }))
                }
                placeholder={langTab === 'ar' ? 'أحمد الأمين' : 'Ahmad Alamin'}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Role & Brand Line ({langTab.toUpperCase()})
              </label>
              <input
                type="text"
                value={form[`jobTitle${langSuffix}`]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [`jobTitle${langSuffix}`]: e.target.value }))
                }
                placeholder="SOFTWARE ENGINEER | ADVAX"
                className={inputClass}
              />
            </div>
          </div>

          <div dir={isRtl ? 'rtl' : 'ltr'}>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Location Label ({langTab.toUpperCase()})
            </label>
            <input
              type="text"
              value={form[`location${langSuffix}`]}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, [`location${langSuffix}`]: e.target.value }))
              }
              placeholder={langTab === 'ar' ? 'إسطنبول، تركيا' : 'ISTANBUL, TR'}
              className={inputClass}
            />
          </div>

          <div dir={isRtl ? 'rtl' : 'ltr'}>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Hero Supporting Statement ({langTab.toUpperCase()})
            </label>
            <textarea
              rows={3}
              value={form[`bio${langSuffix}`]}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, [`bio${langSuffix}`]: e.target.value }))
              }
              placeholder="Concise statement displayed in the bottom-left bar of the Hero section..."
              className={inputClass}
            />
          </div>
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="space-y-6">
          {/* Direct Channels Card */}
          <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
            <div className="border-b border-white/[0.06] pb-4">
              <h2 className="text-base font-semibold text-white">Direct Contact & Social Profiles</h2>
              <p className="text-xs text-zinc-500 mt-1">
                Used across the Contact section, WhatsApp button, mailto fallback, and site footer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Contact Email</span>
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={form.contactEmail}
                  onChange={(e) => setForm((prev) => ({ ...prev, contactEmail: e.target.value }))}
                  placeholder="ahmadalamin615@gmail.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                  <Phone className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Phone Display</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.phoneNumber}
                  onChange={(e) => setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                  placeholder="+90 534 584 5383"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Number (wa.me digits)</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.whatsappNumber}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                  }
                  placeholder="905345845383"
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                  <FaLinkedin className="w-3.5 h-3.5 text-[#3897F0]" />
                  <span>LinkedIn Profile URL</span>
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={form.linkedinUrl}
                  onChange={(e) => setForm((prev) => ({ ...prev, linkedinUrl: e.target.value }))}
                  placeholder="https://www.linkedin.com/in/..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
                  <SiGithub className="w-3.5 h-3.5 text-zinc-300" />
                  <span>GitHub Profile URL</span>
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={form.githubUrl}
                  onChange={(e) => setForm((prev) => ({ ...prev, githubUrl: e.target.value }))}
                  placeholder="https://github.com/..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Contact Section Copywriting Card */}
          <div className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-5">
            <div className="border-b border-white/[0.06] pb-4">
              <h2 className="text-base font-semibold text-white">
                Contact Section Copy ({langTab.toUpperCase()})
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Heading and intro text shown on the left side of the Contact container.
              </p>
            </div>

            <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Contact Heading ({langTab.toUpperCase()})
                </label>
                <input
                  type="text"
                  value={form.contactCopy[`title${langSuffix}`]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      contactCopy: {
                        ...prev.contactCopy,
                        [`title${langSuffix}`]: e.target.value,
                      },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Contact Subtitle ({langTab.toUpperCase()})
                </label>
                <textarea
                  rows={2}
                  value={form.contactCopy[`subtitle${langSuffix}`]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      contactCopy: {
                        ...prev.contactCopy,
                        [`subtitle${langSuffix}`]: e.target.value,
                      },
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};

export default AdminHeroSettings;
