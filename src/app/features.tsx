import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import { FEATURES } from '@/content/features';
import { SITE } from '@/content/site';
import { Seo } from '@/components/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CtaBand } from '@/components/ui/cta-band';
import { FeatureCard } from '@/components/ui/feature-card';
import { Icon } from '@/components/ui/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { ScreenshotGallery } from '@/components/ui/screenshot-gallery';
import { Section } from '@/components/ui/section';

export default function FeaturesScreen() {
  const { theme } = useTheme();

  return (
    <View>
      <Seo
        title="Features"
        path="/features"
        description="Explore ShuleBomba features: multiple classes, student lists, offline attendance, tests, academic records and PDF, Excel and Word exports."
      />
      <PageHero
        eyebrow="Features"
        icon="layers"
        title="Everything in one offline app."
        description="ShuleBomba replaces the paper record book with a fast, local workflow for classes, students, attendance, tests and reports."
      >
        <Button label="Get it on Google Play" href={SITE.playStore} external icon="download" />
        <Button label="Read the user guide" href="/user-guide" variant="secondary" iconRight="arrowRight" />
      </PageHero>

      <Section
        eyebrow="The toolkit"
        title="Built for the records teachers keep every day."
        description="Each feature works without an internet connection and stays on your device."
      >
        <View style={styles.grid}>
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.key} feature={feature} />
          ))}
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={styles.principles}>
          {[
            {
              icon: 'wifiOff',
              title: 'No connection needed',
              text: 'Take rollcall, capture marks and build reports in a classroom with no network.',
              color: theme.brand,
            },
            {
              icon: 'smartphone',
              title: 'One phone is enough',
              text: 'The teacher profile, class lists and records all live on the same Android device.',
              color: theme.success,
            },
            {
              icon: 'shieldCheck',
              title: 'No account to manage',
              text: 'There is no website login and no cloud workspace. Open the app and start working.',
              color: theme.warning,
            },
          ].map((item) => (
            <View key={item.title} style={[styles.principle, { borderTopColor: theme.border }]}>
              <IconBadge icon={item.icon} color={item.color} size={46} />
              <Text style={[styles.principleTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.principleText, { color: theme.muted }]}>{item.text}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section
        eyebrow="A closer look"
        title="The screens you will use most."
        description="These are real captures from the Android app."
      >
        <ScreenshotGallery
          layout="showcase"
          items={[
            { id: '04-home-classes', caption: 'Classes at a glance.' },
            { id: '17-test-scores', caption: 'Marks for the whole class.' },
            { id: '24-exports', caption: 'PDF, Excel and Word.' },
          ]}
        />
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={styles.noteCard}>
          <Badge label="Good to know" icon="info" tone="warning" />
          <Text style={[styles.noteTitle, { color: theme.text }]}>Grades are shown for the class level.</Text>
          <Text style={[styles.noteText, { color: theme.muted }]}>
            O-Level and A-Level use different grade bands. Open Settings → Grade System in the app to see the exact
            bands used for each class type. Academic records apply those bands automatically.
          </Text>
          <View style={styles.notePoints}>
            {['O-Level and A-Level classes', 'Totals, averages and positions', 'Saved records can be reopened'].map((item) => (
              <View key={item} style={styles.notePoint}>
                <Icon name="checkCircle" size={15} color={theme.success} />
                <Text style={[styles.notePointText, { color: theme.textSoft }]}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </Section>

      <CtaBand
        title="Put the record book on your phone."
        description="ShuleBomba is free on Google Play and works without an internet connection."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  principles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  principle: {
    flex: 1,
    minWidth: 250,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  principleTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    lineHeight: 24,
    marginTop: space.xs,
  },
  principleText: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
  },
  noteCard: {
    maxWidth: 760,
    gap: space.sm,
  },
  noteTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.7,
  },
  noteText: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 25,
  },
  notePoints: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
    marginTop: space.sm,
  },
  notePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  notePointText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
});
