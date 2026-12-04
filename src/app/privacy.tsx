import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import { Seo } from '@/components/seo';
import { Badge } from '@/components/ui/badge';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { Icon } from '@/components/ui/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { TextLink } from '@/components/ui/text-link';

const SECTIONS = [
  {
    id: 'summary',
    title: 'The short version',
    body: [
      'ShuleBomba is designed as a local-first app. It does not require a cloud account, and class records are stored on the device where the app is installed.',
      'The app only sends records outside the device when you choose to export or share a file. This documentation site is a static website with no analytics or tracking scripts.',
    ],
  },
  {
    id: 'app-data',
    title: 'What the app stores',
    body: [
      'ShuleBomba stores the information you enter to run your classes: your teacher profile details, class names and levels, student names, sex, registration numbers, attendance statuses, subjects, tests, marks and academic records.',
      'This information is kept in the app’s local storage on your Android device. The app does not require you to create a server account or upload the records to a ShuleBomba cloud service.',
    ],
  },
  {
    id: 'student-data',
    title: 'Student information',
    body: [
      'Student names and registration numbers are personal data. As the teacher or school using the app, you are responsible for collecting and using that information lawfully under the rules that apply to your school and country.',
      'Only enter the information you need for attendance and academic records. Export student data only when there is a clear school purpose, and store exported files securely.',
    ],
  },
  {
    id: 'sharing',
    title: 'When data leaves the app',
    body: [
      'Records leave the app when you export or share a file. The destination depends on what you choose: a local folder, a messaging app, email, cloud storage or a printer service.',
      'Once a file has been exported or shared, it is outside ShuleBomba’s control. The recipient and the storage service you use will handle it under their own terms.',
    ],
  },
  {
    id: 'site-data',
    title: 'This documentation site',
    body: [
      'The site is a static website hosted on GitHub Pages. It does not include analytics, advertising pixels or tracking scripts.',
      'The site does not ask you to sign in and does not store personal information or preferences in your browser.',
      'GitHub may process technical information such as IP addresses when serving GitHub Pages, under GitHub’s own privacy practices.',
    ],
  },
  {
    id: 'security',
    title: 'Security and limits',
    body: [
      'The account password protects edits to saved attendance records. That lock is a workflow guard, not full-database encryption. It does not encrypt every file on the device.',
      'Use a device lock screen, keep the phone with you and avoid sharing your account password. Exported PDF, Excel and Word files are not password-protected by the app unless you protect them yourself.',
    ],
  },
  {
    id: 'retention',
    title: 'Keeping and deleting data',
    body: [
      'Your records stay in the app until you delete them. You can delete your account from Settings → Delete Account. Clearing the app’s storage or uninstalling the app also removes local data.',
      'Exported files are not removed when you delete the app. If you need a backup, export important attendance and academic records before clearing storage or uninstalling.',
    ],
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: [
      'Because the app is local-first, you can review, correct and delete records directly inside the app. Use the class, student and attendance screens to update information, and the export tools to keep copies.',
      'If you use ShuleBomba on behalf of a school, follow the school’s data protection policy and any consent or retention rules that apply to student records.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this page',
    body: [
      'This page may be updated when the app’s data handling changes. The date at the top shows the latest revision.',
      'For questions about this page, open an issue on the shulebomba-docs GitHub repository. The app’s Google Play listing also provides the developer contact for app support.',
    ],
  },
];

export default function PrivacyScreen() {
  const { theme } = useTheme();

  return (
    <View>
      <Seo
        title="Privacy"
        path="/privacy"
        description="How ShuleBomba handles data: local-first storage, no cloud account, student data responsibility, exports, retention and deletion."
      />
      <PageHero
        eyebrow="Privacy"
        icon="shieldCheck"
        title="Local-first by design."
        description="ShuleBomba keeps class records on your device. This page explains what the app stores, when data leaves the phone and what this documentation site does."
      >
        <Badge label="Last updated: 1 December 2026" icon="clock" tone="neutral" />
      </PageHero>

      <View style={styles.wrap}>
        <View style={[styles.summaryRow, { borderTopColor: theme.border }]}>
          {[
            { icon: 'hardDrive', title: 'Stored locally', text: 'Class records live on the device.', color: theme.brand },
            { icon: 'wifiOff', title: 'No cloud account', text: 'No server login is required.', color: theme.success },
            { icon: 'share', title: 'You choose exports', text: 'Files leave only when you share them.', color: theme.warning },
          ].map((item) => (
            <View key={item.title} style={styles.summaryItem}>
              <IconBadge icon={item.icon} color={item.color} size={40} />
              <Text style={[styles.summaryTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.summaryText, { color: theme.muted }]}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.notice}>
          <Callout title="A practical note" icon="info" tone="brand">
            This page describes the app’s data design in plain language. It is not legal advice. Schools should apply
            their own data protection and student privacy rules.
          </Callout>
        </View>

        {SECTIONS.map((section) => (
          <View key={section.id} nativeID={section.id} style={[styles.section, { borderTopColor: theme.border }]}>
            <View style={styles.sectionHeader}>
              <Icon name="chevronRight" size={16} color={theme.brand} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>{section.title}</Text>
            </View>
            {section.body.map((paragraph) => (
              <Text key={paragraph} style={[styles.paragraph, { color: theme.textSoft }]}>
                {paragraph}
              </Text>
            ))}
          </View>
        ))}

        <View style={[styles.contactCard, { borderTopColor: theme.border }]}>
          <Icon name="github" size={22} color={theme.brand} />
          <View style={styles.contactCopy}>
            <Text style={[styles.contactTitle, { color: theme.text }]}>Questions about this page?</Text>
            <Text style={[styles.contactText, { color: theme.textSoft }]}>
              Open an issue on the documentation repository. No email address or phone number is published here.
            </Text>
            <TextLink label="Open a GitHub issue" href="https://github.com/stevengiki201/shulebomba-docs/issues" external icon="external" />
          </View>
        </View>
      </View>

      <CtaBand
        title="Your records, your device."
        description="Download ShuleBomba and keep your class records where you can see them."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    maxWidth: 860,
    alignSelf: 'center',
    paddingHorizontal: space.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    paddingTop: space.lg,
    gap: space.lg,
    marginTop: space.xl,
  },
  summaryItem: {
    flex: 1,
    minWidth: 190,
    gap: 6,
  },
  summaryTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    marginTop: 2,
  },
  summaryText: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 20,
  },
  notice: {
    marginTop: space.lg,
  },
  section: {
    borderTopWidth: 1,
    paddingVertical: space.xl,
    gap: space.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 2,
  },
  sectionTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 18,
    lineHeight: 26,
    letterSpacing: -0.3,
  },
  paragraph: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 25,
  },
  contactCard: {
    flexDirection: 'row',
    gap: space.md,
    borderTopWidth: 1,
    paddingTop: space.lg,
    marginBottom: space.xxl,
  },
  contactCopy: {
    flex: 1,
    gap: space.xs,
  },
  contactTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
  },
  contactText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
    marginBottom: 4,
  },
});
