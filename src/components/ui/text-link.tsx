import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

export function TextLink({
  label,
  href,
  icon = 'arrowRight',
  external,
}: {
  label: string;
  href: string;
  icon?: IconName | string;
  external?: boolean;
}) {
  const { theme } = useTheme();

  return (
    <Link href={href as never} asChild target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <Pressable accessibilityRole="link" style={styles.link}>
        <Text style={[styles.label, { color: theme.brand }]}>{label}</Text>
        <View style={styles.icon}>
          <Icon name={icon} size={12} color={theme.brand} />
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    textDecorationLine: 'underline',
  },
  icon: {
    marginTop: 1,
  },
});
