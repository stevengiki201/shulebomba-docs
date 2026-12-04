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
import { Icon } from '@/components/ui/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { PageHero } from '@/components/ui/page-hero';
import { ScreenshotGallery } from '@/components/ui/screenshot-gallery';
import { Section } from '@/components/ui/section';
import { TextLink } from '@/components/ui/text-link';

export default function DownloadsScreen() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View>
      <Seo
        title="Downloads"
        path="/downloads"
        description="Download ShuleBomba for Android from Google Play. Version 1.0.3, free to use, works offline after installation."
      />
      <PageHero
        eyebrow="Downloads"
        icon="download"
        title="Get ShuleBomba on Android."
        description="Install the app from Google Play, create your profile and start managing class records offline."
      >
        <Button label="Open Google Play" href={SITE.playStore} external icon="download" size="lg" />
        <Button label="Read the user guide" href="/user-guide" variant="secondary" iconRight="arrowRight" size="lg" />
      </PageHero>

      <Section>
        <View style={[styles.storeCard, { borderTopColor: theme.border }]}>
          <View style={[styles.iconWrap, { backgroundColor: theme.brandSoft }]}>
            <Image
              source={require('../../assets/images/app-icon.png')}
              style={styles.appIcon}
              resizeMode="cover"
              accessibilityLabel="ShuleBomba app icon"
            />
          </View>
          <View style={styles.storeCopy}>
            <View style={styles.storeTitleRow}>
              <Text style={[styles.storeTitle, { color: theme.text }]}>ShuleBomba</Text>
              <Badge label="Android" icon="smartphone" tone="success" />
            </View>
            <Text style={[styles.storeText, { color: theme.muted }]}>
              Offline-first class management for teachers. Free on Google Play.
            </Text>
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Icon name="layers" size={14} color={theme.muted} />
                <Text style={[styles.metaText, { color: theme.muted }]}>Version {SITE.version}</Text>
              </View>
              <View style={styles.metaItem}>
                <Icon name="wifiOff" size={14} color={theme.muted} />
                <Text style={[styles.metaText, { color: theme.muted }]}>Works offline</Text>
              </View>
              <View style={styles.metaItem}>
                <Icon name="shieldCheck" size={14} color={theme.muted} />
                <Text style={[styles.metaText, { color: theme.muted }]}>No account required</Text>
              </View>
            </View>
            <Button label="Download on Google Play" href={SITE.playStore} external icon="download" size="lg" />
            <Text style={[styles.smallNote, { color: theme.muted }]}>
              Opens the Google Play listing for package {SITE.playStorePackage}.
            </Text>
          </View>
        </View>
      </Section>

      <Section background={theme.backgroundAlt}>
        <View style={[styles.split, !isWide && styles.splitStack]}>
          <View style={styles.splitCopy}>
            <Badge label="Before you install" icon="info" />
            <Text style={[styles.splitTitle, { color: theme.text }]}>A normal Android install.</Text>
            <Text style={[styles.splitText, { color: theme.muted }]}>
              ShuleBomba is distributed through Google Play. You need an internet connection to install it, then the
              app works offline for your daily records.
            </Text>
            <View style={styles.steps}>
              {[
                'Open the Google Play listing on your Android phone.',
                'Install ShuleBomba and open it.',
                'Create your teacher profile and add your first class.',
              ].map((item, index) => (
                <View key={item} style={styles.step}>
                  <View style={[styles.stepNumber, { backgroundColor: theme.brandSoft }]}>
                    <Text style={[styles.stepNumberText, { color: theme.brand }]}>{index + 1}</Text>
                  </View>
                  <Text style={[styles.stepText, { color: theme.textSoft }]}>{item}</Text>
                </View>
              ))}
            </View>
            <TextLink label="Open the getting-started guide" href="/user-guide" />
          </View>
          <View style={styles.sideCards}>
            <View style={[styles.sideCard, { borderTopColor: theme.border }]}>
              <IconBadge icon="smartphone" color={theme.brand} size={42} />
              <Text style={[styles.sideTitle, { color: theme.text }]}>Android phone or tablet</Text>
              <Text style={[styles.sideText, { color: theme.muted }]}>
                Install from Google Play on a device signed into a Google account.
              </Text>
            </View>
            <View style={[styles.sideCard, { borderTopColor: theme.border }]}>
              <IconBadge icon="wifiOff" color={theme.success} size={42} />
              <Text style={[styles.sideTitle, { color: theme.text }]}>Internet only for install</Text>
              <Text style={[styles.sideText, { color: theme.muted }]}>
                After installation, daily attendance, scores and records do not need a connection.
              </Text>
            </View>
            <View style={[styles.sideCard, { borderTopColor: theme.border }]}>
              <IconBadge icon="hardDrive" color={theme.warning} size={42} />
              <Text style={[styles.sideTitle, { color: theme.text }]}>Export your backups</Text>
              <Text style={[styles.sideText, { color: theme.muted }]}>
                Keep exported files safe. Local data is removed if the app is uninstalled or storage is cleared.
              </Text>
            </View>
          </View>
        </View>
      </Section>

      <Section
        eyebrow="A quick look"
        title="What you get after installing."
        description="The home screen and settings are the two places you will use most."
      >
        <ScreenshotGallery
          layout="showcase"
          items={[
            { id: '04-home-classes', caption: 'Your classes on the home screen.' },
            { id: '27-settings', caption: 'Profile, classes and preferences.' },
          ]}
        />
      </Section>

      <Section>
        <View style={styles.calloutWrap}>
          <Callout title="No direct APK downloads" icon="shieldCheck" tone="brand">
            This site sends you to the official Google Play listing. There is no separate APK download page.
          </Callout>
          <Callout title="Need help with the app?" icon="help" tone="warning">
            Use the developer contact on the Google Play listing for app support. For this documentation site, open an
            issue on the shulebomba-docs repository.
          </Callout>
        </View>
      </Section>

      <CtaBand
        title="Install once. Work offline all term."
        description="Get ShuleBomba from Google Play and keep your class records on your phone."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  storeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.xl,
    borderTopWidth: 1,
    paddingTop: space.xl,
  },
  iconWrap: {
    width: 108,
    height: 108,
    borderRadius: 26,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appIcon: {
    width: 88,
    height: 88,
    borderRadius: 20,
  },
  storeCopy: {
    flex: 1,
    gap: space.sm,
  },
  storeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    flexWrap: 'wrap',
  },
  storeTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    letterSpacing: -0.4,
  },
  storeText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.md,
    marginVertical: space.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
  },
  smallNote: {
    fontFamily: fonts.body,
    fontSize: 11.5,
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
    maxWidth: 600,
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
  steps: {
    gap: space.sm,
    marginVertical: space.xs,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
  },
  stepText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 1,
  },
  sideCards: {
    flex: 1,
    gap: space.md,
    minWidth: 260,
  },
  sideCard: {
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: space.sm,
  },
  sideTitle: {
    fontFamily: fonts.displayMedium,
    fontSize: 15,
    marginTop: 2,
  },
  sideText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 21,
  },
  calloutWrap: {
    gap: space.md,
    maxWidth: 900,
  },
});
