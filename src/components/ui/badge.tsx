import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, radius } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

export function Badge({
  label,
  icon,
  tone = 'neutral',
}: {
  label: string;
  icon?: IconName | string;
  tone?: 'brand' | 'success' | 'warning' | 'neutral';
}) {
  const { theme } = useTheme();
  const color =
    tone === 'success' ? theme.success : tone === 'warning' ? theme.warning : tone === 'neutral' ? theme.muted : theme.brandText;

  return (
    <View style={[styles.badge, { borderColor: theme.border }]}>
      {icon ? <Icon name={icon} size={12} color={color} /> : null}
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  label: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
});
