import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/content/faq';
import { SITE } from '@/content/site';
import { Seo } from '@/components/seo';
import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { CtaBand } from '@/components/ui/cta-band';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

export default function FaqScreen() {
  const { theme } = useTheme();

  return (
    <View>
      <Seo
        title="FAQ"
        path="/faq"
        description="Frequently asked questions about ShuleBomba: offline use, privacy, classes, student import, attendance locking, grades, exports and support."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        icon="help"
        title="Answers to the questions teachers ask."
        description="Quick answers about offline use, local data, class setup, attendance, grades, exports and support."
      >
        <Button label="Get ShuleBomba" href="/downloads" icon="download" />
        <Button label="Contact support" href="/contact" variant="secondary" iconRight="arrowRight" />
      </PageHero>

      <Section>
        <View style={styles.categories}>
          {FAQ_CATEGORIES.map((category) => (
            <View key={category} style={styles.category}>
              <Text style={[styles.categoryText, { color: theme.muted }]}>{category}</Text>
            </View>
          ))}
        </View>
        <View style={styles.accordionWrap}>
          <Accordion items={FAQ_ITEMS} defaultOpen={0} />
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={styles.supportRow}>
          <View style={[styles.supportCard, { borderTopColor: theme.border }]}>
            <IconBadge icon="github" color={theme.brand} size={44} />
            <Text style={[styles.supportTitle, { color: theme.text }]}>Documentation issue</Text>
            <Text style={[styles.supportText, { color: theme.muted }]}>
              Broken link, confusing page or missing information? Open an issue on the docs repository.
            </Text>
            <TextLink label="Open an issue" href={SITE.issues} external icon="external" />
          </View>
          <View style={[styles.supportCard, { borderTopColor: theme.border }]}>
            <IconBadge icon="smartphone" color={theme.success} size={44} />
            <Text style={[styles.supportTitle, { color: theme.text }]}>App support</Text>
            <Text style={[styles.supportText, { color: theme.muted }]}>
              For problems with the Android app, use the developer contact shown on the Google Play listing.
            </Text>
            <TextLink label="Google Play listing" href={SITE.playStore} external icon="external" />
          </View>
        </View>
      </Section>

      <CtaBand
        title="Still deciding?"
        description="Read the full user guide or download the app and try the workflow with one class."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: space.xl,
  },
  category: {
    paddingVertical: 2,
  },
  categoryText: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  accordionWrap: {
    maxWidth: 880,
  },
  supportRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  supportCard: {
    flex: 1,
    minWidth: 260,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  supportTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    marginTop: space.xs,
  },
  supportText: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
    marginBottom: 2,
  },
});
