import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, layout, radius, space } from '@/constants/theme';
import { FOOTER_GROUPS, SITE } from '@/content/site';
import { BrandMark } from '@/components/ui/brand-mark';
import { Icon } from '@/components/ui/icon';

export function Footer() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View style={[styles.footer, { backgroundColor: theme.footer, borderTopColor: theme.border }]}>
      <View style={[styles.inner, { maxWidth: layout.maxWidth }]}>
        <View style={[styles.top, !isWide && styles.topStack]}>
          <View style={styles.brandColumn}>
            <View style={styles.brandRow}>
              <BrandMark size={26} />
              <Text style={[styles.wordmark, { color: theme.text }]}>ShuleBomba</Text>
            </View>
            <Text style={[styles.description, { color: theme.muted }]}>{SITE.description}</Text>
            <View style={styles.social}>
              <Link href={SITE.github} target="_blank" rel="noreferrer" asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel="Developer on GitHub"
                  style={StyleSheet.flatten([styles.socialButton, { borderColor: theme.border }])}
                >
                  <Icon name="github" size={15} color={theme.muted} />
                </Pressable>
              </Link>
              <Link href={SITE.linkedin} target="_blank" rel="noreferrer" asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel="Developer on LinkedIn"
                  style={StyleSheet.flatten([styles.socialButton, { borderColor: theme.border }])}
                >
                  <Icon name="linkedin" size={15} color={theme.muted} />
                </Pressable>
              </Link>
              <Link href={SITE.playStore} target="_blank" rel="noreferrer" asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel="ShuleBomba on Google Play"
                  style={StyleSheet.flatten([styles.socialButton, { borderColor: theme.border }])}
                >
                  <Icon name="download" size={15} color={theme.muted} />
                </Pressable>
              </Link>
            </View>
          </View>

          <View style={[styles.columns, !isWide && styles.columnsStack]}>
            {FOOTER_GROUPS.map((group) => (
              <View key={group.title} style={styles.column}>
                <Text style={[styles.columnTitle, { color: theme.text }]}>{group.title}</Text>
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href as never} asChild>
                    <Pressable accessibilityRole="link">
                      <Text style={[styles.link, { color: theme.muted }]}>{item.label}</Text>
                    </Pressable>
                  </Link>
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.bottom, { borderTopColor: theme.border }]}>
          <Text style={[styles.bottomText, { color: theme.muted }]}>
            © {SITE.year} ShuleBomba. Built by {SITE.developer.name}.
          </Text>
          <View style={styles.bottomLinks}>
            <Link href="/privacy" asChild>
              <Pressable accessibilityRole="link">
                <Text style={[styles.bottomLink, { color: theme.textSoft }]}>Privacy</Text>
              </Pressable>
            </Link>
            <Link href="/contact" asChild>
              <Pressable accessibilityRole="link">
                <Text style={[styles.bottomLink, { color: theme.textSoft }]}>Contact</Text>
              </Pressable>
            </Link>
            <Link href={SITE.repo} target="_blank" rel="noreferrer" asChild>
              <Pressable accessibilityRole="link">
                <Text style={[styles.bottomLink, { color: theme.textSoft }]}>Source</Text>
              </Pressable>
            </Link>
            <Link href={SITE.readme} target="_blank" rel="noreferrer" asChild>
              <Pressable accessibilityRole="link">
                <Text style={[styles.bottomLink, { color: theme.textSoft }]}>README</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 'auto',
    paddingTop: space.xxl,
    paddingBottom: space.lg,
    borderTopWidth: 1,
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.xxl,
    paddingBottom: space.xl,
  },
  topStack: {
    flexDirection: 'column',
  },
  brandColumn: {
    flex: 1,
    maxWidth: 320,
    gap: space.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  wordmark: {
    fontFamily: fonts.mono,
    fontSize: 14,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 21,
  },
  social: {
    flexDirection: 'row',
    gap: space.sm,
  },
  socialButton: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  columns: {
    flexDirection: 'row',
    gap: space.xxl,
    flexWrap: 'wrap',
  },
  columnsStack: {
    gap: space.lg,
  },
  column: {
    gap: 7,
    minWidth: 110,
  },
  columnTitle: {
    fontFamily: fonts.mono,
    fontSize: 12,
    marginBottom: 3,
  },
  link: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
  },
  bottom: {
    borderTopWidth: 1,
    paddingTop: space.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.md,
  },
  bottomText: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
  bottomLinks: {
    flexDirection: 'row',
    gap: space.lg,
  },
  bottomLink: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
});
