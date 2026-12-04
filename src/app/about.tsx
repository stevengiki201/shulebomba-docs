import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, space } from '@/constants/theme';
import { SITE } from '@/content/site';
import { Seo } from '@/components/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CtaBand } from '@/components/ui/cta-band';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { Screenshot } from '@/components/ui/screenshot';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

export default function AboutScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="About"
        path="/about"
        description="About ShuleBomba: an offline-first class management app for teachers, built by Steven Fabian Giki."
      />
      <PageHero
        eyebrow="About"
        icon="info"
        title="Built for teachers who work offline."
        description="ShuleBomba is a class management app made for the reality of busy classrooms, shared phones and unreliable internet."
      >
        <Button label="Meet the developer" href="/contact" icon="code" />
        <Button label="Get the app" href="/downloads" variant="secondary" icon="download" />
      </PageHero>

      <Section>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={[styles.splitCopy, !isWide && styles.stackItem]}>
            <Badge label="The idea" icon="book" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>The records should not wait for a connection.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              Teachers already carry enough paperwork. ShuleBomba puts the class list, the register, the test scores and
              the results sheet in one place on the phone — and keeps them working when the network is slow, expensive
              or unavailable.
            </Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              The app is deliberately local-first. There is no cloud account to create and no server to wait for. You
              enter the records, save them on the device and export when you need a copy.
            </Text>
          </View>
          <View style={[styles.splitVisual, !isWide && styles.stackItem]}>
            <Screenshot id="31-about-app" caption="About ShuleBomba inside the app." maxWidth={350} />
          </View>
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
            <Text style={[styles.devRole, { color: theme.brand }]}>{SITE.developer.role}</Text>
            <Text style={[styles.devText, { color: theme.muted }]}>
              Steven builds ShuleBomba as a practical tool for teachers. The focus is simple: make daily class records
              faster to keep, easier to read and safe to export, without adding a cloud dependency.
            </Text>
            <View style={styles.devActions}>
              <Button label="GitHub profile" href={SITE.developer.github} external icon="github" />
              <Button label="LinkedIn profile" href={SITE.developer.linkedin} external icon="linkedin" variant="secondary" />
              <Button label="Contact" href="/contact" variant="secondary" iconRight="arrowRight" />
            </View>
          </View>
        </View>
      </Section>

      <Section
        eyebrow="What the app stands for"
        title="A small tool with a clear job."
        description="ShuleBomba is not a school-wide platform. It is a teacher’s day-to-day record book."
      >
        <View style={styles.values}>
          {[
            {
              icon: 'wifiOff',
              title: 'Offline first',
              text: 'Daily work does not depend on a connection. Install once, then keep taking records.',
              color: theme.brand,
            },
            {
              icon: 'hardDrive',
              title: 'Local data',
              text: 'Class lists and records stay on the phone. Nothing is uploaded to a ShuleBomba server.',
              color: theme.success,
            },
            {
              icon: 'clipboard',
              title: 'Fast enough to use',
              text: 'Attendance and scores are built for the few minutes before or after a lesson.',
              color: theme.warning,
            },
            {
              icon: 'file',
              title: 'Export when needed',
              text: 'PDF, Excel and Word files make it possible to print, share or archive records.',
              color: theme.danger,
            },
          ].map((value) => (
            <View key={value.title} style={[styles.value, { borderTopColor: theme.border }]}>
              <IconBadge icon={value.icon} color={value.color} size={44} />
              <Text style={[styles.valueTitle, { color: theme.text }]}>{value.title}</Text>
              <Text style={[styles.valueText, { color: theme.muted }]}>{value.text}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={styles.facts}>
          <View style={styles.factsCopy}>
            <Badge label="App facts" icon="smartphone" tone="neutral" />
            <Text style={[styles.factsTitle, { color: theme.text }]}>ShuleBomba at a glance.</Text>
            <View style={styles.factRows}>
              {[
                ['Platform', 'Android · Google Play'],
                ['Version', SITE.version],
                ['Class levels', 'O-Level and A-Level'],
                ['Data', 'Stored locally on the device'],
                ['Exports', 'PDF, Excel and Word'],
                ['Price', 'Free'],
              ].map(([label, value]) => (
                <View key={label} style={[styles.factRow, { borderBottomColor: theme.border }]}>
                  <Text style={[styles.factLabel, { color: theme.muted }]}>{label}</Text>
                  <Text style={[styles.factValue, { color: theme.text }]}>{value}</Text>
                </View>
              ))}
            </View>
            <TextLink label="Open the downloads page" href="/downloads" />
          </View>
          <View style={styles.factsVisual}>
            <Screenshot id="27-settings" caption="Settings, classes and preferences." maxWidth={350} />
          </View>
        </View>
      </Section>

      <CtaBand
        title="A record book that fits in a pocket."
        description="Download ShuleBomba on Google Play and try it with your own class."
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
    maxWidth: 640,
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
    letterSpacing: -1,
  },
  splitText: {
    fontFamily: fonts.body,
    fontSize: 15.5,
    lineHeight: 27,
  },
  splitVisual: {
    flex: 1,
    alignItems: 'center',
    minWidth: 300,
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
    width: 120,
    height: 120,
    borderRadius: 28,
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 98,
    height: 98,
    borderRadius: 22,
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
    maxWidth: 700,
  },
  devActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.xs,
  },
  values: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
  },
  value: {
    flex: 1,
    minWidth: 230,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  valueTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 16,
    marginTop: space.xs,
  },
  valueText: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  facts: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxl,
    flexWrap: 'wrap',
  },
  factsCopy: {
    flex: 1,
    minWidth: 300,
    gap: space.sm,
  },
  factsTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.8,
  },
  factRows: {
    marginVertical: space.sm,
  },
  factRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  factLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
  factValue: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    textAlign: 'right',
    flexShrink: 1,
  },
  factsVisual: {
    flex: 1,
    minWidth: 250,
    alignItems: 'center',
  },
});
