import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, radius, space } from '@/constants/theme';
import { ScreenshotGallery } from '@/components/ui/screenshot-gallery';
import { Icon } from '@/components/ui/icon';

export function GuideSection({
  id,
  number,
  title,
  intro,
  screenshots = [],
  children,
}: {
  id: string;
  number: string;
  title: string;
  intro: string;
  screenshots?: { id: string; caption?: string }[];
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const isWide = width >= breakpoints.md;
  const hasShots = screenshots.length > 0;

  return (
    <View nativeID={id} style={[styles.section, { borderTopColor: theme.border }]}>
      <View style={styles.heading}>
        <Text style={[styles.number, { color: theme.muted }]}>{number}</Text>
        <View style={styles.headingCopy}>
          <Text role="heading" aria-level={2} style={[styles.title, { color: theme.text }]}>
            {title}
          </Text>
          <Text style={[styles.intro, { color: theme.muted }]}>{intro}</Text>
        </View>
      </View>
      <View style={[styles.body, hasShots && isWide && styles.bodyWide, hasShots && !isWide && styles.bodyStack]}>
        <View style={[styles.content, !isWide && styles.stackItem]}>{children}</View>
        {hasShots ? (
          <View style={[styles.shots, !isWide && styles.stackItem]}>
            <ScreenshotGallery items={screenshots} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

export function GuideList({ items }: { items: string[] }) {
  const { theme } = useTheme();
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <View key={item} style={styles.listRow}>
          <Icon name="check" size={12} color={theme.success} strokeWidth={2.5} />
          <Text style={[styles.listText, { color: theme.textSoft }]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

export function GuideNote({
  title,
  children,
  icon = 'info',
}: {
  title: string;
  children: string;
  icon?: string;
}) {
  const { theme } = useTheme();
  return (
    <View style={[styles.note, { borderColor: theme.border, borderLeftColor: theme.brand }]}>
      <Icon name={icon} size={15} color={theme.brand} />
      <View style={styles.noteCopy}>
        <Text style={[styles.noteTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.noteText, { color: theme.textSoft }]}>{children}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: 1,
    paddingVertical: space.xl,
    gap: space.md,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
  },
  number: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    marginTop: 5,
    minWidth: 20,
  },
  headingCopy: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.mono,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '400',
    letterSpacing: -0.4,
  },
  intro: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
    maxWidth: 680,
  },
  body: {
    gap: space.lg,
  },
  bodyWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bodyStack: {
    flexDirection: 'column',
  },
  content: {
    flex: 1,
    gap: space.md,
  },
  stackItem: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  shots: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
  },
  list: {
    gap: 7,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  listText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  note: {
    flexDirection: 'row',
    gap: 8,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderLeftWidth: 2,
    alignItems: 'flex-start',
  },
  noteCopy: {
    flex: 1,
    gap: 2,
  },
  noteTitle: {
    fontFamily: fonts.mono,
    fontSize: 13,
  },
  noteText: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 21,
  },
});
