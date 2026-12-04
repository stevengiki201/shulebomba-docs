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
import { PageHero } from '@/components/ui/page-hero';
import { Screenshot } from '@/components/ui/screenshot';
import { ScreenshotGallery } from '@/components/ui/screenshot-gallery';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

const O_LEVEL_BANDS = [
  { grade: 'A', range: '75 – 100' },
  { grade: 'B', range: '65 – 74' },
  { grade: 'C', range: '45 – 64' },
  { grade: 'D', range: '30 – 44' },
  { grade: 'F', range: '0 – 29' },
];

export default function AcademicRecordsScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="Academic Records"
        path="/academic-records"
        description="Build ShuleBomba academic records from test scores: totals, averages, positions and grade bands for O-Level and A-Level classes."
      />
      <PageHero
        eyebrow="Academic records"
        icon="graduation"
        title="From test marks to a class results sheet."
        description="Choose the tests, preview totals and averages, then save a record you can reopen or print. Grade bands follow the class level."
      >
        <Button label="Read the records guide" href="/user-guide" iconRight="arrowRight" />
        <Button label="Get the app" href="/downloads" variant="secondary" icon="download" />
      </PageHero>

      <Section
        eyebrow="One sheet, every student"
        title="A report that is built from the marks you already entered."
        description="No retyping. Select the tests, check the preview and save the record."
      >
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Academic workflow" icon="layers" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Choose the tests. Check the preview. Save.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              An academic record pulls marks from the tests you select. It calculates totals, averages and positions,
              then applies the grade bands for the class level.
            </Text>
            <View style={styles.points}>
              {[
                'Select one or more saved tests.',
                'Name the record and arrange the columns.',
                'Preview totals, averages and positions before saving.',
                'Reopen the saved record later for printing or review.',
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
                { id: '21b-create-record-preview', caption: 'Preview the class results.' },
                { id: '22-academic-record-detail', caption: 'Open a saved record.' },
              ]}
            />
          </View>
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <ScreenshotGallery
          items={[
            { id: '19-academic-records-list', caption: 'Saved records live in one list.' },
            { id: '20-create-record-select', caption: 'Select the tests to include.' },
            { id: '21-create-record-selected', caption: 'Name the record and continue.' },
          ]}
        />
      </Section>

      <Section
        eyebrow="Tests and scores"
        title="The marks start in the subject, not the report."
        description="Create a test under its subject, enter marks for the class, then include that test in an academic record."
      >
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.galleryCol, !isWide && styles.galleryStack]}>
            <ScreenshotGallery
              items={[
                { id: '16-add-test', caption: 'Create a test.' },
                { id: '17-test-scores', caption: 'Enter the marks.' },
                { id: '18-test-saved', caption: 'Review the score table.' },
              ]}
            />
          </View>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Score entry" icon="barChart" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Record the marks once.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              Test scores are stored per subject and per student. When you build an academic record, the app uses those
              saved marks instead of asking you to enter them again.
            </Text>
            <TextLink label="Open the records guide" href="/user-guide" />
          </View>
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Grades" icon="graduation" tone="warning" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Grade bands follow the class level.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              O-Level and A-Level classes use different scales. The table below shows the O-Level bands used in the app.
              Open Settings → Grade System to review the exact bands for both levels before publishing a report.
            </Text>
            <View style={[styles.bandTable, { borderColor: theme.border }]}>
              <View style={[styles.bandRow, styles.bandHead]}>
                <Text style={[styles.bandHeader, { color: theme.text }]}>Grade</Text>
                <Text style={[styles.bandHeader, { color: theme.text }]}>Marks</Text>
              </View>
              {O_LEVEL_BANDS.map((band) => (
                <View key={band.grade} style={[styles.bandRow, { borderTopColor: theme.border }]}>
                  <Text style={[styles.bandGrade, { color: theme.brand }]}>{band.grade}</Text>
                  <Text style={[styles.bandRange, { color: theme.textSoft }]}>{band.range}</Text>
                </View>
              ))}
            </View>
            <Text style={[styles.smallNote, { color: theme.muted }]}>
              O-Level bands shown for reference. A-Level bands are available in the app.
            </Text>
          </View>
          <View style={[styles.singleShot, !isWide && styles.stackItem]}>
            <Screenshot id="23-grade-system" caption="Settings → Grade System." maxWidth={350} />
          </View>
        </View>
      </Section>

      <Section>
        <View style={styles.calloutWrap}>
          <Callout title="Check missing marks first" icon="alert" tone="warning">
            A missing test score can change a student&apos;s total, average and position. Review the preview before
            saving an academic record.
          </Callout>
          <Callout title="Printing and sharing" icon="printer" tone="brand">
            Saved records can be reopened later. Use the export options for staffroom printing or school records.
          </Callout>
        </View>
      </Section>

      <CtaBand
        title="Turn your test scores into a class report."
        description="Download ShuleBomba and build academic records from the marks you already keep."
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
  singleShot: {
    flex: 1,
    alignItems: 'center',
    minWidth: 300,
  },
  bandTable: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    maxWidth: 420,
  },
  bandRow: {
    flexDirection: 'row',
    paddingHorizontal: space.md,
    paddingVertical: 10,
  },
  bandHead: {},
  bandHeader: {
    flex: 1,
    fontFamily: fonts.bodySemi,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  bandGrade: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 15,
  },
  bandRange: {
    flex: 3,
    fontFamily: fonts.body,
    fontSize: 13,
  },
  smallNote: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 18,
  },
  calloutWrap: {
    gap: space.md,
    maxWidth: 900,
  },
});
