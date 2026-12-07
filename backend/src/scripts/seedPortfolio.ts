import dotenv from 'dotenv';
import prisma from '../config/db';
import { DEFAULT_SITE_SETTINGS } from '../modules/settings/settings.service';

dotenv.config();

const LEGACY_PLACEHOLDER_PATTERN =
  /global tech systems|senior full-stack engineer|b\.s\. in computer engineering|sep 2018|jun 2022|jan 2023|fault-tolerant solutions|high-impact digital experiences|crafting high-impact|scalable enterprise platforms/i;

const isLegacyPlaceholder = (value: string | null | undefined): boolean => {
  if (!value || !value.trim()) return true;
  return LEGACY_PLACEHOLDER_PATTERN.test(value);
};

const AUTHENTIC_SETTINGS_CONTENT = {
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
};

const AUTHENTIC_EXPERIENCES = [
  {
    type: 'EDUCATION',
    startDate: '2023',
    endDate: null,
    degreeOrRoleEn: 'Computer Engineering Studies',
    degreeOrRoleAr: 'دراسة هندسة الحاسوب',
    degreeOrRoleTr: 'Bilgisayar Mühendisliği Eğitimi',
    institutionOrCompanyEn: 'Biruni University',
    institutionOrCompanyAr: 'جامعة بيروني',
    institutionOrCompanyTr: 'Biruni Üniversitesi',
    locationEn: 'Istanbul, Turkey',
    locationAr: 'إسطنبول، تركيا',
    locationTr: 'İstanbul, Türkiye',
    descriptionEn:
      'Started my computer engineering degree in Istanbul in 2023, building strong foundations in programming, algorithms, data structures, relational databases, and software engineering teamwork.',
    descriptionAr:
      'بدأت دراسة هندسة الحاسوب في إسطنبول عام 2023، وبنيت أساساً متيناً في البرمجة والخوارزميات وهياكل البيانات وقواعد البيانات العلائقية والعمل البرمجي الجماعي.',
    descriptionTr:
      '2023 yılında İstanbul’da bilgisayar mühendisliği lisans eğitimime başladım; programlama, algoritmalar, veri yapıları, ilişkisel veritabanları ve ekip içi yazılım mühendisliği temellerimi geliştirdim.',
    orderIndex: 0,
  },
  {
    type: 'WORK',
    startDate: '2024',
    endDate: null,
    degreeOrRoleEn: 'Frontend Developer (Freelance)',
    degreeOrRoleAr: 'مطور واجهات أمامية (عمل حر)',
    degreeOrRoleTr: 'Frontend Geliştirici (Freelance)',
    institutionOrCompanyEn: 'Independent',
    institutionOrCompanyAr: 'عمل مستقل',
    institutionOrCompanyTr: 'Bağımsız',
    locationEn: 'Remote',
    locationAr: 'عن بُعد',
    locationTr: 'Uzaktan',
    descriptionEn:
      'Built responsive, well-structured web interfaces from scratch using React, TypeScript, and Tailwind CSS—focusing on clean component structure, usability, and multilingual layouts.',
    descriptionAr:
      'طوّرت واجهات ويب متجاوبة ومنظمة من الصفر باستخدام React و TypeScript و Tailwind CSS، مع تركيز على بنية المكونات وسهولة الاستخدام وتعدد اللغات.',
    descriptionTr:
      'React, TypeScript ve Tailwind CSS ile duyarlı ve düzenli web arayüzleri geliştirdim; temiz bileşen mimarisine, kullanılabilirliğe ve çok dilli tasarıma odaklandım.',
    orderIndex: 1,
  },
  {
    type: 'MILESTONE',
    startDate: '2025',
    endDate: null,
    degreeOrRoleEn: 'Co-Founder & Frontend Developer',
    degreeOrRoleAr: 'شريك مؤسس ومطور واجهة أمامية',
    degreeOrRoleTr: 'Kurucu Ortak & Frontend Geliştirici',
    institutionOrCompanyEn: 'VecMenu',
    institutionOrCompanyAr: 'VecMenu',
    institutionOrCompanyTr: 'VecMenu',
    locationEn: 'Istanbul, Turkey',
    locationAr: 'إسطنبول، تركيا',
    locationTr: 'İstanbul, Türkiye',
    descriptionEn:
      'Co-built VecMenu, a live QR digital menu platform for restaurants. Led the multi-language frontend interface and fast mobile browsing flows from early prototypes to live restaurant usage.',
    descriptionAr:
      'شاركت في بناء منصة VecMenu لقوائم الطعام الرقمية عبر رمز QR للمطاعم، وتوليت تطوير الواجهة متعددة اللغات وتجربة التصفح السريع عبر الجوال من النسخ الأولى حتى التشغيل الفعلي.',
    descriptionTr:
      "Restoranlar için geliştirilen canlı QR dijital menü platformu VecMenu'nun kurucu ekibinde yer aldım; çok dilli ön yüz deneyimini ve hızlı mobil gezinme akışlarını ilk sürümlerden canlı kullanıma taşıdım.",
    orderIndex: 2,
  },
  {
    type: 'WORK',
    startDate: '2025',
    endDate: null,
    degreeOrRoleEn: 'Full-Stack Web & Custom CMS Engineering',
    degreeOrRoleAr: 'تطوير تطبيقات Full-Stack ولوحات CMS مخصصة',
    degreeOrRoleTr: 'Full-Stack Web & Özel CMS Geliştirme',
    institutionOrCompanyEn: 'ADVAX',
    institutionOrCompanyAr: 'ADVAX',
    institutionOrCompanyTr: 'ADVAX',
    locationEn: 'Independent Projects',
    locationAr: 'مشاريع مستقلة',
    locationTr: 'Bağımsız Projeler',
    descriptionEn:
      'Built full-stack web apps, custom admin dashboards, REST APIs, and Prisma/SQL databases—focusing on practical architecture, reliable CRUD workflows, and trilingual EN / AR (RTL) / TR experiences.',
    descriptionAr:
      'طوّرت تطبيقات ويب متكاملة ولوحات إدارة مخصصة وواجهات REST API وقواعد بيانات عبر Node.js و Express و Prisma و SQL، مع دعم ثلاثي اللغات (EN و AR مع RTL و TR).',
    descriptionTr:
      "Node.js, Express, Prisma ve SQL ile full-stack web uygulamaları, özel yönetim panelleri, REST API'leri ve üç dilli (EN, Arapça RTL, TR) arayüzler geliştirdim.",
    orderIndex: 3,
  },
  {
    type: 'WORK',
    startDate: '2026',
    endDate: null,
    degreeOrRoleEn: 'Full-Stack Software Engineering Intern',
    degreeOrRoleAr: 'متدرب هندسة برمجيات Full-Stack',
    degreeOrRoleTr: 'Full-Stack Yazılım Mühendisliği Stajyeri',
    institutionOrCompanyEn: 'Scramblebit Pazarlama Programlama Ltd. Şti.',
    institutionOrCompanyAr: 'Scramblebit Pazarlama Programlama Ltd. Şti.',
    institutionOrCompanyTr: 'Scramblebit Pazarlama Programlama Ltd. Şti.',
    locationEn: 'Istanbul, Turkey (On-site)',
    locationAr: 'إسطنبول، تركيا (حضوري)',
    locationTr: 'İstanbul, Türkiye (Ofisten)',
    descriptionEn:
      'Joined the engineering team on-site in Istanbul to help build and maintain web features and backend APIs, working on bug fixes, query and code improvements, and shipping steady updates with the team.',
    descriptionAr:
      'انضممت إلى الفريق الهندسي حضورياً في إسطنبول للمساهمة في بناء وصيانة ميزات الويب وواجهات البرمجة الخلفية، وإصلاح الأعطال وتحسين الاستعلامات والكود وإطلاق تحديثات مستقرة مع الفريق.',
    descriptionTr:
      "Web özelliklerini ve backend API'lerini geliştirip sürdürmek üzere İstanbul'da ofiste mühendislik ekibine katıldım; hata düzeltmeleri, sorgu ve kod iyileştirmeleri yaparak ekiple düzenli güncellemeler yayınladım.",
    orderIndex: 4,
  },
];

async function seedPortfolio(): Promise<void> {
  console.log('Synchronizing ADVAX portfolio seed data...');

  // 1. Site Settings (upsert id: 1 and clean any empty/legacy placeholder fields)
  const existingSettings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (!existingSettings) {
    await prisma.siteSettings.create({
      data: {
        ...DEFAULT_SITE_SETTINGS,
        ...AUTHENTIC_SETTINGS_CONTENT,
      },
    });
    console.log('Seeded SiteSettings (id: 1).');
  } else {
    const existingCopy =
      existingSettings.sectionCopywriting &&
      typeof existingSettings.sectionCopywriting === 'object' &&
      !Array.isArray(existingSettings.sectionCopywriting)
        ? (existingSettings.sectionCopywriting as Record<string, Record<string, string | undefined>>)
        : {};

    const existingAboutCopy = existingCopy.about ?? {};
    const nextAboutCopy = isLegacyPlaceholder(existingAboutCopy.titleEn)
      ? DEFAULT_SITE_SETTINGS.sectionCopywriting.about
      : existingAboutCopy;

    await prisma.siteSettings.update({
      where: { id: 1 },
      data: {
        displayNameEn: isLegacyPlaceholder(existingSettings.displayNameEn)
          ? AUTHENTIC_SETTINGS_CONTENT.displayNameEn
          : existingSettings.displayNameEn,
        displayNameAr: isLegacyPlaceholder(existingSettings.displayNameAr)
          ? AUTHENTIC_SETTINGS_CONTENT.displayNameAr
          : existingSettings.displayNameAr,
        displayNameTr: isLegacyPlaceholder(existingSettings.displayNameTr)
          ? AUTHENTIC_SETTINGS_CONTENT.displayNameTr
          : existingSettings.displayNameTr,
        jobTitleEn: isLegacyPlaceholder(existingSettings.jobTitleEn)
          ? AUTHENTIC_SETTINGS_CONTENT.jobTitleEn
          : existingSettings.jobTitleEn,
        jobTitleAr: isLegacyPlaceholder(existingSettings.jobTitleAr)
          ? AUTHENTIC_SETTINGS_CONTENT.jobTitleAr
          : existingSettings.jobTitleAr,
        jobTitleTr: isLegacyPlaceholder(existingSettings.jobTitleTr)
          ? AUTHENTIC_SETTINGS_CONTENT.jobTitleTr
          : existingSettings.jobTitleTr,
        locationEn: isLegacyPlaceholder(existingSettings.locationEn)
          ? AUTHENTIC_SETTINGS_CONTENT.locationEn
          : existingSettings.locationEn,
        locationAr: isLegacyPlaceholder(existingSettings.locationAr)
          ? AUTHENTIC_SETTINGS_CONTENT.locationAr
          : existingSettings.locationAr,
        locationTr: isLegacyPlaceholder(existingSettings.locationTr)
          ? AUTHENTIC_SETTINGS_CONTENT.locationTr
          : existingSettings.locationTr,
        bioEn: isLegacyPlaceholder(existingSettings.bioEn)
          ? AUTHENTIC_SETTINGS_CONTENT.bioEn
          : existingSettings.bioEn,
        bioAr: isLegacyPlaceholder(existingSettings.bioAr)
          ? AUTHENTIC_SETTINGS_CONTENT.bioAr
          : existingSettings.bioAr,
        bioTr: isLegacyPlaceholder(existingSettings.bioTr)
          ? AUTHENTIC_SETTINGS_CONTENT.bioTr
          : existingSettings.bioTr,
        aboutTextEn: isLegacyPlaceholder(existingSettings.aboutTextEn)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutTextEn
          : existingSettings.aboutTextEn,
        aboutTextAr: isLegacyPlaceholder(existingSettings.aboutTextAr)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutTextAr
          : existingSettings.aboutTextAr,
        aboutTextTr: isLegacyPlaceholder(existingSettings.aboutTextTr)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutTextTr
          : existingSettings.aboutTextTr,
        aboutParagraph2En: isLegacyPlaceholder(existingSettings.aboutParagraph2En)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutParagraph2En
          : existingSettings.aboutParagraph2En,
        aboutParagraph2Ar: isLegacyPlaceholder(existingSettings.aboutParagraph2Ar)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutParagraph2Ar
          : existingSettings.aboutParagraph2Ar,
        aboutParagraph2Tr: isLegacyPlaceholder(existingSettings.aboutParagraph2Tr)
          ? AUTHENTIC_SETTINGS_CONTENT.aboutParagraph2Tr
          : existingSettings.aboutParagraph2Tr,
        contactEmail: existingSettings.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
        emailContact: existingSettings.emailContact || DEFAULT_SITE_SETTINGS.emailContact,
        phoneNumber: existingSettings.phoneNumber || DEFAULT_SITE_SETTINGS.phoneNumber,
        whatsappNumber: existingSettings.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber,
        githubUrl: existingSettings.githubUrl || DEFAULT_SITE_SETTINGS.githubUrl,
        linkedinUrl: existingSettings.linkedinUrl || DEFAULT_SITE_SETTINGS.linkedinUrl,
        sectionCopywriting: {
          ...existingCopy,
          about: nextAboutCopy,
        },
      },
    });
    console.log('Synchronized SiteSettings (cleaned any empty or legacy placeholder About/Hero fields).');
  }

  // 2. Projects (only seed if empty)
  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          titleEn: 'VecMenu',
          titleAr: 'VecMenu',
          titleTr: 'VecMenu',
          descriptionEn:
            'Live QR-based digital menu platform for restaurants with multi-language support and fast mobile browsing.',
          descriptionAr:
            'منصة قوائم طعام رقمية مباشرة عبر رمز QR للمطاعم مع دعم تعدد اللغات وتصفح سريع عبر الهاتف.',
          descriptionTr:
            'Restoranlar için çok dilli destek ve hızlı mobil gezinme sunan canlı QR tabanlı dijital menü platformu.',
          imageUrl:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
          liveUrl: 'https://vecmenu.com',
          githubUrl: null,
          tags: ['React', 'TypeScript', 'Tailwind CSS', 'role:Co-Founder & Frontend Lead', 'year:2025', 'status:published'],
          isFeatured: true,
          orderIndex: 0,
        },
        {
          titleEn: 'ADVAX Portfolio & CMS',
          titleAr: 'بورتفوليو ADVAX ونظام إدارة المحتوى',
          titleTr: 'ADVAX Portfolyo ve CMS',
          descriptionEn:
            'Personal portfolio and custom content management system with a dedicated REST API, trilingual support (EN, AR with RTL, TR), and smooth interactive visuals.',
          descriptionAr:
            'معرض أعمالي الشخصي ونظام إدارة محتوى مخصص بواجهة REST API مستقلة، ودعم ثلاثي اللغات (EN وAR مع RTL وTR)، وتجربة بصرية تفاعلية سلسة.',
          descriptionTr:
            'Özel bir REST API, üç dilli destek (EN, RTL destekli AR, TR) ve akıcı etkileşimli görsellerle geliştirilmiş kişisel portfolyo ve özel içerik yönetim sistemi.',
          imageUrl:
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
          liveUrl: null,
          githubUrl: 'https://github.com/ahmadamin30',
          tags: ['React', 'Node.js', 'Prisma', 'MySQL', 'role:Full-Stack Engineer', 'year:2026', 'status:published'],
          isFeatured: true,
          orderIndex: 1,
        },
        {
          titleEn: 'Car Rental Web App',
          titleAr: 'تطبيق ويب لتأجير السيارات',
          titleTr: 'Araç Kiralama Web Uygulaması',
          descriptionEn:
            'A simple, clean car rental web application for browsing available vehicles, viewing details, and booking.',
          descriptionAr:
            'تطبيق ويب بسيط ونظيف لتأجير السيارات يتيح تصفح المركبات المتاحة، وعرض التفاصيل، وإتمام الحجز.',
          descriptionTr:
            'Müsait araçları inceleme, detayları görüntüleme ve rezervasyon yapma için sade ve temiz bir araç kiralama web uygulaması.',
          imageUrl:
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
          liveUrl: null,
          githubUrl: 'https://github.com/ahmadamin30',
          tags: ['React', 'TypeScript', 'REST API', 'role:Full-Stack Developer', 'year:2025', 'status:published'],
          isFeatured: false,
          orderIndex: 2,
        },
      ],
    });
    console.log('Seeded 3 default Projects.');
  } else {
    console.log(`Projects table already has ${projectCount} records — skipping.`);
  }

  // 3. Experience / Journey Timeline (seed if empty OR replace legacy fake placeholder records)
  const existingExperiences = await prisma.experience.findMany();
  const hasLegacyFakeExperiences = existingExperiences.some(
    (exp) =>
      LEGACY_PLACEHOLDER_PATTERN.test(exp.institutionOrCompanyEn) ||
      LEGACY_PLACEHOLDER_PATTERN.test(exp.degreeOrRoleEn) ||
      LEGACY_PLACEHOLDER_PATTERN.test(exp.startDate) ||
      LEGACY_PLACEHOLDER_PATTERN.test(exp.descriptionEn)
  );

  if (existingExperiences.length === 0 || hasLegacyFakeExperiences) {
    if (hasLegacyFakeExperiences) {
      await prisma.experience.deleteMany({});
      console.log('Removed legacy placeholder Experience records.');
    }
    await prisma.experience.createMany({
      data: AUTHENTIC_EXPERIENCES,
    });
    console.log('Seeded 5 authentic Journey Timeline milestones.');
  } else {
    console.log(
      `Experiences table already has ${existingExperiences.length} authentic records — skipping.`
    );
  }

  // 4. Skills (only seed if empty)
  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    await prisma.skill.createMany({
      data: [
        {
          name: 'React',
          category: 'Frontend & UI',
          iconKey: 'react',
          noteEn: 'Building modular, interactive web interfaces with reusable components, predictable state flows, and clean client-side routing.',
          noteAr: 'بناء واجهات ويب تفاعلية ومنظمة عبر مكونات قابلة لإعادة الاستخدام، وإدارة حالة واضحة، وتنقل سلس بين الصفحات.',
          noteTr: 'Yeniden kullanılabilir bileşenler, öngörülebilir durum yönetimi ve temiz istemci yönlendirmesiyle etkileşimli web arayüzleri geliştirme.',
          focusEn: 'Component Architecture · Hooks & State · Responsive UI',
          focusAr: 'هيكلة المكونات · إدارة الحالة · واجهات متجاوبة',
          focusTr: 'Bileşen Mimarisi · Hooks & State · Duyarlı Arayüz',
          displayOrder: 0,
        },
        {
          name: 'TypeScript',
          category: 'Frontend & UI',
          iconKey: 'typescript',
          noteEn: 'Used across both frontend and backend codebases to define clear data contracts, catch edge cases early, and make refactoring safe.',
          noteAr: 'أستخدمها في الواجهة الأمامية والخلفية لتحديد عقود بيانات واضحة، واكتشاف الأخطاء مبكراً، وتسهيل تعديل الكود بأمان.',
          noteTr: 'Net veri sözleşmeleri tanımlamak, hataları erken yakalamak ve güvenli kod düzenlemeleri yapmak için hem ön yüzde hem arka uçta kullanıyorum.',
          focusEn: 'Strict Typing · Shared Contracts · Maintainable Code',
          focusAr: 'تنميط صارم · عقود بيانات مشتركة · كود قابل للصيانة',
          focusTr: 'Katı Tip Güvenliği · Ortak Sözleşmeler · Sürdürülebilir Kod',
          displayOrder: 1,
        },
        {
          name: 'Tailwind CSS',
          category: 'Frontend & UI',
          iconKey: 'tailwind',
          noteEn: 'Structuring responsive layouts, consistent spacing systems, dark/light themes, and clean RTL/LTR styling directly in components.',
          noteAr: 'تصميم تخطيطات متجاوبة، ونظام مسافات متناسق، ودعم الوضعين الداكن والفاتح واتجاهي RTL و LTR بمرونة عالية.',
          noteTr: 'Duyarlı yerleşimler, tutarlı boşluk sistemleri, açık/koyu tema ve RTL/LTR desteğini doğrudan bileşenler içinde kurgulama.',
          focusEn: 'Design Systems · RTL/LTR Layouts · Responsive Styling',
          focusAr: 'أنظمة تصميم · دعم RTL/LTR · تنسيق متجاوب',
          focusTr: 'Tasarım Sistemleri · RTL/LTR Düzeni · Duyarlı Stil',
          displayOrder: 2,
        },
        {
          name: 'Next.js',
          category: 'Frontend & UI',
          iconKey: 'nextjs',
          noteEn: 'Building structured React web applications with file-based routing, server-rendered views, and clean production bundling.',
          noteAr: 'تطوير تطبيقات React منظمة مع توجيه مبني على الملفات، وتصيير من جانب الخادم، وبناء إنتاجي نظيف وسريع.',
          noteTr: 'Dosya tabanlı yönlendirme, sunucu taraflı işleme ve temiz üretim paketlemesiyle düzenli React web uygulamaları geliştirme.',
          focusEn: 'App Routing · SSR & Metadata · Production Builds',
          focusAr: 'توجيه الصفحات · التصيير الخادمي · بناء إنتاجي',
          focusTr: 'Sayfa Yönlendirme · SSR & Metadata · Üretim Derlemeleri',
          displayOrder: 3,
        },
        {
          name: 'Node.js',
          category: 'Backend & Data',
          iconKey: 'nodejs',
          noteEn: 'Running backend web servers, REST APIs, authentication flows, and server-side business logic in TypeScript and JavaScript.',
          noteAr: 'تشغيل خوادم الويب الخلفية وواجهات REST API ومنطق المصادقة وعمليات النظام الأساسية باستخدام TypeScript و JavaScript.',
          noteTr: "TypeScript ve JavaScript ile arka uç sunucuları, REST API'leri, kimlik doğrulama akışları ve sunucu taraflı iş mantığı geliştirme.",
          focusEn: 'REST Services · Async Workflows · Server Logic',
          focusAr: 'خدمات REST · عمليات غير متزامنة · منطق الخادم',
          focusTr: 'REST Servisleri · Asenkron Akışlar · Sunucu Mantığı',
          displayOrder: 4,
        },
        {
          name: 'Express',
          category: 'Backend & Data',
          iconKey: 'express',
          noteEn: 'Structuring RESTful API endpoints, middleware pipelines, request validation, and role-based access control for web applications.',
          noteAr: 'تنظيم نقاط نهاية REST API وسلاسل الـ Middleware والتحقق من صحة الطلبات وإدارة صلاحيات المستخدمين في تطبيقات الويب.',
          noteTr: 'Web uygulamaları için RESTful API uç noktaları, ara yazılım (middleware) akışları, istek doğrulama ve rol tabanlı erişim kontrolü kurma.',
          focusEn: 'API Routing · Middleware · Auth & Validation',
          focusAr: 'توجيه الواجهات · Middleware · المصادقة والتحقق',
          focusTr: 'API Yönlendirme · Middleware · Yetkilendirme & Doğrulama',
          displayOrder: 5,
        },
        {
          name: 'Prisma',
          category: 'Backend & Data',
          iconKey: 'prisma',
          noteEn: 'Defining readable relational schemas, managing database migrations cleanly, and writing type-safe queries in backend services.',
          noteAr: 'تعريف مخططات قواعد بيانات علائقية واضحة، وإدارة عمليات الترحيل (Migrations) بنظام، وكتابة استعلامات آمنة النوع.',
          noteTr: 'Okunabilir ilişkisel şemalar tanımlama, veritabanı geçişlerini düzenli yönetme ve arka uç servislerinde tip güvenli sorgular yazma.',
          focusEn: 'Schema Modeling · Migrations · Type-Safe Queries',
          focusAr: 'نمذجة المخططات · ترحيل البيانات · استعلامات آمنة',
          focusTr: 'Şema Modelleme · Geçiş Yönetimi · Tip Güvenli Sorgular',
          displayOrder: 6,
        },
        {
          name: 'SQL / Databases',
          category: 'Backend & Data',
          iconKey: 'sql',
          noteEn: 'Modeling normalized tables, relationships, indexes, and practical queries across MySQL and PostgreSQL for everyday application data.',
          noteAr: 'نمذجة الجداول العلائقية والعلاقات والفهارس وكتابة استعلامات عملية في MySQL و PostgreSQL لبيانات التطبيقات اليومية.',
          noteTr: 'Günlük uygulama verileri için MySQL ve PostgreSQL üzerinde normalize tablolar, ilişkiler, indeksler ve pratik sorgular modelleme.',
          focusEn: 'MySQL & PostgreSQL · Relational Design · Indexing',
          focusAr: 'MySQL و PostgreSQL · تصميم علائقي · الفهرسة',
          focusTr: 'MySQL & PostgreSQL · İlişkisel Tasarım · İndeksleme',
          displayOrder: 7,
        },
        {
          name: 'Java',
          category: 'Engineering & Tools',
          iconKey: 'java',
          noteEn: 'Object-oriented programming, data structures, and core software engineering coursework—reinforcing strong typing and clean design habits.',
          noteAr: 'البرمجة كائنية التوجه وهياكل البيانات ومشاريع هندسة الحاسوب الجامعية، مما يعزز الانضباط في التصميم البرمجي النظيف.',
          noteTr: 'Nesne yönelimli programlama, veri yapıları ve bilgisayar mühendisliği projelerinde temiz tasarım ve güçlü tip disiplini geliştirme.',
          focusEn: 'OOP Design · Data Structures · Core CS Foundations',
          focusAr: 'برمجة كائنية · هياكل البيانات · أسس علوم الحاسوب',
          focusTr: 'OOP Tasarımı · Veri Yapıları · Bilgisayar Mühendisliği Temelleri',
          displayOrder: 8,
        },
        {
          name: 'Git & GitHub',
          category: 'Engineering & Tools',
          iconKey: 'git',
          noteEn: 'Day-to-day version control, feature branching, pull requests, and collaborating cleanly across individual and team repositories.',
          noteAr: 'إدارة الإصدارات اليومية، والعمل بالفروع (Branching)، ومراجعات Pull Requests، والتعاون المنظم في المشاريع الفردية والجماعية.',
          noteTr: 'Günlük sürüm kontrolü, dal (branch) yönetimi, pull request süreçleri ve bireysel ya da ekip repolarında düzenli iş birliği.',
          focusEn: 'Branching Workflows · Code Reviews · Collaboration',
          focusAr: 'إدارة الفروع · مراجعة الكود · العمل الجماعي',
          focusTr: 'Branch Akışları · Kod İnceleme · Ekip İş Birliği',
          displayOrder: 9,
        },
        {
          name: 'Docker',
          category: 'Engineering & Tools',
          iconKey: 'docker',
          noteEn: 'Packaging local development environments and backend services into reproducible containers so apps run consistently across machines.',
          noteAr: 'تغليف بيئات التطوير المحلية والخدمات الخلفية في حاويات قابلة للتكرار لضمان عمل التطبيقات بنفس الكفاءة على أي جهاز.',
          noteTr: 'Yerel geliştirme ortamlarını ve arka uç servislerini tekrarlanabilir konteynerlere alarak farklı makinelerde tutarlı çalışmasını sağlama.',
          focusEn: 'Containerized Services · Local Dev Parity · Deployment',
          focusAr: 'حاويات الخدمات · توحيد بيئة التطوير · النشر',
          focusTr: 'Konteyner Servisleri · Ortam Tutarlılığı · Dağıtım',
          displayOrder: 10,
        },
        {
          name: 'Linux',
          category: 'Engineering & Tools',
          iconKey: 'linux',
          noteEn: 'Working comfortably in the terminal for server setup, process management, environment configuration, and day-to-day debugging.',
          noteAr: 'العمل بسلاسة عبر سطر الأوامر لإعداد الخوادم وإدارة العمليات وضبط متغيرات البيئة وتشخيص المشكلات اليومية.',
          noteTr: 'Sunucu kurulumu, süreç yönetimi, ortam yapılandırması ve günlük hata ayıklama işlerinde terminal üzerinden rahatça çalışma.',
          focusEn: 'CLI Tooling · Server Setup · Diagnostics',
          focusAr: 'أدوات الطرفية · إعداد الخوادم · التشخيص',
          focusTr: 'Terminal Araçları · Sunucu Kurulumu · Hata Ayıklama',
          displayOrder: 11,
        },
      ],
    });
    console.log('Seeded 12 default Skills.');
  } else {
    console.log(`Skills table already has ${skillCount} records — skipping.`);
  }

  // 5. Services (only seed if empty)
  const serviceCount = await prisma.service.count();
  if (serviceCount === 0) {
    await prisma.service.createMany({
      data: [
        {
          serviceNumber: '01',
          titleEn: 'Full-Stack Web Applications',
          titleAr: 'تطبيقات الويب المتكاملة',
          titleTr: 'Full-Stack Web Uygulamaları',
          descriptionEn:
            'Responsive web apps and dashboards built with React, TypeScript, and clean REST APIs, focused on maintainability and smooth UX.',
          descriptionAr:
            'تطبيقات ويب ولوحات تحكم متجاوبة مبنية بـ React و TypeScript وواجهات REST API نظيفة، مع تركيز على سهولة الصيانة وسلاسة التجربة.',
          descriptionTr:
            "React, TypeScript ve temiz REST API'leri ile geliştirilen, sürdürülebilirliğe ve akıcı kullanıcı deneyimine odaklı duyarlı web uygulamaları ve paneller.",
          icon: 'fullstack-web',
          isActive: true,
          orderIndex: 0,
        },
        {
          serviceNumber: '02',
          titleEn: 'Mobile App Development (iOS & Android)',
          titleAr: 'تطوير تطبيقات الجوال (iOS و Android)',
          titleTr: 'Mobil Uygulama Geliştirme (iOS & Android)',
          descriptionEn:
            'Cross-platform mobile applications for iOS and Android built with clean interfaces, smooth navigation, and reliable API integration.',
          descriptionAr:
            'تطبيقات جوال متعددة المنصات لأنظمة iOS و Android بواجهات نظيفة، وتنقل سلس، وتكامل موثوق مع واجهات البرمجة.',
          descriptionTr:
            'Temiz arayüzler, akıcı gezinme ve güvenilir API entegrasyonuyla iOS ve Android için geliştirilen çapraz platform mobil uygulamalar.',
          icon: 'mobile-apps',
          isActive: true,
          orderIndex: 1,
        },
        {
          serviceNumber: '03',
          titleEn: 'Backend, Databases & Custom CMS',
          titleAr: 'الأنظمة الخلفية، قواعد البيانات و CMS مخصص',
          titleTr: 'Backend, Veritabanları ve Özel CMS',
          descriptionEn:
            'Backend services, relational data modeling with Prisma and SQL, and custom admin tools tailored to real project needs.',
          descriptionAr:
            'خدمات خلفية، ونمذجة قواعد بيانات علائقية باستخدام Prisma و SQL، ولوحات إدارة مخصصة مصممة وفق احتياج المشروع الفعلي.',
          descriptionTr:
            'Arka uç servisleri, Prisma ve SQL ile ilişkisel veri modelleme ve gerçek proje ihtiyaçlarına göre tasarlanmış özel yönetim araçları.',
          icon: 'backend-cms',
          isActive: true,
          orderIndex: 2,
        },
        {
          serviceNumber: '04',
          titleEn: 'UI Craft & Multilingual Support',
          titleAr: 'إتقان الواجهات ودعم تعدد اللغات',
          titleTr: 'Arayüz Özeni ve Çok Dilli Destek',
          descriptionEn:
            'Calm, editorial interfaces with Tailwind CSS and subtle motion, supporting multiple languages including proper RTL layout for Arabic.',
          descriptionAr:
            'واجهات هادئة بأسلوب تحريري باستخدام Tailwind CSS وحركة دقيقة، مع دعم لغات متعددة وتخطيط RTL صحيح للغة العربية.',
          descriptionTr:
            'Tailwind CSS ve ölçülü hareketlerle sakin, editoryal arayüzler; Arapça için doğru RTL düzeni dahil çok dilli yapı desteği.',
          icon: 'ui-multilingual',
          isActive: true,
          orderIndex: 3,
        },
      ],
    });
    console.log('Seeded 4 default Services.');
  } else {
    console.log(`Services table already has ${serviceCount} records — skipping.`);
  }

  // 6. FAQs (only seed if empty)
  const faqCount = await prisma.faq.count();
  if (faqCount === 0) {
    await prisma.faq.createMany({
      data: [
        {
          category: 'General',
          questionEn: 'What types of projects do you take on?',
          questionAr: 'ما أنواع المشاريع التي تعمل عليها؟',
          questionTr: 'Hangi tür projeler üzerinde çalışıyorsunuz?',
          answerEn:
            'I build full-stack web applications, custom admin dashboards and CMS platforms, cross-platform mobile apps for iOS and Android, and structured backend APIs with relational databases.',
          answerAr:
            'أعمل على تطوير تطبيقات الويب المتكاملة، ولوحات التحكم وأنظمة إدارة المحتوى المخصصة، وتطبيقات الجوال لأنظمة iOS و Android، وواجهات البرمجة الخلفية المرتبطة بقواعد بيانات علائقية.',
          answerTr:
            "Full-stack web uygulamaları, özel yönetim panelleri ve CMS sistemleri, iOS ve Android için çapraz platform mobil uygulamalar ile ilişkisel veritabanlı backend API'leri geliştiriyorum.",
          isPublished: true,
          orderIndex: 0,
        },
        {
          category: 'General',
          questionEn: 'What technologies do you typically work with?',
          questionAr: 'ما هي التقنيات التي تعتمد عليها عادةً في التنفيذ؟',
          questionTr: 'Geliştirme sürecinde genellikle hangi teknolojileri kullanıyorsunuz?',
          answerEn:
            'On the frontend I use React, Next.js, TypeScript, and Tailwind CSS. On the backend I work with Node.js, Express, Prisma, and SQL databases such as PostgreSQL and MySQL, alongside Git and Docker.',
          answerAr:
            'في الواجهة الأمامية أستخدم React و Next.js و TypeScript و Tailwind CSS، وفي الخلفية أعتمد على Node.js و Express و Prisma مع قواعد بيانات SQL مثل MySQL و PostgreSQL، إلى جانب Git و Docker.',
          answerTr:
            'Ön yüzde React, Next.js, TypeScript ve Tailwind CSS; arka uçta ise Node.js, Express, Prisma ve MySQL/PostgreSQL gibi SQL veritabanlarını Git ve Docker ile birlikte kullanıyorum.',
          isPublished: true,
          orderIndex: 1,
        },
        {
          category: 'General',
          questionEn: 'Do I receive full ownership of the source code?',
          questionAr: 'هل أحصل على ملكية كاملة للكود المصدري بعد التسليم؟',
          questionTr: 'Proje tamamlandığında kaynak kodun tam mülkiyetine sahip olur muyum?',
          answerEn:
            'Yes. Upon completion and handover, you receive full ownership of the codebase, database schemas, and setup documentation in your own repository with zero lock-in.',
          answerAr:
            'نعم بالتأكيد. عند إتمام المشروع وتسليمه، تحصل على الملكية الكاملة للشيفرة المصدرية ومخططات قاعدة البيانات وتوثيق التشغيل داخل مستودعك الخاص دون أي قيود.',
          answerTr:
            'Evet. Teslimat tamamlandığında tüm kaynak kod, veritabanı şemaları ve kurulum dokümantasyonu herhangi bir bağımlılık olmadan kendi deponuza devredilir.',
          isPublished: true,
          orderIndex: 2,
        },
        {
          category: 'General',
          questionEn: 'How do you handle timelines and communication during a project?',
          questionAr: 'كيف يتم تنظيم الجدول الزمني والتواصل أثناء العمل؟',
          questionTr: 'Proje süresince iletişim ve zaman planlamasını nasıl yönetiyorsunuz?',
          answerEn:
            'We start by agreeing on practical scope and clear milestones, followed by steady updates and live preview links so you can review real progress early and ship without surprises.',
          answerAr:
            'نبدأ بتحديد نطاق عمل واضح ومراحل تنفيذ عملية، ثم أشارك تحديثات منتظمة وروابط معاينة مباشرة لتتمكن من متابعة التقدم الفعلي مبكراً والوصول للإطلاق بسلاسة.',
          answerTr:
            'İlk olarak net kapsam ve kilometre taşları üzerinde anlaşıyoruz; ardından düzenli güncellemeler ve canlı önizleme bağlantılarıyla ilerlemeyi şeffaf şekilde takip edebiliyorsunuz.',
          isPublished: true,
          orderIndex: 3,
        },
        {
          category: 'General',
          questionEn: 'Do you support multilingual websites including Arabic RTL?',
          questionAr: 'هل تدعم بناء مواقع متعددة اللغات مع تنسيق RTL للغة العربية؟',
          questionTr: 'Arapça RTL düzeni dahil çok dilli uygulamalar geliştiriyor musunuz?',
          answerEn:
            'Yes. I build multilingual interfaces with proper RTL and LTR mirroring, logical spacing, and clean typography across English, Arabic, and Turkish so every language reads naturally.',
          answerAr:
            'نعم. أصمم الواجهات متعددة اللغات بدعم حقيقي لاتجاهي RTL و LTR ومسافات منطقية وخطوط متناسقة عبر العربية والإنجليزية والتركية بحيث تبدو كل لغة طبيعية بالكامل.',
          answerTr:
            'Evet. İngilizce, Arapça ve Türkçe genelinde doğru RTL/LTR yansıtması, mantıksal boşluklar ve okunaklı tipografiyle her dilde doğal hissettiren arayüzler kurguluyorum.',
          isPublished: true,
          orderIndex: 4,
        },
      ],
    });
    console.log('Seeded 5 default FAQs.');
  } else {
    console.log(`FAQs table already has ${faqCount} records — skipping.`);
  }

  console.log('Portfolio seed synchronization complete.');
}

seedPortfolio()
  .catch((err: unknown) => {
    console.error('Failed to seed portfolio data:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
