import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, space } from '@/constants/theme';
import { SITE } from '@/content/site';
import { Seo } from '@/components/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { CtaBand } from '@/components/ui/cta-band';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

export default function ContactScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="Contact"
        path="/contact"
        description="Contact the ShuleBomba developer on GitHub or LinkedIn, report a documentation issue or get the app support contact from the Google Play listing."
      />
      <PageHero
        eyebrow="Contact"
        icon="mail"
        title="Get in touch with the developer."
        description="Use GitHub for documentation issues and the Google Play listing for app support. This static site has no contact form and publishes no email address or phone number."
      >
        <Button label="Developer on GitHub" href={SITE.github} external icon="github" />
        <Button label="Developer on LinkedIn" href={SITE.linkedin} external icon="linkedin" variant="secondary" />
        <Button label="Google Play listing" href={SITE.playStore} external variant="secondary" iconRight="external" />
      </PageHero>

      <Section>
        <View style={styles.cards}>
          {[
            {
              icon: 'github',
              title: 'Developer profile',
              text: 'Find Steven Fabian Giki on GitHub for projects and source code.',
              href: SITE.github,
              label: 'github.com/stevengiki201',
              color: theme.text,
            },
            {
              icon: 'linkedin',
              title: 'LinkedIn profile',
              text: 'Connect with Steven Fabian Giki on LinkedIn for projects and updates.',
              href: SITE.linkedin,
              label: 'linkedin.com/in/steven-giki-704334399',
              color: theme.brand,
            },
            {
              icon: 'code',
              title: 'Documentation issues',
              text: 'Report a broken link, unclear page or missing information in this documentation.',
              href: SITE.issues,
              label: 'Open an issue',
              color: theme.brand,
            },
            {
              icon: 'smartphone',
              title: 'App support',
              text: 'For problems with the Android app, use the developer contact on the Google Play listing.',
              href: SITE.playStore,
              label: 'View Google Play listing',
              color: theme.success,
            },
          ].map((item) => (
            <View key={item.title} style={[styles.card, { borderTopColor: theme.border }]}>
              <IconBadge icon={item.icon} color={item.color} size={46} />
              <Text style={[styles.cardTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.cardText, { color: theme.muted }]}>{item.text}</Text>
              <TextLink label={item.label} href={item.href} external icon="arrowUpRight" />
            </View>
          ))}
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.devCard, { borderTopColor: theme.border }, !isWide && styles.devCardStack]}>
          <View style={[styles.avatar, { backgroundColor: theme.brandSoft }]}>
            <Image
              source={require('../../assets/images/app-icon.png')}
              style={styles.avatarImage}
              resizeMode="cover"
              accessibilityLabel="ShuleBomba app icon"
            />
          </View>
          <View style={styles.devCopy}>
            <Badge label="Developer" icon="code" />
            <Text style={[styles.devName, { color: theme.text }]}>{SITE.developer.name}</Text>
            <Text style={[styles.devRole, { color: theme.brand }]}>Developer of ShuleBomba</Text>
            <Text style={[styles.devText, { color: theme.muted }]}>
              ShuleBomba is built for teachers who need dependable class records on a phone, including classrooms where
              the internet is unreliable. The app is local-first: your records stay on your device.
            </Text>
            <View style={styles.devActions}>
              <Button label="GitHub profile" href={SITE.developer.github} external icon="github" />
              <Button label="LinkedIn profile" href={SITE.developer.linkedin} external icon="linkedin" variant="secondary" />
              <Button label="App on Google Play" href={SITE.playStore} external variant="secondary" iconRight="external" />
            </View>
          </View>
        </View>
      </Section>

      <Section>
        <View style={styles.beforeRow}>
          <View style={styles.beforeCopy}>
            <Badge label="Before you ask" icon="help" tone="warning" />
            <Text style={[styles.beforeTitle, { color: theme.text }]}>Many answers are already on the site.</Text>
            <Text style={[styles.beforeText, { color: theme.muted }]}>
              Check the user guide for step-by-step instructions and the FAQ for questions about offline use, privacy,
              class setup, attendance, grades and exports.
            </Text>
            <View style={styles.links}>
              <TextLink label="Read the user guide" href="/user-guide" />
              <TextLink label="Browse the FAQ" href="/faq" />
              <TextLink label="Privacy page" href="/privacy" />
            </View>
          </View>
          <View style={styles.calloutCol}>
            <Callout title="No published email or phone" icon="shieldCheck" tone="brand">
              This documentation site publishes no email address or phone number. Use GitHub for documentation issues
              and the Google Play listing for app support.
            </Callout>
            <Callout title="No contact form" icon="info" tone="warning">
              The site is static, so there is no form to submit. GitHub issues are the public route for documentation
              problems.
            </Callout>
          </View>
        </View>
      </Section>

      <CtaBand
        title="Explore ShuleBomba."
        description="Read the guide, check the FAQ or install the app from Google Play."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  card: {
    flex: 1,
    minWidth: 250,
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
    marginBottom: 2,
  },
  devCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xl,
    borderTopWidth: 1,
    paddingTop: space.xl,
  },
  devCardStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 30,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 106,
    height: 106,
    borderRadius: 24,
  },
  devCopy: {
    flex: 1,
    gap: space.sm,
  },
  devName: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.7,
  },
  devRole: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
  },
  devText: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 24,
    maxWidth: 680,
  },
  devActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.xs,
  },
  beforeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xxl,
    alignItems: 'flex-start',
  },
  beforeCopy: {
    flex: 1,
    minWidth: 280,
    gap: space.sm,
    maxWidth: 560,
  },
  beforeTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.7,
  },
  beforeText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 25,
  },
  links: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.lg,
    marginTop: space.sm,
  },
  calloutCol: {
    flex: 1,
    minWidth: 280,
    gap: space.md,
  },
});
