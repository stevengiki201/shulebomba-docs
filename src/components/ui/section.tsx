import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, layout, space } from '@/constants/theme';

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  align = 'left',
  background,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  align?: 'left' | 'center';
  background?: string;
}) {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;

  return (
    <View
      nativeID={id as never}
      style={[styles.section, { backgroundColor: background ?? 'transparent' }]}
    >
      <View style={[styles.inner, { maxWidth: layout.maxWidth }]}>
        {title || eyebrow || description ? (
          <View style={[styles.header, align === 'center' && styles.center]}>
            {eyebrow ? <Text style={[styles.eyebrow, { color: theme.muted }]}>{eyebrow}</Text> : null}
            {title ? (
              <Text
                role="heading"
                aria-level={2}
                style={[styles.title, { color: theme.text, fontSize: isWide ? 24 : 21 }]}
              >
                {title}
              </Text>
            ) : null}
            {description ? (
              <Text style={[styles.description, { color: theme.muted }]}>{description}</Text>
            ) : null}
          </View>
        ) : null}
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: space.section,
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
  },
  header: {
    gap: 6,
    marginBottom: space.xl,
    maxWidth: layout.contentWidth,
  },
  center: {
    alignSelf: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
  title: {
    fontFamily: fonts.mono,
    fontWeight: '400',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 25,
  },
});
