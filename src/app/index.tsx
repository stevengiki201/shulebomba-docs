import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, layout, space } from '@/constants/theme';
import { FEATURES } from '@/content/features';
import { FAQ_ITEMS } from '@/content/faq';
import { SITE } from '@/content/site';
import { Seo } from '@/components/seo';
import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { TextLink } from '@/components/ui/text-link';

const START_LINKS = [
  {
    title: 'Get the app',
    description: 'Download ShuleBomba from Google Play.',
    href: SITE.playStore,
    external: true,
  },
  {
    title: 'Set up your first class',
    description: 'Create a teacher profile, add a class and build the student list.',
    href: '/student-management',
  },
  {
    title: 'Take attendance',
    description: 'Mark a class, save the rollcall and export the record.',
    href: '/attendance',
  },
  {
    title: 'Build academic records',
    description: 'Record test scores, calculate positions and generate reports.',
    href: '/academic-records',
  },
];

const GUIDE_LINKS = [
  { title: 'User guide', description: 'The complete walkthrough, from setup to exports.', href: '/user-guide' },
  { title: 'Features', description: 'Everything the app can do, without the marketing.', href: '/features' },
  { title: 'How it works', description: 'The workflow from an empty class list to a saved report.', href: '/how-it-works' },
  { title: 'Attendance', description: 'Take, lock and export daily rollcall.', href: '/attendance' },
  { title: 'Student management', description: 'Add students by hand or import a full class list.', href: '/student-management' },
  { title: 'Academic records', description: 'Tests, scores, totals, averages and positions.', href: '/academic-records' },
];

function DocRow({
  index,
  title,
  description,
  href,
  external,
}: {
  index?: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
}) {
  const { theme } = useTheme();

  return (
    <Link href={href as never} asChild target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <Pressable accessibilityRole="link" style={StyleSheet.flatten([styles.docRow, { borderTopColor: theme.border }])}>
        {index ? <Text style={[styles.docIndex, { color: theme.muted }]}>{index}</Text> : null}
        <View style={styles.docCopy}>
          <Text style={[styles.docTitle, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.docDescription, { color: theme.muted }]}>{description}</Text>
        </View>
        <Text style={[styles.docArrow, { color: theme.muted }]}>{external ? '↗' : '→'}</Text>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  const { theme } = useTheme();

  return (
    <View>
      <Seo
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: SITE.name,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Android',
          softwareVersion: SITE.version,
          description: SITE.longDescription,
          downloadUrl: SITE.playStore,
          author: {
            '@type': 'Person',
            name: SITE.developer.name,
            url: SITE.developer.github,
            sameAs: [SITE.developer.github, SITE.developer.linkedin],
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'TZS',
          },
        }}
      />

      <View style={[styles.hero, { borderBottomColor: theme.border }]}>
        <View style={[styles.heroInner, { maxWidth: layout.maxWidth }]}>
          <View style={styles.heroCopy}>
            <Text style={[styles.eyebrow, { color: theme.muted }]}>ShuleBomba / Documentation</Text>
            <Text role="heading" aria-level={1} style={[styles.title, { color: theme.text }]}>
              Class records that work offline.
            </Text>
            <Text style={[styles.lead, { color: theme.muted }]}>
              ShuleBomba helps teachers manage classes, students, attendance, tests and academic reports — all stored
              locally on one Android phone.
            </Text>
            <View style={styles.actions}>
              <Button label="Get it on Google Play" href={SITE.playStore} external icon="download" size="lg" />
              <Button label="Read the user guide" href="/user-guide" variant="secondary" size="lg" />
            </View>
            <View style={styles.meta}>
              <Text style={[styles.metaItem, { color: theme.muted }]}>Version {SITE.version}</Text>
              <Text style={[styles.metaItem, { color: theme.muted }]}>Android</Text>
              <Text style={[styles.metaItem, { color: theme.muted }]}>Free</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={[styles.section, { borderBottomColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.muted }]}>Start here</Text>
          <View style={styles.rows}>
            {START_LINKS.map((item, index) => (
              <DocRow
                key={item.title}
                index={String(index + 1).padStart(2, '0')}
                title={item.title}
                description={item.description}
                href={item.href}
                external={item.external}
              />
            ))}
          </View>
        </View>

        <View style={[styles.section, { borderBottomColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.muted }]}>Guides</Text>
          <View style={styles.rows}>
            {GUIDE_LINKS.map((item) => (
              <DocRow key={item.title} title={item.title} description={item.description} href={item.href} />
            ))}
          </View>
        </View>

        <View style={[styles.section, { borderBottomColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.muted }]}>What&apos;s inside</Text>
          <View style={styles.rows}>
            {FEATURES.slice(0, 6).map((feature) => (
              <DocRow key={feature.key} title={feature.title} description={feature.summary} href={feature.href} />
            ))}
          </View>
          <View style={styles.sectionFooter}>
            <TextLink label="All features" href="/features" />
          </View>
        </View>

        <View style={[styles.section, { borderBottomColor: theme.border }]}>
          <Text style={[styles.sectionLabel, { color: theme.muted }]}>Questions</Text>
          <Accordion items={FAQ_ITEMS.slice(0, 4)} defaultOpen={0} />
          <View style={styles.sectionFooter}>
            <TextLink label="All frequently asked questions" href="/faq" />
          </View>
        </View>

        <View style={styles.note}>
          <Callout title="A note on data safety" icon="shieldCheck" tone="warning">
            ShuleBomba stores records on your device. Export important class and attendance reports regularly and keep
            the files somewhere safe. Clearing app storage or uninstalling the app removes local data that has not been
            exported.
          </Callout>
        </View>
      </View>

      <CtaBand />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderBottomWidth: 1,
  },
  heroInner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingTop: space.xxl + space.sm,
    paddingBottom: space.xxl,
  },
  heroCopy: {
    maxWidth: layout.contentWidth,
    gap: space.md,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 12,
  },
  title: {
    fontFamily: fonts.mono,
    fontWeight: '400',
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -1.4,
  },
  lead: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 28,
    maxWidth: 620,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.xs,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.lg,
    marginTop: space.xs,
  },
  metaItem: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
  body: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: space.lg,
  },
  section: {
    width: '100%',
    maxWidth: layout.contentWidth,
    paddingVertical: space.xl,
    borderBottomWidth: 1,
  },
  sectionLabel: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    marginBottom: space.sm,
  },
  rows: {
    marginTop: space.xs,
  },
  sectionFooter: {
    marginTop: space.md,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    borderTopWidth: 1,
    paddingVertical: space.md,
  },
  docIndex: {
    fontFamily: fonts.mono,
    fontSize: 11,
    lineHeight: 22,
    minWidth: 20,
  },
  docCopy: {
    flex: 1,
    gap: 2,
  },
  docTitle: {
    fontFamily: fonts.mono,
    fontSize: 15,
    lineHeight: 22,
  },
  docDescription: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  docArrow: {
    fontFamily: fonts.mono,
    fontSize: 14,
    lineHeight: 22,
  },
  note: {
    paddingVertical: space.xl,
  },
});
