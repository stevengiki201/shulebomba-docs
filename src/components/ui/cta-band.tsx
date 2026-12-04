import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { breakpoints, fonts, layout, space } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { SITE } from '@/content/site';
import { Button } from '@/components/ui/button';

export function CtaBand({
  title = 'Ready to simplify your class records?',
  description = 'Download ShuleBomba on Google Play and keep attendance, students and results in one offline app.',
}: {
  title?: string;
  description?: string;
}) {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View style={[styles.outer, { borderTopColor: theme.border }]}>
      <View style={[styles.inner, { maxWidth: layout.maxWidth }]}>
        <View style={[styles.content, !isWide && styles.contentStack]}>
          <View style={styles.copy}>
            <Text style={[styles.kicker, { color: theme.muted }]}>Android · Google Play</Text>
            <Text style={[styles.title, { color: theme.text, fontSize: isWide ? 24 : 21 }]}>{title}</Text>
            <Text style={[styles.description, { color: theme.muted }]}>{description}</Text>
          </View>
          <View style={styles.actions}>
            <Button label="Get ShuleBomba" href={SITE.playStore} external icon="download" />
            <Button label="Read the guide" href="/user-guide" variant="secondary" />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderTopWidth: 1,
    marginTop: space.section,
    paddingVertical: space.xxl,
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.xl,
  },
  contentStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  copy: {
    flex: 1,
    gap: 6,
    maxWidth: 620,
  },
  kicker: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
  title: {
    fontFamily: fonts.mono,
    fontWeight: '400',
    letterSpacing: -0.4,
    lineHeight: 32,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    flexShrink: 0,
  },
});
