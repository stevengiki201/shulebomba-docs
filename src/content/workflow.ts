export type WorkflowStep = {
  number: string;
  title: string;
  description: string;
  details: string[];
  screenshot?: string;
  href?: string;
};

export const WORKFLOW: WorkflowStep[] = [
  {
    number: '01',
    title: 'Create your teacher profile',
    description:
      'Open ShuleBomba for the first time and set your school name, username and password. Everything is stored on the device.',
    details: ['School name appears on the home screen', 'Password protects saved-record edits', 'No server account is created'],
    screenshot: '30-account',
  },
  {
    number: '02',
    title: 'Add your first class',
    description:
      'Create a class and choose O-Level or A-Level. Repeat for every class you teach — they all sit under one profile.',
    details: ['Give the class a clear name', 'Choose the correct class level', 'Switch classes from the home screen'],
    screenshot: '03-add-class',
    href: '/student-management',
  },
  {
    number: '03',
    title: 'Add or import students',
    description:
      'Add students one at a time, or download the Excel template and import a full class list at once.',
    details: ['Full name, sex and registration number', 'Blank names are skipped', 'Duplicate registration numbers are skipped'],
    screenshot: '06-add-student',
    href: '/student-management',
  },
  {
    number: '04',
    title: 'Take daily attendance',
    description:
      'Open Attendance, pick the date and mark each student present, absent or sick. Rows show the current status for the selected date.',
    details: ['Date picker for any school day', 'Three clear statuses', 'Works entirely offline'],
    screenshot: '10-attendance-statuses',
    href: '/attendance',
  },
  {
    number: '05',
    title: 'Save and lock the rollcall',
    description:
      'Tap Save Attendance and confirm. The saved record is locked so it cannot be changed silently later.',
    details: ['Confirmation before saving', 'Saved rows become read-only', 'Corrections need the account password'],
    screenshot: '11-save-confirm',
    href: '/attendance',
  },
  {
    number: '06',
    title: 'Record tests and scores',
    description:
      'Create a test under a subject and enter marks for each student. Open Test Score to review the class table.',
    details: ['Subjects keep tests organised', 'Marks are saved per student', 'Review scores any time'],
    screenshot: '17-test-scores',
    href: '/academic-records',
  },
  {
    number: '07',
    title: 'Build an academic record',
    description:
      'Select the tests to include, preview totals, averages and positions, then generate the class results sheet.',
    details: ['Choose test scores', 'Rename columns before preview', 'Save the record for later'],
    screenshot: '21b-create-record-preview',
    href: '/academic-records',
  },
  {
    number: '08',
    title: 'Export and back up',
    description:
      'Export attendance or class reports to PDF, Excel or Word, then save or share the file wherever you keep backups.',
    details: ['Choose a class and date range', 'Pick the export format', 'Keep exported files safe'],
    screenshot: '24-exports',
    href: '/attendance',
  },
];
