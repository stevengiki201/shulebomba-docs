import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, radius, space } from '@/constants/theme';
import { WORKFLOW } from '@/content/workflow';
import { Seo } from '@/components/seo';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { Screenshot } from '@/components/ui/screenshot';
import { Section } from '@/components/ui/section';
import { StepCard } from '@/components/ui/step-card';

export default function HowItWorksScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="How It Works"
        path="/how-it-works"
        description="See how ShuleBomba takes a teacher from a new class to saved attendance and academic reports in eight clear steps."
      />
      <PageHero
        eyebrow="How it works"
        icon="layers"
        title="From empty class list to saved report."
        description="ShuleBomba follows the natural rhythm of a school term. Set up once, then take attendance, record marks and export reports as the term goes on."
      >
        <Button label="Open the user guide" href="/user-guide" iconRight="arrowRight" />
        <Button label="Get the app" href="/downloads" variant="secondary" icon="download" />
      </PageHero>

      <Section
        eyebrow="The full workflow"
        title="Eight steps, one local workflow."
        description="Each step happens inside the app. Nothing here requires a website login or an internet connection."
      >
        <View style={styles.flow}>
          {WORKFLOW.map((step, index) => {
            const reverse = isWide && index % 2 === 1;
            return (
              <View key={step.number} style={[styles.row, !isWide && styles.rowStack, reverse && styles.rowReverse]}>
                <View style={[styles.cardCol, !isWide && styles.stackItem]}>
                  <StepCard step={step} />
                </View>
                <View style={[styles.shotCol, !isWide && styles.stackShot]}>
                  {step.screenshot ? (
                    <Screenshot id={step.screenshot} caption={step.title} maxWidth={350} />
                  ) : (
                    <View style={[styles.placeholder, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
                      <Text style={[styles.placeholderText, { color: theme.muted }]}>Step {step.number}</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </Section>

      <Section
        eyebrow="A term in practice"
        title="What it looks like during a normal week."
        description="The workflow stays small: take the register, record the marks, save the report."
        background={theme.backgroundAlt}
      >
        <View style={styles.dayGrid}>
          {[
            {
              icon: 'calendar',
              title: 'Monday morning',
              text: 'Open the class, choose today and mark present, absent or sick. Save before the lesson starts.',
              color: theme.success,
            },
            {
              icon: 'barChart',
              title: 'After a test',
              text: 'Create the test under its subject, enter the marks and review the class table on the spot.',
              color: theme.brand,
            },
            {
              icon: 'printer',
              title: 'End of term',
              text: 'Build the academic record, check positions and averages, then export a PDF, Excel or Word file.',
              color: theme.warning,
            },
          ].map((item) => (
            <View key={item.title} style={[styles.dayCard, { borderTopColor: theme.border }]}>
              <IconBadge icon={item.icon} color={item.color} size={44} />
              <Text style={[styles.dayTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.dayText, { color: theme.muted }]}>{item.text}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section>
        <View style={styles.tips}>
          <Callout title="Set up once, use all term" icon="zap" tone="brand">
            Add your classes and students at the start of the term. After that, daily attendance and test scores take
            only the time needed to enter them.
          </Callout>
          <Callout title="Keep exported files safe" icon="hardDrive" tone="warning">
            The app keeps records on the device. Export important reports regularly and store the files somewhere safe,
            because clearing app storage removes data that has not been exported.
          </Callout>
        </View>
      </Section>

      <CtaBand
        title="Start with your first class today."
        description="Download ShuleBomba, add a class and take attendance offline in minutes."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flow: {
    gap: space.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxl,
  },
  rowStack: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  cardCol: {
    flex: 1.35,
  },
  stackItem: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  shotCol: {
    flex: 0.9,
    alignItems: 'center',
    maxWidth: 380,
  },
  stackShot: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
    alignSelf: 'center',
  },
  placeholder: {
    width: '100%',
    maxWidth: 350,
    aspectRatio: 900 / 1850,
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
  },
  dayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  dayCard: {
    flex: 1,
    minWidth: 250,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  dayTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    lineHeight: 24,
    marginTop: space.xs,
  },
  dayText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  tips: {
    gap: space.md,
    maxWidth: 860,
  },
});
