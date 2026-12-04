export type ScreenshotMeta = {
  id: string;
  alt: string;
  caption: string;
  page: string;
};

export const SCREENSHOTS: ScreenshotMeta[] = [
  { id: '03-add-class', alt: 'Add Class screen with class name field and O-Level or A-Level selector', caption: 'Create a class and choose its level.', page: 'Student Management' },
  { id: '04-home-classes', alt: 'ShuleBomba home screen showing two classes and student counts', caption: 'All your classes on the home screen.', page: 'Home' },
  { id: '05-class-view', alt: 'Class view with attendance, tests, roster and scores actions', caption: 'Open a class to reach every action.', page: 'How It Works' },
  { id: '06-add-student', alt: 'Add Student screen with name, sex and registration fields plus Excel import', caption: 'Add students manually or import from Excel.', page: 'Student Management' },
  { id: '09-attendance-date', alt: 'Date picker for choosing an attendance date', caption: 'Pick the date for rollcall.', page: 'Attendance' },
  { id: '10-attendance-statuses', alt: 'Attendance table with present, absent and sick statuses', caption: 'Mark present, absent or sick.', page: 'Attendance' },
  { id: '11-save-confirm', alt: 'Save Attendance confirmation dialog', caption: 'Confirm before saving the rollcall.', page: 'Attendance' },
  { id: '12-attendance-locked', alt: 'Saved attendance with disabled status controls', caption: 'Saved attendance is locked.', page: 'Attendance' },
  { id: '13-saved-rollcall', alt: 'Saved attendance screen for a chosen date', caption: 'Review saved attendance by date.', page: 'Attendance' },
  { id: '14-saved-dates', alt: 'List of dates where attendance was taken with counts', caption: 'Every saved date, with totals.', page: 'Attendance' },
  { id: '16-add-test', alt: 'Add Test Scores screen with subject and test name fields', caption: 'Create a test under a subject.', page: 'Academic Records' },
  { id: '17-test-scores', alt: 'Test score entry with marks for four students', caption: 'Enter marks for the whole class.', page: 'Academic Records' },
  { id: '18-test-saved', alt: 'Test Score table showing marks for each student', caption: 'Review scores in one table.', page: 'Academic Records' },
  { id: '19-academic-records-list', alt: 'Academic Records list with saved class results', caption: 'Saved class results, ready to reopen.', page: 'Academic Records' },
  { id: '20-create-record-select', alt: 'New Academic Record screen with test selection', caption: 'Choose the tests to include.', page: 'Academic Records' },
  { id: '21-create-record-selected', alt: 'Academic record form with a test selected and record name entered', caption: 'Name the record and select scores.', page: 'Academic Records' },
  { id: '21b-create-record-preview', alt: 'Academic record preview table with totals and averages', caption: 'Preview totals, averages and grades.', page: 'Academic Records' },
  { id: '22-academic-record-detail', alt: 'Saved academic record showing marks, totals and averages', caption: 'Open a saved academic record.', page: 'Academic Records' },
  { id: '23-grade-system', alt: 'Grade System screen showing O-Level and A-Level grade bands', caption: 'Grade bands for each class level.', page: 'Academic Records' },
  { id: '24-exports', alt: 'Export Attendance screen with PDF, Excel and Word options', caption: 'Export to PDF, Excel or Word.', page: 'Attendance' },
  { id: '25-export-range', alt: 'Date range picker for attendance exports', caption: 'Choose the export date range.', page: 'Attendance' },
  { id: '27-settings', alt: 'Settings screen with profile, classes, preferences and about', caption: 'Profile, classes and preferences.', page: 'User Guide' },
  { id: '28-app-preferences', alt: 'App preferences with light, dark and system theme options', caption: 'Switch between light and dark themes.', page: 'User Guide' },
  { id: '29-manage-classes', alt: 'Manage Classes screen with class list and subjects', caption: 'Manage classes and subjects.', page: 'User Guide' },
  { id: '30-account', alt: 'Edit Profile screen with username and school name', caption: 'Update your teacher profile.', page: 'User Guide' },
  { id: '31-about-app', alt: 'About ShuleBomba screen with mission and features', caption: 'About ShuleBomba inside the app.', page: 'About' },
  { id: '32-dark-home', alt: 'ShuleBomba home screen', caption: 'A clear, simple home screen.', page: 'Features' },
];

export const SCREENSHOT_BY_ID: Record<string, ScreenshotMeta> = Object.fromEntries(
  SCREENSHOTS.map((shot) => [shot.id, shot]),
);
