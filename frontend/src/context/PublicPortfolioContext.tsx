import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import api from '../services/api';
import { SiteSettings, SocialLink } from '@portfolio/shared';

export type PortfolioLanguage = 'en' | 'ar' | 'tr';

export interface ServiceInquiryPrefill {
  serviceName: string;
  timestamp: number;
}

export interface PublicPortfolioContextType {
  language: PortfolioLanguage;
  currentLanguage: PortfolioLanguage;
  setLanguage: (lang: PortfolioLanguage) => void;
  dir: 'ltr' | 'rtl';
  settings: SiteSettings | null;
  socialLinks: SocialLink[];
  loading: boolean;
  error: string | null;
  t: (key: string) => string;
  selectedServiceInquiry: ServiceInquiryPrefill | null;
  requestServiceInquiry: (serviceName: string) => void;
}

const UI_DICTIONARY: Record<PortfolioLanguage, Record<string, string>> = {
  en: {
    'nav.about': 'About',
    'nav.workflow': 'Workflow',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.services': 'Services',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'hero.cta.primary': 'Have a Project Idea? →',
    'hero.cta.secondary': 'Explore Works',
    'hero.cta.resume': 'Download Resume',
    'hero.stats.exp.value': '4+ Years',
    'hero.stats.exp.label': 'Systems Architecture',
    'hero.stats.projects.value': '15+ Projects',
    'hero.stats.projects.label': 'Delivered Globally',
    'hero.stats.precision.value': '99.9%',
    'hero.stats.precision.label': 'System Precision',
    'hero.defaultHeadline': 'Engineering Scalable Systems & High-Impact Digital Experiences',
    'hero.defaultBio': 'Full-stack software architect specializing in modern high-performance cloud architectures, reactive distributed systems, and refined human interfaces.',
    'about.badge': '// ABOUT ME',
    'about.heading': 'Building Scalable Software with Modern Precision.',
    'about.statementLead': "I'm Ahmad Alamin—",
    'about.statementRole': 'a computer engineer building full-stack web apps and backend systems.',
    'about.editorialBody': 'I build full-stack web apps and backend systems with clean architecture and practical trade-offs. For teams and products that need reliable engineering without unnecessary complexity.',
    'about.timeline.heading': 'How I got here',
    'about.timeline.m1.title': 'Computer Engineering Student',
    'about.timeline.m1.meta': 'Biruni University · Istanbul, Turkey',
    'about.timeline.m1.desc': 'Started my computer engineering degree in 2023, building my foundation in programming, algorithms, data structures, and how software systems are put together in practice alongside coursework.',
    'about.timeline.m2.title': 'Frontend Developer (Freelance)',
    'about.timeline.m2.meta': 'Independent / Freelance · Remote',
    'about.timeline.m2.desc': 'Took on freelance work focused on turning UI ideas and layouts into responsive, well-structured web interfaces, paying close attention to usability, component structure, and clean frontend code.',
    'about.timeline.m3.title': 'Co-Founder & Lead Frontend Engineer',
    'about.timeline.m3.meta': 'VecMenu · Istanbul, Turkey',
    'about.timeline.m3.desc': 'Co-built VecMenu in 2025, a QR digital menu platform tailored for restaurants. Led the frontend side—including multi-language interfaces and practical user flows—while taking the product from early builds to live usage.',
    'about.timeline.m4.title': 'Full-Stack & Systems Engineer',
    'about.timeline.m4.meta': 'Enterprise & CRM Solutions · Remote',
    'about.timeline.m4.desc': 'Worked in 2025 on full-stack business and CRM web applications, covering backend APIs, database structure, role-based access, and practical workflow logic built for day-to-day operational use.',
    'about.timeline.m5.title': 'Full-Stack Software Engineering Intern',
    'about.timeline.m5.meta': 'Scramblebit Pazarlama Programlama Ltd. Şti. · Istanbul, Turkey (On-site)',
    'about.timeline.m5.desc': 'Joined the engineering team on-site in Istanbul to help build and maintain web features and backend APIs, working on everyday bug fixes, query/code improvements, and shipping reliable updates with the team.',
    'about.p1': "I'm Ahmad Alamin—a computer engineer building full-stack web apps and backend systems.",
    'about.p2': 'I focus on engineering sustainable, fault-tolerant solutions.',
    'about.roleBadge': 'Computer Engineer // Full-Stack',
    'about.feat.arch': 'Architecture',
    'about.feat.archDesc': 'Distributed & Resilient',
    'about.feat.perf': 'Performance',
    'about.feat.perfDesc': 'Sub-second Latency',
    'about.feat.prec': 'Precision',
    'about.feat.precDesc': 'End-to-End Type Safety',
    'about.cta.connect': "Let's Connect",
    'about.cta.resume': 'Download Resume',
    'projects.item1.title': 'VecMenu',
    'projects.item1.desc': 'Live QR-based digital menu platform for restaurants with multi-language support and fast mobile browsing.',
    'projects.item2.title': 'ADVAX Portfolio & CMS',
    'projects.item2.desc': 'Personal portfolio and custom content management system with a dedicated REST API, trilingual support (EN, AR with RTL, TR), and smooth interactive visuals.',
    'projects.item3.title': 'Car Rental Web App',
    'projects.item3.desc': 'A simple, clean car rental web application for browsing available vehicles, viewing details, and booking.',
    'skills.heading': 'Skills & Tools',
    'skills.subtitle': 'Core technologies I work with across frontend interfaces, backend services, and everyday engineering.',
    'skills.hint': 'Select or hover a technology',
    'skills.cat.frontend': 'Frontend & UI',
    'skills.cat.backend': 'Backend & Data',
    'skills.cat.engineering': 'Engineering & Tools',
    'skills.item.react.note': 'Building modular, interactive web interfaces with reusable components, predictable state flows, and clean client-side routing.',
    'skills.item.react.focus': 'Component Architecture · Hooks & State · Responsive UI',
    'skills.item.typescript.note': 'Used across both frontend and backend codebases to define clear data contracts, catch edge cases early, and make refactoring safe.',
    'skills.item.typescript.focus': 'Strict Typing · Shared Contracts · Maintainable Code',
    'skills.item.tailwind.note': 'Structuring responsive layouts, consistent spacing systems, dark/light themes, and clean RTL/LTR styling directly in components.',
    'skills.item.tailwind.focus': 'Design Systems · RTL/LTR Layouts · Responsive Styling',
    'skills.item.nextjs.note': 'Building structured React web applications with file-based routing, server-rendered views, and clean production bundling.',
    'skills.item.nextjs.focus': 'App Routing · SSR & Metadata · Production Builds',
    'skills.item.nodejs.note': 'Running backend web servers, REST APIs, authentication flows, and server-side business logic in TypeScript and JavaScript.',
    'skills.item.nodejs.focus': 'REST Services · Async Workflows · Server Logic',
    'skills.item.express.note': 'Structuring RESTful API endpoints, middleware pipelines, request validation, and role-based access control for web applications.',
    'skills.item.express.focus': 'API Routing · Middleware · Auth & Validation',
    'skills.item.prisma.note': 'Defining readable relational schemas, managing database migrations cleanly, and writing type-safe queries in backend services.',
    'skills.item.prisma.focus': 'Schema Modeling · Migrations · Type-Safe Queries',
    'skills.item.sql.note': 'Modeling normalized tables, relationships, indexes, and practical queries across MySQL and PostgreSQL for everyday application data.',
    'skills.item.sql.focus': 'MySQL & PostgreSQL · Relational Design · Indexing',
    'skills.item.java.note': 'Object-oriented programming, data structures, and core software engineering coursework—reinforcing strong typing and clean design habits.',
    'skills.item.java.focus': 'OOP Design · Data Structures · Core CS Foundations',
    'skills.item.git.note': 'Day-to-day version control, feature branching, pull requests, and collaborating cleanly across individual and team repositories.',
    'skills.item.git.focus': 'Branching Workflows · Code Reviews · Collaboration',
    'skills.item.docker.note': 'Packaging local development environments and backend services into reproducible containers so apps run consistently across machines.',
    'skills.item.docker.focus': 'Containerized Services · Local Dev Parity · Deployment',
    'skills.item.linux.note': 'Working comfortably in the terminal for server setup, process management, environment configuration, and day-to-day debugging.',
    'skills.item.linux.focus': 'CLI Tooling · Server Setup · Diagnostics',
    'services.heading': 'What I Build & Deliver',
    'services.subtitle': 'Focused engineering across web interfaces, mobile apps, backend APIs, and multilingual products—built cleanly for real-world use.',
    'services.cta': 'Start a Project',
    'services.c1.title': 'Full-Stack Web Applications',
    'services.c1.desc': 'Responsive web apps and dashboards built with React, TypeScript, and clean REST APIs, focused on maintainability and smooth UX.',
    'services.c2.title': 'Mobile App Development (iOS & Android)',
    'services.c2.desc': 'Cross-platform mobile applications for iOS and Android built with clean interfaces, smooth navigation, and reliable API integration.',
    'services.c3.title': 'Backend, Databases & Custom CMS',
    'services.c3.desc': 'Backend services, relational data modeling with Prisma and SQL, and custom admin tools tailored to real project needs.',
    'services.c4.title': 'UI Craft & Multilingual Support',
    'services.c4.desc': 'Calm, editorial interfaces with Tailwind CSS and subtle motion, supporting multiple languages including proper RTL layout for Arabic.',
    'faq.heading': 'Frequently Asked Questions',
    'faq.subtitle': 'Straightforward answers on how I work, build, and deliver projects from start to launch.',
    'faq.cta': 'Have another question? Get in touch',
    'faq.q1': 'What types of projects do you take on?',
    'faq.a1': 'I build full-stack web applications, custom admin dashboards and CMS platforms, cross-platform mobile apps for iOS and Android, and structured backend APIs with relational databases.',
    'faq.q2': 'What technologies do you typically work with?',
    'faq.a2': 'On the frontend I use React, Next.js, TypeScript, and Tailwind CSS. On the backend I work with Node.js, Express, Prisma, and SQL databases such as PostgreSQL and MySQL, alongside Git and Docker.',
    'faq.q3': 'Do I receive full ownership of the source code?',
    'faq.a3': 'Yes. Upon completion and handover, you receive full ownership of the codebase, database schemas, and setup documentation in your own repository with zero lock-in.',
    'faq.q4': 'How do you handle timelines and communication during a project?',
    'faq.a4': 'We start by agreeing on practical scope and clear milestones, followed by steady updates and live preview links so you can review real progress early and ship without surprises.',
    'faq.q5': 'Do you support multilingual websites including Arabic RTL?',
    'faq.a5': 'Yes. I build multilingual interfaces with proper RTL and LTR mirroring, logical spacing, and clean typography across English, Arabic, and Turkish so every language reads naturally.',
    'contact.heading': "Have a project in mind? Let's build it.",
    'contact.subtitle': "Tell me a bit about what you're planning. I'll reply directly via email or WhatsApp.",
    'contact.nameLabel': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.emailLabel': 'Email',
    'contact.emailPlaceholder': 'you@example.com',
    'contact.topicLabel': 'Service / Topic',
    'contact.topicPlaceholder': 'Web app, mobile app, backend, or general inquiry',
    'contact.messageLabel': 'Project details',
    'contact.messagePlaceholder': 'Share a brief overview of your project, goals, or timeline...',
    'contact.whatsappCta': 'WhatsApp',
    'contact.emailCta': 'Send Email',
    'contact.sending': 'Sending...',
    'contact.sent': 'Message Sent',
    'contact.successNotice': "Thanks for reaching out—your message has been received and I'll get back to you soon.",
    'contact.errorFallback': 'Could not send directly right now. You can still send it via your email app:',
    'contact.openMailto': 'Open in Email App',
    'contact.errName': 'Please enter your name.',
    'contact.errEmailReq': 'Please enter your email address.',
    'contact.errEmailInvalid': 'Please enter a valid email address.',
    'contact.errMsgReq': 'Please share a few details about your project.',
    'contact.errMsgShort': 'Please write at least 5 characters.',
    'contact.prefillSubjectPrefix': 'Project Inquiry',
    'contact.prefillStarter': "Hi Ahmad, I'd like to discuss a project involving",
    'contact.whatsappGreeting': 'Hi Ahmad,',
  },
  ar: {
    'nav.about': 'نبذة',
    'nav.workflow': 'منهجية العمل',
    'nav.projects': 'المشاريع',
    'nav.skills': 'المهارات',
    'nav.experience': 'الخبرات',
    'nav.services': 'الخدمات',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.contact': 'تواصل معي',
    'hero.cta.primary': 'لديك فكرة مشروع؟ لنبدأ ←',
    'hero.cta.secondary': 'استكشف الأعمال',
    'hero.cta.resume': 'تحميل السيرة الذاتية',
    'hero.stats.exp.value': '+4 سنوات',
    'hero.stats.exp.label': 'في هندسة وتطوير الأنظمة',
    'hero.stats.projects.value': '+15 مشروعاً',
    'hero.stats.projects.label': 'تم إنجازها وتسليمها بنجاح',
    'hero.stats.precision.value': '99.9%',
    'hero.stats.precision.label': 'دقة المعمارية البرمجية',
    'hero.defaultHeadline': 'هندسة أنظمة برمجية قابلة للتوسع وتجارب رقمية ذات أثر فائق',
    'hero.defaultBio': 'مهندس برمجيات وحلول رقمية متكاملة متخصص في البنى السحابية عالية الأداء، الأنظمة الموزعة التفاعلية، وتصميم واجهات المستخدم الأنيقة وسريعة الاستجابة.',
    'about.badge': '// نبذة عني',
    'about.heading': 'بناء برمجيات متكاملة بأداء عالٍ ودقة هندسية.',
    'about.statementLead': 'أنا أحمد الأمين—',
    'about.statementRole': 'مهندس حاسوب أبني تطبيقات ويب متكاملة وأنظمة خلفية.',
    'about.editorialBody': 'أبني تطبيقات ويب متكاملة وأنظمة خلفية بمعمارية نظيفة وموازنات عملية مدروسة. للفرق والمنتجات التي تحتاج إلى هندسة موثوقة دون تعقيد غير ضروري.',
    'about.timeline.heading': 'كيف وصلت إلى هنا',
    'about.timeline.m1.title': 'طالب هندسة حاسوب',
    'about.timeline.m1.meta': 'جامعة بيروني · إسطنبول، تركيا',
    'about.timeline.m1.desc': 'بدأت دراسة هندسة الحاسوب في عام 2023، وبنيت أساسي في البرمجة والخوارزميات وهياكل البيانات وفهم كيفية تركيب الأنظمة البرمجية عملياً إلى جانب المساقات الجامعية.',
    'about.timeline.m2.title': 'مطور واجهات أمامية (عمل حر)',
    'about.timeline.m2.meta': 'عمل مستقل · عن بُعد',
    'about.timeline.m2.desc': 'عملت على مشاريع حرة تركز على تحويل أفكار وتصاميم الواجهات إلى صفحات ويب متجاوبة ومنظمة، مع اهتمام دقيق بسهولة الاستخدام وبنية المكونات ونظافة كود الواجهة الأمامية.',
    'about.timeline.m3.title': 'شريك مؤسس وقائد تطوير الواجهة الأمامية',
    'about.timeline.m3.meta': 'VecMenu · إسطنبول، تركيا',
    'about.timeline.m3.desc': 'شاركت في بناء منصة VecMenu عام 2025، وهي منصة قوائم طعام رقمية عبر رمز QR مخصصة للمطاعم. توليت قيادة الواجهة الأمامية—بما في ذلك دعم تعدد اللغات وتدفقات الاستخدام العملية—ومرافقة المنتج من النسخ الأولى حتى التشغيل الفعلي.',
    'about.timeline.m4.title': 'مهندس Full-Stack وأنظمة',
    'about.timeline.m4.meta': 'حلول الأعمال وإدارة علاقات العملاء (CRM) · عن بُعد',
    'about.timeline.m4.desc': 'عملت في عام 2025 على تطبيقات ويب متكاملة للأعمال وأنظمة CRM، شملت تطوير واجهات البرمجة الخلفية وهيكلة قواعد البيانات وصلاحيات المستخدمين ومنطق سير العمل المصمم للاستخدام التشغيلي اليومي.',
    'about.timeline.m5.title': 'متدرب هندسة برمجيات Full-Stack',
    'about.timeline.m5.meta': 'Scramblebit Pazarlama Programlama Ltd. Şti. · إسطنبول، تركيا (حضوري)',
    'about.timeline.m5.desc': 'انضممت إلى الفريق الهندسي حضورياً في إسطنبول للمساهمة في بناء وصيانة ميزات الويب وواجهات البرمجة الخلفية، والعمل على إصلاح الأعطال اليومية وتحسين الاستعلامات والكود وإطلاق تحديثات موثوقة مع الفريق.',
    'about.p1': 'أنا أحمد الأمين—مهندس حاسوب أبني تطبيقات ويب متكاملة وأنظمة خلفية.',
    'about.p2': 'أركز على هندسة حلول برمجية مستدامة وقادرة على تحمل الأخطاء.',
    'about.roleBadge': 'مهندس حاسوب // Full-Stack',
    'about.feat.arch': 'معمارية الأنظمة',
    'about.feat.archDesc': 'أنظمة موزعة ومرنة',
    'about.feat.perf': 'الأداء الفائق',
    'about.feat.perfDesc': 'سرعة استجابة فورية',
    'about.feat.prec': 'الدقة الهندسية',
    'about.feat.precDesc': 'أمان برمجي شامل',
    'about.cta.connect': 'لنبدأ التواصل',
    'about.cta.resume': 'تحميل السيرة الذاتية',
    'projects.item1.title': 'VecMenu',
    'projects.item1.desc': 'منصة قوائم طعام رقمية مباشرة عبر رمز QR للمطاعم مع دعم تعدد اللغات وتصفح سريع عبر الهاتف.',
    'projects.item2.title': 'بورتفوليو ADVAX ونظام إدارة المحتوى',
    'projects.item2.desc': 'معرض أعمالي الشخصي ونظام إدارة محتوى مخصص بواجهة REST API مستقلة، ودعم ثلاثي اللغات (EN وAR مع RTL وTR)، وتجربة بصرية تفاعلية سلسة.',
    'projects.item3.title': 'تطبيق ويب لتأجير السيارات',
    'projects.item3.desc': 'تطبيق ويب بسيط ونظيف لتأجير السيارات يتيح تصفح المركبات المتاحة، وعرض التفاصيل، وإتمام الحجز.',
    'skills.heading': 'المهارات والأدوات',
    'skills.subtitle': 'التقنيات الأساسية التي أعمل بها في تطوير الواجهات الأمامية والأنظمة الخلفية وسير العمل الهندسي اليومي.',
    'skills.hint': 'اختر أو مرّر على أي تقنية',
    'skills.cat.frontend': 'الواجهات الأمامية وتجربة المستخدم',
    'skills.cat.backend': 'الأنظمة الخلفية والبيانات',
    'skills.cat.engineering': 'الهندسة وأدوات العمل',
    'skills.item.react.note': 'بناء واجهات ويب تفاعلية ومنظمة عبر مكونات قابلة لإعادة الاستخدام، وإدارة حالة واضحة، وتنقل سلس بين الصفحات.',
    'skills.item.react.focus': 'هيكلة المكونات · إدارة الحالة · واجهات متجاوبة',
    'skills.item.typescript.note': 'أستخدمها في الواجهة الأمامية والخلفية لتحديد عقود بيانات واضحة، واكتشاف الأخطاء مبكراً، وتسهيل تعديل الكود بأمان.',
    'skills.item.typescript.focus': 'تنميط صارم · عقود بيانات مشتركة · كود قابل للصيانة',
    'skills.item.tailwind.note': 'تصميم تخطيطات متجاوبة، ونظام مسافات متناسق، ودعم الوضعين الداكن والفاتح واتجاهي RTL و LTR بمرونة عالية.',
    'skills.item.tailwind.focus': 'أنظمة تصميم · دعم RTL/LTR · تنسيق متجاوب',
    'skills.item.nextjs.note': 'تطوير تطبيقات React منظمة مع توجيه مبني على الملفات، وتصيير من جانب الخادم، وبناء إنتاجي نظيف وسريع.',
    'skills.item.nextjs.focus': 'توجيه الصفحات · التصيير الخادمي · بناء إنتاجي',
    'skills.item.nodejs.note': 'تشغيل خوادم الويب الخلفية وواجهات REST API ومنطق المصادقة وعمليات النظام الأساسية باستخدام TypeScript و JavaScript.',
    'skills.item.nodejs.focus': 'خدمات REST · عمليات غير متزامنة · منطق الخادم',
    'skills.item.express.note': 'تنظيم نقاط نهاية REST API وسلاسل الـ Middleware والتحقق من صحة الطلبات وإدارة صلاحيات المستخدمين في تطبيقات الويب.',
    'skills.item.express.focus': 'توجيه الواجهات · Middleware · المصادقة والتحقق',
    'skills.item.prisma.note': 'تعريف مخططات قواعد بيانات علائقية واضحة، وإدارة عمليات الترحيل (Migrations) بنظام، وكتابة استعلامات آمنة النوع.',
    'skills.item.prisma.focus': 'نمذجة المخططات · ترحيل البيانات · استعلامات آمنة',
    'skills.item.sql.note': 'نمذجة الجداول العلائقية والعلاقات والفهارس وكتابة استعلامات عملية في MySQL و PostgreSQL لبيانات التطبيقات اليومية.',
    'skills.item.sql.focus': 'MySQL و PostgreSQL · تصميم علائقي · الفهرسة',
    'skills.item.java.note': 'البرمجة كائنية التوجه وهياكل البيانات ومشاريع هندسة الحاسوب الجامعية، مما يعزز الانضباط في التصميم البرمجي النظيف.',
    'skills.item.java.focus': 'برمجة كائنية · هياكل البيانات · أسس علوم الحاسوب',
    'skills.item.git.note': 'إدارة الإصدارات اليومية، والعمل بالفروع (Branching)، ومراجعات Pull Requests، والتعاون المنظم في المشاريع الفردية والجماعية.',
    'skills.item.git.focus': 'إدارة الفروع · مراجعة الكود · العمل الجماعي',
    'skills.item.docker.note': 'تغليف بيئات التطوير المحلية والخدمات الخلفية في حاويات قابلة للتكرار لضمان عمل التطبيقات بنفس الكفاءة على أي جهاز.',
    'skills.item.docker.focus': 'حاويات الخدمات · توحيد بيئة التطوير · النشر',
    'skills.item.linux.note': 'العمل بسلاسة عبر سطر الأوامر لإعداد الخوادم وإدارة العمليات وضبط متغيرات البيئة وتشخيص المشكلات اليومية.',
    'skills.item.linux.focus': 'أدوات الطرفية · إعداد الخوادم · التشخيص',
    'services.heading': 'ما أبنيه وأسلّمه',
    'services.subtitle': 'هندسة عملية تركز على واجهات الويب وتطبيقات الجوال وواجهات البرمجة الخلفية والمنتجات متعددة اللغات، مبنية بوضوح للاستخدام الفعلي.',
    'services.cta': 'ابدأ مشروعك',
    'services.c1.title': 'تطبيقات الويب المتكاملة',
    'services.c1.desc': 'تطبيقات ويب ولوحات تحكم متجاوبة مبنية بـ React و TypeScript وواجهات REST API نظيفة، مع تركيز على سهولة الصيانة وسلاسة التجربة.',
    'services.c2.title': 'تطوير تطبيقات الجوال (iOS و Android)',
    'services.c2.desc': 'تطبيقات جوال متعددة المنصات لأنظمة iOS و Android بواجهات نظيفة، وتنقل سلس، وتكامل موثوق مع واجهات البرمجة.',
    'services.c3.title': 'الأنظمة الخلفية، قواعد البيانات و CMS مخصص',
    'services.c3.desc': 'خدمات خلفية، ونمذجة قواعد بيانات علائقية باستخدام Prisma و SQL، ولوحات إدارة مخصصة مصممة وفق احتياج المشروع الفعلي.',
    'services.c4.title': 'إتقان الواجهات ودعم تعدد اللغات',
    'services.c4.desc': 'واجهات هادئة بأسلوب تحريري باستخدام Tailwind CSS وحركة دقيقة، مع دعم لغات متعددة وتخطيط RTL صحيح للغة العربية.',
    'faq.heading': 'الأسئلة الشائعة',
    'faq.subtitle': 'إجابات واضحة ومباشرة حول أسلوب عملي وبناء المشاريع وتسليمها من البداية حتى الإطلاق.',
    'faq.cta': 'لديك سؤال آخر؟ تواصل معي',
    'faq.q1': 'ما أنواع المشاريع التي تعمل عليها؟',
    'faq.a1': 'أعمل على تطوير تطبيقات الويب المتكاملة، ولوحات التحكم وأنظمة إدارة المحتوى المخصصة، وتطبيقات الجوال لأنظمة iOS و Android، وواجهات البرمجة الخلفية المرتبطة بقواعد بيانات علائقية.',
    'faq.q2': 'ما هي التقنيات التي تعتمد عليها عادةً في التنفيذ؟',
    'faq.a2': 'في الواجهة الأمامية أستخدم React و Next.js و TypeScript و Tailwind CSS، وفي الخلفية أعتمد على Node.js و Express و Prisma مع قواعد بيانات SQL مثل MySQL و PostgreSQL، إلى جانب Git و Docker.',
    'faq.q3': 'هل أحصل على ملكية كاملة للكود المصدري بعد التسليم؟',
    'faq.a3': 'نعم بالتأكيد. عند إتمام المشروع وتسليمه، تحصل على الملكية الكاملة للشيفرة المصدرية ومخططات قاعدة البيانات وتوثيق التشغيل داخل مستودعك الخاص دون أي قيود.',
    'faq.q4': 'كيف يتم تنظيم الجدول الزمني والتواصل أثناء العمل؟',
    'faq.a4': 'نبدأ بتحديد نطاق عمل واضح ومراحل تنفيذ عملية، ثم أشارك تحديثات منتظمة وروابط معاينة مباشرة لتتمكن من متابعة التقدم الفعلي مبكراً والوصول للإطلاق بسلاسة.',
    'faq.q5': 'هل تدعم بناء مواقع متعددة اللغات مع تنسيق RTL للغة العربية؟',
    'faq.a5': 'نعم. أصمم الواجهات متعددة اللغات بدعم حقيقي لاتجاهي RTL و LTR ومسافات منطقية وخطوط متناسقة عبر العربية والإنجليزية والتركية بحيث تبدو كل لغة طبيعية بالكامل.',
    'contact.heading': 'لديك مشروع في بالك؟ لنبنيه معاً.',
    'contact.subtitle': 'شاركني نبذة سريعة عما تخطط له، وسأتواصل معك مباشرة عبر البريد الإلكتروني أو واتساب.',
    'contact.nameLabel': 'الاسم',
    'contact.namePlaceholder': 'اسمك الكريم',
    'contact.emailLabel': 'البريد الإلكتروني',
    'contact.emailPlaceholder': 'you@example.com',
    'contact.topicLabel': 'الخدمة / الموضوع',
    'contact.topicPlaceholder': 'تطبيق ويب، تطبيق جوال، نظام خلفي، أو استفسار عام',
    'contact.messageLabel': 'تفاصيل المشروع',
    'contact.messagePlaceholder': 'شاركني لمحة مختصرة عن مشروعك وأهدافك والوقت المتوقع...',
    'contact.whatsappCta': 'واتساب',
    'contact.emailCta': 'إرسال بريد',
    'contact.sending': 'جارٍ الإرسال...',
    'contact.sent': 'تم الإرسال',
    'contact.successNotice': 'شكراً لتواصلك—تم استلام رسالتك بنجاح وسأرد عليك في أقرب وقت.',
    'contact.errorFallback': 'تعذر الإرسال المباشر حالياً. يمكنك إرسالها مباشرة عبر تطبيق البريد:',
    'contact.openMailto': 'فتح في تطبيق البريد',
    'contact.errName': 'يرجى إدخال الاسم.',
    'contact.errEmailReq': 'يرجى إدخال البريد الإلكتروني.',
    'contact.errEmailInvalid': 'يرجى إدخال بريد إلكتروني صحيح.',
    'contact.errMsgReq': 'يرجى كتابة نبذة مختصرة عن مشروعك.',
    'contact.errMsgShort': 'يرجى كتابة 5 أحرف على الأقل.',
    'contact.prefillSubjectPrefix': 'استفسار عن مشروع',
    'contact.prefillStarter': 'مرحباً أحمد، أود مناقشة مشروع يتعلق بـ',
    'contact.whatsappGreeting': 'مرحباً أحمد،',
  },
  tr: {
    'nav.about': 'Hakkımda',
    'nav.workflow': 'İş Akışı',
    'nav.projects': 'Projeler',
    'nav.skills': 'Yetenekler',
    'nav.experience': 'Deneyim',
    'nav.services': 'Hizmetler',
    'nav.faq': 'SSS',
    'nav.contact': 'İletişim',
    'hero.cta.primary': 'Proje Fikriniz mi Var? →',
    'hero.cta.secondary': 'Projeleri İncele',
    'hero.cta.resume': 'Özgeçmişi İndir',
    'hero.stats.exp.value': '4+ Yıl',
    'hero.stats.exp.label': 'Sistem Mimarisi',
    'hero.stats.projects.value': '15+ Proje',
    'hero.stats.projects.label': 'Küresel Teslimat',
    'hero.stats.precision.value': '%99.9',
    'hero.stats.precision.label': 'Sistem Hassasiyeti',
    'hero.defaultHeadline': 'Ölçeklenebilir Sistemler ve Yüksek Etkili Dijital Deneyimler',
    'hero.defaultBio': 'Yüksek performanslı modern bulut mimarileri, reaktif dağıtık sistemler ve kusursuz kullanıcı arayüzleri geliştirmede uzmanlaşmış yazılım mühendisi.',
    'about.badge': '// HAKKIMDA',
    'about.heading': 'Yüksek Performanslı ve Ölçeklenebilir Sistemler Geliştiriyorum.',
    'about.statementLead': 'Ben Ahmad Alamin—',
    'about.statementRole': 'uçtan uca web uygulamaları ve backend sistemleri geliştiren bir bilgisayar mühendisiyim.',
    'about.editorialBody': 'Temiz mimari ve pratik mühendislik dengeleriyle uçtan uca web uygulamaları ve backend sistemleri geliştiriyorum. Gereksiz karmaşıklık olmadan güvenilir mühendisliğe ihtiyaç duyan ekipler ve ürünler için.',
    'about.timeline.heading': 'Buraya nasıl geldim',
    'about.timeline.m1.title': 'Bilgisayar Mühendisliği Öğrencisi',
    'about.timeline.m1.meta': 'Biruni Üniversitesi · İstanbul, Türkiye',
    'about.timeline.m1.desc': '2023 yılında bilgisayar mühendisliği lisans eğitimime başladım; derslerin yanı sıra programlama, algoritmalar, veri yapıları ve yazılım sistemlerinin pratikte nasıl kurulduğu üzerine temellerimi oluşturdum.',
    'about.timeline.m2.title': 'Frontend Geliştirici (Freelance)',
    'about.timeline.m2.meta': 'Bağımsız / Freelance · Uzaktan',
    'about.timeline.m2.desc': 'Arayüz fikirlerini ve tasarımları duyarlı, düzenli web arayüzlerine dönüştürmeye odaklanan serbest projeler üstlendim; kullanılabilirliğe, bileşen yapısına ve temiz frontend koduna özen gösterdim.',
    'about.timeline.m3.title': 'Kurucu Ortak & Kıdemli Frontend Mühendisi',
    'about.timeline.m3.meta': 'VecMenu · İstanbul, Türkiye',
    'about.timeline.m3.desc': "2025 yılında restoranlar için geliştirilen QR dijital menü platformu VecMenu'nun kurucu ekibinde yer aldım. Çok dilli arayüzler ve pratik kullanıcı akışları dahil olmak üzere frontend tarafına liderlik ederek ürünü ilk sürümlerden canlı kullanıma taşıdım.",
    'about.timeline.m4.title': 'Full-Stack & Sistem Mühendisi',
    'about.timeline.m4.meta': 'Kurumsal & CRM Çözümleri · Uzaktan',
    'about.timeline.m4.desc': "2025 yılında kurumsal iş ve CRM web uygulamaları üzerinde çalıştım; günlük operasyonel kullanım için backend API'leri, veritabanı yapısı, rol tabanlı yetkilendirme ve pratik iş akışı mantığı geliştirdim.",
    'about.timeline.m5.title': 'Full-Stack Yazılım Mühendisliği Stajyeri',
    'about.timeline.m5.meta': 'Scramblebit Pazarlama Programlama Ltd. Şti. · İstanbul, Türkiye (Ofisten)',
    'about.timeline.m5.desc': "Web özelliklerini ve backend API'lerini geliştirip sürdürmek üzere İstanbul'da ofiste mühendislik ekibine katıldım; günlük hata düzeltmeleri, sorgu ve kod iyileştirmeleri yaparak ekiple birlikte güvenilir güncellemeler yayınladım.",
    'about.p1': 'Ben Ahmad Alamin—uçtan uca web uygulamaları ve backend sistemleri geliştiren bir bilgisayar mühendisiyim.',
    'about.p2': 'Sürdürülebilir ve hataya dayanıklı çözümler geliştirmeye odaklanıyorum.',
    'about.roleBadge': 'Bilgisayar Mühendisi // Full-Stack',
    'about.feat.arch': 'Sistem Mimarisi',
    'about.feat.archDesc': 'Dağıtık ve Dayanıklı',
    'about.feat.perf': 'Yüksek Performans',
    'about.feat.perfDesc': 'Milisaniye Gecikme',
    'about.feat.prec': 'Mühendislik Hassasiyeti',
    'about.feat.precDesc': 'Uçtan Uca Tip Güvenliği',
    'about.cta.connect': 'İletişime Geçin',
    'about.cta.resume': 'Özgeçmişi İndir',
    'projects.item1.title': 'VecMenu',
    'projects.item1.desc': 'Restoranlar için çok dilli destek ve hızlı mobil gezinme sunan canlı QR tabanlı dijital menü platformu.',
    'projects.item2.title': 'ADVAX Portfolyo ve CMS',
    'projects.item2.desc': 'Özel bir REST API, üç dilli destek (EN, RTL destekli AR, TR) ve akıcı etkileşimli görsellerle geliştirilmiş kişisel portfolyo ve özel içerik yönetim sistemi.',
    'projects.item3.title': 'Araç Kiralama Web Uygulaması',
    'projects.item3.desc': 'Müsait araçları inceleme, detayları görüntüleme ve rezervasyon yapma için sade ve temiz bir araç kiralama web uygulaması.',
    'skills.heading': 'Yetenekler ve Araçlar',
    'skills.subtitle': 'Ön yüz arayüzleri, arka uç servisleri ve günlük mühendislik akışlarında aktif olarak kullandığım temel teknolojiler.',
    'skills.hint': 'Bir teknolojiyi seçin veya üzerine gelin',
    'skills.cat.frontend': 'Ön Yüz & Arayüz',
    'skills.cat.backend': 'Arka Uç & Veri',
    'skills.cat.engineering': 'Mühendislik & Araçlar',
    'skills.item.react.note': 'Yeniden kullanılabilir bileşenler, öngörülebilir durum yönetimi ve temiz istemci yönlendirmesiyle etkileşimli web arayüzleri geliştirme.',
    'skills.item.react.focus': 'Bileşen Mimarisi · Hooks & State · Duyarlı Arayüz',
    'skills.item.typescript.note': 'Net veri sözleşmeleri tanımlamak, hataları erken yakalamak ve güvenli kod düzenlemeleri yapmak için hem ön yüzde hem arka uçta kullanıyorum.',
    'skills.item.typescript.focus': 'Katı Tip Güvenliği · Ortak Sözleşmeler · Sürdürülebilir Kod',
    'skills.item.tailwind.note': 'Duyarlı yerleşimler, tutarlı boşluk sistemleri, açık/koyu tema ve RTL/LTR desteğini doğrudan bileşenler içinde kurgulama.',
    'skills.item.tailwind.focus': 'Tasarım Sistemleri · RTL/LTR Düzeni · Duyarlı Stil',
    'skills.item.nextjs.note': 'Dosya tabanlı yönlendirme, sunucu taraflı işleme ve temiz üretim paketlemesiyle düzenli React web uygulamaları geliştirme.',
    'skills.item.nextjs.focus': 'Sayfa Yönlendirme · SSR & Metadata · Üretim Derlemeleri',
    'skills.item.nodejs.note': "TypeScript ve JavaScript ile arka uç sunucuları, REST API'leri, kimlik doğrulama akışları ve sunucu taraflı iş mantığı geliştirme.",
    'skills.item.nodejs.focus': 'REST Servisleri · Asenkron Akışlar · Sunucu Mantığı',
    'skills.item.express.note': 'Web uygulamaları için RESTful API uç noktaları, ara yazılım (middleware) akışları, istek doğrulama ve rol tabanlı erişim kontrolü kurma.',
    'skills.item.express.focus': 'API Yönlendirme · Middleware · Yetkilendirme & Doğrulama',
    'skills.item.prisma.note': 'Okunabilir ilişkisel şemalar tanımlama, veritabanı geçişlerini düzenli yönetme ve arka uç servislerinde tip güvenli sorgular yazma.',
    'skills.item.prisma.focus': 'Şema Modelleme · Geçiş Yönetimi · Tip Güvenli Sorgular',
    'skills.item.sql.note': 'Günlük uygulama verileri için MySQL ve PostgreSQL üzerinde normalize tablolar, ilişkiler, indeksler ve pratik sorgular modelleme.',
    'skills.item.sql.focus': 'MySQL & PostgreSQL · İlişkisel Tasarım · İndeksleme',
    'skills.item.java.note': 'Nesne yönelimli programlama, veri yapıları ve bilgisayar mühendisliği projelerinde temiz tasarım ve güçlü tip disiplini geliştirme.',
    'skills.item.java.focus': 'OOP Tasarımı · Veri Yapıları · Bilgisayar Mühendisliği Temelleri',
    'skills.item.git.note': 'Günlük sürüm kontrolü, dal (branch) yönetimi, pull request süreçleri ve bireysel ya da ekip repolarında düzenli iş birliği.',
    'skills.item.git.focus': 'Branch Akışları · Kod İnceleme · Ekip İş Birliği',
    'skills.item.docker.note': 'Yerel geliştirme ortamlarını ve arka uç servislerini tekrarlanabilir konteynerlere alarak farklı makinelerde tutarlı çalışmasını sağlama.',
    'skills.item.docker.focus': 'Konteyner Servisleri · Ortam Tutarlılığı · Dağıtım',
    'skills.item.linux.note': 'Sunucu kurulumu, süreç yönetimi, ortam yapılandırması ve günlük hata ayıklama işlerinde terminal üzerinden rahatça çalışma.',
    'skills.item.linux.focus': 'Terminal Araçları · Sunucu Kurulumu · Hata Ayıklama',
    'services.heading': 'Neler İnşa Ediyorum',
    'services.subtitle': "Gerçek kullanım için temiz şekilde kurgulanan web arayüzleri, mobil uygulamalar, arka uç API'leri ve çok dilli ürünlere odaklanan mühendislik.",
    'services.cta': 'Proje Başlat',
    'services.c1.title': 'Full-Stack Web Uygulamaları',
    'services.c1.desc': "React, TypeScript ve temiz REST API'leri ile geliştirilen, sürdürülebilirliğe ve akıcı kullanıcı deneyimine odaklı duyarlı web uygulamaları ve paneller.",
    'services.c2.title': 'Mobil Uygulama Geliştirme (iOS & Android)',
    'services.c2.desc': 'Temiz arayüzler, akıcı gezinme ve güvenilir API entegrasyonuyla iOS ve Android için geliştirilen çapraz platform mobil uygulamalar.',
    'services.c3.title': 'Backend, Veritabanları ve Özel CMS',
    'services.c3.desc': 'Arka uç servisleri, Prisma ve SQL ile ilişkisel veri modelleme ve gerçek proje ihtiyaçlarına göre tasarlanmış özel yönetim araçları.',
    'services.c4.title': 'Arayüz Özeni ve Çok Dilli Destek',
    'services.c4.desc': 'Tailwind CSS ve ölçülü hareketlerle sakin, editoryal arayüzler; Arapça için doğru RTL düzeni dahil çok dilli yapı desteği.',
    'faq.heading': 'Sıkça Sorulan Sorular',
    'faq.subtitle': 'Çalışma şeklim, geliştirme sürecim ve projeleri baştan yayına nasıl teslim ettiğim hakkında net yanıtlar.',
    'faq.cta': 'Başka bir sorunuz mu var? İletişime geçin',
    'faq.q1': 'Hangi tür projeler üzerinde çalışıyorsunuz?',
    'faq.a1': "Full-stack web uygulamaları, özel yönetim panelleri ve CMS sistemleri, iOS ve Android için çapraz platform mobil uygulamalar ile ilişkisel veritabanlı backend API'leri geliştiriyorum.",
    'faq.q2': 'Geliştirme sürecinde genellikle hangi teknolojileri kullanıyorsunuz?',
    'faq.a2': 'Ön yüzde React, Next.js, TypeScript ve Tailwind CSS; arka uçta ise Node.js, Express, Prisma ve MySQL/PostgreSQL gibi SQL veritabanlarını Git ve Docker ile birlikte kullanıyorum.',
    'faq.q3': 'Proje tamamlandığında kaynak kodun tam mülkiyetine sahip olur muyum?',
    'faq.a3': 'Evet. Teslimat tamamlandığında tüm kaynak kod, veritabanı şemaları ve kurulum dokümantasyonu herhangi bir bağımlılık olmadan kendi deponuza devredilir.',
    'faq.q4': 'Proje süresince iletişim ve zaman planlamasını nasıl yönetiyorsunuz?',
    'faq.a4': 'İlk olarak net kapsam ve kilometre taşları üzerinde anlaşıyoruz; ardından düzenli güncellemeler ve canlı önizleme bağlantılarıyla ilerlemeyi şeffaf şekilde takip edebiliyorsunuz.',
    'faq.q5': 'Arapça RTL düzeni dahil çok dilli uygulamalar geliştiriyor musunuz?',
    'faq.a5': 'Evet. İngilizce, Arapça ve Türkçe genelinde doğru RTL/LTR yansıtması, mantıksal boşluklar ve okunaklı tipografiyle her dilde doğal hissettiren arayüzler kurguluyorum.',
    'contact.heading': 'Aklınızda bir proje mi var? Birlikte inşa edelim.',
    'contact.subtitle': 'Planladığınız projeden kısaca bahsedin; e-posta veya WhatsApp üzerinden doğrudan dönüş yapayım.',
    'contact.nameLabel': 'Ad Soyad',
    'contact.namePlaceholder': 'Adınız',
    'contact.emailLabel': 'E-posta',
    'contact.emailPlaceholder': 'you@example.com',
    'contact.topicLabel': 'Hizmet / Konu',
    'contact.topicPlaceholder': 'Web uygulaması, mobil uygulama, backend veya genel iletişim',
    'contact.messageLabel': 'Proje detayları',
    'contact.messagePlaceholder': 'Projeniz, hedefleriniz veya zaman planınız hakkında kısa bilgi paylaşın...',
    'contact.whatsappCta': 'WhatsApp',
    'contact.emailCta': 'E-posta Gönder',
    'contact.sending': 'Gönderiliyor...',
    'contact.sent': 'Gönderildi',
    'contact.successNotice': 'İletişime geçtiğiniz için teşekkürler—mesajınız ulaştı, en kısa sürede dönüş yapacağım.',
    'contact.errorFallback': 'Şu anda doğrudan gönderilemedi. E-posta uygulamanızla gönderebilirsiniz:',
    'contact.openMailto': 'E-posta Uygulamasında Aç',
    'contact.errName': 'Lütfen adınızı girin.',
    'contact.errEmailReq': 'Lütfen e-posta adresinizi girin.',
    'contact.errEmailInvalid': 'Lütfen geçerli bir e-posta adresi girin.',
    'contact.errMsgReq': 'Lütfen projeniz hakkında kısaca bilgi verin.',
    'contact.errMsgShort': 'Lütfen en az 5 karakter yazın.',
    'contact.prefillSubjectPrefix': 'Proje Talebi',
    'contact.prefillStarter': 'Merhaba Ahmad, şu konuda bir proje hakkında görüşmek istiyorum:',
    'contact.whatsappGreeting': 'Merhaba Ahmad,',
  },
};

export const PublicPortfolioContext = createContext<PublicPortfolioContextType | undefined>(undefined);

export const PublicPortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<PortfolioLanguage>(() => {
    try {
      const saved = localStorage.getItem('advax_portfolio_lang');
      if (saved === 'ar' || saved === 'tr' || saved === 'en') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedServiceInquiry, setSelectedServiceInquiry] =
    useState<ServiceInquiryPrefill | null>(null);

  const requestServiceInquiry = React.useCallback((serviceName: string) => {
    setSelectedServiceInquiry({ serviceName, timestamp: Date.now() });
  }, []);

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  // Synchronize HTML dir and lang attributes
  useEffect(() => {
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', language);
    try {
      localStorage.setItem('advax_portfolio_lang', language);
    } catch {
      // ignore
    }
  }, [language, dir]);

  const setLanguage = (lang: PortfolioLanguage) => {
    setLanguageState(lang);
  };

  useEffect(() => {
    let isMounted = true;
    const fetchPortfolioData = async () => {
      try {
        setLoading(true);
        const [settingsRes, socialRes] = await Promise.all([
          api.get('/settings').catch(() => ({ data: { data: null } })),
          api.get('/social-links').catch(() => ({ data: { data: [] } })),
        ]);

        if (isMounted) {
          if (settingsRes.data?.data) {
            setSettings(settingsRes.data.data);
          }
          if (Array.isArray(socialRes.data?.data)) {
            setSocialLinks(socialRes.data.data);
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch public portfolio');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPortfolioData();

    return () => {
      isMounted = false;
    };
  }, []);

  const t = useMemo(() => {
    return (key: string): string => {
      return UI_DICTIONARY[language]?.[key] || UI_DICTIONARY.en[key] || key;
    };
  }, [language]);

  const value: PublicPortfolioContextType = useMemo(
    () => ({
      language,
      currentLanguage: language,
      setLanguage,
      dir,
      settings,
      socialLinks,
      loading,
      error,
      t,
      selectedServiceInquiry,
      requestServiceInquiry,
    }),
    [language, dir, settings, socialLinks, loading, error, t, selectedServiceInquiry, requestServiceInquiry]
  );

  return (
    <PublicPortfolioContext.Provider value={value}>
      {children}
    </PublicPortfolioContext.Provider>
  );
};

export const usePublicPortfolio = (): PublicPortfolioContextType => {
  const context = useContext(PublicPortfolioContext);
  if (!context) {
    throw new Error('usePublicPortfolio must be used within a PublicPortfolioProvider');
  }
  return context;
};
