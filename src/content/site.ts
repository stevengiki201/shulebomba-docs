export type NavItem = {
  label: string;
  href: string;
  description?: string;
  group?: 'primary' | 'guide' | 'more';
};

export const SITE = {
  name: 'ShuleBomba',
  wordmark: 'ShuleBomba',
  kicker: 'Documentation',
  tagline: 'Offline-first class management for teachers',
  description:
    'ShuleBomba helps teachers manage classes, students, attendance, tests and academic reports without an internet connection.',
  longDescription:
    'ShuleBomba is an offline-first class management app for teachers. One teacher profile can manage multiple classes, student lists, rollcall, test scores and printable academic records — all stored locally on the device.',
  url: 'https://stevengiki201.github.io/shulebomba-docs',
  basePath: '/shulebomba-docs',
  version: '1.0.3',
  playStore: 'https://play.google.com/store/apps/details?id=app.ShuleBomba.com',
  playStorePackage: 'app.ShuleBomba.com',
  github: 'https://github.com/stevengiki201',
  linkedin: 'https://www.linkedin.com/in/steven-giki-704334399/',
  repo: 'https://github.com/stevengiki201/shulebomba-docs',
  readme: 'https://github.com/stevengiki201/shulebomba-docs/blob/main/README.md',
  issues: 'https://github.com/stevengiki201/shulebomba-docs/issues',
  developer: {
    name: 'Steven Fabian Giki',
    shortName: 'Steven Giki',
    role: 'Developer of ShuleBomba',
    github: 'https://github.com/stevengiki201',
    linkedin: 'https://www.linkedin.com/in/steven-giki-704334399/',
    location: 'Tanzania',
  },
  year: 2026,
};

export const NAV: NavItem[] = [
  { label: 'Home', href: '/', group: 'primary' },
  { label: 'Features', href: '/features', group: 'primary' },
  { label: 'How It Works', href: '/how-it-works', group: 'primary' },
  { label: 'User Guide', href: '/user-guide', group: 'primary' },
  { label: 'Downloads', href: '/downloads', group: 'primary' },
  { label: 'About', href: '/about', group: 'primary' },
  { label: 'Attendance', href: '/attendance', group: 'guide', description: 'Take and save rollcall' },
  { label: 'Student Management', href: '/student-management', group: 'guide', description: 'Manage class lists' },
  { label: 'Academic Records', href: '/academic-records', group: 'guide', description: 'Tests, scores and reports' },
  { label: 'Privacy', href: '/privacy', group: 'more', description: 'Data handling and privacy' },
  { label: 'FAQ', href: '/faq', group: 'more', description: 'Frequently asked questions' },
  { label: 'Contact', href: '/contact', group: 'more', description: 'Support and developer information' },
];

export const PRIMARY_NAV = NAV.filter((item) => item.group === 'primary');
export const GUIDE_NAV = NAV.filter((item) => item.group === 'guide');
export const MORE_NAV = NAV.filter((item) => item.group === 'more');
export const FOOTER_GROUPS: { title: string; items: NavItem[] }[] = [
  { title: 'Product', items: [NAV[1], NAV[2], NAV[4], NAV[9]] },
  { title: 'User guide', items: [NAV[3], NAV[6], NAV[7], NAV[8]] },
  { title: 'Company', items: [NAV[5], NAV[10], NAV[11]] },
];

export const QUICK_LINKS = [
  { label: 'Take attendance', href: '/attendance', icon: 'clipboard' },
  { label: 'Manage students', href: '/student-management', icon: 'users' },
  { label: 'Build academic records', href: '/academic-records', icon: 'graduation' },
  { label: 'Export reports', href: '/user-guide', icon: 'file' },
];

export const STATS = [
  { value: '100%', label: 'Offline by design' },
  { value: '3', label: 'Export formats' },
  { value: 'O & A', label: 'Class levels' },
  { value: 'v1.0.3', label: 'Current version' },
];
