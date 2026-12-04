import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import type { Feature } from '@/content/features';
import { IconBadge } from '@/components/ui/icon-badge';
import { TextLink } from '@/components/ui/text-link';

export function FeatureCard({ feature }: { feature: Feature }) {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { borderColor: theme.border }]}>
      <IconBadge icon={feature.icon} color={feature.color} size={30} />
      <View style={styles.copy}>
        <Text style={[styles.title, { color: theme.text }]}>{feature.title}</Text>
        <Text style={[styles.summary, { color: theme.muted }]}>{feature.summary}</Text>
        <View style={styles.bullets}>
          {feature.bullets.map((bullet) => (
            <View key={bullet} style={styles.bulletRow}>
              <View style={[styles.dot, { backgroundColor: feature.color }]} />
              <Text style={[styles.bullet, { color: theme.textSoft }]}>{bullet}</Text>
            </View>
          ))}
        </View>
      </View>
      <TextLink label="Learn more" href={feature.href} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 280,
    borderTopWidth: 1,
    paddingTop: space.md,
    paddingBottom: space.sm,
    gap: space.sm,
  },
  copy: {
    gap: space.xs,
    flex: 1,
  },
  title: {
    fontFamily: fonts.mono,
    fontSize: 15,
    lineHeight: 22,
  },
  summary: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  bullets: {
    gap: 6,
    marginTop: 4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 3,
    marginTop: 8,
  },
  bullet: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 20,
  },
});
