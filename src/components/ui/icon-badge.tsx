import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { radius } from '@/constants/theme';
import { Icon, type IconName } from '@/components/ui/icon';

export function IconBadge({
  icon,
  color,
  size = 44,
  variant = 'soft',
  style,
}: {
  icon: IconName | string;
  color: string;
  size?: number;
  variant?: 'soft' | 'solid';
  style?: ViewStyle;
}) {
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: size > 40 ? radius.md : radius.sm,
          backgroundColor: variant === 'solid' ? color : `${color}18`,
        },
        style,
      ]}
    >
      <Icon name={icon} size={Math.round(size * 0.48)} color={variant === 'solid' ? '#FFFFFF' : color} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
