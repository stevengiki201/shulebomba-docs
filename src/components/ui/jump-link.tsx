import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts } from '@/constants/theme';
import { Icon } from '@/components/ui/icon';

export function JumpLink({
  target,
  label,
  number,
}: {
  target: string;
  label: string;
  number?: string;
}) {
  const { theme } = useTheme();

  const jump = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const element = document.getElementById(target);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Pressable onPress={jump} accessibilityRole="link" style={styles.link}>
      {number ? <Text style={[styles.number, { color: theme.brand }]}>{number}</Text> : <Icon name="chevronRight" size={13} color={theme.brand} />}
      <Text style={[styles.label, { color: theme.textSoft }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 5,
  },
  number: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    width: 20,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 19,
  },
});
