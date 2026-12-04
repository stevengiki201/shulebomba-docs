import React from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/context/theme-context';
import { fonts, radius, space } from '@/constants/theme';
import { SCREENSHOT_ASSETS } from '@/content/screenshot-assets';
import { SCREENSHOT_BY_ID } from '@/content/screenshots';
import { Icon } from '@/components/ui/icon';

export function Screenshot({
  id,
  caption,
  maxWidth = 350,
  showCaption = true,
  frame = true,
  style,
}: {
  id: string;
  caption?: string;
  maxWidth?: number;
  showCaption?: boolean;
  frame?: boolean;
  style?: ViewStyle;
}) {
  const { theme } = useTheme();
  const asset = SCREENSHOT_ASSETS[id];
  const meta = SCREENSHOT_BY_ID[id];
  const label = caption ?? meta?.caption;
  const alt = meta?.alt ?? label ?? 'ShuleBomba screenshot';

  return (
    <View style={[styles.wrap, { maxWidth }, style]}>
      <View
        style={[
          frame && styles.frame,
          frame && {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {asset ? (
          <Image
            source={asset}
            style={[styles.image, frame && styles.imageFramed]}
            contentFit="cover"
            accessibilityLabel={alt}
            alt={alt}
          />
        ) : (
          <View style={[styles.placeholder, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
            <Icon name="smartphone" size={24} color={theme.muted} />
            <Text style={[styles.placeholderText, { color: theme.muted }]}>Screenshot coming soon</Text>
          </View>
        )}
      </View>
      {showCaption && label ? (
        <Text style={[styles.caption, { color: theme.muted }]}>{label}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    alignSelf: 'center',
    gap: space.sm,
  },
  frame: {
    width: '100%',
    padding: 4,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  image: {
    width: '100%',
    aspectRatio: 900 / 1850,
    borderRadius: radius.md,
    backgroundColor: '#F4F4F5',
  },
  imageFramed: {
    borderRadius: radius.md,
  },
  placeholder: {
    width: '100%',
    aspectRatio: 900 / 1850,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  placeholderText: {
    fontFamily: fonts.mono,
    fontSize: 11,
  },
  caption: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
    lineHeight: 18,
    textAlign: 'center',
  },
});
