export type Lang = 'en' | 'ar';

export const translations = {
  en: {
    // ── Global ──────────────────────────────────────────────────
    available:        'Available for work',
    fresh_graduate:   'Fresh Graduate',
    lang_toggle:      'عربي',

    // ── Hero ────────────────────────────────────────────────────
    hero_role:        'Software Developer, QA & Application Security Specialist',
    hero_bio:         'Software Developer, QA, and Application Security Specialist building digital services customers can trust — currently helping a licensed Omani fintech deliver secure, reliable money transfers abroad.',
    hero_cta_contact: '$ run contact.ts',
    hero_cta_stack:   'view stack {}',
    hero_live_badge:  'preview.tsx — live',
    hero_quick_ref:   '// quick.ref',

    // ── About ───────────────────────────────────────────────────
    about_file:       '/** about.ts — who\'s running this process */',
    about_heading_1:  'Building digital services',
    about_heading_2:  'customers can trust.',
    about_bio_1:      'I\u2019m a Software Developer, QA, and Application Security Specialist focused on building digital services people can trust. I hold a degree in Software Technology from Middle East College in collaboration with Coventry University, and I\u2019m currently continuing my studies in Information System Technology at Mazoon College.',
    about_bio_2:      'Today I help a licensed Omani fintech deliver a secure, fully digital way to send money abroad — designing front-end screens, testing every release end to end, and validating payments, APIs, and security controls. My background also spans government digital transformation and GIS platforms, and I bring a quality-first, secure-by-design mindset to everything I build.',
    about_bio_3:      'When I\'m not writing code, I\'m mapping something.',
    about_proficiency: '// proficiency.map()',
    about_skills: {
      'Front-End Development':   'Front-End Development',
      'Testing & QA':            'Testing & QA',
      'Security & API Testing':  'Security & API Testing',
      'JavaScript':              'JavaScript',
      'Python':                  'Python',
      'PHP / SQL':               'PHP / SQL',
      'Swift':                   'Swift',
      'ESRI GIS Pro':            'ESRI GIS Pro',
      'Digital Transformation':  'Digital Transformation',
    },
    about_tags: {
      'Muscat, OM':        'Muscat, OM',
      'QA & Security':     'QA & Security',
      'Front-End Dev':     'Front-End Dev',
      'Fintech':           'Fintech',
      'Hackathon Winner':  'Hackathon Winner',
    },
    about_timeline_label: '// career.timeline()',
    about_photos_label:   '// rawan.photos()',
    photo_ministry:       'Ministry of Transport',
    photo_gis:            'GIS Workstation',
    photo_intern:         'Oct–Nov 2023 Internship',
    photo_motcit:         'MOTCIT Event',

    // ── Stack ───────────────────────────────────────────────────
    stack_file:       '// stack.config.ts — what this machine runs on',
    stack_heading:    'Tech Stack',
    stack_frontend:   'frontend',
    stack_backend:    'backend',
    stack_gis:        'gis',
    stack_tooling:    'tooling',

    // ── Portfolio ───────────────────────────────────────────────
    portfolio_file:   '// portfolio.ts — shipped work',
    portfolio_heading:'Selected',
    portfolio_accent: 'Projects',

    // ── Offline ─────────────────────────────────────────────────
    offline_file:     '// offline.notes.ts — process running outside of work hours',
    offline_heading:  'mode',
    offline_accent:   'Off-hours',
    offline_gis_label:'GIS Coordinate Converter',
    offline_input_ph: 'Enter latitude (e.g. 23.5880)',
    offline_input2_ph:'Enter longitude (e.g. 58.3829)',
    offline_convert:  'Convert',
    offline_result:   'DMS Result',

    // ── World ───────────────────────────────────────────────────
    world_file:       '$ render world.ts',
    world_heading:    'Places I’ve',
    world_accent:     'mapped',
    world_locations:  'locations',
    world_oman_based: 'Oman-based',

    // ── Resume ──────────────────────────────────────────────────
    resume_file:      '$ cat Rawan_Said_Alsiyabi_CV.pdf',
    resume_title:     'resume',
    resume_download:  'Download CV',
    resume_open_tab:  'Open in new tab',
    resume_preview:   'Full CV with education, experience, projects, and certifications.',

    // ── Contact ─────────────────────────────────────────────────
    contact_file:     '$ run contact.ts',
    contact_heading:  'Let’s',
    contact_accent:   'connect',
    contact_subtitle: 'Available for full-time roles, freelance QA & security work, or just a good conversation about building trustworthy software.',
    contact_email:    'Email',
    contact_linkedin: 'LinkedIn',
    contact_phone:    'Phone',
    contact_location: 'Muscat, Oman',
    contact_location_label: 'Location',
    contact_note:     '// Response time: usually within 24h',
  },

  ar: {
    // ── Global ──────────────────────────────────────────────────
    available:        'متاحة للعمل',
    fresh_graduate:   'خريجة حديثة',
    lang_toggle:      'EN',

    // ── Hero ────────────────────────────────────────────────────
    hero_role:        'مطوّرة برمجيات ومختصة ضمان جودة وأمان تطبيقات',
    hero_bio:         'مطوّرة برمجيات ومختصة ضمان جودة وأمان تطبيقات، أبني خدمات رقمية يثق بها العملاء — أساعد حالياً شركة تحويل مالي عُمانية مرخّصة على تقديم تحويلات مالية آمنة وموثوقة للخارج.',
    hero_cta_contact: '$ run contact.ts',
    hero_cta_stack:   'عرض المهارات {}',
    hero_live_badge:  'preview.tsx — مباشر',
    hero_quick_ref:   '// مرجع سريع',

    // ── About ───────────────────────────────────────────────────
    about_file:       '/** about.ts — من تكون هذه المطوّرة */',
    about_heading_1:  'أبني خدمات رقمية',
    about_heading_2:  'يثق بها العملاء.',
    about_bio_1:      'أنا مطوّرة برمجيات ومختصة ضمان جودة وأمان تطبيقات، أركّز على بناء خدمات رقمية يثق بها الناس. أحمل درجة في تقنية البرمجيات من كلية الشرق الأوسط بالشراكة مع جامعة كوفنتري، وأواصل حالياً دراستي في تقنية نظم المعلومات بكلية مزون.',
    about_bio_2:      'أساعد اليوم شركة تحويل مالي عُمانية مرخّصة على تقديم طريقة رقمية آمنة بالكامل لإرسال الأموال للخارج — من خلال تصميم شاشات الواجهة الأمامية، واختبار كل إصدار من البداية للنهاية، والتحقق من المدفوعات وواجهات البرمجة وضوابط الأمان. تمتد خبرتي أيضاً إلى التحول الرقمي الحكومي ومنصات نظم المعلومات الجغرافية، وأحرص دائماً على عقلية الجودة أولاً والأمان بالتصميم في كل ما أبنيه.',
    about_bio_3:      'حين لا أكتب كوداً، أرسم خرائط.',
    about_proficiency: '// خريطة.المهارات()',
    about_skills: {
      'Front-End Development':   'تطوير الواجهة الأمامية',
      'Testing & QA':            'الاختبار وضمان الجودة',
      'Security & API Testing':  'اختبار الأمان وواجهات البرمجة',
      'JavaScript':              'JavaScript',
      'Python':                  'Python',
      'PHP / SQL':               'PHP / SQL',
      'Swift':                   'Swift',
      'ESRI GIS Pro':            'ESRI GIS Pro',
      'Digital Transformation':  'التحول الرقمي',
    },
    about_tags: {
      'Muscat, OM':        'مسقط، عُمان',
      'QA & Security':     'جودة وأمان',
      'Front-End Dev':     'مطوّرة واجهات',
      'Fintech':           'تقنية مالية',
      'Hackathon Winner':  'فائزة بهاكاثون',
    },
    about_timeline_label: '// المسيرة.المهنية()',
    about_photos_label:   '// صور.روان()',
    photo_ministry:       'وزارة النقل',
    photo_gis:            'محطة عمل GIS',
    photo_intern:         'تدريب أكتوبر–نوفمبر 2023',
    photo_motcit:         'فعالية وزارة النقل',

    // ── Stack ───────────────────────────────────────────────────
    stack_file:       '// stack.config.ts — ما تعمل به هذه الآلة',
    stack_heading:    'الأدوات التقنية',
    stack_frontend:   'الواجهة الأمامية',
    stack_backend:    'الخلفية',
    stack_gis:        'نظم معلومات جغرافية',
    stack_tooling:    'أدوات',

    // ── Portfolio ───────────────────────────────────────────────
    portfolio_file:   '// portfolio.ts — أعمال منجزة',
    portfolio_heading:'مشاريع',
    portfolio_accent: 'مختارة',

    // ── Offline ─────────────────────────────────────────────────
    offline_file:     '// offline.notes.ts — عملية تعمل خارج ساعات الدوام',
    offline_heading:  'وضع',
    offline_accent:   'خارج الدوام',
    offline_gis_label:'محوّل إحداثيات GIS',
    offline_input_ph: 'أدخل خط العرض (مثال: 23.5880)',
    offline_input2_ph:'أدخل خط الطول (مثال: 58.3829)',
    offline_convert:  'تحويل',
    offline_result:   'نتيجة DMS',

    // ── World ───────────────────────────────────────────────────
    world_file:       '$ render world.ts',
    world_heading:    'أماكن',
    world_accent:     'رسمتُها',
    world_locations:  'مواقع',
    world_oman_based: 'مقرّها عُمان',

    // ── Resume ──────────────────────────────────────────────────
    resume_file:      '$ cat Rawan_Said_Alsiyabi_CV.pdf',
    resume_title:     'السيرة الذاتية',
    resume_download:  'تحميل السيرة الذاتية',
    resume_open_tab:  'فتح في تبويب جديد',
    resume_preview:   'السيرة الذاتية الكاملة تتضمن التعليم والخبرات والمشاريع والشهادات.',

    // ── Contact ─────────────────────────────────────────────────
    contact_file:     '$ run contact.ts',
    contact_heading:  'لنبدأ',
    contact_accent:   'التواصل',
    contact_subtitle: 'متاحة للوظائف الكاملة، وأعمال الجودة والأمان الحرة، أو حتى محادثة جيدة عن بناء برمجيات موثوقة.',
    contact_email:    'البريد الإلكتروني',
    contact_linkedin: 'لينكدإن',
    contact_phone:    'الهاتف',
    contact_location: 'مسقط، عُمان',
    contact_location_label: 'الموقع',
    contact_note:     '// وقت الرد: عادةً خلال 24 ساعة',
  },
} as const;

export type TranslationKeys = keyof typeof translations.en;
