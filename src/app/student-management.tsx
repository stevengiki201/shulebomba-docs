import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, space } from '@/constants/theme';
import { Seo } from '@/components/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { Icon } from '@/components/ui/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { ScreenshotGallery } from '@/components/ui/screenshot-gallery';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

export default function StudentManagementScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="Student Management"
        path="/student-management"
        description="Manage ShuleBomba class lists: add students manually, import a class from Excel, keep registration numbers unique and organise O-Level or A-Level classes."
      />
      <PageHero
        eyebrow="Student management"
        icon="users"
        title="A clean class list, without the paperwork."
        description="Add students one by one or bring in a whole class from Excel. Names, sex and registration numbers stay organised for attendance and reports."
      >
        <Button label="Open the user guide" href="/user-guide" iconRight="arrowRight" />
        <Button label="Get the app" href="/downloads" variant="secondary" icon="download" />
      </PageHero>

      <Section
        eyebrow="Two ways to build a roster"
        title="Manual entry when you need it. Excel when you do not."
        description="The class roster is the base for attendance, test scores and academic records."
      >
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Student records" icon="userPlus" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Add a student in a few fields.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              Open a class, choose Add Student and enter the full name, sex and registration number. The student appears
              on the roster immediately, ready for attendance and marks.
            </Text>
            <View style={styles.points}>
              {[
                'Full name, sex and registration number.',
                'Edit a student later from the class view.',
                'The roster feeds attendance and scores.',
                'Works without an internet connection.',
              ].map((item) => (
                <View key={item} style={styles.point}>
                  <Icon name="checkCircle" size={16} color={theme.success} />
                  <Text style={[styles.pointText, { color: theme.textSoft }]}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={[styles.galleryCol, !isWide && styles.galleryStack]}>
            <ScreenshotGallery
              items={[
                { id: '06-add-student', caption: 'Add a student by hand.' },
                { id: '05-class-view', caption: 'The class roster and actions.' },
              ]}
            />
          </View>
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={styles.importCard}>
            <View style={styles.importHeader}>
              <IconBadge icon="fileSpreadsheet" color={theme.success} size={46} />
              <View style={styles.importHeaderCopy}>
                <Text style={[styles.importTitle, { color: theme.text }]}>Excel import</Text>
                <Text style={[styles.importText, { color: theme.muted }]}>Download the template, fill it and import the class.</Text>
              </View>
            </View>
            <View style={[styles.table, { borderColor: theme.border }]}>
              <View style={[styles.tableRow, styles.tableHead]}>
                {['Full Name', 'Sex', 'Registration No'].map((header) => (
                  <Text key={header} style={[styles.tableHeader, { color: theme.text }]}>{header}</Text>
                ))}
              </View>
              {[
                ['Amina Juma', 'F', 'REG-001'],
                ['Baraka Mushi', 'M', 'REG-002'],
                ['Neema Joseph', 'F', 'REG-003'],
              ].map((row) => (
                <View key={row[2]} style={[styles.tableRow, { borderTopColor: theme.border }]}>
                  {row.map((cell) => (
                    <Text key={cell} style={[styles.tableCell, { color: theme.textSoft }]}>{cell}</Text>
                  ))}
                </View>
              ))}
            </View>
            <View style={styles.points}>
              {[
                'Accepted headers include Full Name/Name, Sex/Gender and Registration No/Reg No/Reg.',
                'Blank names are skipped during import.',
                'Duplicate registration numbers are skipped.',
                'Review the roster after importing to catch formatting mistakes.',
              ].map((item) => (
                <View key={item} style={styles.point}>
                  <Icon name="checkCircle" size={16} color={theme.success} />
                  <Text style={[styles.pointText, { color: theme.textSoft }]}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Bulk setup" icon="download" tone="success" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Start the term with the whole class imported.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              The Excel route is faster for a new class. Fill the template with the same details you already keep in
              your school register, then import the file once.
            </Text>
            <TextLink label="See the student guide" href="/user-guide" />
          </View>
        </View>
      </Section>

      <Section
        eyebrow="Classes and levels"
        title="Every class keeps its own roster."
        description="Classes are independent, so O-Level and A-Level groups never mix their students, subjects or records."
      >
        <View style={styles.cards}>
          {[
            {
              icon: 'layers',
              title: 'O-Level classes',
              text: 'Use the O-Level grade bands when academic records are generated.',
              color: theme.brand,
            },
            {
              icon: 'graduation',
              title: 'A-Level classes',
              text: 'Use the A-Level grade bands for advanced classes.',
              color: '#7C3AED',
            },
            {
              icon: 'settings',
              title: 'Manage classes',
              text: 'Rename classes, update subjects and review the roster from Settings.',
              color: theme.warning,
            },
          ].map((item) => (
            <View key={item.title} style={[styles.card, { borderTopColor: theme.border }]}>
              <IconBadge icon={item.icon} color={item.color} size={44} />
              <Text style={[styles.cardTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.cardText, { color: theme.muted }]}>{item.text}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section>
        <View style={styles.calloutWrap}>
          <Callout title="PII reminder" icon="shieldCheck" tone="warning">
            Student names and registration numbers are personal data. Export class lists only when needed and keep those
            files somewhere safe. Clearing app storage or uninstalling the app removes local records.
          </Callout>
          <Callout title="Delete with care" icon="trash" tone="danger">
            Deleting a class removes its students and records from the app. Export anything you need before deleting.
          </Callout>
        </View>
      </Section>

      <CtaBand
        title="Build your first class list."
        description="Download ShuleBomba and add a class manually or import the whole roster from Excel."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  split: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxl,
  },
  splitStack: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  splitCopy: {
    flex: 1,
    gap: space.md,
    maxWidth: 620,
  },
  stackItem: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  splitTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.9,
  },
  splitText: {
    fontFamily: fonts.body,
    fontSize: 15.5,
    lineHeight: 27,
  },
  points: {
    gap: space.sm,
    marginVertical: space.xs,
  },
  point: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  pointText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
  },
  galleryCol: {
    flex: 1,
    minWidth: 280,
    maxWidth: 380,
    alignItems: 'center',
  },
  galleryStack: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
    alignSelf: 'center',
  },
  importCard: {
    flex: 1.2,
    gap: space.md,
  },
  importHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  importHeaderCopy: {
    flex: 1,
    gap: 2,
  },
  importTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
  },
  importText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
  },
  table: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  tableRow: {
    flexDirection: 'row',
    paddingHorizontal: space.md,
    paddingVertical: 10,
    gap: space.sm,
  },
  tableHead: {},
  tableHeader: {
    flex: 1,
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  tableCell: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.5,
  },
  cards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  card: {
    flex: 1,
    minWidth: 240,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  cardTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    marginTop: space.xs,
  },
  cardText: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
  },
  calloutWrap: {
    gap: space.md,
    maxWidth: 900,
  },
});
