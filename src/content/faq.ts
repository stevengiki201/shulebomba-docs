export type FaqItem = {
  question: string;
  answer: string;
  category?: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is ShuleBomba?',
    answer:
      'ShuleBomba is an offline-first class management app for teachers. It keeps multiple classes, student lists, attendance, test scores and academic records in one place on your phone.',
    category: 'Basics',
  },
  {
    question: 'Who is ShuleBomba for?',
    answer:
      'It is built for primary and secondary school teachers who need a fast, reliable way to take rollcall and keep class records without depending on internet access.',
    category: 'Basics',
  },
  {
    question: 'Does ShuleBomba need internet?',
    answer:
      'No. The app is designed to work 100% offline. You can create classes, add students, take attendance, record scores and build academic records without a connection.',
    category: 'Offline',
  },
  {
    question: 'Is my data sent to a server?',
    answer:
      'No. ShuleBomba has no cloud account and no mandatory server. Records are stored locally on your device. Data leaves the app only when you choose to export or share a file.',
    category: 'Privacy',
  },
  {
    question: 'Can I manage more than one class?',
    answer:
      'Yes. One teacher profile can hold multiple classes. Each class has its own students, subjects, tests and academic records, and you switch between them from the home screen.',
    category: 'Classes',
  },
  {
    question: 'How do I add a whole class quickly?',
    answer:
      'Open Add Student, choose Get template, fill the Excel sheet and use Import file. The importer reads Full Name, Sex and Registration No, skips blank names and ignores duplicate registration numbers.',
    category: 'Students',
  },
  {
    question: 'Why is saved attendance locked?',
    answer:
      'Locking prevents silent changes after rollcall has been saved. If you need to correct a saved record, the app asks for the account password within the allowed edit window.',
    category: 'Attendance',
  },
  {
    question: 'What do present, absent and sick mean?',
    answer:
      'Present means the student attended, absent means they did not, and sick records a health-related absence. All three statuses are saved with the selected date.',
    category: 'Attendance',
  },
  {
    question: 'Can I print attendance or class results?',
    answer:
      'Yes. The Exports screen creates print-ready PDF files, Excel spreadsheets and editable Word documents for a selected class and date range.',
    category: 'Reports',
  },
  {
    question: 'How are grades calculated?',
    answer:
      'Academic records use the grade bands for the class level. O-Level and A-Level each have their own scale; you can review the exact bands in Settings → Grade System inside the app.',
    category: 'Academic records',
  },
  {
    question: 'Is there a fee or subscription?',
    answer:
      'ShuleBomba is free to use. There are no hidden costs or subscriptions in the app, and no account is required to keep your class records.',
    category: 'Basics',
  },
  {
    question: 'How do I delete my data?',
    answer:
      'You can delete your account from Settings → Delete Account. Because data is local, clearing the app storage or uninstalling the app also removes the teacher profile and all class records not exported elsewhere.',
    category: 'Privacy',
  },
  {
    question: 'Where can I get the app?',
    answer:
      'ShuleBomba is available on Google Play for Android. Use the Download button on this site to open the Play Store listing.',
    category: 'Downloads',
  },
  {
    question: 'How do I report a problem?',
    answer:
      'For app support, use the developer contact listed on Google Play. For problems with this documentation site, open an issue on the shulebomba-docs GitHub repository.',
    category: 'Support',
  },
];

export const FAQ_CATEGORIES = Array.from(new Set(FAQ_ITEMS.map((item) => item.category).filter(Boolean))) as string[];
