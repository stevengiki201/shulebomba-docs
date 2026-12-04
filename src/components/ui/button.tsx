import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, radius } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

type Variant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'outlineLight';
type Size = 'md' | 'sm' | 'lg';

type ButtonProps = {
  label: string;
  href?: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName | string;
  iconRight?: IconName | string;
  external?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export function Button({
  label,
  href,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  external,
  fullWidth,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const { theme } = useTheme();
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';
  const isOutlineLight = variant === 'outlineLight';
  const textColor = isOutlineLight ? '#FFFFFF' : isPrimary ? '#FFFFFF' : isGhost ? theme.text : theme.text;
  const backgroundColor = isPrimary
    ? theme.brandButton
    : variant === 'secondary'
      ? theme.surface
      : variant === 'soft'
        ? theme.surfaceAlt
        : 'transparent';
  const borderColor = isOutlineLight
    ? 'rgba(255,255,255,0.55)'
    : variant === 'secondary'
      ? theme.borderStrong
      : isPrimary
        ? theme.brandButton
        : 'transparent';
  const paddingVertical = size === 'lg' ? 11 : size === 'sm' ? 6 : 8;
  const paddingHorizontal = size === 'lg' ? 18 : size === 'sm' ? 10 : 14;
  const fontSize = size === 'lg' ? 14 : size === 'sm' ? 12 : 13;

  const content = (
    <View
      style={[
        styles.inner,
        {
          backgroundColor,
          borderColor,
          paddingVertical,
          paddingHorizontal,
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={size === 'sm' ? 13 : 15} color={textColor} /> : null}
      <Text style={[styles.label, { color: textColor, fontSize }]}>{label}</Text>
      {iconRight ? <Icon name={iconRight} size={size === 'sm' ? 13 : 15} color={textColor} /> : null}
    </View>
  );

  const pressable = (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [{ opacity: pressed ? 0.72 : 1 }]}
    >
      {content}
    </Pressable>
  );

  if (href) {
    return (
      <Link href={href as never} asChild target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        {pressable}
      </Link>
    );
  }

  return pressable;
}

const styles = StyleSheet.create({
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: radius.md,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: fonts.mono,
  },
});
