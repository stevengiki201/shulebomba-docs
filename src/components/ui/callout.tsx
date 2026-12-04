import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, radius, space } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

export function Callout({
  title,
  children,
  icon = 'info',
  tone = 'brand',
}: {
  title: string;
  children: React.ReactNode;
  icon?: IconName | string;
  tone?: 'brand' | 'success' | 'warning' | 'danger';
}) {
  const { theme } = useTheme();
  const color =
    tone === 'success' ? theme.success : tone === 'warning' ? theme.warning : tone === 'danger' ? theme.danger : theme.brand;

  return (
    <View style={[styles.wrap, { borderColor: theme.border, borderLeftColor: color }]}>
      <View style={styles.icon}>
        <Icon name={icon} size={16} color={color} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        {typeof children === 'string' ? <Text style={[styles.body, { color: theme.textSoft }]}>{children}</Text> : children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderLeftWidth: 2,
  },
  icon: {
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontFamily: fonts.mono,
    fontSize: 13,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
});
