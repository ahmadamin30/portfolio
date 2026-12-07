import prisma from '../../config/db';
import { SiteSettings, Prisma } from '@prisma/client';

export interface SectionCopywritingItem {
  badgeAr?: string;
  badgeEn?: string;
  badgeTr?: string;
  titleAr?: string;
  titleEn?: string;
  titleTr?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  subtitleTr?: string;
  [key: string]: string | undefined;
}

export type SectionCopywritingMap = Record<string, SectionCopywritingItem>;

export interface UpdateSettingsDto {
  primaryColor?: string;
  fontFamily?: string;
  headingFontFamily?: string;
  logoUrl?: string | null;
  faviconUrl?: string | null;
  resumeUrl?: string | null;
  avatarUrl?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  emailContact?: string | null;
  phoneNumber?: string | null;
  whatsappNumber?: string | null;

  fullNameAr?: string;
  fullNameEn?: string;
  fullNameTr?: string;

  jobTitleAr?: string;
  jobTitleEn?: string;
  jobTitleTr?: string;

  bioAr?: string;
  bioEn?: string;
  bioTr?: string;

  aboutTextAr?: string;
  aboutTextEn?: string;
  aboutTextTr?: string;

  aboutParagraph2Ar?: string | null;
  aboutParagraph2En?: string | null;
  aboutParagraph2Tr?: string | null;

  // Profile & Hero (Enterprise CMS)
  displayNameAr?: string;
  displayNameEn?: string;
  displayNameTr?: string;

  heroHeadlineAr?: string;
  heroHeadlineEn?: string;
  heroHeadlineTr?: string;

  availabilityStatusAr?: string;
  availabilityStatusEn?: string;
  availabilityStatusTr?: string;

  locationAr?: string;
  locationEn?: string;
  locationTr?: string;

  profilePhotoUrl?: string | null;
  contactEmail?: string | null;

  // Section Headings Copywriting
  sectionCopywriting?: Prisma.InputJsonValue;

  // SEO Hub
  siteName?: string;
  canonicalUrl?: string | null;
  defaultTitle?: string;
  metaDescription?: string | null;
  titleTemplate?: string;
  robotsDirectives?: string;
  keywords?: string;
}

export const DEFAULT_SITE_SETTINGS = {
  id: 1,
  primaryColor: '#3B82F6',
  fontFamily: 'Inter',
  headingFontFamily: 'Inter',
  logoUrl: null,
  faviconUrl: null,
  resumeUrl: null,
  avatarUrl: null,
  githubUrl: 'https://github.com/ahmadamin30',
  linkedinUrl: 'https://www.linkedin.com/in/ahmad-alamin-552343403/',
  twitterUrl: null,
  emailContact: 'ahmadalamin615@gmail.com',
  phoneNumber: '+90 534 584 5383',
  whatsappNumber: '905345845383',

  fullNameAr: '',
  fullNameEn: '',
  fullNameTr: '',
  jobTitleAr: '',
  jobTitleEn: '',
  jobTitleTr: '',
  bioAr: '',
  bioEn: '',
  bioTr: '',
  aboutTextAr: '',
  aboutTextEn: '',
  aboutTextTr: '',
  aboutParagraph2Ar: null,
  aboutParagraph2En: null,
  aboutParagraph2Tr: null,

  displayNameAr: '',
  displayNameEn: '',
  displayNameTr: '',
  heroHeadlineAr: '',
  heroHeadlineEn: '',
  heroHeadlineTr: '',
  availabilityStatusAr: '',
  availabilityStatusEn: '',
  availabilityStatusTr: '',
  locationAr: '',
  locationEn: '',
  locationTr: '',
  profilePhotoUrl: null,
  contactEmail: 'ahmadalamin615@gmail.com',

  sectionCopywriting: {
    projects: {
      titleAr: 'المشاريع',
      titleEn: 'Projects',
      titleTr: 'Projeler',
    },
    skills: {
      titleAr: 'المهارات والأدوات',
      titleEn: 'Skills & Tools',
      titleTr: 'Yetenekler ve Araçlar',
      subtitleAr: 'التقنيات الأساسية التي أعمل بها في تطوير الواجهات الأمامية والأنظمة الخلفية وسير العمل الهندسي اليومي.',
      subtitleEn: 'Core technologies I work with across frontend interfaces, backend services, and everyday engineering.',
      subtitleTr: 'Ön yüz arayüzleri, arka uç servisleri ve günlük mühendislik akışlarında aktif olarak kullandığım temel teknolojiler.',
    },
    services: {
      titleAr: 'ما أبنيه وأسلّمه',
      titleEn: 'What I Build & Deliver',
      titleTr: 'Neler İnşa Ediyorum',
      subtitleAr: 'هندسة عملية تركز على واجهات الويب وتطبيقات الجوال وواجهات البرمجة الخلفية والمنتجات متعددة اللغات، مبنية بوضوح للاستخدام الفعلي.',
      subtitleEn: 'Focused engineering across web interfaces, mobile apps, backend APIs, and multilingual products—built cleanly for real-world use.',
      subtitleTr: "Gerçek kullanım için temiz şekilde kurgulanan web arayüzleri, mobil uygulamalar, arka uç API'leri ve çok dilli ürünlere odaklanan mühendislik.",
    },
    faqs: {
      titleAr: 'الأسئلة الشائعة',
      titleEn: 'Frequently Asked Questions',
      titleTr: 'Sıkça Sorulan Sorular',
      subtitleAr: 'إجابات واضحة ومباشرة حول أسلوب عملي وبناء المشاريع وتسليمها من البداية حتى الإطلاق.',
      subtitleEn: 'Straightforward answers on how I work, build, and deliver projects from start to launch.',
      subtitleTr: 'Çalışma şeklim, geliştirme sürecim ve projeleri baştan yayına nasıl teslim ettiğim hakkında net yanıtlar.',
    },
    about: {
      titleAr: 'كيف وصلت إلى هنا',
      titleEn: 'How I got here',
      titleTr: 'Buraya nasıl geldim',
    },
    contact: {
      titleAr: 'لديك مشروع في بالك؟ لنبنيه معاً.',
      titleEn: "Have a project in mind? Let's build it.",
      titleTr: 'Aklınızda bir proje mi var? Birlikte inşa edelim.',
      subtitleAr: 'شاركني نبذة سريعة عما تخطط له، وسأتواصل معك مباشرة عبر البريد الإلكتروني أو واتساب.',
      subtitleEn: "Tell me a bit about what you're planning. I'll reply directly via email or WhatsApp.",
      subtitleTr: 'Planladığınız projeden kısaca bahsedin; e-posta veya WhatsApp üzerinden doğrudan dönüş yapayım.',
    },
  },

  siteName: 'Portfolio',
  canonicalUrl: null,
  defaultTitle: 'Portfolio',
  metaDescription: 'Personal portfolio and dynamic CMS powered by Node.js, TypeScript and React.',
  titleTemplate: '%s | Portfolio',
  robotsDirectives: 'index, follow',
  keywords: 'software engineer, developer portfolio, react, typescript, nodejs',
};

/**
 * Fetches the singleton settings record (upserts default row id: 1 if missing)
 */
export const getSettings = async (): Promise<SiteSettings> => {
  return await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: DEFAULT_SITE_SETTINGS,
  });
};

/**
 * Validates and updates the singleton settings row (id: 1)
 */
export const updateSettings = async (data: UpdateSettingsDto): Promise<SiteSettings> => {
  // Ensure the default row exists first
  await getSettings();

  const sanitized: Prisma.SiteSettingsUpdateInput = {};

  if (data.primaryColor !== undefined) sanitized.primaryColor = data.primaryColor;
  if (data.fontFamily !== undefined) sanitized.fontFamily = data.fontFamily;
  if (data.headingFontFamily !== undefined) sanitized.headingFontFamily = data.headingFontFamily;
  if (data.logoUrl !== undefined) sanitized.logoUrl = data.logoUrl;
  if (data.faviconUrl !== undefined) sanitized.faviconUrl = data.faviconUrl;
  if (data.resumeUrl !== undefined) sanitized.resumeUrl = data.resumeUrl;
  if (data.avatarUrl !== undefined) sanitized.avatarUrl = data.avatarUrl;
  if (data.githubUrl !== undefined) sanitized.githubUrl = data.githubUrl;
  if (data.linkedinUrl !== undefined) sanitized.linkedinUrl = data.linkedinUrl;
  if (data.twitterUrl !== undefined) sanitized.twitterUrl = data.twitterUrl;
  if (data.emailContact !== undefined) sanitized.emailContact = data.emailContact;
  if (data.phoneNumber !== undefined) sanitized.phoneNumber = data.phoneNumber;
  if (data.whatsappNumber !== undefined) sanitized.whatsappNumber = data.whatsappNumber;

  if (data.fullNameAr !== undefined) sanitized.fullNameAr = data.fullNameAr;
  if (data.fullNameEn !== undefined) sanitized.fullNameEn = data.fullNameEn;
  if (data.fullNameTr !== undefined) sanitized.fullNameTr = data.fullNameTr;

  if (data.jobTitleAr !== undefined) sanitized.jobTitleAr = data.jobTitleAr;
  if (data.jobTitleEn !== undefined) sanitized.jobTitleEn = data.jobTitleEn;
  if (data.jobTitleTr !== undefined) sanitized.jobTitleTr = data.jobTitleTr;

  if (data.bioAr !== undefined) sanitized.bioAr = data.bioAr;
  if (data.bioEn !== undefined) sanitized.bioEn = data.bioEn;
  if (data.bioTr !== undefined) sanitized.bioTr = data.bioTr;

  if (data.aboutTextAr !== undefined) sanitized.aboutTextAr = data.aboutTextAr;
  if (data.aboutTextEn !== undefined) sanitized.aboutTextEn = data.aboutTextEn;
  if (data.aboutTextTr !== undefined) sanitized.aboutTextTr = data.aboutTextTr;

  if (data.aboutParagraph2Ar !== undefined) sanitized.aboutParagraph2Ar = data.aboutParagraph2Ar;
  if (data.aboutParagraph2En !== undefined) sanitized.aboutParagraph2En = data.aboutParagraph2En;
  if (data.aboutParagraph2Tr !== undefined) sanitized.aboutParagraph2Tr = data.aboutParagraph2Tr;

  if (data.displayNameAr !== undefined) sanitized.displayNameAr = data.displayNameAr;
  if (data.displayNameEn !== undefined) sanitized.displayNameEn = data.displayNameEn;
  if (data.displayNameTr !== undefined) sanitized.displayNameTr = data.displayNameTr;

  if (data.heroHeadlineAr !== undefined) sanitized.heroHeadlineAr = data.heroHeadlineAr;
  if (data.heroHeadlineEn !== undefined) sanitized.heroHeadlineEn = data.heroHeadlineEn;
  if (data.heroHeadlineTr !== undefined) sanitized.heroHeadlineTr = data.heroHeadlineTr;

  if (data.availabilityStatusAr !== undefined) sanitized.availabilityStatusAr = data.availabilityStatusAr;
  if (data.availabilityStatusEn !== undefined) sanitized.availabilityStatusEn = data.availabilityStatusEn;
  if (data.availabilityStatusTr !== undefined) sanitized.availabilityStatusTr = data.availabilityStatusTr;

  if (data.locationAr !== undefined) sanitized.locationAr = data.locationAr;
  if (data.locationEn !== undefined) sanitized.locationEn = data.locationEn;
  if (data.locationTr !== undefined) sanitized.locationTr = data.locationTr;

  if (data.profilePhotoUrl !== undefined) sanitized.profilePhotoUrl = data.profilePhotoUrl;
  if (data.contactEmail !== undefined) sanitized.contactEmail = data.contactEmail;
  if (data.sectionCopywriting !== undefined) sanitized.sectionCopywriting = data.sectionCopywriting;

  if (data.siteName !== undefined) sanitized.siteName = data.siteName;
  if (data.canonicalUrl !== undefined) sanitized.canonicalUrl = data.canonicalUrl;
  if (data.defaultTitle !== undefined) sanitized.defaultTitle = data.defaultTitle;
  if (data.metaDescription !== undefined) sanitized.metaDescription = data.metaDescription;
  if (data.titleTemplate !== undefined) sanitized.titleTemplate = data.titleTemplate;
  if (data.robotsDirectives !== undefined) sanitized.robotsDirectives = data.robotsDirectives;
  if (data.keywords !== undefined) sanitized.keywords = data.keywords;

  return await prisma.siteSettings.update({
    where: { id: 1 },
    data: sanitized,
  });
};

/**
 * Updates individual section copywriting within the sectionCopywriting JSON field
 */
export const updateSectionCopywriting = async (
  section: string,
  copywritingData: SectionCopywritingItem
): Promise<SiteSettings> => {
  const currentSettings = await getSettings();
  const currentCopywriting =
    currentSettings.sectionCopywriting &&
    typeof currentSettings.sectionCopywriting === 'object' &&
    !Array.isArray(currentSettings.sectionCopywriting)
      ? (currentSettings.sectionCopywriting as Record<string, unknown>)
      : {};

  const existingSection =
    currentCopywriting[section] &&
    typeof currentCopywriting[section] === 'object' &&
    !Array.isArray(currentCopywriting[section])
      ? (currentCopywriting[section] as Record<string, unknown>)
      : {};

  const mergedSection = {
    ...existingSection,
    ...copywritingData,
  };

  const updatedCopywriting = {
    ...currentCopywriting,
    [section]: mergedSection,
  };

  return await prisma.siteSettings.update({
    where: { id: 1 },
    data: {
      sectionCopywriting: updatedCopywriting as Prisma.InputJsonValue,
    },
  });
};

export default {
  getSettings,
  updateSettings,
  updateSectionCopywriting,
};