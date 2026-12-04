export type Feature = {
  key: string;
  title: string;
  summary: string;
  description: string;
  icon: string;
  color: string;
  href: string;
  screenshot: string;
  bullets: string[];
};

export const FEATURES: Feature[] = [
  {
    key: 'classes',
    title: 'Multiple classes, one profile',
    summary: 'Keep every class organised under one teacher profile.',
    description:
      'Create as many classes as you teach and switch between them from the home screen. Each class keeps its own roster, subjects, tests and records.',
    icon: 'users',
    color: '#2563EB',
    href: '/student-management',
    screenshot: '04-home-classes',
    bullets: [
      'O-Level and A-Level class types',
      'Class-by-class student counts',
      'Rename, update or delete classes',
    ],
  },
  {
    key: 'attendance',
    title: 'Fast daily attendance',
    summary: 'Mark a full class in seconds with three clear statuses.',
    description:
      'Open a class, pick the date and mark each student present, absent or sick. Save the rollcall when you are done — no internet needed.',
    icon: 'clipboard',
    color: '#16A34A',
    href: '/attendance',
    screenshot: '10-attendance-statuses',
    bullets: [
      'Present, absent and sick statuses',
      'Date picker for any school day',
      'Saved records grouped by date',
    ],
  },
  {
    key: 'locked',
    title: 'Saved records are protected',
    summary: 'Rollcall locks after saving so it cannot change silently.',
    description:
      'Once attendance is saved, the records are locked. If a correction is needed, the teacher unlocks the entry with the account password within the allowed edit window.',
    icon: 'lock',
    color: '#D97706',
    href: '/attendance',
    screenshot: '12-attendance-locked',
    bullets: [
      'Prevents accidental edits',
      'Password-gated corrections',
      'Clear locked state on screen',
    ],
  },
  {
    key: 'students',
    title: 'Student lists without paperwork',
    summary: 'Add students by hand or import a full class from Excel.',
    description:
      'Keep names, sex and registration numbers in one clean roster. Download the Excel template, fill it in and import the whole class at once.',
    icon: 'userPlus',
    color: '#7C3AED',
    href: '/student-management',
    screenshot: '06-add-student',
    bullets: [
      'Manual add and edit',
      'Excel template and bulk import',
      'Duplicate registration numbers skipped',
    ],
  },
  {
    key: 'tests',
    title: 'Tests, subjects and scores',
    summary: 'Record marks per subject and review them in one table.',
    description:
      'Create a test under a subject, enter marks for each student and revisit the scores later. Subjects keep every test organised.',
    icon: 'barChart',
    color: '#0891B2',
    href: '/academic-records',
    screenshot: '17-test-scores',
    bullets: [
      'Subject-based tests',
      'Marks for the whole class',
      'Editable score tables',
    ],
  },
  {
    key: 'records',
    title: 'Academic records and positions',
    summary: 'Turn test scores into a clean class results sheet.',
    description:
      'Choose the tests to include, preview totals, averages and grade positions, then save the record for later or print it.',
    icon: 'graduation',
    color: '#2563EB',
    href: '/academic-records',
    screenshot: '22-academic-record-detail',
    bullets: [
      'O-Level and A-Level grade bands',
      'Totals, averages and positions',
      'Preview before saving',
    ],
  },
  {
    key: 'exports',
    title: 'PDF, Excel and Word exports',
    summary: 'Share attendance and class reports in the format you need.',
    description:
      'Export saved attendance for a class and date range as a print-ready PDF, a spreadsheet or an editable Word document.',
    icon: 'file',
    color: '#DC2626',
    href: '/attendance',
    screenshot: '24-exports',
    bullets: [
      'Print-ready PDF reports',
      'Excel spreadsheets by date',
      'Editable Word documents',
    ],
  },
  {
    key: 'offline',
    title: 'Offline and private',
    summary: 'Your records stay on your device, not on a server.',
    description:
      'ShuleBomba has no cloud account and no mandatory server. The app stores your teaching records locally and only shares files when you choose to export them.',
    icon: 'shield',
    color: '#0F766E',
    href: '/privacy',
    screenshot: '31-about-app',
    bullets: [
      'No website login required',
      'No cloud upload',
      'Light and dark themes',
    ],
  },
];

export const FEATURE_ICON_KEYS = FEATURES.map((feature) => feature.icon);
