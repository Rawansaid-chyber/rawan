// content.config.ts — single source of truth for all portfolio content

export const profile = {
  name: 'Rawan Said Al Siyabi',
  handle: 'rawan',
  role: 'Software Developer, QA & Application Security Specialist',
  currentlyAt: '360Remit',
  basedIn: 'Muscat, OM',
  writes: ['JavaScript', 'Swift', 'SQL', 'PHP', 'Python', 'MATLAB'],
  availability: 'available' as const,
  avatarUrl: '/profile-new.jpg',
  email: 'Rawan1172h@gmail.com',
  phone: '+968 79110606',
  phoneAlt: '+968 79427580',
  linkedin: 'https://www.linkedin.com/in/rawan-alsiyabi-732526295/',
  github: '',
};

export const about = {
  headline: 'Building digital services customers can trust.',
  subheadline: 'Software Developer, QA & Application Security Specialist in fintech.',
  paragraphs: [
    'I\u2019m a Software Developer, QA, and Application Security Specialist focused on building digital services people can trust. I hold a degree in Software Technology from Middle East College in collaboration with Coventry University, and I\u2019m currently continuing my studies in Information System Technology at Mazoon College.',
    'Today I help a licensed Omani fintech deliver a secure, fully digital way to send money abroad \u2014 designing front-end screens, testing every release end to end, and validating payments, APIs, and security controls. My background also spans government digital transformation and GIS platforms, and I bring a quality-first, secure-by-design mindset to everything I build.',
  ],
  skills: [
    { label: 'Front-End Development', percent: 85 },
    { label: 'Testing & QA', percent: 85 },
    { label: 'Security & API Testing', percent: 80 },
    { label: 'JavaScript', percent: 80 },
    { label: 'Python', percent: 75 },
    { label: 'PHP / SQL', percent: 75 },
    { label: 'Swift', percent: 65 },
    { label: 'ESRI GIS Pro', percent: 60 },
    { label: 'Digital Transformation', percent: 75 },
  ],
  tags: [
    { label: 'Muscat, OM', icon: 'MapPin' },
    { label: 'QA & Security', icon: 'Code2' },
    { label: 'Front-End Dev', icon: 'Smartphone' },
    { label: 'Fintech', icon: 'Globe' },
    { label: 'Hackathon Winner', icon: 'Trophy' },
  ],
};

export const timeline = [
  {
    role: 'Testing, Quality Assurance & Application Security Specialist',
    company: '360Remit',
    location: 'Muscat, OM',
    start: 'Oct 2025',
    end: 'Present',
    current: true,
    bullets: [
      'Design and develop front-end screens for the customer mobile app, so people can send money abroad in a few simple, clear steps.',
      'Test every release end to end — from registration and identity checks through to the money reaching the receiver — validating wallet transactions, card payments, and payment gateway integrations.',
      'Test the upcoming corporate platform (admin, staff, and client portals) built for business customers, and coordinate integration of an electronic KYB (company verification) service.',
      'Implement and verify security controls — authentication, sessions, access control, and secure APIs — across the app and Admin Portal.',
      'Keep the company audit-ready under its Oman licence with test reports, security evidence, release records, and regulatory progress reporting.',
      'Support day-to-day operations of the live platform, following production issues through with development and operations teams until resolved.',
    ],
  },
  {
    role: 'Digital Transformation Trainee',
    company: 'Ministry of Transport, Communications & IT',
    location: 'Muscat, OM',
    start: 'Nov 2023',
    end: 'Mar 2024',
    current: false,
    bullets: [
      'Monitored how far government institutions have progressed in digital transformation, including launched e-services and apps.',
      'Took part in field visits to government institutions, assessing progress against the ministry\u2019s evaluation indicators.',
      'Contributed to the ministry\u2019s institutional assessments and worked on the government Open Data Portal.',
      'Evaluated and presented workshop material on digital transformation, and studied national transformation policies to support adoption.',
    ],
  },
  {
    role: 'GIS Intern — Geo Oman Platform',
    company: 'Ministry of Housing & Urban Planning',
    location: 'Muscat, OM',
    start: 'Jun 2024',
    end: 'Jul 2024',
    current: false,
    bullets: [
      'Ran remote sensing and spatial analysis in ESRI GIS Pro to help planners understand valley (wadi) paths across Oman.',
      'Optimised Python code so results could feed into the national Geo Oman platform.',
    ],
  },
  {
    role: 'Space Program Intern',
    company: 'National Space Programme',
    location: 'Muscat, OM',
    start: 'Oct 2023',
    end: 'Nov 2023',
    current: false,
    bullets: [
      'Supported Oman\u2019s CubeSat project — monitoring the country\u2019s fish wealth from space — through project management and analytical work.',
    ],
  },
  {
    role: 'Game Development Bootcamp Participant',
    company: 'Omantel',
    location: 'Muscat, OM',
    start: 'Aug 2023',
    end: 'Aug 2023',
    current: false,
    bullets: [
      'Delivered a playable game in one week using Unity and CSS at an intensive bootcamp, building and shipping a working product under guidance from industry experts.',
    ],
  },
  {
    role: 'IT Support Technician',
    company: 'Middle East College',
    location: 'Muscat, OM',
    start: '2021',
    end: '2022',
    current: false,
    bullets: [
      'Kept staff and students working without interruption by providing campus-wide technical support.',
      'Carried out regular inspection and maintenance of hardware.',
    ],
  },
];

export const stack = {
  frontend: ['javascript', 'html5', 'css3', 'swift', 'typescript'],
  backend:  ['php', 'mysql', 'postgresql'],
  gis:      ['arcgis', 'python', 'postgresql'],
  tooling:  ['git', 'xcode', 'matlab', 'aws', 'unity', 'sass', 'latex', 'shell', 'office'],
};

// Icon slugs map to react-icons/si names or lucide-react names
export const stackIcons: Record<string, { label: string; color: string; siSlug?: string; lucideIcon?: string }> = {
  javascript: { label: 'JavaScript',  color: '#f7df1e', siSlug: 'SiJavascript' },
  html5:      { label: 'HTML5',       color: '#e34f26', siSlug: 'SiHtml5' },
  css3:       { label: 'CSS3',        color: '#1572b6', siSlug: 'SiCss3' },
  swift:      { label: 'Swift',       color: '#fa7343', siSlug: 'SiSwift' },
  typescript: { label: 'TypeScript',  color: '#3178c6', siSlug: 'SiTypescript' },
  php:        { label: 'PHP',         color: '#777bb4', siSlug: 'SiPhp' },
  mysql:      { label: 'MySQL',       color: '#4479a1', siSlug: 'SiMysql' },
  postgresql: { label: 'PostgreSQL',  color: '#4169e1', siSlug: 'SiPostgresql' },
  arcgis:     { label: 'ArcGIS Pro',  color: '#2c7bb6', siSlug: 'SiEsri' },
  python:     { label: 'Python',      color: '#3776ab', siSlug: 'SiPython' },
  git:        { label: 'Git',         color: '#f05032', siSlug: 'SiGit' },
  xcode:      { label: 'Xcode',       color: '#147efb', siSlug: 'SiXcode' },
  matlab:     { label: 'MATLAB',      color: '#e16737' },
  aws:        { label: 'AWS Cloud',   color: '#ff9900' },
  unity:      { label: 'Unity',       color: '#ffffff', siSlug: 'SiUnity' },
  sass:       { label: 'SASS/LESS',   color: '#cc6699', siSlug: 'SiSass' },
  latex:      { label: 'LaTeX',       color: '#008080', siSlug: 'SiLatex' },
  shell:      { label: 'Shell Scripting', color: '#4eaa25', siSlug: 'SiGnubash' },
  office:     { label: 'Microsoft Office', color: '#d83b01' },
};

export const projects = [
  {
    id: 'telal-erp',
    title: 'Telal Al-Bidaya ERP Suite',
    namespace: 'property.erp.legal',
    description:
      'Full-stack engineering for a live bilingual (Arabic/English) property management and legal-vault ERP. Built FastAPI backend services, financial ledger logic, tenant CRM modules, and automated email integrations for Telal Al-Bidaya Real Estate.',
    tags: ['Next.js', 'FastAPI', 'Full-Stack', 'ERP'],
    badge: '26+ Modules',
    badgeColor: 'amber',
    icon: 'Globe',
    image: null,
  },
  {
    id: 'mazoon',
    title: 'Mazoon Dairy App',
    namespace: 'graduation.project',
    description:
      'Full-stack mobile application built for Mazoon Dairy Company as a graduation project. Earned a grade of 90% — designed, developed, and deployed end-to-end.',
    tags: ['Swift', 'iOS', 'Full-Stack', 'Graduation'],
    badge: '90% Grade',
    badgeColor: 'amber',
    icon: 'Smartphone',
    image: '/images/team__my_works__034.jpg',
  },
  {
    id: 'coinedge',
    title: 'COIN EDGE',
    namespace: 'nbo.hackathon',
    description:
      'Fintech platform built at the NBO Financial Startups Hackathon. Secured 3rd place — a Bank Accelerators entry combining coding and design under competition pressure.',
    tags: ['Fintech', 'Hackathon', 'JavaScript', 'Figma'],
    badge: '🥉 3rd Place',
    badgeColor: 'amber',
    icon: 'Trophy',
    image: '/images/hackathon__nbo_financial_startups_hackathon_th__065.jpg',
  },
  {
    id: 'nds-water',
    title: 'NDS Water GIS Platform',
    namespace: 'arcgis.enterprise.web',
    description:
      'Developed a live GIS web portal tracking 205.4k km of water network in Salalah. Built and published ArcGIS dashboards showing valves, hydrants, service connections, and pump stations in real-time.',
    tags: ['ArcGIS Enterprise', 'Dashboards', 'Web GIS', 'GIS'],
    badge: '205k km network',
    badgeColor: 'teal',
    icon: 'Globe',
    image: '/images/team__my_works__061.jpg',
  },
  {
    id: 'arcgis-enterprise',
    title: 'Geo Solutions ArcGIS Portal',
    namespace: 'arcgis.enterprise.admin',
    description:
      'Administered and configured the Geo Solutions ArcGIS Enterprise organization portal. Managed layers, galleries, and user access for the national GIS infrastructure team.',
    tags: ['ArcGIS Enterprise', 'Admin', 'GIS', 'Spatial Data'],
    badge: null,
    badgeColor: 'teal',
    icon: 'MapPin',
    image: '/images/team__my_works__048.jpg',
  },
  {
    id: 'gis-salalah',
    title: 'GIS Water Tracking — Salalah',
    namespace: 'arcgis.infrastructure',
    description:
      'Water network mapping project for Salalah. Mapped valves, hydrants, and service connections at device level using ArcGIS Pro; resolved coordinate system mismatches and published web layers.',
    tags: ['ArcGIS Pro', 'ArcGIS Enterprise', 'Spatial Data', 'GIS'],
    badge: null,
    badgeColor: 'teal',
    icon: 'MapPin',
    image: '/images/project__water_tracking_project_salalah__050.jpg',
  },
  {
    id: 'geo-oman',
    title: 'Geo Oman Valley Mapping',
    namespace: 'remote.sensing',
    description:
      'Remote-sensing study of Omani valley paths using satellite imagery and ArcGIS Pro. Corrected Python scripts to connect spatial layers to the national Geo Oman web platform.',
    tags: ['Remote Sensing', 'Python', 'ArcGIS', 'Geo Oman'],
    badge: null,
    badgeColor: 'teal',
    icon: 'Globe',
    image: '/images/project__tracking_project_salalah__057.jpg',
  },
];


export const interests = [
  {
    namespace: 'arcgis.mapping',
    title: 'GIS & Spatial Analysis',
    description: 'Turning raw coordinates into meaningful maps — from water networks to valley paths.',
    icon: 'Map',
    interactive: true, // → GIS Coordinate Converter widget
  },
  {
    namespace: 'ios.dev',
    title: 'iOS Development',
    description: 'Building native iPhone apps with Swift — from architecture to App Store.',
    icon: 'Smartphone',
    interactive: false,
  },
  {
    namespace: 'ux.design',
    title: 'UI / UX Design',
    description: 'Designing interfaces in Figma before writing a single line of code.',
    icon: 'Layers',
    interactive: false,
  },
];

export const education = [
  {
    degree: 'Information System Technology',
    institution: 'Mazoon College',
    start: '2025',
    end: '2027',
    status: 'expected' as const,
  },
  {
    degree: 'Software Technology',
    institution: 'Middle East College in collaboration with Coventry University',
    start: '2020',
    end: '2023',
    status: 'degree' as const,
  },
];

export const strengths = [
  'Analytical Thinking',
  'Problem Solving',
  'Attention to Detail',
  'Cross-functional Collaboration',
  'Regulatory Awareness',
  'Security Mindset',
];

export const community = [
  { label: 'Community', description: 'AI learning and professional development participation; regular attendee of programming and AI technology conferences.' },
  { label: 'Membership', description: 'Member of ESGRS with interest in GIS and remote sensing fields.' },
];

export const certificates = [
  { date: 'Dec 2023', title: 'Cloud foundations and practical platform understanding (certified training)' },
  { date: 'Nov 2023', title: 'Healthcare-focused emerging technologies (online webinar)' },
  { date: 'Sep 2023', title: 'HTML5, CSS3, and JavaScript (Udemy)' },
  { date: 'Apr 2023', title: 'Professional JavaScript development (Udemy)' },
];

export const travel = {
  visited: [
    { lat: 23.5880, lng: 58.3829, label: 'Muscat, Oman' },
    { lat: 17.0151, lng: 54.0924, label: 'Salalah, Oman' },
    { lat: 22.9336, lng: 57.5300, label: 'Nizwa, Oman' },
    { lat: 25.2048, lng: 55.2708, label: 'Dubai, UAE' },
    { lat: 24.7136, lng: 46.6753, label: 'Riyadh, Saudi Arabia' },
    { lat: 52.2297, lng: 21.0122, label: 'Warsaw, Poland' },
    { lat: 52.5200, lng: 13.4050, label: 'Berlin, Germany' },
    { lat: 48.2082, lng: 16.3738, label: 'Vienna, Austria' },
    { lat: 48.8566, lng: 2.3522,  label: 'Paris, France' },
  ],
};

export const theme = {
  default: 'amber',
  options: ['amber', 'violet', 'teal', 'rose'] as const,
};

export type ThemeName = (typeof theme.options)[number];
