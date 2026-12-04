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

export default function AttendanceScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="Attendance"
        path="/attendance"
        description="Take offline attendance in ShuleBomba: choose a date, mark present, absent or sick, save and lock the rollcall, then export PDF, Excel or Word."
      />
      <PageHero
        eyebrow="Attendance"
        icon="clipboard"
        title="Rollcall that is fast, dated and locked."
        description="Mark a full class in seconds, save the date and keep the record safe. ShuleBomba attendance works without a network and exports when you need it."
      >
        <Button label="Read the attendance guide" href="/user-guide" iconRight="arrowRight" />
        <Button label="Get the app" href="/downloads" variant="secondary" icon="download" />
      </PageHero>

      <Section
        eyebrow="Three statuses"
        title="A register that is easy to read."
        description="Every student is marked with one clear status for the selected date."
      >
        <View style={styles.statusGrid}>
          {[
            { label: 'Present', text: 'The student attended class.', color: theme.success, icon: 'checkCircle' },
            { label: 'Absent', text: 'The student did not attend.', color: theme.danger, icon: 'x' },
            { label: 'Sick', text: 'The absence is health-related.', color: theme.warning, icon: 'alert' },
          ].map((status) => (
            <View key={status.label} style={[styles.statusCard, { borderTopColor: theme.border }]}>
              <IconBadge icon={status.icon} color={status.color} size={46} />
              <Text style={[styles.statusTitle, { color: theme.text }]}>{status.label}</Text>
              <Text style={[styles.statusText, { color: theme.muted }]}>{status.text}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Daily workflow" icon="calendar" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Pick the date, then mark the class.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              Attendance is tied to a date, so you can take the register for today or catch up on a previous school day.
              Each student row shows the status for that date.
            </Text>
            <View style={styles.points}>
              {[
                'Use the date picker to choose any school day.',
                'Tap a row to move through present, absent and sick.',
                'Check the running counts before you save.',
                'Works with the full class roster you already imported.',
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
                { id: '09-attendance-date', caption: 'Choose the date.' },
                { id: '10-attendance-statuses', caption: 'Mark each student.' },
              ]}
            />
          </View>
        </View>
      </Section>

      <Section
        eyebrow="Saved and locked"
        title="A saved rollcall should not change by accident."
        description="When you save attendance, the status controls lock. Corrections are possible, but they need the account password."
      >
        <ScreenshotGallery
          items={[
            { id: '11-save-confirm', caption: 'Confirm the save.' },
            { id: '12-attendance-locked', caption: 'Saved rows are read-only.' },
            { id: '14-saved-dates', caption: 'Every saved date stays listed.' },
          ]}
        />
        <View style={styles.lockNote}>
          <Callout title="Password-gated editing" icon="lockKeyhole" tone="warning">
            Locking protects against accidental changes; it is not encryption. The account password opens the edit
            window, so keep it private.
          </Callout>
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.galleryCol, !isWide && styles.galleryStack]}>
            <ScreenshotGallery
              items={[
                { id: '24-exports', caption: 'PDF, Excel or Word.' },
                { id: '25-export-range', caption: 'Set the date range.' },
              ]}
            />
          </View>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="Exports" icon="file" tone="success" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>Share the register with the office.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              Export saved attendance for a class and date range. Use PDF for printing, Excel for a spreadsheet or Word
              when the report needs to be edited.
            </Text>
            <View style={styles.points}>
              {[
                'Choose the class and date range.',
                'Pick PDF, Excel or Word.',
                'Save or share the generated file.',
                'Keep exported reports as your backup outside the app.',
              ].map((item) => (
                <View key={item} style={styles.point}>
                  <Icon name="checkCircle" size={16} color={theme.success} />
                  <Text style={[styles.pointText, { color: theme.textSoft }]}>{item}</Text>
                </View>
              ))}
            </View>
            <TextLink label="Read the full user guide" href="/user-guide" />
          </View>
        </View>
      </Section>

      <CtaBand
        title="Take the next register in ShuleBomba."
        description="Download the app, open a class and mark attendance without an internet connection."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  statusCard: {
    flex: 1,
    minWidth: 220,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  statusTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    marginTop: space.xs,
  },
  statusText: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
  },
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
  lockNote: {
    maxWidth: 860,
    marginTop: space.xl,
  },
});
