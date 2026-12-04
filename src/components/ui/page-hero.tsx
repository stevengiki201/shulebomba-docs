import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, layout, space } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

export function PageHero({
  eyebrow,
  title,
  description,
  icon,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon?: IconName | string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View style={[styles.wrap, { borderBottomColor: theme.border }]}>
      <View style={[styles.inner, { maxWidth: layout.maxWidth }]}>
        <View style={styles.copy}>
          <View style={styles.eyebrowRow}>
            {icon ? <Icon name={icon} size={13} color={theme.muted} /> : null}
            <Text style={[styles.eyebrow, { color: theme.muted }]}>{eyebrow}</Text>
          </View>
          <Text
            role="heading"
            aria-level={1}
            style={[
              styles.title,
              {
                color: theme.text,
                fontSize: compact ? (isWide ? 30 : 26) : isWide ? 38 : 30,
                lineHeight: compact ? (isWide ? 38 : 34) : isWide ? 46 : 38,
              },
            ]}
          >
            {title}
          </Text>
          <Text style={[styles.description, { color: theme.muted }]}>{description}</Text>
          {children ? <View style={styles.actions}>{children}</View> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
    backgroundColor: 'transparent',
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingTop: space.xxl,
    paddingBottom: space.xl,
  },
  copy: {
    gap: space.md,
    maxWidth: layout.contentWidth,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 0.2,
  },
  title: {
    fontFamily: fonts.mono,
    fontWeight: '400',
    letterSpacing: -0.8,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 27,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.xs,
  },
});
