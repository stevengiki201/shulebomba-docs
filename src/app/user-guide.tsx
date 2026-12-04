import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, layout, space } from '@/constants/theme';
import { Seo } from '@/components/seo';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { GuideList, GuideNote, GuideSection } from '@/components/ui/guide-section';
import { JumpLink } from '@/components/ui/jump-link';
import { PageHero } from '@/components/ui/page-hero';

const TOC = [
  {
    title: 'Getting started',
    items: [
      { id: 'profile', number: '01', label: 'Set up your profile' },
      { id: 'class', number: '02', label: 'Add a class' },
      { id: 'students', number: '03', label: 'Add or import students' },
    ],
  },
  {
    title: 'Daily use',
    items: [
      { id: 'attendance', number: '04', label: 'Take attendance' },
      { id: 'save-attendance', number: '05', label: 'Save and review rollcall' },
      { id: 'tests', number: '06', label: 'Add tests and scores' },
      { id: 'records', number: '07', label: 'Create academic records' },
    ],
  },
  {
    title: 'Reports and settings',
    items: [
      { id: 'grades', number: '08', label: 'Understand grades' },
      { id: 'export', number: '09', label: 'Export reports' },
      { id: 'preferences', number: '10', label: 'Change preferences' },
      { id: 'manage', number: '11', label: 'Manage classes and profile' },
      { id: 'backup', number: '12', label: 'Protect your data' },
    ],
  },
];

export default function UserGuideScreen() {
  const { theme } = useTheme();

  return (
    <View>
      <Seo
        title="User Guide"
        path="/user-guide"
        description="A complete ShuleBomba user guide: set up your profile, add classes and students, take attendance, record tests, build academic records and export reports."
      />
      <PageHero
        eyebrow="User guide"
        icon="book"
        title="The complete ShuleBomba guide."
        description="Follow the app from first setup to daily rollcall and end-of-term reports. Every section maps to a real screen in the Android app."
      >
        <Button label="Get ShuleBomba" href="/downloads" icon="download" />
        <Button label="See screenshots" href="/features" variant="secondary" iconRight="arrowRight" />
      </PageHero>

      <View style={[styles.guideWrap, { maxWidth: layout.maxWidth }]}>
        <View style={[styles.toc, { borderBottomColor: theme.border }]}>
          <Text style={[styles.tocTitle, { color: theme.text }]}>On this page</Text>
          <View style={styles.tocGroups}>
            {TOC.map((group) => (
              <View key={group.title} style={styles.tocGroup}>
                <Text style={[styles.tocGroupTitle, { color: theme.muted }]}>{group.title}</Text>
                {group.items.map((item) => (
                  <JumpLink key={item.id} target={item.id} number={item.number} label={item.label} />
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.guideContent}>
            <GuideSection
              id="profile"
              number="01"
              title="Set up your profile"
              intro="Your teacher profile holds the school name and username that appear across the app. Set this up once, then keep it up to date."
              screenshots={[{ id: '30-account', caption: 'Edit your profile details.' }]}
            >
              <GuideList
                items={[
                  'Open Settings from the bottom navigation or the class menu.',
                  'Choose My Profile to edit the username and school name.',
                  'Save the changes so they appear on the home screen and reports.',
                  'Your account password protects edits to saved attendance records.',
                ]}
              />
              <GuideNote title="One profile, many classes">
                You do not need separate accounts for different classes. One teacher profile holds every class you create.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="class"
              number="02"
              title="Add a class"
              intro="Create a class for each group you teach. The class level determines the grade bands used for academic records."
              screenshots={[
                { id: '03-add-class', caption: 'Name the class and choose O-Level or A-Level.' },
                { id: '29-manage-classes', caption: 'Manage all classes from Settings.' },
              ]}
            >
              <GuideList
                items={[
                  'From the home screen, tap the add action to create a class.',
                  'Enter a clear class name, such as Form one A.',
                  'Choose O-Level or A-Level for the class.',
                  'Save the class and it appears on the home screen with a student count.',
                ]}
              />
              <GuideNote title="Choose the level carefully">
                Grade bands differ between O-Level and A-Level. If you pick the wrong level, academic records will use
                the wrong scale. You can review the bands under Settings → Grade System.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="students"
              number="03"
              title="Add or import students"
              intro="Build the class roster by hand or import a full list from an Excel file. Every student needs a name, sex and registration number."
              screenshots={[{ id: '06-add-student', caption: 'Manual entry and Excel import in one screen.' }]}
            >
              <GuideList
                items={[
                  'Open a class and choose Add Student.',
                  'Enter the full name, sex and registration number, then save.',
                  'To import a class, download the Excel template from the add-student screen.',
                  'Fill in the template using the Full Name, Sex and Registration No columns, then import the file.',
                  'Blank names are skipped, and duplicate registration numbers are ignored.',
                ]}
              />
              <GuideNote title="Use registration numbers consistently">
                Registration numbers identify students in the roster and in reports. Keep them unique within a class.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="attendance"
              number="04"
              title="Take attendance"
              intro="Attendance is a date-based rollcall. Pick the school day, then mark each student present, absent or sick."
              screenshots={[
                { id: '09-attendance-date', caption: 'Pick the date for rollcall.' },
                { id: '10-attendance-statuses', caption: 'Mark present, absent or sick.' },
              ]}
            >
              <GuideList
                items={[
                  'Open the class and choose Attendance.',
                  'Select the date you are marking.',
                  'Tap each student row to cycle through present, absent and sick.',
                  'Check the counts before saving the rollcall.',
                ]}
              />
            </GuideSection>

            <GuideSection
              id="save-attendance"
              number="05"
              title="Save and review rollcall"
              intro="Saving locks the rollcall so it cannot be changed by accident. Saved dates are grouped in Saved Attendance for later review or export."
              screenshots={[
                { id: '11-save-confirm', caption: 'Confirm before saving.' },
                { id: '12-attendance-locked', caption: 'Saved records are locked.' },
                { id: '13-saved-rollcall', caption: 'Review a saved date.' },
                { id: '14-saved-dates', caption: 'Every saved date in one list.' },
              ]}
            >
              <GuideList
                items={[
                  'Tap Save Attendance when the rollcall is complete.',
                  'Confirm the save in the dialog.',
                  'Saved status controls become read-only.',
                  'Open Saved Attendance to review a date or see the list of saved dates.',
                  'If a correction is needed, unlock the record with your account password within the edit window.',
                ]}
              />
              <GuideNote title="Corrections are password-gated">
                Locking is not encryption. It is a guard against accidental changes. Anyone with the password can open
                the edit window, so keep the password private.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="tests"
              number="06"
              title="Add tests and scores"
              intro="Tests belong to a subject. Create the test, then enter a mark for each student in the class."
              screenshots={[
                { id: '16-add-test', caption: 'Name the test and choose the subject.' },
                { id: '17-test-scores', caption: 'Enter marks for the class.' },
                { id: '18-test-saved', caption: 'Review the saved score table.' },
              ]}
            >
              <GuideList
                items={[
                  'Open the class and choose Add Test or Test Scores.',
                  'Choose the subject and give the test a name.',
                  'Enter a mark for each student.',
                  'Save the scores, then reopen Test Score to review the table.',
                ]}
              />
            </GuideSection>

            <GuideSection
              id="records"
              number="07"
              title="Create academic records"
              intro="An academic record combines the tests you choose into one class results sheet with totals, averages and positions."
              screenshots={[
                { id: '19-academic-records-list', caption: 'Saved academic records.' },
                { id: '20-create-record-select', caption: 'Select the tests to include.' },
                { id: '21b-create-record-preview', caption: 'Preview totals and averages.' },
                { id: '22-academic-record-detail', caption: 'Open a saved record later.' },
              ]}
            >
              <GuideList
                items={[
                  'Open the class and choose Academic Records.',
                  'Start a new record and select the test scores to include.',
                  'Name the record and arrange the columns if needed.',
                  'Preview the totals, averages and positions.',
                  'Save the record so it appears in the academic records list.',
                ]}
              />
              <GuideNote title="Preview before saving">
                Use the preview to catch missing marks or the wrong test selection before the record is saved.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="grades"
              number="08"
              title="Understand grades"
              intro="Grade bands depend on the class level. The app applies the correct band when it builds an academic record."
              screenshots={[{ id: '23-grade-system', caption: 'Settings → Grade System.' }]}
            >
              <GuideList
                items={[
                  'Open Settings → Grade System to see the bands used by the app.',
                  'O-Level and A-Level classes use different scales.',
                  'Totals, averages and positions use the marks from the selected tests.',
                  'Check the grade table before publishing or printing a class report.',
                ]}
              />
              <GuideNote title="Check the class level">
                If grades look wrong, confirm the class was created with the correct level. The level is set when the
                class is created.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="export"
              number="09"
              title="Export reports"
              intro="Export saved attendance for a class and date range as a PDF, Excel spreadsheet or Word document."
              screenshots={[
                { id: '24-exports', caption: 'Choose the export format.' },
                { id: '25-export-range', caption: 'Set the date range.' },
              ]}
            >
              <GuideList
                items={[
                  'Open the class menu and choose Export Attendance.',
                  'Select the date range for the report.',
                  'Choose PDF for printing, Excel for a spreadsheet, or Word for an editable document.',
                  'Save or share the exported file to a location you trust.',
                ]}
              />
              <GuideNote title="Export is your backup">
                Because records live on the device, exported files are the safest way to keep a copy outside the app.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="preferences"
              number="10"
              title="Change preferences"
              intro="Switch between light and dark themes, and adjust the app preferences that suit your classroom."
              screenshots={[
                { id: '28-app-preferences', caption: 'Light, dark or system theme.' },
                { id: '32-dark-home', caption: 'The dark theme on the home screen.' },
              ]}
            >
              <GuideList
                items={[
                  'Open Settings → App preference.',
                  'Choose light, dark or follow the system setting.',
                  'Return to the home screen to see the change.',
                ]}
              />
            </GuideSection>

            <GuideSection
              id="manage"
              number="11"
              title="Manage classes and profile"
              intro="Rename classes, update subjects and keep your profile current from the Settings area."
              screenshots={[
                { id: '29-manage-classes', caption: 'Manage classes and subjects.' },
                { id: '30-account', caption: 'Update the teacher profile.' },
              ]}
            >
              <GuideList
                items={[
                  'Open Settings → Manage Classes to see every class.',
                  'Open a class to update its details or subjects.',
                  'Use My Profile to update the username and school name.',
                  'Deleting a class removes its local records, so export anything you need first.',
                ]}
              />
              <GuideNote title="Deleting is permanent">
                A deleted class and its records cannot be restored from the app. Export important attendance and
                academic records before deleting a class.
              </GuideNote>
            </GuideSection>

            <GuideSection
              id="backup"
              number="12"
              title="Protect your data"
              intro="ShuleBomba is local-first. The app does not keep a cloud copy, so a simple export habit is your best backup."
              screenshots={[]}
            >
              <GuideList
                items={[
                  'Export attendance and academic records regularly.',
                  'Keep exported files in a safe folder or share them with your school archive.',
                  'Remember that clearing app storage or uninstalling the app removes local records.',
                  'Keep your account password private because it unlocks saved-record edits.',
                ]}
              />
              <Callout title="Local data is your responsibility" icon="hardDrive" tone="warning">
                There is no server copy to recover from. If the phone is lost, reset or the app is uninstalled, only
                exported files remain.
              </Callout>
            </GuideSection>
        </View>
      </View>

      <CtaBand
        title="Ready to try the workflow?"
        description="Download ShuleBomba and follow this guide from your first class to your first exported report."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  guideWrap: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingTop: space.xl,
    paddingBottom: space.xl,
  },
  toc: {
    borderBottomWidth: 1,
    paddingBottom: space.md,
    marginBottom: space.lg,
    gap: space.sm,
  },
  tocGroups: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xl,
  },
  tocTitle: {
    fontFamily: fonts.mono,
    fontSize: 13,
  },
  tocGroup: {
    minWidth: 180,
    gap: 1,
  },
  tocGroupTitle: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    marginBottom: 2,
  },
  guideContent: {
    width: '100%',
  },
});
